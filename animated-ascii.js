(() => {
  "use strict";
  const canvas = document.getElementById("portrait");
  const ctx = canvas.getContext("2d", { alpha: false });
  const welcome = document.getElementById("welcome");
  const picker = document.getElementById("picker");
  const toast = document.getElementById("toast");
  const ramp = "  .,:;irsXA253hMHGS#9B&@";
  let photo = null, cells = [], cols = 0, rows = 0, cw = 8, ch = 12;
  let pointer = { x: -9999, y: -9999, active: false };
  let ripples = [], theme = "dark", last = 0, frame = 0;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth*dpr; canvas.height = innerHeight*dpr;
    canvas.style.width = innerWidth+"px"; canvas.style.height = innerHeight+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if (photo) buildCells();
  }
  function buildCells() {
    const W=innerWidth,H=innerHeight;
    ch = clamp(Math.round(H/68),8,14); cw=ch*.61;
    cols=Math.ceil(W/cw); rows=Math.ceil(H/ch);
    const off=document.createElement("canvas"); off.width=cols; off.height=rows;
    const ox=off.getContext("2d",{willReadFrequently:true});
    const scale=Math.max(W/photo.width,H/photo.height);
    const iw=photo.width*scale, ih=photo.height*scale;
    ox.drawImage(photo,(W-iw)/2/cw,(H-ih)/2/ch,iw/cw,ih/ch);
    const data=ox.getImageData(0,0,cols,rows).data; cells=[];
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){
      const i=(y*cols+x)*4, lum=(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/255;
      cells.push({x,y,lum,char:ramp[Math.floor(lum*(ramp.length-1))]});
    }
  }
  function load(file) {
    if(!file || !file.type.startsWith("image/")) return;
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{photo=img;buildCells();welcome.hidden=true;toast.hidden=false;toast.textContent="Portrait loaded • Press C to save a frame • T changes theme";setTimeout(()=>toast.hidden=true,3200);URL.revokeObjectURL(url);};
    img.src=url;
  }
  picker?.addEventListener("change",()=>load(picker.files[0]));
  addEventListener("dragover",e=>e.preventDefault());
  addEventListener("drop",e=>{e.preventDefault();load(e.dataTransfer.files[0]);});
  addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;});
  addEventListener("pointerleave",()=>pointer.active=false);
  addEventListener("pointerdown",e=>{ripples.push({x:e.clientX,y:e.clientY,t:performance.now()});});
  addEventListener("keydown",e=>{
    if(e.key.toLowerCase()==="t"){theme=theme==="dark"?"paper":"dark";document.body.dataset.theme=theme;}
    if(e.key.toLowerCase()==="s" && photo){const a=document.createElement("a");a.download="mayuu-ascii-portrait.png";a.href=canvas.toDataURL("image/png");a.click();}
    if(e.key.toLowerCase()==="r")last=performance.now();
  });
  function draw(now){
    frame++;
    const W=innerWidth,H=innerHeight,dark=theme==="dark";
    ctx.fillStyle=dark?"#050506":"#f2f2f2";ctx.fillRect(0,0,W,H);
    if(photo){
      const reveal=clamp((now-last)/2600,0,1), eased=1-Math.pow(1-reveal,3);
      const drift=Math.sin(now*.00045)*2.4, breath=Math.sin(now*.0012)*1.8;
      ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=ch+"px 'Courier New',monospace";
      for(const c of cells){
        const x=c.x*cw+cw/2+drift*(c.y/rows)+Math.sin(now*.001+c.x*.08)*.45;
        const y=c.y*ch+ch/2+breath*Math.max(0,(c.y/rows-.35));
        const dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy);
        const spotlight=pointer.active?Math.max(0,1-dist/190):0;
        let char=c.char;
        if(spotlight>.2 && c.lum>.15 && c.lum<.9 && Math.random()<spotlight*.12)char=""+("!<>+=*".charAt((frame+c.x+c.y)%6));
        const blink=Math.sin(now*.0017+c.x*.014);
        const eyeZone=(c.y>rows*.31&&c.y<rows*.43&&(c.x>cols*.38&&c.x<cols*.45||c.x>cols*.54&&c.x<cols*.61));
        if(eyeZone&&blink>.998)char="-";
        const alpha=(.28+c.lum*.72)*eased;
        ctx.fillStyle=dark?"rgba(225,239,255,"+alpha+")":"rgba(20,30,45,"+alpha+")";
        if(spotlight>.05)ctx.shadowBlur=spotlight*12,ctx.shadowColor="#58a6ff";
        else ctx.shadowBlur=0;
        ctx.fillText(char,x,y);
      }
      ctx.shadowBlur=0;
      for(let i=ripples.length-1;i>=0;i--){
        const r=ripples[i],age=(now-r.t)/1000;if(age>1.25){ripples.splice(i,1);continue;}
        const radius=age*210,alpha=(1-age/1.25)*.45;
        ctx.beginPath();ctx.arc(r.x,r.y,radius,0,Math.PI*2);
        ctx.strokeStyle="rgba(88,166,255,"+alpha+")";ctx.lineWidth=1.4;ctx.stroke();
      }
      for(let i=0;i<48;i++){const x=(i*197+now*.012)%W,y=(i*83+Math.sin(now*.0007+i)*22)%H;ctx.fillStyle="rgba(130,190,255,.24)";ctx.fillRect(x,y,1.2,1.2);}
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize",resize); resize(); requestAnimationFrame(draw);
  if(welcome) welcome.hidden=false;
})();