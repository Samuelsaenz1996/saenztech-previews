// Shared stick-figure engine for all series. fig(x, groundY, color, opts) -> SVG string.
// opts: s(scale) face(1|-1) run(phase) l1 l2 a1 a2 (deg from down, + = facing dir) jump rot lean
//       hat(color) cap(color) apron headband(color) gloves(color) scarf(color) glasses clipboard eyes(true) mouth(0..1) blink(0..1)
const R=d=>d*Math.PI/180;
function fig(x,G,col,o={}){
  const f=o.face||1,s=o.s||1.3,hipY=G-92*s-(o.jump||0),run=o.run!=null?Math.sin(o.run)*30:12;
  const l1=o.l1??run,l2=o.l2??-run,a1=o.a1??(o.run!=null?-run:-25),a2=o.a2??(o.run!=null?run:25),lean=o.lean||0;
  const sh=[x+Math.sin(R(lean))*78*s*f,hipY-Math.cos(R(lean))*78*s],hr=21*s,hx=sh[0]+Math.sin(R(lean))*hr*1.1*f,hy=sh[1]-hr*1.15;
  const end=(p,ang,len)=>[p[0]+Math.sin(R(ang))*len*f,p[1]+Math.cos(R(ang))*len];
  const limb=(p,ang,len)=>{const e=end(p,ang,len);return `<line x1="${p[0]}" y1="${p[1]}" x2="${e[0]}" y2="${e[1]}"/>`};
  const sw=11*s;let g=`<g stroke="${col}" stroke-width="${sw}" stroke-linecap="round" fill="none">`+limb([x,hipY],l1,92*s)+limb([x,hipY],l2,92*s)+`<line x1="${x}" y1="${hipY}" x2="${sh[0]}" y2="${sh[1]}"/>`+limb(sh,a1,60*s)+limb(sh,a2,60*s)+`</g>`;
  if(o.apron)g+=`<path d="M${x-22*s} ${hipY-48*s} h${44*s} l${6*s} ${70*s} h${-56*s}z" fill="${o.apron}"/>`;
  if(o.scarf)g+=`<path d="M${sh[0]-18*s} ${sh[1]-2} h${36*s} v${10*s} h${-36*s}z M${sh[0]+8*s*f} ${sh[1]+6} l${6*s*f} ${34*s} l${10*s*f} -2 l${-4*s*f} ${-32*s}z" fill="${o.scarf}"/>`;
  g+=`<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${col}"/>`;
  if(o.eyes!==false){const bl=o.blink?Math.max(.15,1-o.blink):1;[-1,1].forEach(k=>g+=`<ellipse cx="${hx+(k*7+5*f)*s}" cy="${hy-2*s}" rx="${3.2*s}" ry="${3.6*s*bl}" fill="#fff"/>`);
    const m=o.mouth||0;g+=m>0?`<ellipse cx="${hx+5*f*s}" cy="${hy+9*s}" rx="${5*s}" ry="${m*5*s}" fill="#fff" opacity=".9"/>`:`<path d="M${hx+(f>0?0:-8)*s} ${hy+8*s} q${4*s} ${4*s} ${8*s} 0" stroke="#fff" stroke-width="${2.2*s}" fill="none" stroke-linecap="round" opacity=".9"/>`}
  if(o.glasses)[-1,1].forEach(k=>g+=`<circle cx="${hx+(k*7+5*f)*s}" cy="${hy-2*s}" r="${6*s}" fill="none" stroke="#10141B" stroke-width="${2*s}"/>`);
  if(o.headband)g+=`<rect x="${hx-hr}" y="${hy-12*s}" width="${hr*2}" height="${6*s}" fill="${o.headband}"/>`;
  if(o.hat)g+=`<path d="M${hx-hr*1.2} ${hy-hr*.25} a${hr*1.2} ${hr} 0 0 1 ${hr*2.4} 0 h${8*s} v${6*s} h${-hr*2.4-16*s} v${-6*s}z" fill="${o.hat}"/>`;
  if(o.cap)g+=`<path d="M${hx-hr} ${hy-hr*.2} a${hr} ${hr*.95} 0 0 1 ${hr*2} 0z M${hx+hr*.6*f} ${hy-hr*.3} h${16*s*f} v${5*s} h${-16*s*f}z" fill="${o.cap}"/>`;
  if(o.gloves){const e1=end(sh,a1,60*s),e2=end(sh,a2,60*s);[e1,e2].forEach(e=>g+=`<circle cx="${e[0]}" cy="${e[1]}" r="${12*s}" fill="${o.gloves}"/>`)}
  if(o.clipboard){const e=end(sh,a1,60*s);g+=`<rect x="${e[0]-12*s}" y="${e[1]-30*s}" width="${26*s}" height="${34*s}" rx="${3*s}" fill="#fff" stroke="#10141B" stroke-width="${2*s}"/>`}
  if(o.whistle)g+=`<circle cx="${sh[0]+6*s*f}" cy="${sh[1]+14*s}" r="${4*s}" fill="#ccc"/>`;
  return o.rot?`<g transform="rotate(${o.rot} ${x} ${hipY})">${g}</g>`:g;
}
