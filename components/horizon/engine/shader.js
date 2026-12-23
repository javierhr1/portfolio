export const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
void main() { gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0); }`;

export const FRAG_SRC = `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_dpr;
uniform float u_spin;      // fase de giro de la retícula, acumulada en JS
uniform vec4 u_trails[23];  // por luz: órbita final, lo que le falta por caer, ángulo de la cabeza, encendido
uniform float u_load;      // carga 0..1
uniform float u_flash;
uniform float u_rest;      // de las estelas a la portada 0..1
uniform float u_scroll;
uniform float u_light;
uniform float u_isMobile;
uniform vec2 u_pointer;
uniform float u_ptrActive;
uniform vec4 u_ripples[3];

const float TAU = 6.28318530718;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float ringCoord(float r, float rH, float k) {
  return log(1.0 + max(r - rH, 0.0) / k) * 10.4;
}

float ringRadius(float idx, float rH, float k) {
  return rH + k * (exp(idx / 10.4) - 1.0);
}

vec3 segmentColor(float heat, float dopplerLeft, float segHash, float isLight, float cyanChance) {
  vec3 dLow = vec3(0.32, 0.20, 0.12);
  vec3 dMid = vec3(0.88, 0.48, 0.19);
  vec3 dAmber = vec3(1.00, 0.78, 0.44);
  vec3 dHot = vec3(1.00, 0.95, 0.84);
  vec3 dCyan = vec3(0.38, 0.84, 0.90);

  vec3 colDark = mix(dLow, dMid, smoothstep(0.06, 0.50, heat));
  colDark = mix(colDark, dAmber, smoothstep(0.40, 0.78, heat));
  colDark = mix(colDark, dHot, smoothstep(0.74, 1.06, heat));

  float cyanMask = step(1.0 - cyanChance, segHash)
                 * smoothstep(-0.22, -0.78, dopplerLeft)
                 * smoothstep(0.18, 0.82, heat);
  colDark = mix(colDark, dCyan, cyanMask * 0.78);

  vec3 lMid = vec3(0.24, 0.27, 0.32);
  vec3 lInk = vec3(0.05, 0.06, 0.08);
  vec3 lWarm = vec3(0.70, 0.29, 0.08);
  vec3 lTeal = vec3(0.10, 0.43, 0.50);

  vec3 colLight = mix(lMid, lInk, smoothstep(0.14, 0.82, heat));
  colLight = mix(colLight, lWarm, smoothstep(0.58, 1.0, heat) * smoothstep(-0.1, 0.8, dopplerLeft) * 0.85);
  colLight = mix(colLight, lTeal, cyanMask * 0.78);

  return mix(colDark, colLight, isLight);
}

vec3 evalHalo(
  float r,
  float ang,
  float rH,
  float k,
  float dpr,
  float spin,
  float shift,
  out float outIdx,
  out vec3 outCell  // centro del segmento (radio y ángulo) y ancho de su carril
) {
  outCell = vec3(0.0);
  float idx = floor(ringCoord(r, rH, k) + shift);
  outIdx = idx;

  float r0 = ringRadius(idx - shift, rH, k);
  float r1 = ringRadius(idx + 1.0 - shift, rH, k);
  float bandW = max(r1 - r0, 1.0);
  float rMid = 0.5 * (r0 + r1);

  float bandKeep = 1.0;
  if (idx == 8.0 || idx == 15.0 || idx == 23.0) bandKeep = 0.16;
  if (idx == 9.0 || idx == 24.0) bandKeep = 0.48;

  float hBand = hash11(idx * 2.13 + 3.7);
  float thickness = clamp(
    mix(1.25, 2.55, clamp(idx / 26.0, 0.0, 1.0)) * dpr * (0.76 + 0.36 * hBand),
    1.1 * dpr,
    2.9 * dpr
  );
  thickness = min(thickness, bandW * 0.60);

  float radDist = abs(r - rMid) - thickness * 0.5;
  float aaR = max(0.68 * dpr, 0.8);
  float radMask = 1.0 - smoothstep(-aaR * 0.45, aaR * 0.72, radDist);
  if (radMask <= 0.001) return vec3(0.0);

  float speed = 0.032 + 0.12 / (1.0 + idx * 0.34);
  float phase = hash11(idx * 3.71 + 1.1) * TAU;
  float rotAng = ang + spin * speed + phase;

  float targetPitch = mix(10.0, 22.0, clamp(idx / 24.0, 0.0, 1.0)) * dpr;
  float segCount = max(20.0, floor((TAU * rMid) / targetPitch));
  float cellA = (mod(rotAng, TAU) / TAU) * segCount;
  float segId = floor(cellA);
  float cellFrac = fract(cellA);

  float h = hash12(vec2(segId + 19.0, idx * 2.9 + 5.0));
  float h2 = hash12(vec2(segId * 0.73 + 7.0, idx * 4.3 + 13.0));

  float duty = mix(0.26, 0.74, h2);
  if (idx < 3.0) duty = mix(0.48, 0.84, h2);
  float segLenDist = (abs(cellFrac - 0.5) - duty * 0.5) * (TAU * rMid / segCount);
  float aaA = max(0.72 * dpr, 0.85);
  float angMask = 1.0 - smoothstep(-aaA * 0.4, aaA * 0.72, segLenDist);

  float alive = step(0.13, h) * bandKeep;
  if (idx < 3.0) alive = step(0.04, h);
  float intensity = mix(0.16, 1.0, pow(h, 1.5)) * alive;
  float bank = 0.5 + 0.5 * sin(rotAng * floor(2.0 + hBand * 5.0) + phase * 1.3);
  intensity *= mix(0.48, 1.12, bank);

  outCell = vec3(rMid, ang - (cellFrac - 0.5) * TAU / segCount, bandW);
  return vec3(radMask * angMask, intensity, h);
}

// Las luces que caen, medidas en el centro de un segmento: cada uno se enciende
// entero. r y band en radios del agujero, a en ángulo de pantalla. La primera
// (0) y su gemela opuesta (22) arrancan finas: un solo carril de segmentos
// (second marca el otro), cola corta, y se ensanchan al integrarse.
float fallingLight(float r, float a, float band, float thin, float second) {
  float lead = 1.0 - smoothstep(0.3, 0.7, u_load);
  float len = mix(1.0, TAU, pow(u_load, 2.6)) * 1.25;
  float light = 0.0;
  for (int i = 0; i < 23; i++) {
    vec4 t = u_trails[i];
    float base = t.x;
    float far = t.y;
    bool pair = i == 0 || i == 22;
    float own = pair ? mix(band, thin, lead) : band;
    float span = pair ? len * mix(1.0, 0.68, lead) : len;
    float gain = i == 0 ? 1.35 : i == 22 ? mix(1.0, 1.35, lead) : 1.0;
    if (pair) gain *= 1.0 - lead * second;
    if (t.w <= 0.0 || r < base + 0.8 * far - 3.0 * own) continue;
    float back = mod(t.z - a, TAU);
    for (int j = -1; j < 2; j++) {
      float b = back + float(j) * TAU;
      // La cabeza entra suave: a máxima velocidad avanza varios segmentos por fotograma.
      if (b < -0.24 || b >= span) continue;
      float open = far * exp(0.42 * b);
      float slope = 0.42 * open / r;
      float wide = own * sqrt(1.0 + slope * slope);
      float d = (r - base - open) / wide;
      if (abs(d) > 2.6) continue;
      float q = 1.0 - max(b, 0.0) / span;
      light += q * q * t.w * smoothstep(-0.24, 0.0, b) * exp(-d * d) * gain;
    }
  }
  return light * mix(0.8, 1.0, smoothstep(0.0, 0.5, u_load));
}

void main() {
  vec2 res = u_res;
  float dpr = u_dpr;
  float minDim = min(res.x, res.y);

  // Centro óptico exacto del círculo y su contenido
  vec2 center = vec2(res.x * 0.5, res.y * 0.5);
  vec2 px = gl_FragCoord.xy - center;

  // El cursor empuja los anillos sin plegarlos: el desplazamiento nace en cero
  // bajo el puntero y su pendiente queda entre -0.1 y 0.22, así que el orden
  // de los anillos nunca se invierte.
  float ptrGlow = 0.0;
  if (u_ptrActive > 0.001 && u_rest > 0.2) {
    vec2 toPtr = px - u_pointer * (res * 0.5);
    float ptrD = length(toPtr) / max(minDim * 0.2, 1.0);
    ptrGlow = exp(-ptrD * ptrD) * u_ptrActive * u_rest;
    px -= toPtr * 0.22 * ptrGlow;
  }

  float baseRhDesktop = clamp(min(res.y * 0.295, res.x * 0.22), 175.0 * dpr, 266.0 * dpr);
  float baseRhMobile = clamp(min(res.x * 0.445, res.y * 0.232), 148.0 * dpr, 198.0 * dpr);
  float rHRest = mix(baseRhDesktop, baseRhMobile, u_isMobile);

  float scrollEased = pow(clamp(u_scroll, 0.0, 1.0), 1.48);
  float rH = rHRest * (1.0 + scrollEased * 4.2);

  float kBase = 27.0 * dpr * (rHRest / (248.0 * dpr)) * mix(1.0, 1.65, scrollEased);

  float rippleBoost = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 rp = u_ripples[i];
    if (rp.w > 0.002) {
      float dr = length(px - rp.xy) - rp.z;
      rippleBoost += exp(-(dr * dr) / (2400.0 * dpr * dpr)) * rp.w;
    }
  }

  float r = length(px);
  float ang = atan(px.y, px.x);
  float doppler = clamp(-px.x / max(r, rH * 0.45), -1.0, 1.0);
  float dopplerBoost = mix(0.60, 1.38, doppler * 0.5 + 0.5);

  vec3 bgDark = vec3(0.0235, 0.0235, 0.0314);
  vec3 bgLight = vec3(0.9176, 0.9294, 0.9412);
  vec3 coreDark = mix(vec3(0.006, 0.006, 0.009), bgDark, smoothstep(0.55, 1.0, scrollEased));
  vec3 bg = mix(bgDark, bgLight, u_light);
  vec3 coreBg = mix(coreDark, bgLight, u_light);
  vec3 color = bg;

  if (u_rest > 0.001) {
    float gDist = max(r - rH, 0.0) / (rH * 0.58);
    float innerGlow = exp(-gDist * 2.8) * smoothstep(rH * 0.97, rH * 1.02, r);
    float gStr = innerGlow * dopplerBoost * u_rest * (1.0 - scrollEased * 0.78);
    vec3 gDark = mix(vec3(0.32, 0.14, 0.06), vec3(0.96, 0.56, 0.20), doppler * 0.5 + 0.5) * 0.12;
    vec3 gLight = mix(vec3(0.50, 0.54, 0.60), vec3(0.75, 0.52, 0.34), doppler * 0.5 + 0.5) * 0.06;
    color = mix(color + gDark * gStr, color - gLight * gStr, u_light);
  }

  // Anillos concéntricos 360° limpios y continuos también en la mitad inferior
  float rIdx = 0.0;
  float rIdx2 = 0.0;
  vec3 cell = vec3(0.0);
  vec3 cell2 = vec3(0.0);
  vec3 led = evalHalo(r, ang, rH, kBase, dpr, u_spin, 0.0, rIdx, cell);
  vec3 led2 = evalHalo(r, ang, rH, kBase * 1.04, dpr, u_spin * 0.68 + 9.2, 0.5, rIdx2, cell2);
  led2.x *= (1.0 - smoothstep(11.0, 21.0, rIdx2)) * 0.84;

  float rNorm = clamp(rIdx / 36.0, 0.0, 1.0);
  float distFade = mix(1.0, 0.28, smoothstep(0.18, 0.92, rNorm));

  float ledMask = max(led.x, led2.x);
  float use2 = step(led.x, led2.x) * step(0.001, led2.x);
  float activeInt = mix(led.y, led2.y, use2);
  float activeHash = mix(led.z, led2.z, use2);

  if (ledMask > 0.001 && r >= rH - 0.5 * dpr) {
    float energy = activeInt * dopplerBoost * distFade * (1.0 + 0.45 * ptrGlow);
    energy += rippleBoost * 0.95;
    energy *= (1.0 - scrollEased * 0.52);

    float heat = clamp(energy * 0.98 + (1.0 - rNorm) * 0.28, 0.0, 1.42);
    vec3 sCol = segmentColor(heat, doppler, activeHash, u_light, 0.075);

    float darkA = clamp(ledMask * energy * 1.15, 0.0, 1.0);
    float lightA = clamp(ledMask * mix(0.08, 0.94, clamp(energy * 1.02, 0.0, 1.0)), 0.0, 1.0);

    // Carga: los mismos segmentos, encendidos por las luces que caen. Al
    // formarse la portada solo cambia su brillo.
    if (u_rest < 1.0) {
      vec3 seg = use2 > 0.5 ? cell2 : cell;
      float q = seg.x / rH;
      float a = -seg.y;
      float out1 = max(q - 1.0, 0.0);
      float x = fallingLight(q, a, max(0.62 * seg.z, 4.5 * dpr) / rH, 2.6 * dpr / rH, use2);
      // El anillo que se cierra y el destello, que sale del borde hacia fuera.
      x += smoothstep(0.72, 1.0, u_load) * exp(-out1 / 0.07) * (0.9 + 0.36 * cos(a - 2.6));
      x += u_flash * (1.5 * exp(-out1 / 0.45) + 0.2);

      vec3 loadDark = mix(vec3(0.62, 0.24, 0.07), vec3(1.00, 0.64, 0.28), smoothstep(0.0, 0.45, x));
      loadDark = mix(loadDark, vec3(1.00, 0.94, 0.83), smoothstep(0.45, 1.15, x));
      vec3 loadLight = mix(vec3(0.82, 0.42, 0.08), vec3(0.76, 0.28, 0.02), smoothstep(0.0, 0.7, x));
      sCol = mix(mix(loadDark, loadLight, u_light), sCol, u_rest);
      darkA = mix(ledMask * min((1.0 - exp(-x * 2.2)) * 1.12, 1.0), darkA, u_rest);
      lightA = mix(ledMask * (1.0 - exp(-x * 2.8)), lightA, u_rest);
    }

    color = mix(color + sCol * darkA, mix(color, sCol, lightA), u_light);
  }

  // Horizonte de sucesos circular limpio
  float hAA = max(0.85 * dpr, 0.95);
  float insideMask = 1.0 - smoothstep(rH - hAA, rH + hAA * 0.25, r);
  color = mix(color, coreBg, insideMask);

  // Arco de lente fino arriba y abajo, simétrico y sin cortes
  if (u_rest > 0.001) {
    float vMask = abs(px.y) / max(r, 1.0);
    float aR = rH + 4.8 * dpr;
    float aD = abs(r - aR) - 0.9 * dpr;
    float aRing = (1.0 - smoothstep(-0.4 * dpr, 0.85 * dpr, aD)) * smoothstep(0.22, 0.88, vMask);
    float aSeg = 0.65 + 0.35 * step(0.22, fract(ang * 48.0 / TAU + u_spin * 0.14));
    float aA = aRing * aSeg * u_rest * mix(0.64, 1.15, doppler * 0.5 + 0.5) * (1.0 - scrollEased * 0.55);
    vec3 aCol = mix(vec3(1.00, 0.82, 0.52), vec3(0.06, 0.07, 0.09), u_light);
    color = mix(color + aCol * aA * 0.82, mix(color, aCol, clamp(aA, 0.0, 0.92)), u_light);
  }

  // Anillo de fotones completo 360°
  float pW = 1.48 * dpr;
  float pD = abs(r - rH);
  float pCore = 1.0 - smoothstep(pW * 0.35, pW * 1.15, pD);
  float pCount = max(84.0, floor(TAU * rH / (6.0 * dpr)));
  float pCell = fract((ang + u_spin * 0.075) / TAU * pCount);
  float pSeg = smoothstep(0.06, 0.20, pCell) * smoothstep(0.95, 0.80, pCell);
  float pGlow = exp(-pD * pD / (12.0 * dpr * dpr)) * 0.26;

  float pInt = mix(0.70, 1.0, pSeg) * mix(0.66, 1.32, doppler * 0.5 + 0.5);
  float pA = (pCore * pInt + pGlow * dopplerBoost) * u_rest;
  pA = clamp(pA + rippleBoost * pCore * 0.65, 0.0, 1.0);
  pA *= (1.0 - scrollEased * 0.65);

  vec3 pDark = mix(vec3(0.50, 0.68, 0.72), vec3(1.0, 0.88, 0.62), smoothstep(-0.7, 0.25, doppler));
  pDark = mix(pDark, vec3(1.0, 0.96, 0.88), smoothstep(0.25, 0.95, doppler));
  vec3 pLight = mix(vec3(0.10, 0.12, 0.15), vec3(0.64, 0.25, 0.08), smoothstep(0.3, 0.95, doppler) * 0.6);

  color = mix(
    color + pDark * pA * 0.94,
    mix(color, pLight, clamp(pCore * pInt * u_rest, 0.0, 0.95)),
    u_light
  );

  float vig = 1.0 - smoothstep(0.60, 1.22, length((gl_FragCoord.xy - res * 0.5) / (res * 0.66)));
  color = mix(color * mix(0.84, 1.0, vig), color, u_light * 0.88);

  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
