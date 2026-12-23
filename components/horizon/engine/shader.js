export const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
void main() { gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0); }`;

export const FRAG_SRC = `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_dpr;
uniform float u_phase;      // fase de giro acumulada en JS, la misma en carga y reposo
uniform vec4 u_trails[22];  // por luz: órbita final, lo que le falta por caer, ángulo de la cabeza, encendido
uniform float u_load;       // carga 0..1
uniform float u_flash;
uniform float u_rest;       // de la carga a la portada 0..1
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

// Las luces que caen. Mientras les falta camino trazan una espiral; al llegar
// son órbitas y ya solo cuesta mirar las que pasan cerca del píxel.
// r en radios del agujero, a en ángulo de pantalla.
float trails(float r, float a, float rH, float dpr, out float glow) {
  float len = mix(1.0, TAU, pow(u_load, 2.6)) * 1.25;
  float light = 0.0;
  glow = 0.0;
  for (int i = 0; i < 22; i++) {
    vec4 t = u_trails[i];
    float base = t.x;
    float far = t.y;
    if (t.w <= 0.0 || r < base + 0.85 * far - 0.25) continue;
    bool orbit = far < 0.0005;
    if (orbit && r > base + 0.25) continue;
    float back = mod(t.z - a, TAU);
    // Vuelta actual, la siguiente y el tramo justo por delante de la cabeza.
    for (int j = -1; j < 2; j++) {
      float b = back + float(j) * TAU;
      if (b < -0.3 || b >= len) continue;
      float rt = base;
      float slope = 0.0;
      if (!orbit) {
        float open = far * exp(0.42 * b);
        rt += open;
        slope = 0.42 * open / r;
      }
      if (abs(r - rt) > 0.25 * (1.0 + slope)) continue;
      float across = abs(r - rt) * rH / sqrt(1.0 + slope * slope);
      // Por delante de la cabeza se mide a la punta: extremo redondo, sin corte.
      float d = length(vec2(across, max(-b, 0.0) * r * rH));
      float q = 1.0 - max(b, 0.0) / len;
      float k = q * q * t.w;
      light += k * smoothstep(1.9 * dpr, 0.35 * dpr, d) * 0.85;
      glow += k * exp(-d / (0.05 * rH)) * 0.12 * (1.0 - 0.5 * u_rest);
    }
  }
  float dim = mix(0.62, 1.0, smoothstep(0.0, 0.5, u_load));
  glow *= dim;
  return light * dim;
}

// Hilos finos del fondo, dos por carril: ya giran y se revelan al frenar.
float strands(float r, float a, float rH, float dpr) {
  float lane = floor((r - 1.004) / 0.021);
  if (lane < 0.0 || lane >= 60.0) return 0.0;
  float rr = 1.004 + 0.021 * (lane + 0.5);
  float line = smoothstep(1.6 * dpr, 0.3 * dpr, abs(r - rr) * rH);
  if (line <= 0.0) return 0.0;
  float spin = u_phase * pow(rr, -1.5);
  float x = 0.0;
  for (int i = 0; i < 2; i++) {
    float q = lane * 2.0 + float(i);
    float back = mod(hash11(q + 0.71) * TAU + spin - a, TAU);
    float tail = clamp(1.0 - back / (TAU * (0.35 + 0.5 * hash11(q + 2.37))), 0.0, 1.0);
    float cap = exp(-(TAU - back) * r / 0.012) * step(3.2, back);
    float gain = hash11(q + 17.13);
    x += (tail * tail + cap) * (0.12 + 0.95 * gain * gain);
  }
  return x * line * exp(-(rr - 1.0) * 1.7);
}

void main() {
  vec2 res = u_res;
  float dpr = u_dpr;
  float minDim = min(res.x, res.y);

  // Centro óptico exacto del círculo y su contenido
  vec2 center = vec2(res.x * 0.5, res.y * 0.5);
  vec2 px = gl_FragCoord.xy - center;

  // El cursor curva los hilos cercanos y los aviva.
  float near = 0.0;
  if (u_ptrActive > 0.001 && u_rest > 0.2) {
    vec2 toPtr = px - u_pointer * (res * 0.5);
    float ptrD = length(toPtr) / max(minDim, 1.0);
    near = exp(-ptrD * ptrD * 7.2) * u_ptrActive * u_rest;
    // Se anula bajo el propio cursor para que los hilos no se plieguen.
    float soft = smoothstep(0.0, 70.0 * dpr, length(toPtr));
    px -= normalize(toPtr + vec2(1e-4)) * near * soft * 18.0 * dpr;
  }

  float baseRhDesktop = clamp(min(res.y * 0.295, res.x * 0.22), 175.0 * dpr, 266.0 * dpr);
  float baseRhMobile = clamp(min(res.x * 0.445, res.y * 0.232), 148.0 * dpr, 198.0 * dpr);
  float rHRest = mix(baseRhDesktop, baseRhMobile, u_isMobile);

  float scrollEased = pow(clamp(u_scroll, 0.0, 1.0), 1.48);
  float rH = rHRest * (1.0 + scrollEased * 4.2);

  float rippleBoost = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 rp = u_ripples[i];
    if (rp.w > 0.002) {
      float dr = length(px - rp.xy) - rp.z;
      rippleBoost += exp(-(dr * dr) / (2400.0 * dpr * dpr)) * rp.w;
    }
  }

  float r = length(px);
  float a = -atan(px.y, px.x); // ángulo de pantalla: crece en el sentido del giro

  vec3 bgDark = vec3(0.0235, 0.0235, 0.0314);
  vec3 bgLight = vec3(0.9176, 0.9294, 0.9412);
  vec3 coreDark = mix(vec3(0.006, 0.006, 0.009), bgDark, smoothstep(0.55, 1.0, scrollEased));
  vec3 bg = mix(bgDark, bgLight, u_light);
  vec3 coreBg = mix(coreDark, bgLight, u_light);

  // Horizonte de sucesos circular limpio
  float hAA = max(0.85 * dpr, 0.95);
  float insideMask = 1.0 - smoothstep(rH - hAA, rH + hAA * 0.25, r);
  vec3 color = mix(bg, coreBg, insideMask);

  float edge = smoothstep(rH - 1.5 * dpr, rH + 1.5 * dpr, r);
  if (edge > 0.0) {
    float q = r / rH;
    float out1 = max(q - 1.0, 0.0);
    float side = 1.0 + 0.4 * cos(a - 2.6);

    float glow = 0.0;
    float e = trails(q, a, rH, dpr, glow);
    float reveal = smoothstep(0.45, 1.0, u_load) * 0.35 + 0.65 * u_rest;
    if (reveal > 0.0) e += strands(q, a, rH, dpr) * reveal * (1.0 + 0.45 * cos(a - 2.6));

    // El anillo que se cierra
    float full = smoothstep(0.72, 1.0, u_load);
    float rim = full * smoothstep(1.9 * dpr, 0.35 * dpr, abs(q - 1.006) * rH) * 0.9 * side;
    e += rim;
    glow += full * (0.30 * exp(-out1 / 0.045) + 0.12 * exp(-out1 / 0.22)) * side;
    glow += u_flash * (0.95 * exp(-out1 / 0.16) + 0.22 * exp(-out1 / 0.7));
    // En tinta el halo ensucia el papel: al reposar casi desaparece.
    glow *= 1.0 - 0.8 * u_light * u_rest;

    float x = (e + glow) * (1.0 + 0.6 * near);
    x += rippleBoost * (0.08 + 0.9 * x);
    x *= (1.0 - scrollEased * 0.5) * edge;

    vec3 cDark = mix(vec3(0.62, 0.24, 0.07), vec3(1.00, 0.64, 0.28), smoothstep(0.0, 0.45, x));
    cDark = mix(cDark, vec3(1.00, 0.94, 0.83), smoothstep(0.45, 1.15, x));
    // Matiz frío leve en el borde derecho
    float cool = smoothstep(0.45, 1.0, cos(a)) * exp(-abs(q - 1.01) / 0.03) * u_rest;
    cDark = mix(cDark, vec3(0.55, 0.76, 0.84), cool * 0.65);

    // Claro: la luz ámbar de la carga se vuelve tinta, con naranja a un lado.
    vec3 cLoad = mix(vec3(0.82, 0.42, 0.08), vec3(0.76, 0.28, 0.02), smoothstep(0.0, 0.7, x));
    vec3 ink = mix(vec3(0.07, 0.08, 0.11), vec3(0.70, 0.29, 0.08), smoothstep(-0.1, 0.85, -cos(a)) * 0.92);
    vec3 cLight = mix(cLoad, ink, u_rest);

    color = mix(
      color + cDark * (1.0 - exp(-x * 1.7)) * 1.12,
      mix(color, cLight, 1.0 - exp(-x * mix(2.6, 1.7, u_rest))),
      u_light
    );
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0 * edge;
  }

  float vig = 1.0 - smoothstep(0.60, 1.22, length((gl_FragCoord.xy - res * 0.5) / (res * 0.66)));
  color = mix(color * mix(0.84, 1.0, vig), color, u_light * 0.88);

  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
