import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{E as o,c,f as s,g,i,l,n,r,t}from"./src.BnH3frfM.js";import{t as u}from"./insert-css.Doh5FHhz.js";var d=e(u());{let e=document.getElementById(`container`),o=document.createElement(`div`);o.id=`stencil`;let c=document.createElement(`div`);c.id=`graph-container`,e.appendChild(o),e.appendChild(c),(0,d.default)(`
    #container {
      display: flex;
      border: 1px solid #dfe3e8;
    }
    #stencil {
      width: 180px;
      height: 100%;
      position: relative;
      border-right: 1px solid #dfe3e8;
    }
    #graph-container {
      width: calc(100% - 180px);
      height: 100%;
    }
    .x6-widget-stencil  {
      background-color: #fff;
    }
    .x6-widget-stencil-title {
      background-color: #fff;
    }
    .x6-widget-stencil-group-title {
      background-color: #fff !important;
    }
    .x6-widget-transform {
      margin: -1px 0 0 -1px;
      padding: 0px;
      border: 1px solid #239edd;
    }
    .x6-widget-transform > div {
      border: 1px solid #239edd;
    }
    .x6-widget-transform > div:hover {
      background-color: #3dafe4;
    }
    .x6-widget-transform-active-handle {
      background-color: #3dafe4;
    }
    .x6-widget-transform-resize {
      border-radius: 0;
    }
    .x6-widget-selection-inner {
      border: 1px solid #239edd;
    }
    .x6-widget-selection-box {
      opacity: 0;
    }
  `)}var f=new g({container:document.getElementById(`graph-container`),grid:!0,mousewheel:{enabled:!0,zoomAtMousePosition:!0,modifiers:`ctrl`,minScale:.5,maxScale:3},connecting:{router:`manhattan`,connector:{name:`rounded`,args:{radius:8}},anchor:`center`,connectionPoint:`anchor`,allowBlank:!1,snap:{radius:20},createEdge(){return new o({attrs:{line:{stroke:`#A2B1C3`,strokeWidth:2,targetMarker:{name:`block`,width:12,height:8}}},zIndex:0})},validateConnection({targetMagnet:e}){return!!e}},highlighting:{magnetAdsorbed:{name:`stroke`,args:{attrs:{fill:`#5F95FF`,stroke:`#5F95FF`}}}}});f.use(new t({resizing:!0,rotating:!0})).use(new i({rubberband:!0,showNodeSelectionBox:!0})).use(new r).use(new c).use(new s).use(new l);var p=new n({title:`流程图`,target:f,stencilGraphWidth:200,stencilGraphHeight:180,stencilGraphOptions:{panning:!0},collapsable:!0,groups:[{title:`基础流程图`,name:`group1`},{title:`系统设计图`,name:`group2`,graphHeight:250,layoutOptions:{rowHeight:70}}],layoutOptions:{columns:2,columnWidth:80,rowHeight:55}});(function(e){let o,c=e[0],s=1;for(;s<e.length;){let g=e[s],i=e[s+1];if(s+=2,(g===`optionalAccess`||g===`optionalCall`)&&c==null)return;g===`access`||g===`optionalAccess`?(o=c,c=i(c)):(g===`call`||g===`optionalCall`)&&(c=i((...e)=>c.call(o,...e)),o=void 0)}return c})([document,`access`,e=>e.getElementById,`call`,e=>e(`stencil`),`optionalAccess`,e=>e.appendChild,`call`,e=>e(p.container)]),f.bindKey([`meta+c`,`ctrl+c`],()=>{let e=f.getSelectedCells();return e.length&&f.copy(e),!1}),f.bindKey([`meta+x`,`ctrl+x`],()=>{let e=f.getSelectedCells();return e.length&&f.cut(e),!1}),f.bindKey([`meta+v`,`ctrl+v`],()=>{if(!f.isClipboardEmpty()){let e=f.paste({offset:32});f.cleanSelection(),f.select(e)}return!1}),f.bindKey([`meta+z`,`ctrl+z`],()=>(f.canUndo()&&f.undo(),!1)),f.bindKey([`meta+shift+z`,`ctrl+shift+z`],()=>(f.canRedo()&&f.redo(),!1)),f.bindKey([`meta+a`,`ctrl+a`],()=>{let e=f.getNodes();e&&f.select(e)}),f.bindKey(`backspace`,()=>{let e=f.getSelectedCells();e.length&&f.removeCells(e)}),f.bindKey([`ctrl+1`,`meta+1`],()=>{f.zoom()<1.5&&f.zoom(.1)}),f.bindKey([`ctrl+2`,`meta+2`],()=>{f.zoom()>.5&&f.zoom(-.1)});var m=(e,o)=>{for(let c=0,s=e.length;c<s;c+=1)e[c].style.visibility=o?`visible`:`hidden`};f.on(`node:mouseenter`,()=>{m(document.getElementById(`graph-container`).querySelectorAll(`.x6-port-body`),!0)}),f.on(`node:mouseleave`,()=>{m(document.getElementById(`graph-container`).querySelectorAll(`.x6-port-body`),!1)});var h={groups:{top:{position:`top`,attrs:{circle:{r:4,magnet:!0,stroke:`#5F95FF`,strokeWidth:1,fill:`#fff`,style:{visibility:`hidden`}}}},right:{position:`right`,attrs:{circle:{r:4,magnet:!0,stroke:`#5F95FF`,strokeWidth:1,fill:`#fff`,style:{visibility:`hidden`}}}},bottom:{position:`bottom`,attrs:{circle:{r:4,magnet:!0,stroke:`#5F95FF`,strokeWidth:1,fill:`#fff`,style:{visibility:`hidden`}}}},left:{position:`left`,attrs:{circle:{r:4,magnet:!0,stroke:`#5F95FF`,strokeWidth:1,fill:`#fff`,style:{visibility:`hidden`}}}}},items:[{group:`top`},{group:`right`},{group:`bottom`},{group:`left`}]};g.registerNode(`custom-rect`,{inherit:`rect`,width:66,height:36,attrs:{body:{strokeWidth:1,stroke:`#5F95FF`,fill:`#EFF4FF`},text:{fontSize:12,fill:`#262626`}},ports:{...h}},!0),g.registerNode(`custom-polygon`,{inherit:`polygon`,width:66,height:36,attrs:{body:{strokeWidth:1,stroke:`#5F95FF`,fill:`#EFF4FF`},text:{fontSize:12,fill:`#262626`}},ports:{...h,items:[{group:`top`},{group:`bottom`}]}},!0),g.registerNode(`custom-circle`,{inherit:`circle`,width:45,height:45,attrs:{body:{strokeWidth:1,stroke:`#5F95FF`,fill:`#EFF4FF`},text:{fontSize:12,fill:`#262626`}},ports:{...h}},!0),g.registerNode(`custom-image`,{inherit:`rect`,width:52,height:52,markup:[{tagName:`rect`,selector:`body`},{tagName:`image`},{tagName:`text`,selector:`label`}],attrs:{body:{stroke:`#5F95FF`,fill:`#5F95FF`},image:{width:26,height:26,refX:13,refY:16},label:{refX:3,refY:2,textAnchor:`left`,textVerticalAnchor:`top`,fontSize:12,fill:`#fff`}},ports:{...h}},!0);var a=f.createNode({shape:`custom-rect`,label:`开始`,attrs:{body:{rx:20,ry:26}}}),_=f.createNode({shape:`custom-rect`,label:`过程`}),v=f.createNode({shape:`custom-rect`,attrs:{body:{rx:6,ry:6}},label:`可选过程`}),y=f.createNode({shape:`custom-polygon`,attrs:{body:{refPoints:`0,10 10,0 20,10 10,20`}},label:`决策`}),b=f.createNode({shape:`custom-polygon`,attrs:{body:{refPoints:`10,0 40,0 30,20 0,20`}},label:`数据`}),x=f.createNode({shape:`custom-circle`,label:`连接`});p.load([a,_,v,y,b,x],`group1`);var S=[{label:`Client`,image:`https://gw.alipayobjects.com/zos/bmw-prod/687b6cb9-4b97-42a6-96d0-34b3099133ac.svg`},{label:`Http`,image:`https://gw.alipayobjects.com/zos/bmw-prod/dc1ced06-417d-466f-927b-b4a4d3265791.svg`},{label:`Api`,image:`https://gw.alipayobjects.com/zos/bmw-prod/c55d7ae1-8d20-4585-bd8f-ca23653a4489.svg`},{label:`Sql`,image:`https://gw.alipayobjects.com/zos/bmw-prod/6eb71764-18ed-4149-b868-53ad1542c405.svg`},{label:`Clound`,image:`https://gw.alipayobjects.com/zos/bmw-prod/c36fe7cb-dc24-4854-aeb5-88d8dc36d52e.svg`},{label:`Mq`,image:`https://gw.alipayobjects.com/zos/bmw-prod/2010ac9f-40e7-49d4-8c4a-4fcf2f83033b.svg`}].map(e=>f.createNode({shape:`custom-image`,label:e.label,attrs:{image:{"xlink:href":e.image}}}));p.load(S,`group2`);