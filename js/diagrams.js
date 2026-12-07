/* Offline SVG diagram helpers. Every diagram is generated as an inline SVG string,
   styled from CSS variables so it follows light/dark theme. */
(function(){
  const D = {};
  let uid = 0;
  const FILLS = ['var(--dg-fill)','var(--dg-a1)','var(--dg-a2)','var(--dg-a3)','var(--dg-a4)','var(--dg-a5)','var(--dg-a6)'];
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function wrap(text, max){
    const out=[]; String(text).split('\n').forEach(par=>{
      let line=''; par.split(' ').forEach(w=>{
        if((line+' '+w).trim().length>max && line){out.push(line);line=w;} else line=(line+' '+w).trim();
      }); out.push(line);
    }); return out;
  }
  function txt(x,y,text,opts={}){
    const size=opts.size||13, max=opts.max||20, lh=size*1.25;
    const lines=wrap(text,max); const y0=y-(lines.length-1)*lh/2;
    const weight=opts.bold?'font-weight="700"':'';
    const fill=opts.color?`fill="${opts.color}"`:'fill="var(--text)"';
    const anchor=opts.anchor||'middle';
    return `<text x="${x}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" ${weight} ${fill} font-family="system-ui,Segoe UI,sans-serif">`+
      lines.map((l,i)=>`<tspan x="${x}" y="${(y0+i*lh).toFixed(1)}">${esc(l)}</tspan>`).join('')+`</text>`;
  }
  function box(x,y,w,h,text,o={}){
    const fill=o.fill!=null?(typeof o.fill==='number'?FILLS[o.fill%FILLS.length]:o.fill):FILLS[0];
    const r=o.r!=null?o.r:8;
    let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${o.stroke||'var(--dg-stroke)'}" stroke-width="${o.sw||1.4}"/>`;
    if(text!=null) s+=txt(x+w/2,y+h/2,text,{size:o.size||13,max:o.max||Math.max(6,Math.floor(w/(0.56*(o.size||13)))),bold:o.bold});
    return s;
  }
  function head(id){
    return `<defs><marker id="ah${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>`;
  }
  function line(x1,y1,x2,y2,id,o={}){
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--muted)" stroke-width="1.6" ${o.dash?'stroke-dasharray="5 4"':''} marker-end="url(#ah${id})"/>`;
  }
  function path(d,id,o={}){
    return `<path d="${d}" fill="none" stroke="var(--muted)" stroke-width="1.6" ${o.dash?'stroke-dasharray="5 4"':''} ${o.noarrow?'':`marker-end="url(#ah${id})"`}/>`;
  }
  function svg(w,h,inner,label,id){
    return `<div class="dg-wrap"><svg class="dg" viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(label||'diagram')}">${head(id)}${inner}</svg></div>`;
  }
  D.esc=esc; D.wrap=wrap;

  /* Vertical / horizontal / grid flow of steps */
  D.flow = function(steps, o={}){
    const id=++uid; const n=steps.length;
    const cols=o.cols || (n<=4?n:(o.vertical?1:Math.min(4,Math.ceil(n/Math.ceil(n/4)))));
    const bw=o.bw||(cols===1?320:170), bh=o.bh||62, gx=46, gy=40, pad=16;
    const rows=Math.ceil(n/cols);
    const W=pad*2+cols*bw+(cols-1)*gx, H=pad*2+rows*bh+(rows-1)*gy+(o.title?30:0);
    const top=pad+(o.title?30:0);
    let s=o.title?txt(W/2,pad+8,o.title,{bold:true,size:15,max:80}):'';
    const pos=[];
    steps.forEach((st,i)=>{
      const r=Math.floor(i/cols), c=i%cols;
      const x=pad+c*(bw+gx), y=top+r*(bh+gy); pos.push([x,y]);
      const label=(o.numbered===false?'':(i+1)+'. ')+(st.t||st);
      s+=box(x,y,bw,bh,label,{fill:st.f!=null?st.f:(o.fill!=null?o.fill:(i%6)+1),size:o.size||13});
    });
    for(let i=0;i<n-1;i++){
      const [x1,y1]=pos[i],[x2,y2]=pos[i+1];
      if(y1===y2) s+=line(x1+bw,y1+bh/2,x2-3,y2+bh/2,id);
      else if(cols===1) s+=line(x1+bw/2,y1+bh,x2+bw/2,y2-3,id);
      else { const my=y1+bh+gy/2; s+=path(`M${x1+bw/2},${y1+bh} L${x1+bw/2},${my} L${x2+bw/2},${my} L${x2+bw/2},${y2-3}`,id); }
    }
    if(o.loop){ const [x1,y1]=pos[n-1],[x0,y0]=pos[0];
      s+=path(`M${x1+bw/2},${y1+bh} L${x1+bw/2},${H-4} L${pad-8},${H-4} L${pad-8},${y0+bh/2} L${x0-3},${y0+bh/2}`,id,{dash:true}); }
    return svg(W,H+(o.loop?8:0),s,o.title||'flow',id);
  };

  /* Circular cycle */
  D.cycle = function(steps,o={}){
    const id=++uid, n=steps.length, R=o.R||(n>6?190:160), bw=o.bw||136, bh=54;
    const W=2*R+bw+40, H=2*R+bh+40, cx=W/2, cy=H/2;
    let s=o.center?`<circle cx="${cx}" cy="${cy}" r="${R*0.42}" fill="var(--dg-a6)" stroke="var(--dg-stroke)"/>`+txt(cx,cy,o.center,{bold:true,size:14,max:14}):'';
    const pts=steps.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+R*Math.cos(a),cy+R*Math.sin(a)];});
    for(let i=0;i<n;i++){
      const a1=-Math.PI/2+i*2*Math.PI/n, a2=-Math.PI/2+(i+1)*2*Math.PI/n;
      const off=0.30; const p1=[cx+R*Math.cos(a1+off),cy+R*Math.sin(a1+off)], p2=[cx+R*Math.cos(a2-off),cy+R*Math.sin(a2-off)];
      if(i<n-1||o.closed!==false) s+=path(`M${p1[0].toFixed(1)},${p1[1].toFixed(1)} A${R},${R} 0 0 1 ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`,id);
    }
    steps.forEach((st,i)=>{const [x,y]=pts[i]; s+=box(x-bw/2,y-bh/2,bw,bh,(o.numbered===false?'':(i+1)+'. ')+st,{fill:(i%6)+1,size:12.5});});
    return svg(W,H,s,o.center||'cycle',id);
  };

  /* Hub & spokes (mind map) */
  D.hub = function(center,items,o={}){
    const id=++uid, n=items.length, R=o.R||(n>8?215:185), bw=o.bw||(n>10?120:134), bh=o.bh||48;
    const W=2*R+bw+30, H=2*R+bh+30, cx=W/2, cy=H/2;
    let s='';
    items.forEach((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/n, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a);
      s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--dg-stroke)" stroke-width="1.4"/>`;});
    s+=`<ellipse cx="${cx}" cy="${cy}" rx="${o.crx||82}" ry="${o.cry||44}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>`+txt(cx,cy,center,{bold:true,size:14,max:16});
    items.forEach((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/n, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a);
      s+=box(x-bw/2,y-bh/2,bw,bh,it,{fill:(i%6)+1,size:12});});
    return svg(W,H,s,center,id);
  };

  /* Two-column comparison */
  D.compare = function(a,b,o={}){
    const id=++uid; const cw=o.cw||300, gap=o.mid?70:30, pad=12, lh=21;
    const rowsA=a.items.reduce((n,t)=>n+wrap(t,38).length,0), rowsB=b.items.reduce((n,t)=>n+wrap(t,38).length,0);
    const H=pad*2+46+Math.max(rowsA,rowsB)*lh+a.items.length*4+20, W=pad*2+cw*2+gap;
    let s='';
    [[a,pad,2],[b,pad+cw+gap,1]].forEach(([col,x,f])=>{
      s+=`<rect x="${x}" y="${pad}" width="${cw}" height="${H-pad*2}" rx="10" fill="var(--dg-fill)" stroke="var(--dg-stroke)"/>`;
      s+=`<rect x="${x}" y="${pad}" width="${cw}" height="40" rx="10" fill="${FILLS[col.f||f]}" stroke="var(--dg-stroke)"/>`+txt(x+cw/2,pad+20,col.title,{bold:true,size:14,max:40});
      let y=pad+58;
      col.items.forEach(t=>{const L=wrap(t,38); s+=`<circle cx="${x+16}" cy="${y}" r="3" fill="var(--accent)"/>`;
        L.forEach((l,i)=>{s+=`<text x="${x+28}" y="${y+i*lh}" dominant-baseline="central" font-size="13" fill="var(--text)" font-family="system-ui,sans-serif">${esc(l)}</text>`;});
        y+=L.length*lh+4;});
    });
    if(o.mid) s+=txt(pad+cw+gap/2,H/2,o.mid,{bold:true,size:16,color:'var(--accent)'});
    return svg(W,H,s,a.title+' vs '+b.title,id);
  };

  /* Tree: root with children, each child optional list of leaves */
  D.tree = function(root,children,o={}){
    const id=++uid, n=children.length, cw=o.cw||(n>5?128:150), gap=o.gap||14, pad=14, lw=cw;
    const W=Math.max(pad*2+n*cw+(n-1)*gap, 300), rootW=Math.min(280,W-40);
    const maxLeaves=Math.max(0,...children.map(c=>(c.leaves||[]).length));
    const leafH=o.leafH||34;
    const H=pad*2+50+50+58+(maxLeaves?14+maxLeaves*(leafH+6):0);
    let s=box(W/2-rootW/2,pad,rootW,48,root,{fill:'var(--accent-soft)',bold:true,size:14,stroke:'var(--accent)'});
    const y1=pad+48, yc=pad+100, xs0=(W-(n*cw+(n-1)*gap))/2;
    s+=`<line x1="${W/2}" y1="${y1}" x2="${W/2}" y2="${y1+24}" stroke="var(--dg-stroke)" stroke-width="1.5"/>`;
    if(n>1) s+=`<line x1="${xs0+cw/2}" y1="${y1+24}" x2="${xs0+(n-1)*(cw+gap)+cw/2}" y2="${y1+24}" stroke="var(--dg-stroke)" stroke-width="1.5"/>`;
    children.forEach((c,i)=>{
      const x=xs0+i*(cw+gap);
      s+=line(x+cw/2,y1+24,x+cw/2,yc-2,id);
      s+=box(x,yc,cw,52,c.t||c,{fill:(i%6)+1,bold:true,size:12.5});
      (c.leaves||[]).forEach((l,j)=>{const ly=yc+66+j*(leafH+6);
        s+=box(x+6,ly,lw-12,leafH,l,{fill:0,size:11.5,r:6});});
    });
    return svg(W,H,s,root,id);
  };

  /* Pyramid (top = smallest) */
  D.pyramid = function(levels,o={}){
    const id=++uid, n=levels.length, W=o.W||560, lh=56, pad=12, H=pad*2+n*lh;
    let s='';
    levels.forEach((lv,i)=>{
      const tw=(W-2*pad)*(i)/n, bw=(W-2*pad)*(i+1)/n, y=pad+i*lh, cx=W/2;
      const pts=`${cx-tw/2},${y} ${cx+tw/2},${y} ${cx+bw/2},${y+lh} ${cx-bw/2},${y+lh}`;
      s+=`<polygon points="${pts}" fill="${FILLS[(i%6)+1]}" stroke="var(--dg-stroke)" stroke-width="1.4"/>`;
      s+=txt(cx,y+lh/2+(i===0?10:0),lv,{size:i===0?11.5:13,bold:true,max:i===0?14:40});
    });
    if(o.left) s+=txt(14,pad+10,o.left[0],{anchor:'start',size:11,color:'var(--muted)',max:30})+txt(14,H-pad-8,o.left[1],{anchor:'start',size:11,color:'var(--muted)',max:30});
    return svg(W,H,s,'pyramid',id);
  };

  /* Stacked layers */
  D.layers = function(layers,o={}){
    const id=++uid, W=o.W||600, pad=12, lh=o.lh||50, gap=8, H=pad*2+layers.length*(lh+gap);
    let s='';
    layers.forEach((L,i)=>{const y=pad+i*(lh+gap);
      if(Array.isArray(L)){const n=L.length, w=(W-2*pad-(n-1)*gap)/n; L.forEach((t,j)=>{s+=box(pad+j*(w+gap),y,w,lh,t,{fill:(i%6)+1,size:12.5});});}
      else s+=box(pad,y,W-2*pad,lh,L,{fill:(i%6)+1,bold:true,size:13.5});
    });
    return svg(W,H,s,'layers',id);
  };

  /* Generic graph: nodes {id,x,y,label,shape:'circle'|'rect'|'diamond',w,h,f}, edges [from,to,label,{bend,dash}] */
  D.graph = function(g){
    const id=++uid; const N={}; g.nodes.forEach(n=>{N[n.id]=Object.assign({shape:'circle',r:20,w:110,h:44},n);});
    function clip(n,tx,ty){ // point on boundary of n toward (tx,ty)
      const dx=tx-n.x, dy=ty-n.y, L=Math.hypot(dx,dy)||1;
      if(n.shape==='circle') return [n.x+dx/L*(n.r+2), n.y+dy/L*(n.r+2)];
      const hw=n.w/2+2, hh=n.h/2+2;
      if(n.shape==='diamond'){ const t=1/(Math.abs(dx)/hw+Math.abs(dy)/hh); return [n.x+dx*t,n.y+dy*t]; }
      const t=Math.min(hw/Math.abs(dx||1e-9), hh/Math.abs(dy||1e-9)); return [n.x+dx*t,n.y+dy*t];
    }
    let s='';
    (g.edges||[]).forEach(e=>{
      const a=N[e[0]], b=N[e[1]], lab=e[2], op=e[3]||{};
      if(op.bend){
        const mx=(a.x+b.x)/2, my=(a.y+b.y)/2, dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy)||1;
        const cx=mx-dy/L*op.bend, cy=my+dx/L*op.bend;
        const p1=clip(a,cx,cy), p2=clip(b,cx,cy);
        s+=path(`M${p1[0].toFixed(1)},${p1[1].toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`,id,{dash:op.dash,noarrow:op.noarrow});
        if(lab) s+=`<text x="${(0.25*a.x+0.5*cx+0.25*b.x).toFixed(1)}" y="${(0.25*a.y+0.5*cy+0.25*b.y-7).toFixed(1)}" text-anchor="middle" font-size="12" fill="var(--accent)" font-weight="700" font-family="system-ui,sans-serif">${esc(lab)}</text>`;
      } else {
        const p1=clip(a,b.x,b.y), p2=clip(b,a.x,a.y);
        s+= op.noarrow?`<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="var(--muted)" stroke-width="1.6" ${op.dash?'stroke-dasharray="5 4"':''}/>`:line(p1[0].toFixed(1),p1[1].toFixed(1),p2[0].toFixed(1),p2[1].toFixed(1),id,{dash:op.dash});
        if(lab){const lx=(p1[0]+p2[0])/2+(op.lx||0), ly=(p1[1]+p2[1])/2+(op.ly!=null?op.ly:-8);
          s+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="12" fill="var(--accent)" font-weight="700" font-family="system-ui,sans-serif">${esc(lab)}</text>`;}
      }
    });
    Object.values(N).forEach((n,i)=>{
      const fill=n.f!=null?FILLS[n.f%FILLS.length]:FILLS[0];
      if(n.shape==='circle') s+=`<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${fill}" stroke="var(--dg-stroke)" stroke-width="1.5"/>`+txt(n.x,n.y,n.label!=null?n.label:n.id,{size:n.size||13,bold:true,max:8});
      else if(n.shape==='diamond') s+=`<polygon points="${n.x},${n.y-n.h/2} ${n.x+n.w/2},${n.y} ${n.x},${n.y+n.h/2} ${n.x-n.w/2},${n.y}" fill="${fill}" stroke="var(--dg-stroke)" stroke-width="1.5"/>`+txt(n.x,n.y,n.label,{size:n.size||12,max:Math.floor(n.w/9)});
      else s+=box(n.x-n.w/2,n.y-n.h/2,n.w,n.h,n.label,{fill,size:n.size||12.5,bold:n.bold});
    });
    (g.notes||[]).forEach(t=>{s+=txt(t.x,t.y,t.t,{size:t.size||12,color:t.color||'var(--muted)',max:t.max||40,anchor:t.anchor||'middle',bold:t.bold});});
    return svg(g.w,g.h,s,g.label||'graph',id);
  };

  /* Number line for BVA */
  D.numberline = function(o){
    const id=++uid, pts=o.points, n=pts.length, pad=50, step=88, W=pad*2+step*(n-1)+40, H=165;
    const X=i=>pad+20+i*step;
    const iLo=pts.findIndex(p=>p.v===o.lo), iHi=pts.findIndex(p=>p.v===o.hi);
    let s=`<line x1="10" y1="80" x2="${W-10}" y2="80" stroke="var(--muted)" stroke-width="2"/>`;
    s+=`<rect x="${X(iLo)-10}" y="66" width="${X(iHi)-X(iLo)+20}" height="28" fill="var(--ok-soft)" stroke="var(--ok)" rx="4"/>`;
    s+=txt((X(iLo)+X(iHi))/2,150,'◀ '+(o.validLabel||'VALID')+' ▶',{bold:true,size:12,color:'var(--ok)',max:40});
    pts.forEach((p,i)=>{const x=X(i);
      s+=`<circle cx="${x}" cy="80" r="6" fill="${p.ok?'var(--ok)':'var(--bad)'}"/>`;
      s+=txt(x,40,String(p.v),{bold:true,size:14})+txt(x,118,p.l,{size:12,color:'var(--muted)'});});
    s+=txt(X(0)-34,60,'invalid',{size:10,color:'var(--bad)'})+txt(X(n-1)+34,60,'invalid',{size:10,color:'var(--bad)'});
    return svg(W,H,s,'boundary values',id);
  };


  /* RAID array: disks = [{label, blocks:[...]}]; blocks starting with P/Q are parity, ending with ' (m)' are mirror copies */
  D.raid = function(disks,o={}){
    const id=++uid, n=disks.length, dw=o.dw||96, gap=18, pad=14, bh=30, rows=Math.max(...disks.map(d=>d.blocks.length));
    const ctrl=o.ctrl!==false, top=pad+(o.title?28:0)+(ctrl?62:0);
    const W=Math.max(pad*2+n*dw+(n-1)*gap, 320), H=top+rows*(bh+6)+56;
    const x0=(W-(n*dw+(n-1)*gap))/2;
    let s=o.title?txt(W/2,pad+8,o.title,{bold:true,size:15,max:70}):'';
    if(ctrl){const cy=pad+(o.title?28:0); s+=box(W/2-110,cy,220,38,o.ctrl||'RAID controller',{fill:'var(--accent-soft)',bold:true,stroke:'var(--accent)'});
      disks.forEach((d,i)=>{const x=x0+i*(dw+gap)+dw/2; s+=`<line x1="${W/2}" y1="${cy+38}" x2="${x}" y2="${top-8}" stroke="var(--dg-stroke)" stroke-width="1.3"/>`;});}
    disks.forEach((d,i)=>{const x=x0+i*(dw+gap);
      s+=`<rect x="${x}" y="${top-8}" width="${dw}" height="${rows*(bh+6)+14}" rx="14" fill="var(--dg-fill)" stroke="var(--dg-stroke)" stroke-width="1.5"/>`;
      d.blocks.forEach((b,j)=>{const par=/^[PQ]/.test(b), mir=/\(m\)$/.test(b), sp=/^spare/i.test(b);
        s+=box(x+8,top+j*(bh+6),dw-16,bh,b,{fill:par?4:mir?3:sp?6:2,size:12,r:5,bold:par});});
      s+=txt(x+dw/2,top+rows*(bh+6)+24,d.label,{size:12,bold:true,max:16});});
    if(o.note) s+=txt(W/2,H-10,o.note,{size:11.5,color:'var(--muted)',max:90});
    return svg(W,H+(o.note?8:0),s,o.title||'RAID',id);
  };
  /* Expose primitives for one-off custom diagrams */
  D.box=box; D.txt=txt; D.svg=(w,h,inner,label)=>{const id=++uid;return svg(w,h,inner.replace(/#AH/g,'#ah'+id),label,id);};
  D.arrow=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--muted)" stroke-width="1.6" ${o.dash?'stroke-dasharray="5 4"':''} ${o.noarrow?'':'marker-end="url(#AH)"'}/>`;

  window.D = D;
})();
