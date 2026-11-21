const ICONS = /*ICONS*/;
function px(name){
  const rows = ICONS[name]; if(!rows) return "";
  const n = rows.length; let a="", b="";
  rows.forEach((r,y)=>{ let x=0; while(x<r.length){ const c=r[x]; if(c!=="#"&&c!=="o"){x++;continue;} const s=x; while(x<r.length&&r[x]===c)x++; const d=`M${s} ${y}h${x-s}v1h-${x-s}z`; if(c==="#")a+=d; else b+=d; } });
  return `<svg class="px" viewBox="0 0 ${n} ${n}" aria-hidden="true"><path fill="currentColor" d="${a}"/>${b?`<path class="o" fill="currentColor" d="${b}"/>`:""}</svg>`;
}
const I = n=>`<span data-i="${n}">${px(n)}</span>`;
function fillIcons(...els){ for(const el of els) if(el) el.innerHTML = el.innerHTML.replace(/%%I:([a-z0-9-]+)%%/g,(_,n)=>I(n)); }
function bayer(x,y){ const m=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]; return (m[y&3][x&3]+.5)/16; }
// A dithered cover: pixels on or off, accent over the background.
function ditherCover(canvas, seed=1){
  const cs=getComputedStyle(document.documentElement), acc=cs.getPropertyValue("--accent").trim(), bg=cs.getPropertyValue("--bg-sunk").trim();
  const w=canvas.width=Math.ceil(canvas.clientWidth/4), h=canvas.height=Math.ceil(canvas.clientHeight/4); const ctx=canvas.getContext("2d");
  ctx.fillStyle=bg; ctx.fillRect(0,0,w,h); ctx.fillStyle=acc;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const v = .5+.5*Math.sin(x/w*Math.PI*(1.2+seed*.3)+seed) * (1-y/h) - .35 + (y/h)*.15*Math.cos(x/9+seed); if(v>bayer(x,y)) ctx.fillRect(x,y,1,1); }
}
