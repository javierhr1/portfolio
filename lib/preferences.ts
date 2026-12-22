export const LANG_COOKIE = 'lang'
export const THEME_KEY = 'horizonte-theme'
export const THEME_COLORS = { dark: '#060608', light: '#eaedf0' } as const
export type Theme = keyof typeof THEME_COLORS
// Lo escribe el motor al terminar el cargador; debe coincidir con horizon.js.
const INTRO_KEY = 'horizonte-luces-intro-done'

// Decide tema y cargador antes del primer pintado. Sin JS no se marca ninguna
// fase y el contenido del servidor se ve tal cual.
export const bootScript = `(function(){
var d=document.documentElement,p=new URLSearchParams(location.search),t=p.get('theme')
if(t!=='light'&&t!=='dark'){try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}}
if(t!=='light'&&t!=='dark')t='dark'
d.dataset.theme=t
var m=document.createElement('meta');m.name='theme-color';m.content=t==='light'?'${THEME_COLORS.light}':'${THEME_COLORS.dark}';document.head.appendChild(m)
var seen=false;try{seen=sessionStorage.getItem('${INTRO_KEY}')==='1'}catch(e){}
var f=Number(p.get('freeze')===null?NaN:p.get('freeze'))
var run=!matchMedia('(prefers-reduced-motion: reduce)').matches&&(isNaN(f)?p.has('intro')||!seen:f<2370)
d.dataset.phase=run?'loading':'idle'
if(run)setTimeout(function(){if(!d.dataset.intro)d.dataset.phase='idle'},6000)
})()`
