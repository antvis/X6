import{i}from"./rolldown-runtime.9C0vUP4u.js";import{g as r,i as n}from"./src.BnH3frfM.js";import{t}from"./insert-css.Doh5FHhz.js";var e=i(t()),a=document.getElementById(`container`);a.classList.add(`selection-drag`);var o=new r({container:a,grid:!0,mousewheel:{enabled:!0,factor:1.1,minScale:.1,maxScale:2},panning:!1});o.use(new n({rubberband:!0,multiple:!0,strict:!0,showNodeSelectionBox:!0}));var s=[];for(let i=0;i<120;i++){let r=Math.floor(i/10),n=50+i%10*90,t=50+r*50,e=o.addNode({x:n,y:t,width:60,height:30,attrs:{label:{text:`Node ${i+1}`,fontSize:12,fill:`#0958D9`},body:{fill:i%2==0?`#E6F4FF`:`#FFFFFF`,stroke:`#1677ff`,strokeWidth:1,rx:4,ry:4}}});s.push(e)}for(let i=0;i<120;i++){if(i%10<9){let r=i+1;r<s.length&&o.addEdge({source:s[i],target:s[r],attrs:{line:{stroke:`#91d5ff`,strokeWidth:1}}})}let r=i+10;r<s.length&&o.addEdge({source:s[i],target:s[r],attrs:{line:{stroke:`#91d5ff`,strokeWidth:1}}})}(0,e.default)(`
.selection-drag .x6-widget-selection-rubberband {
  background-color: rgba(22, 119, 255, 0.12);
  border: 1.5px solid #1677ff;
  opacity: 1;
}
.selection-drag .x6-widget-selection-inner {
  border: 2px solid #1677ff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06);
}
.selection-drag .x6-widget-selection-box {
  border: 2px dashed #1677ff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06);
}
.selection-drag .x6-node-selected rect {
  stroke: #1677ff;
  stroke-width: 1.8px;
}
.selection-drag .x6-edge:hover path:nth-child(2){
  stroke: #1677ff;
}
.selection-drag .x6-edge-selected path:nth-child(2){
  stroke: #1677ff !important;
  stroke-width: 1.8px !important;
}
`);