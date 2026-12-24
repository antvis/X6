import{i}from"./rolldown-runtime.9C0vUP4u.js";import{a,g as n}from"./src.BnH3frfM.js";import{t}from"./insert-css.Doh5FHhz.js";var e=i(t()),r=document.getElementById(`container`);r.classList.add(`virtual-render`);var o=new n({container:r,mousewheel:!0,virtual:!0,grid:!0});o.use(new a({enabled:!0,pannable:!0}));var s=[],c=[`加载中…`,`同步中…`,`处理任务…`,`拉取数据…`,`发布中…`],l=[`loader-dots`,`loader-bar`,`loader-wave`,`loader-glow`,`loader-ants`];for(let i=0;i<1e3;i++){let a=Math.floor(i/20),n=50+i%20*120,t=50+a*50,e=o.addNode({x:n,y:t,width:80,height:30,position:{x:n,y:t},attrs:{label:{text:c[i%c.length],fill:`#0958D9`,fontSize:12},body:{fill:i%2==0?`#E6F4FF`:`#FFFFFF`,stroke:`#5f95ff`,strokeWidth:1,rx:4,ry:4,class:l[i%l.length]}}});s.push(e)}for(let i=0;i<1e3;i++){i%20<19&&i+1<s.length&&o.addEdge({source:s[i],target:s[i+1],attrs:{line:{stroke:`#91CAFF`,strokeWidth:1,strokeDasharray:`6 4`,class:`marching-line`}}});let a=i+20;a<s.length&&o.addEdge({source:s[i],target:s[a],attrs:{line:{stroke:`#91CAFF`,strokeWidth:1,strokeDasharray:`6 4`,class:`marching-line`}}})}(0,e.default)(`
@keyframes ants { to { stroke-dashoffset: -100; } }
@keyframes dotsFlow { to { stroke-dashoffset: -24; } }
@keyframes progressSweep { to { stroke-dashoffset: -220; } }
@keyframes waveWidth {
  0%, 100% { stroke-width: 1; }
  50% { stroke-width: 2.2; }
}
@keyframes glowFade {
  0%, 100% { stroke-opacity: 0.8; }
  50% { stroke-opacity: 0.45; }
}

.virtual-render .x6-edge path.marching-line {
  animation: ants 6s linear infinite;
}
.virtual-render .x6-edge:hover path.marching-line {
  stroke: #5f95ff;
  stroke-width: 1.3px;
}
.virtual-render .x6-edge-selected path.marching-line {
  stroke: #5f95ff;
  stroke-width: 1.8px !important;
}

.virtual-render .x6-node rect.loader-dots {
  transform-box: fill-box;
  transform-origin: center;
  stroke-dasharray: 2 6;
  animation: dotsFlow 2.4s linear infinite;
}
.virtual-render .x6-node rect.loader-bar {
  transform-box: fill-box;
  transform-origin: center;
  stroke-dasharray: 80 140;
  animation: progressSweep 4.8s linear infinite;
}
.virtual-render .x6-node rect.loader-wave {
  transform-box: fill-box;
  transform-origin: center;
  animation: waveWidth 3s ease-in-out infinite;
}
.virtual-render .x6-node rect.loader-glow {
  transform-box: fill-box;
  transform-origin: center;
  animation: glowFade 2.8s ease-in-out infinite;
}
.virtual-render .x6-node rect.loader-ants {
  transform-box: fill-box;
  transform-origin: center;
  stroke-dasharray: 6 4;
  animation: ants 6s linear infinite;
}

.virtual-render .x6-node-selected rect {
  stroke: #5f95ff;
  stroke-width: 2px;
}
`);