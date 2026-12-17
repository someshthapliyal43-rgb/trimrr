import {useEffect, useRef} from "react";

// Project a tubular trefoil onto the canvas, painting the farthest rings first.
export default function SignalKnot() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    function paint() {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const scale = Math.min(width / 7.7, height / 6.6);
      const rings = [];
      for (let i = 0; i < 190; i++) {
        const t = i * Math.PI * 2 / 190;
        const radius = 2 + Math.cos(3*t);
        const center = [radius*Math.cos(2*t), radius*Math.sin(2*t), Math.sin(3*t)];
        const dx = -3*Math.sin(3*t)*Math.cos(2*t)-2*radius*Math.sin(2*t);
        const dy = -3*Math.sin(3*t)*Math.sin(2*t)+2*radius*Math.cos(2*t);
        const dz = 3*Math.cos(3*t), flat = Math.hypot(dx,dy), length = Math.hypot(flat,dz);
        const path = new Path2D();
        for(let j=0;j<=40;j++) {
          const angle = j*Math.PI/20, a=.43*Math.cos(angle), b=.43*Math.sin(angle);
          const x=center[0]-a*dy/flat-b*dz*dx/(flat*length);
          const y=center[1]+a*dx/flat-b*dz*dy/(flat*length);
          const z=center[2]+b*flat/length;
          const px=width/2+(x*.96-y*.28)*scale;
          const py=height/2+(x*.28+y*.96)*scale*.78-z*scale*.51;
          if(j===0) path.moveTo(px,py); else path.lineTo(px,py);
        }
        rings.push({path,depth:center[2]+center[1]*.5});
      }
      for(const {path,depth} of rings.sort((a,b)=>a.depth-b.depth)) {
        context.fillStyle="#1b100e";context.fill(path);
        context.lineWidth=1.2;context.strokeStyle='hsl('+ (15+depth*3)+' 100% '+(59+depth*8)+'%)';context.stroke(path);
      }
    }
    const observer=new ResizeObserver(paint);observer.observe(canvas);paint();
    return ()=>observer.disconnect();
  },[]);
  return <canvas ref={ref} className="signal-knot" aria-hidden="true"/>;
}
