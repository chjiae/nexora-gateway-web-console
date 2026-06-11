import{K as ze,y as T,r as _,z as Ge,d as ge,D as ut,i as c,V as vt,R as io,ab as Ze,bn as ao,aE as so,aB as ct,b7 as co,F as te,aJ as Le,bo as nt,aq as Ie,aH as kt,n as L,A as B,C as se,N as zt,q as Ae,t as Ce,x as He,bp as uo,aa as Y,I as Pe,aQ as It,p as Z,G as ke,aP as Ot,a0 as Xe,aG as ho,S as fo,a7 as vo,a1 as ht,bq as go,as as Tt,al as Fe,k as bo,br as po,af as j,ag as mo,E as ve,bs as gt,m as Co,bt as yo,L as wo,P as xo,bu as So,bb as Ro,bf as ko,bv as bt,ap as zo,bw as Io,bx as Oo,by as To,bz as Po}from"./index-CNKoLl3Y.js";import{e as Fo,f as lt,i as ft,h as Ne,g as Mo,j as _o,V as pt,N as Bo,B as $o,b as Eo,d as Lo,a as dt,u as No,c as Ao}from"./Popover-P2OvhyUE.js";import{u as Pt,a as Ho}from"./Suffix-BHTDfAS4.js";import{F as Do}from"./Checkmark-N_VeJHPt.js";import{b as Vo}from"./next-frame-once-C5Ksf8W7.js";import{u as mt}from"./get--L176CxE.js";function Ct(e){return e&-e}class Ft{constructor(o,n){this.l=o,this.min=n;const l=new Array(o+1);for(let r=0;r<o+1;++r)l[r]=0;this.ft=l}add(o,n){if(n===0)return;const{l,ft:r}=this;for(o+=1;o<=l;)r[o]+=n,o+=Ct(o)}get(o){return this.sum(o+1)-this.sum(o)}sum(o){if(o===void 0&&(o=this.l),o<=0)return 0;const{ft:n,min:l,l:r}=this;if(o>r)throw new Error("[FinweckTree.sum]: `i` is larger than length.");let d=o*l;for(;o>0;)d+=n[o],o-=Ct(o);return d}getBound(o){let n=0,l=this.l;for(;l>n;){const r=Math.floor((n+l)/2),d=this.sum(r);if(d>o){l=r;continue}else if(d<o){if(n===r)return this.sum(n+1)<=o?n+1:r;n=r}else return r}return n}}let qe;function Wo(){return typeof document>"u"?!1:(qe===void 0&&("matchMedia"in window?qe=window.matchMedia("(pointer:coarse)").matches:qe=!1),qe)}let rt;function yt(){return typeof document>"u"?1:(rt===void 0&&(rt="chrome"in window?window.devicePixelRatio:1),rt)}const Mt="VVirtualListXScroll";function jo({columnsRef:e,renderColRef:o,renderItemWithColsRef:n}){const l=_(0),r=_(0),d=T(()=>{const p=e.value;if(p.length===0)return null;const w=new Ft(p.length,0);return p.forEach((m,P)=>{w.add(P,m.width)}),w}),h=ze(()=>{const p=d.value;return p!==null?Math.max(p.getBound(r.value)-1,0):0}),i=p=>{const w=d.value;return w!==null?w.sum(p):0},b=ze(()=>{const p=d.value;return p!==null?Math.min(p.getBound(r.value+l.value)+1,e.value.length-1):0});return Ge(Mt,{startIndexRef:h,endIndexRef:b,columnsRef:e,renderColRef:o,renderItemWithColsRef:n,getLeft:i}),{listWidthRef:l,scrollLeftRef:r}}const wt=ge({name:"VirtualListRow",props:{index:{type:Number,required:!0},item:{type:Object,required:!0}},setup(){const{startIndexRef:e,endIndexRef:o,columnsRef:n,getLeft:l,renderColRef:r,renderItemWithColsRef:d}=ut(Mt);return{startIndex:e,endIndex:o,columns:n,renderCol:r,renderItemWithCols:d,getLeft:l}},render(){const{startIndex:e,endIndex:o,columns:n,renderCol:l,renderItemWithCols:r,getLeft:d,item:h}=this;if(r!=null)return r({itemIndex:this.index,startColIndex:e,endColIndex:o,allColumns:n,item:h,getLeft:d});if(l!=null){const i=[];for(let b=e;b<=o;++b){const p=n[b];i.push(l({column:p,left:d(b),item:h}))}return i}return null}}),Ko=lt(".v-vl",{maxHeight:"inherit",height:"100%",overflow:"auto",minWidth:"1px"},[lt("&:not(.v-vl--show-scrollbar)",{scrollbarWidth:"none"},[lt("&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb",{width:0,height:0,display:"none"})])]),Uo=ge({name:"VirtualList",inheritAttrs:!1,props:{showScrollbar:{type:Boolean,default:!0},columns:{type:Array,default:()=>[]},renderCol:Function,renderItemWithCols:Function,items:{type:Array,default:()=>[]},itemSize:{type:Number,required:!0},itemResizable:Boolean,itemsStyle:[String,Object],visibleItemsTag:{type:[String,Object],default:"div"},visibleItemsProps:Object,ignoreItemResize:Boolean,onScroll:Function,onWheel:Function,onResize:Function,defaultScrollKey:[Number,String],defaultScrollIndex:Number,keyField:{type:String,default:"key"},paddingTop:{type:[Number,String],default:0},paddingBottom:{type:[Number,String],default:0}},setup(e){const o=co();Ko.mount({id:"vueuc/virtual-list",head:!0,anchorMetaName:Fo,ssr:o}),Ze(()=>{const{defaultScrollIndex:u,defaultScrollKey:x}=e;u!=null?I({index:u}):x!=null&&I({key:x})});let n=!1,l=!1;ao(()=>{if(n=!1,!l){l=!0;return}I({top:z.value,left:h.value})}),so(()=>{n=!0,l||(l=!0)});const r=ze(()=>{if(e.renderCol==null&&e.renderItemWithCols==null||e.columns.length===0)return;let u=0;return e.columns.forEach(x=>{u+=x.width}),u}),d=T(()=>{const u=new Map,{keyField:x}=e;return e.items.forEach((E,N)=>{u.set(E[x],N)}),u}),{scrollLeftRef:h,listWidthRef:i}=jo({columnsRef:te(e,"columns"),renderColRef:te(e,"renderCol"),renderItemWithColsRef:te(e,"renderItemWithCols")}),b=_(null),p=_(void 0),w=new Map,m=T(()=>{const{items:u,itemSize:x,keyField:E}=e,N=new Ft(u.length,x);return u.forEach((D,q)=>{const A=D[E],K=w.get(A);K!==void 0&&N.add(q,K)}),N}),P=_(0),z=_(0),C=ze(()=>Math.max(m.value.getBound(z.value-ct(e.paddingTop))-1,0)),y=T(()=>{const{value:u}=p;if(u===void 0)return[];const{items:x,itemSize:E}=e,N=C.value,D=Math.min(N+Math.ceil(u/E+1),x.length-1),q=[];for(let A=N;A<=D;++A)q.push(x[A]);return q}),I=(u,x)=>{if(typeof u=="number"){X(u,x,"auto");return}const{left:E,top:N,index:D,key:q,position:A,behavior:K,debounce:U=!0}=u;if(E!==void 0||N!==void 0)X(E,N,K);else if(D!==void 0)V(D,K,U);else if(q!==void 0){const re=d.value.get(q);re!==void 0&&V(re,K,U)}else A==="bottom"?X(0,Number.MAX_SAFE_INTEGER,K):A==="top"&&X(0,0,K)};let k,R=null;function V(u,x,E){const{value:N}=m,D=N.sum(u)+ct(e.paddingTop);if(!E)b.value.scrollTo({left:0,top:D,behavior:x});else{k=u,R!==null&&window.clearTimeout(R),R=window.setTimeout(()=>{k=void 0,R=null},16);const{scrollTop:q,offsetHeight:A}=b.value;if(D>q){const K=N.get(u);D+K<=q+A||b.value.scrollTo({left:0,top:D+K-A,behavior:x})}else b.value.scrollTo({left:0,top:D,behavior:x})}}function X(u,x,E){b.value.scrollTo({left:u,top:x,behavior:E})}function W(u,x){var E,N,D;if(n||e.ignoreItemResize||oe(x.target))return;const{value:q}=m,A=d.value.get(u),K=q.get(A),U=(D=(N=(E=x.borderBoxSize)===null||E===void 0?void 0:E[0])===null||N===void 0?void 0:N.blockSize)!==null&&D!==void 0?D:x.contentRect.height;if(U===K)return;U-e.itemSize===0?w.delete(u):w.set(u,U-e.itemSize);const ie=U-K;if(ie===0)return;q.add(A,ie);const a=b.value;if(a!=null){if(k===void 0){const v=q.sum(A);a.scrollTop>v&&a.scrollBy(0,ie)}else if(A<k)a.scrollBy(0,ie);else if(A===k){const v=q.sum(A);U+v>a.scrollTop+a.offsetHeight&&a.scrollBy(0,ie)}J()}P.value++}const H=!Wo();let ne=!1;function le(u){var x;(x=e.onScroll)===null||x===void 0||x.call(e,u),(!H||!ne)&&J()}function ce(u){var x;if((x=e.onWheel)===null||x===void 0||x.call(e,u),H){const E=b.value;if(E!=null){if(u.deltaX===0&&(E.scrollTop===0&&u.deltaY<=0||E.scrollTop+E.offsetHeight>=E.scrollHeight&&u.deltaY>=0))return;u.preventDefault(),E.scrollTop+=u.deltaY/yt(),E.scrollLeft+=u.deltaX/yt(),J(),ne=!0,Vo(()=>{ne=!1})}}}function de(u){if(n||oe(u.target))return;if(e.renderCol==null&&e.renderItemWithCols==null){if(u.contentRect.height===p.value)return}else if(u.contentRect.height===p.value&&u.contentRect.width===i.value)return;p.value=u.contentRect.height,i.value=u.contentRect.width;const{onResize:x}=e;x!==void 0&&x(u)}function J(){const{value:u}=b;u!=null&&(z.value=u.scrollTop,h.value=u.scrollLeft)}function oe(u){let x=u;for(;x!==null;){if(x.style.display==="none")return!0;x=x.parentElement}return!1}return{listHeight:p,listStyle:{overflow:"auto"},keyToIndex:d,itemsStyle:T(()=>{const{itemResizable:u}=e,x=Le(m.value.sum());return P.value,[e.itemsStyle,{boxSizing:"content-box",width:Le(r.value),height:u?"":x,minHeight:u?x:"",paddingTop:Le(e.paddingTop),paddingBottom:Le(e.paddingBottom)}]}),visibleItemsStyle:T(()=>(P.value,{transform:`translateY(${Le(m.value.sum(C.value))})`})),viewportItems:y,listElRef:b,itemsElRef:_(null),scrollTo:I,handleListResize:de,handleListScroll:le,handleListWheel:ce,handleItemResize:W}},render(){const{itemResizable:e,keyField:o,keyToIndex:n,visibleItemsTag:l}=this;return c(vt,{onResize:this.handleListResize},{default:()=>{var r,d;return c("div",io(this.$attrs,{class:["v-vl",this.showScrollbar&&"v-vl--show-scrollbar"],onScroll:this.handleListScroll,onWheel:this.handleListWheel,ref:"listElRef"}),[this.items.length!==0?c("div",{ref:"itemsElRef",class:"v-vl-items",style:this.itemsStyle},[c(l,Object.assign({class:"v-vl-visible-items",style:this.visibleItemsStyle},this.visibleItemsProps),{default:()=>{const{renderCol:h,renderItemWithCols:i}=this;return this.viewportItems.map(b=>{const p=b[o],w=n.get(p),m=h!=null?c(wt,{index:w,item:b}):void 0,P=i!=null?c(wt,{index:w,item:b}):void 0,z=this.$slots.default({item:b,renderedCols:m,renderedItemWithCols:P,index:w})[0];return e?c(vt,{key:p,onResize:C=>this.handleItemResize(p,C)},{default:()=>z}):(z.key=p,z)})}})]):(d=(r=this.$slots).empty)===null||d===void 0?void 0:d.call(r)])}})}});function _t(e,o){o&&(Ze(()=>{const{value:n}=e;n&&nt.registerHandler(n,o)}),Ie(e,(n,l)=>{l&&nt.unregisterHandler(l)},{deep:!1}),kt(()=>{const{value:n}=e;n&&nt.unregisterHandler(n)}))}function xt(e){switch(typeof e){case"string":return e||void 0;case"number":return String(e);default:return}}function it(e){const o=e.filter(n=>n!==void 0);if(o.length!==0)return o.length===1?o[0]:n=>{e.forEach(l=>{l&&l(n)})}}const qo=ge({name:"Empty",render(){return c("svg",{viewBox:"0 0 28 28",fill:"none",xmlns:"http://www.w3.org/2000/svg"},c("path",{d:"M26 7.5C26 11.0899 23.0899 14 19.5 14C15.9101 14 13 11.0899 13 7.5C13 3.91015 15.9101 1 19.5 1C23.0899 1 26 3.91015 26 7.5ZM16.8536 4.14645C16.6583 3.95118 16.3417 3.95118 16.1464 4.14645C15.9512 4.34171 15.9512 4.65829 16.1464 4.85355L18.7929 7.5L16.1464 10.1464C15.9512 10.3417 15.9512 10.6583 16.1464 10.8536C16.3417 11.0488 16.6583 11.0488 16.8536 10.8536L19.5 8.20711L22.1464 10.8536C22.3417 11.0488 22.6583 11.0488 22.8536 10.8536C23.0488 10.6583 23.0488 10.3417 22.8536 10.1464L20.2071 7.5L22.8536 4.85355C23.0488 4.65829 23.0488 4.34171 22.8536 4.14645C22.6583 3.95118 22.3417 3.95118 22.1464 4.14645L19.5 6.79289L16.8536 4.14645Z",fill:"currentColor"}),c("path",{d:"M25 22.75V12.5991C24.5572 13.0765 24.053 13.4961 23.5 13.8454V16H17.5L17.3982 16.0068C17.0322 16.0565 16.75 16.3703 16.75 16.75C16.75 18.2688 15.5188 19.5 14 19.5C12.4812 19.5 11.25 18.2688 11.25 16.75L11.2432 16.6482C11.1935 16.2822 10.8797 16 10.5 16H4.5V7.25C4.5 6.2835 5.2835 5.5 6.25 5.5H12.2696C12.4146 4.97463 12.6153 4.47237 12.865 4H6.25C4.45507 4 3 5.45507 3 7.25V22.75C3 24.5449 4.45507 26 6.25 26H21.75C23.5449 26 25 24.5449 25 22.75ZM4.5 22.75V17.5H9.81597L9.85751 17.7041C10.2905 19.5919 11.9808 21 14 21L14.215 20.9947C16.2095 20.8953 17.842 19.4209 18.184 17.5H23.5V22.75C23.5 23.7165 22.7165 24.5 21.75 24.5H6.25C5.2835 24.5 4.5 23.7165 4.5 22.75Z",fill:"currentColor"}))}}),Go=ge({props:{onFocus:Function,onBlur:Function},setup(e){return()=>c("div",{style:"width: 0; height: 0",tabindex:0,onFocus:e.onFocus,onBlur:e.onBlur})}}),Xo=L("empty",`
 display: flex;
 flex-direction: column;
 align-items: center;
 font-size: var(--n-font-size);
`,[B("icon",`
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 line-height: var(--n-icon-size);
 color: var(--n-icon-color);
 transition:
 color .3s var(--n-bezier);
 `,[se("+",[B("description",`
 margin-top: 8px;
 `)])]),B("description",`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),B("extra",`
 text-align: center;
 transition: color .3s var(--n-bezier);
 margin-top: 12px;
 color: var(--n-extra-text-color);
 `)]),Yo=Object.assign(Object.assign({},Ce.props),{description:String,showDescription:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0},size:{type:String,default:"medium"},renderIcon:Function}),Zo=ge({name:"Empty",props:Yo,slots:Object,setup(e){const{mergedClsPrefixRef:o,inlineThemeDisabled:n,mergedComponentPropsRef:l}=Ae(e),r=Ce("Empty","-empty",Xo,uo,e,o),{localeRef:d}=Pt("Empty"),h=T(()=>{var w,m,P;return(w=e.description)!==null&&w!==void 0?w:(P=(m=l==null?void 0:l.value)===null||m===void 0?void 0:m.Empty)===null||P===void 0?void 0:P.description}),i=T(()=>{var w,m;return((m=(w=l==null?void 0:l.value)===null||w===void 0?void 0:w.Empty)===null||m===void 0?void 0:m.renderIcon)||(()=>c(qo,null))}),b=T(()=>{const{size:w}=e,{common:{cubicBezierEaseInOut:m},self:{[Y("iconSize",w)]:P,[Y("fontSize",w)]:z,textColor:C,iconColor:y,extraTextColor:I}}=r.value;return{"--n-icon-size":P,"--n-font-size":z,"--n-bezier":m,"--n-text-color":C,"--n-icon-color":y,"--n-extra-text-color":I}}),p=n?He("empty",T(()=>{let w="";const{size:m}=e;return w+=m[0],w}),b,e):void 0;return{mergedClsPrefix:o,mergedRenderIcon:i,localizedDescription:T(()=>h.value||d.value.description),cssVars:n?void 0:b,themeClass:p==null?void 0:p.themeClass,onRender:p==null?void 0:p.onRender}},render(){const{$slots:e,mergedClsPrefix:o,onRender:n}=this;return n==null||n(),c("div",{class:[`${o}-empty`,this.themeClass],style:this.cssVars},this.showIcon?c("div",{class:`${o}-empty__icon`},e.icon?e.icon():c(zt,{clsPrefix:o},{default:this.mergedRenderIcon})):null,this.showDescription?c("div",{class:`${o}-empty__description`},e.default?e.default():this.localizedDescription):null,e.extra?c("div",{class:`${o}-empty__extra`},e.extra()):null)}}),St=ge({name:"NBaseSelectGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{renderLabelRef:e,renderOptionRef:o,labelFieldRef:n,nodePropsRef:l}=ut(ft);return{labelField:n,nodeProps:l,renderLabel:e,renderOption:o}},render(){const{clsPrefix:e,renderLabel:o,renderOption:n,nodeProps:l,tmNode:{rawNode:r}}=this,d=l==null?void 0:l(r),h=o?o(r,!1):Pe(r[this.labelField],r,!1),i=c("div",Object.assign({},d,{class:[`${e}-base-select-group-header`,d==null?void 0:d.class]}),h);return r.render?r.render({node:i,option:r}):n?n({node:i,option:r,selected:!1}):i}});function Jo(e,o){return c(It,{name:"fade-in-scale-up-transition"},{default:()=>e?c(zt,{clsPrefix:o,class:`${o}-base-select-option__check`},{default:()=>c(Do)}):null})}const Rt=ge({name:"NBaseSelectOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){const{valueRef:o,pendingTmNodeRef:n,multipleRef:l,valueSetRef:r,renderLabelRef:d,renderOptionRef:h,labelFieldRef:i,valueFieldRef:b,showCheckmarkRef:p,nodePropsRef:w,handleOptionClick:m,handleOptionMouseEnter:P}=ut(ft),z=ze(()=>{const{value:k}=n;return k?e.tmNode.key===k.key:!1});function C(k){const{tmNode:R}=e;R.disabled||m(k,R)}function y(k){const{tmNode:R}=e;R.disabled||P(k,R)}function I(k){const{tmNode:R}=e,{value:V}=z;R.disabled||V||P(k,R)}return{multiple:l,isGrouped:ze(()=>{const{tmNode:k}=e,{parent:R}=k;return R&&R.rawNode.type==="group"}),showCheckmark:p,nodeProps:w,isPending:z,isSelected:ze(()=>{const{value:k}=o,{value:R}=l;if(k===null)return!1;const V=e.tmNode.rawNode[b.value];if(R){const{value:X}=r;return X.has(V)}else return k===V}),labelField:i,renderLabel:d,renderOption:h,handleMouseMove:I,handleMouseEnter:y,handleClick:C}},render(){const{clsPrefix:e,tmNode:{rawNode:o},isSelected:n,isPending:l,isGrouped:r,showCheckmark:d,nodeProps:h,renderOption:i,renderLabel:b,handleClick:p,handleMouseEnter:w,handleMouseMove:m}=this,P=Jo(n,e),z=b?[b(o,n),d&&P]:[Pe(o[this.labelField],o,n),d&&P],C=h==null?void 0:h(o),y=c("div",Object.assign({},C,{class:[`${e}-base-select-option`,o.class,C==null?void 0:C.class,{[`${e}-base-select-option--disabled`]:o.disabled,[`${e}-base-select-option--selected`]:n,[`${e}-base-select-option--grouped`]:r,[`${e}-base-select-option--pending`]:l,[`${e}-base-select-option--show-checkmark`]:d}],style:[(C==null?void 0:C.style)||"",o.style||""],onClick:it([p,C==null?void 0:C.onClick]),onMouseenter:it([w,C==null?void 0:C.onMouseenter]),onMousemove:it([m,C==null?void 0:C.onMousemove])}),c("div",{class:`${e}-base-select-option__content`},z));return o.render?o.render({node:y,option:o,selected:n}):i?i({node:y,option:o,selected:n}):y}}),Qo=L("base-select-menu",`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[L("scrollbar",`
 max-height: var(--n-height);
 `),L("virtual-list",`
 max-height: var(--n-height);
 `),L("base-select-option",`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[B("content",`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),L("base-select-group-header",`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),L("base-select-menu-option-wrapper",`
 position: relative;
 width: 100%;
 `),B("loading, empty",`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),B("loading",`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),B("header",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),B("action",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),L("base-select-group-header",`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),L("base-select-option",`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[Z("show-checkmark",`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),se("&::before",`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),se("&:active",`
 color: var(--n-option-text-color-pressed);
 `),Z("grouped",`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),Z("pending",[se("&::before",`
 background-color: var(--n-option-color-pending);
 `)]),Z("selected",`
 color: var(--n-option-text-color-active);
 `,[se("&::before",`
 background-color: var(--n-option-color-active);
 `),Z("pending",[se("&::before",`
 background-color: var(--n-option-color-active-pending);
 `)])]),Z("disabled",`
 cursor: not-allowed;
 `,[ke("selected",`
 color: var(--n-option-text-color-disabled);
 `),Z("selected",`
 opacity: var(--n-option-opacity-disabled);
 `)]),B("check",`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[Ot({enterScale:"0.5"})])])]),en=ge({name:"InternalSelectMenu",props:Object.assign(Object.assign({},Ce.props),{clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:"medium"},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,scrollbarProps:Object,onToggle:Function}),setup(e){const{mergedClsPrefixRef:o,mergedRtlRef:n,mergedComponentPropsRef:l}=Ae(e),r=ht("InternalSelectMenu",n,o),d=Ce("InternalSelectMenu","-internal-select-menu",Qo,go,e,te(e,"clsPrefix")),h=_(null),i=_(null),b=_(null),p=T(()=>e.treeMate.getFlattenedNodes()),w=T(()=>Mo(p.value)),m=_(null);function P(){const{treeMate:a}=e;let v=null;const{value:G}=e;G===null?v=a.getFirstAvailableNode():(e.multiple?v=a.getNode((G||[])[(G||[]).length-1]):v=a.getNode(G),(!v||v.disabled)&&(v=a.getFirstAvailableNode())),N(v||null)}function z(){const{value:a}=m;a&&!e.treeMate.getNode(a.key)&&(m.value=null)}let C;Ie(()=>e.show,a=>{a?C=Ie(()=>e.treeMate,()=>{e.resetMenuOnOptionsChange?(e.autoPending?P():z(),Tt(D)):z()},{immediate:!0}):C==null||C()},{immediate:!0}),kt(()=>{C==null||C()});const y=T(()=>ct(d.value.self[Y("optionHeight",e.size)])),I=T(()=>Fe(d.value.self[Y("padding",e.size)])),k=T(()=>e.multiple&&Array.isArray(e.value)?new Set(e.value):new Set),R=T(()=>{const a=p.value;return a&&a.length===0}),V=T(()=>{var a,v;return(v=(a=l==null?void 0:l.value)===null||a===void 0?void 0:a.Select)===null||v===void 0?void 0:v.renderEmpty});function X(a){const{onToggle:v}=e;v&&v(a)}function W(a){const{onScroll:v}=e;v&&v(a)}function H(a){var v;(v=b.value)===null||v===void 0||v.sync(),W(a)}function ne(){var a;(a=b.value)===null||a===void 0||a.sync()}function le(){const{value:a}=m;return a||null}function ce(a,v){v.disabled||N(v,!1)}function de(a,v){v.disabled||X(v)}function J(a){var v;Ne(a,"action")||(v=e.onKeyup)===null||v===void 0||v.call(e,a)}function oe(a){var v;Ne(a,"action")||(v=e.onKeydown)===null||v===void 0||v.call(e,a)}function u(a){var v;(v=e.onMousedown)===null||v===void 0||v.call(e,a),!e.focusable&&a.preventDefault()}function x(){const{value:a}=m;a&&N(a.getNext({loop:!0}),!0)}function E(){const{value:a}=m;a&&N(a.getPrev({loop:!0}),!0)}function N(a,v=!1){m.value=a,v&&D()}function D(){var a,v;const G=m.value;if(!G)return;const ue=w.value(G.key);ue!==null&&(e.virtualScroll?(a=i.value)===null||a===void 0||a.scrollTo({index:ue}):(v=b.value)===null||v===void 0||v.scrollTo({index:ue,elSize:y.value}))}function q(a){var v,G;!((v=h.value)===null||v===void 0)&&v.contains(a.target)&&((G=e.onFocus)===null||G===void 0||G.call(e,a))}function A(a){var v,G;!((v=h.value)===null||v===void 0)&&v.contains(a.relatedTarget)||(G=e.onBlur)===null||G===void 0||G.call(e,a)}Ge(ft,{handleOptionMouseEnter:ce,handleOptionClick:de,valueSetRef:k,pendingTmNodeRef:m,nodePropsRef:te(e,"nodeProps"),showCheckmarkRef:te(e,"showCheckmark"),multipleRef:te(e,"multiple"),valueRef:te(e,"value"),renderLabelRef:te(e,"renderLabel"),renderOptionRef:te(e,"renderOption"),labelFieldRef:te(e,"labelField"),valueFieldRef:te(e,"valueField")}),Ge(_o,h),Ze(()=>{const{value:a}=b;a&&a.sync()});const K=T(()=>{const{size:a}=e,{common:{cubicBezierEaseInOut:v},self:{height:G,borderRadius:ue,color:ye,groupHeaderTextColor:he,actionDividerColor:ae,optionTextColorPressed:we,optionTextColor:be,optionTextColorDisabled:pe,optionTextColorActive:Me,optionOpacityDisabled:_e,optionCheckColor:Se,actionTextColor:Re,optionColorPending:Be,optionColorActive:$e,loadingColor:Ee,loadingSize:Oe,optionColorActivePending:Te,[Y("optionFontSize",a)]:fe,[Y("optionHeight",a)]:s,[Y("optionPadding",a)]:g}}=d.value;return{"--n-height":G,"--n-action-divider-color":ae,"--n-action-text-color":Re,"--n-bezier":v,"--n-border-radius":ue,"--n-color":ye,"--n-option-font-size":fe,"--n-group-header-text-color":he,"--n-option-check-color":Se,"--n-option-color-pending":Be,"--n-option-color-active":$e,"--n-option-color-active-pending":Te,"--n-option-height":s,"--n-option-opacity-disabled":_e,"--n-option-text-color":be,"--n-option-text-color-active":Me,"--n-option-text-color-disabled":pe,"--n-option-text-color-pressed":we,"--n-option-padding":g,"--n-option-padding-left":Fe(g,"left"),"--n-option-padding-right":Fe(g,"right"),"--n-loading-color":Ee,"--n-loading-size":Oe}}),{inlineThemeDisabled:U}=e,re=U?He("internal-select-menu",T(()=>e.size[0]),K,e):void 0,ie={selfRef:h,next:x,prev:E,getPendingTmNode:le};return _t(h,e.onResize),Object.assign({mergedTheme:d,mergedClsPrefix:o,rtlEnabled:r,virtualListRef:i,scrollbarRef:b,itemSize:y,padding:I,flattenedNodes:p,empty:R,mergedRenderEmpty:V,virtualListContainer(){const{value:a}=i;return a==null?void 0:a.listElRef},virtualListContent(){const{value:a}=i;return a==null?void 0:a.itemsElRef},doScroll:W,handleFocusin:q,handleFocusout:A,handleKeyUp:J,handleKeyDown:oe,handleMouseDown:u,handleVirtualListResize:ne,handleVirtualListScroll:H,cssVars:U?void 0:K,themeClass:re==null?void 0:re.themeClass,onRender:re==null?void 0:re.onRender},ie)},render(){const{$slots:e,virtualScroll:o,clsPrefix:n,mergedTheme:l,themeClass:r,onRender:d}=this;return d==null||d(),c("div",{ref:"selfRef",tabindex:this.focusable?0:-1,class:[`${n}-base-select-menu`,`${n}-base-select-menu--${this.size}-size`,this.rtlEnabled&&`${n}-base-select-menu--rtl`,r,this.multiple&&`${n}-base-select-menu--multiple`],style:this.cssVars,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},Xe(e.header,h=>h&&c("div",{class:`${n}-base-select-menu__header`,"data-header":!0,key:"header"},h)),this.loading?c("div",{class:`${n}-base-select-menu__loading`},c(ho,{clsPrefix:n,strokeWidth:20})):this.empty?c("div",{class:`${n}-base-select-menu__empty`,"data-empty":!0},vo(e.empty,()=>{var h;return[((h=this.mergedRenderEmpty)===null||h===void 0?void 0:h.call(this))||c(Zo,{theme:l.peers.Empty,themeOverrides:l.peerOverrides.Empty,size:this.size})]})):c(fo,Object.assign({ref:"scrollbarRef",theme:l.peers.Scrollbar,themeOverrides:l.peerOverrides.Scrollbar,scrollable:this.scrollable,container:o?this.virtualListContainer:void 0,content:o?this.virtualListContent:void 0,onScroll:o?void 0:this.doScroll},this.scrollbarProps),{default:()=>o?c(Uo,{ref:"virtualListRef",class:`${n}-virtual-list`,items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:h})=>h.isGroup?c(St,{key:h.key,clsPrefix:n,tmNode:h}):h.ignored?null:c(Rt,{clsPrefix:n,key:h.key,tmNode:h})}):c("div",{class:`${n}-base-select-menu-option-wrapper`,style:{paddingTop:this.padding.top,paddingBottom:this.padding.bottom}},this.flattenedNodes.map(h=>h.isGroup?c(St,{key:h.key,clsPrefix:n,tmNode:h}):c(Rt,{clsPrefix:n,key:h.key,tmNode:h})))}),Xe(e.action,h=>h&&[c("div",{class:`${n}-base-select-menu__action`,"data-action":!0,key:"action"},h),c(Go,{onFocus:this.onTabOut,key:"focus-detector"})]))}});function tn(e){const{textColor2:o,primaryColorHover:n,primaryColorPressed:l,primaryColor:r,infoColor:d,successColor:h,warningColor:i,errorColor:b,baseColor:p,borderColor:w,opacityDisabled:m,tagColor:P,closeIconColor:z,closeIconColorHover:C,closeIconColorPressed:y,borderRadiusSmall:I,fontSizeMini:k,fontSizeTiny:R,fontSizeSmall:V,fontSizeMedium:X,heightMini:W,heightTiny:H,heightSmall:ne,heightMedium:le,closeColorHover:ce,closeColorPressed:de,buttonColor2Hover:J,buttonColor2Pressed:oe,fontWeightStrong:u}=e;return Object.assign(Object.assign({},po),{closeBorderRadius:I,heightTiny:W,heightSmall:H,heightMedium:ne,heightLarge:le,borderRadius:I,opacityDisabled:m,fontSizeTiny:k,fontSizeSmall:R,fontSizeMedium:V,fontSizeLarge:X,fontWeightStrong:u,textColorCheckable:o,textColorHoverCheckable:o,textColorPressedCheckable:o,textColorChecked:p,colorCheckable:"#0000",colorHoverCheckable:J,colorPressedCheckable:oe,colorChecked:r,colorCheckedHover:n,colorCheckedPressed:l,border:`1px solid ${w}`,textColor:o,color:P,colorBordered:"rgb(250, 250, 252)",closeIconColor:z,closeIconColorHover:C,closeIconColorPressed:y,closeColorHover:ce,closeColorPressed:de,borderPrimary:`1px solid ${j(r,{alpha:.3})}`,textColorPrimary:r,colorPrimary:j(r,{alpha:.12}),colorBorderedPrimary:j(r,{alpha:.1}),closeIconColorPrimary:r,closeIconColorHoverPrimary:r,closeIconColorPressedPrimary:r,closeColorHoverPrimary:j(r,{alpha:.12}),closeColorPressedPrimary:j(r,{alpha:.18}),borderInfo:`1px solid ${j(d,{alpha:.3})}`,textColorInfo:d,colorInfo:j(d,{alpha:.12}),colorBorderedInfo:j(d,{alpha:.1}),closeIconColorInfo:d,closeIconColorHoverInfo:d,closeIconColorPressedInfo:d,closeColorHoverInfo:j(d,{alpha:.12}),closeColorPressedInfo:j(d,{alpha:.18}),borderSuccess:`1px solid ${j(h,{alpha:.3})}`,textColorSuccess:h,colorSuccess:j(h,{alpha:.12}),colorBorderedSuccess:j(h,{alpha:.1}),closeIconColorSuccess:h,closeIconColorHoverSuccess:h,closeIconColorPressedSuccess:h,closeColorHoverSuccess:j(h,{alpha:.12}),closeColorPressedSuccess:j(h,{alpha:.18}),borderWarning:`1px solid ${j(i,{alpha:.35})}`,textColorWarning:i,colorWarning:j(i,{alpha:.15}),colorBorderedWarning:j(i,{alpha:.12}),closeIconColorWarning:i,closeIconColorHoverWarning:i,closeIconColorPressedWarning:i,closeColorHoverWarning:j(i,{alpha:.12}),closeColorPressedWarning:j(i,{alpha:.18}),borderError:`1px solid ${j(b,{alpha:.23})}`,textColorError:b,colorError:j(b,{alpha:.1}),colorBorderedError:j(b,{alpha:.08}),closeIconColorError:b,closeIconColorHoverError:b,closeIconColorPressedError:b,closeColorHoverError:j(b,{alpha:.12}),closeColorPressedError:j(b,{alpha:.18})})}const on={common:bo,self:tn},nn={color:Object,type:{type:String,default:"default"},round:Boolean,size:String,closable:Boolean,disabled:{type:Boolean,default:void 0}},ln=L("tag",`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[Z("strong",`
 font-weight: var(--n-font-weight-strong);
 `),B("border",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),B("icon",`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),B("avatar",`
 display: flex;
 margin: 0 6px 0 0;
 `),B("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),Z("round",`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[B("icon",`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),B("avatar",`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),Z("closable",`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),Z("icon, avatar",[Z("round",`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),Z("disabled",`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),Z("checkable",`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[ke("disabled",[se("&:hover","background-color: var(--n-color-hover-checkable);",[ke("checked","color: var(--n-text-color-hover-checkable);")]),se("&:active","background-color: var(--n-color-pressed-checkable);",[ke("checked","color: var(--n-text-color-pressed-checkable);")])]),Z("checked",`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[ke("disabled",[se("&:hover","background-color: var(--n-color-checked-hover);"),se("&:active","background-color: var(--n-color-checked-pressed);")])])])]),rn=Object.assign(Object.assign(Object.assign({},Ce.props),nn),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),an=Co("n-tag"),at=ge({name:"Tag",props:rn,slots:Object,setup(e){const o=_(null),{mergedBorderedRef:n,mergedClsPrefixRef:l,inlineThemeDisabled:r,mergedRtlRef:d,mergedComponentPropsRef:h}=Ae(e),i=T(()=>{var y,I;return e.size||((I=(y=h==null?void 0:h.value)===null||y===void 0?void 0:y.Tag)===null||I===void 0?void 0:I.size)||"medium"}),b=Ce("Tag","-tag",ln,on,e,l);Ge(an,{roundRef:te(e,"round")});function p(){if(!e.disabled&&e.checkable){const{checked:y,onCheckedChange:I,onUpdateChecked:k,"onUpdate:checked":R}=e;k&&k(!y),R&&R(!y),I&&I(!y)}}function w(y){if(e.triggerClickOnClose||y.stopPropagation(),!e.disabled){const{onClose:I}=e;I&&ve(I,y)}}const m={setTextContent(y){const{value:I}=o;I&&(I.textContent=y)}},P=ht("Tag",d,l),z=T(()=>{const{type:y,color:{color:I,textColor:k}={}}=e,R=i.value,{common:{cubicBezierEaseInOut:V},self:{padding:X,closeMargin:W,borderRadius:H,opacityDisabled:ne,textColorCheckable:le,textColorHoverCheckable:ce,textColorPressedCheckable:de,textColorChecked:J,colorCheckable:oe,colorHoverCheckable:u,colorPressedCheckable:x,colorChecked:E,colorCheckedHover:N,colorCheckedPressed:D,closeBorderRadius:q,fontWeightStrong:A,[Y("colorBordered",y)]:K,[Y("closeSize",R)]:U,[Y("closeIconSize",R)]:re,[Y("fontSize",R)]:ie,[Y("height",R)]:a,[Y("color",y)]:v,[Y("textColor",y)]:G,[Y("border",y)]:ue,[Y("closeIconColor",y)]:ye,[Y("closeIconColorHover",y)]:he,[Y("closeIconColorPressed",y)]:ae,[Y("closeColorHover",y)]:we,[Y("closeColorPressed",y)]:be}}=b.value,pe=Fe(W);return{"--n-font-weight-strong":A,"--n-avatar-size-override":`calc(${a} - 8px)`,"--n-bezier":V,"--n-border-radius":H,"--n-border":ue,"--n-close-icon-size":re,"--n-close-color-pressed":be,"--n-close-color-hover":we,"--n-close-border-radius":q,"--n-close-icon-color":ye,"--n-close-icon-color-hover":he,"--n-close-icon-color-pressed":ae,"--n-close-icon-color-disabled":ye,"--n-close-margin-top":pe.top,"--n-close-margin-right":pe.right,"--n-close-margin-bottom":pe.bottom,"--n-close-margin-left":pe.left,"--n-close-size":U,"--n-color":I||(n.value?K:v),"--n-color-checkable":oe,"--n-color-checked":E,"--n-color-checked-hover":N,"--n-color-checked-pressed":D,"--n-color-hover-checkable":u,"--n-color-pressed-checkable":x,"--n-font-size":ie,"--n-height":a,"--n-opacity-disabled":ne,"--n-padding":X,"--n-text-color":k||G,"--n-text-color-checkable":le,"--n-text-color-checked":J,"--n-text-color-hover-checkable":ce,"--n-text-color-pressed-checkable":de}}),C=r?He("tag",T(()=>{let y="";const{type:I,color:{color:k,textColor:R}={}}=e;return y+=I[0],y+=i.value[0],k&&(y+=`a${gt(k)}`),R&&(y+=`b${gt(R)}`),n.value&&(y+="c"),y}),z,e):void 0;return Object.assign(Object.assign({},m),{rtlEnabled:P,mergedClsPrefix:l,contentRef:o,mergedBordered:n,handleClick:p,handleCloseClick:w,cssVars:r?void 0:z,themeClass:C==null?void 0:C.themeClass,onRender:C==null?void 0:C.onRender})},render(){var e,o;const{mergedClsPrefix:n,rtlEnabled:l,closable:r,color:{borderColor:d}={},round:h,onRender:i,$slots:b}=this;i==null||i();const p=Xe(b.avatar,m=>m&&c("div",{class:`${n}-tag__avatar`},m)),w=Xe(b.icon,m=>m&&c("div",{class:`${n}-tag__icon`},m));return c("div",{class:[`${n}-tag`,this.themeClass,{[`${n}-tag--rtl`]:l,[`${n}-tag--strong`]:this.strong,[`${n}-tag--disabled`]:this.disabled,[`${n}-tag--checkable`]:this.checkable,[`${n}-tag--checked`]:this.checkable&&this.checked,[`${n}-tag--round`]:h,[`${n}-tag--avatar`]:p,[`${n}-tag--icon`]:w,[`${n}-tag--closable`]:r}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},w||p,c("span",{class:`${n}-tag__content`,ref:"contentRef"},(o=(e=this.$slots).default)===null||o===void 0?void 0:o.call(e)),!this.checkable&&r?c(mo,{clsPrefix:n,class:`${n}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:h,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?c("div",{class:`${n}-tag__border`,style:{borderColor:d}}):null)}}),sn=se([L("base-selection",`
 --n-padding-single: var(--n-padding-single-top) var(--n-padding-single-right) var(--n-padding-single-bottom) var(--n-padding-single-left);
 --n-padding-multiple: var(--n-padding-multiple-top) var(--n-padding-multiple-right) var(--n-padding-multiple-bottom) var(--n-padding-multiple-left);
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[L("base-loading",`
 color: var(--n-loading-color);
 `),L("base-selection-tags","min-height: var(--n-height);"),B("border, state-border",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),B("state-border",`
 z-index: 1;
 border-color: #0000;
 `),L("base-suffix",`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[B("arrow",`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),L("base-selection-overlay",`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[B("wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),L("base-selection-placeholder",`
 color: var(--n-placeholder-color);
 `,[B("inner",`
 max-width: 100%;
 overflow: hidden;
 `)]),L("base-selection-tags",`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),L("base-selection-label",`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[L("base-selection-input",`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[B("content",`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),B("render-label",`
 color: var(--n-text-color);
 `)]),ke("disabled",[se("&:hover",[B("state-border",`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),Z("focus",[B("state-border",`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),Z("active",[B("state-border",`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),L("base-selection-label","background-color: var(--n-color-active);"),L("base-selection-tags","background-color: var(--n-color-active);")])]),Z("disabled","cursor: not-allowed;",[B("arrow",`
 color: var(--n-arrow-color-disabled);
 `),L("base-selection-label",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[L("base-selection-input",`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),B("render-label",`
 color: var(--n-text-color-disabled);
 `)]),L("base-selection-tags",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),L("base-selection-placeholder",`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),L("base-selection-input-tag",`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[B("input",`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),B("mirror",`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),["warning","error"].map(e=>Z(`${e}-status`,[B("state-border",`border: var(--n-border-${e});`),ke("disabled",[se("&:hover",[B("state-border",`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),Z("active",[B("state-border",`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),L("base-selection-label",`background-color: var(--n-color-active-${e});`),L("base-selection-tags",`background-color: var(--n-color-active-${e});`)]),Z("focus",[B("state-border",`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),L("base-selection-popover",`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),L("base-selection-tag-wrapper",`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[se("&:last-child","padding-right: 0;"),L("tag",`
 font-size: 14px;
 max-width: 100%;
 `,[B("content",`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]),cn=ge({name:"InternalSelection",props:Object.assign(Object.assign({},Ce.props),{clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:""},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:"medium"},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],ellipsisTagPopoverProps:Object,onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function}),setup(e){const{mergedClsPrefixRef:o,mergedRtlRef:n}=Ae(e),l=ht("InternalSelection",n,o),r=_(null),d=_(null),h=_(null),i=_(null),b=_(null),p=_(null),w=_(null),m=_(null),P=_(null),z=_(null),C=_(!1),y=_(!1),I=_(!1),k=Ce("InternalSelection","-internal-selection",sn,So,e,te(e,"clsPrefix")),R=T(()=>e.clearable&&!e.disabled&&(I.value||e.active)),V=T(()=>e.selectedOption?e.renderTag?e.renderTag({option:e.selectedOption,handleClose:()=>{}}):e.renderLabel?e.renderLabel(e.selectedOption,!0):Pe(e.selectedOption[e.labelField],e.selectedOption,!0):e.placeholder),X=T(()=>{const s=e.selectedOption;if(s)return s[e.labelField]}),W=T(()=>e.multiple?!!(Array.isArray(e.selectedOptions)&&e.selectedOptions.length):e.selectedOption!==null);function H(){var s;const{value:g}=r;if(g){const{value:Q}=d;Q&&(Q.style.width=`${g.offsetWidth}px`,e.maxTagCount!=="responsive"&&((s=P.value)===null||s===void 0||s.sync({showAllItemsBeforeCalculate:!1})))}}function ne(){const{value:s}=z;s&&(s.style.display="none")}function le(){const{value:s}=z;s&&(s.style.display="inline-block")}Ie(te(e,"active"),s=>{s||ne()}),Ie(te(e,"pattern"),()=>{e.multiple&&Tt(H)});function ce(s){const{onFocus:g}=e;g&&g(s)}function de(s){const{onBlur:g}=e;g&&g(s)}function J(s){const{onDeleteOption:g}=e;g&&g(s)}function oe(s){const{onClear:g}=e;g&&g(s)}function u(s){const{onPatternInput:g}=e;g&&g(s)}function x(s){var g;(!s.relatedTarget||!(!((g=h.value)===null||g===void 0)&&g.contains(s.relatedTarget)))&&ce(s)}function E(s){var g;!((g=h.value)===null||g===void 0)&&g.contains(s.relatedTarget)||de(s)}function N(s){oe(s)}function D(){I.value=!0}function q(){I.value=!1}function A(s){!e.active||!e.filterable||s.target!==d.value&&s.preventDefault()}function K(s){J(s)}const U=_(!1);function re(s){if(s.key==="Backspace"&&!U.value&&!e.pattern.length){const{selectedOptions:g}=e;g!=null&&g.length&&K(g[g.length-1])}}let ie=null;function a(s){const{value:g}=r;if(g){const Q=s.target.value;g.textContent=Q,H()}e.ignoreComposition&&U.value?ie=s:u(s)}function v(){U.value=!0}function G(){U.value=!1,e.ignoreComposition&&u(ie),ie=null}function ue(s){var g;y.value=!0,(g=e.onPatternFocus)===null||g===void 0||g.call(e,s)}function ye(s){var g;y.value=!1,(g=e.onPatternBlur)===null||g===void 0||g.call(e,s)}function he(){var s,g;if(e.filterable)y.value=!1,(s=p.value)===null||s===void 0||s.blur(),(g=d.value)===null||g===void 0||g.blur();else if(e.multiple){const{value:Q}=i;Q==null||Q.blur()}else{const{value:Q}=b;Q==null||Q.blur()}}function ae(){var s,g,Q;e.filterable?(y.value=!1,(s=p.value)===null||s===void 0||s.focus()):e.multiple?(g=i.value)===null||g===void 0||g.focus():(Q=b.value)===null||Q===void 0||Q.focus()}function we(){const{value:s}=d;s&&(le(),s.focus())}function be(){const{value:s}=d;s&&s.blur()}function pe(s){const{value:g}=w;g&&g.setTextContent(`+${s}`)}function Me(){const{value:s}=m;return s}function _e(){return d.value}let Se=null;function Re(){Se!==null&&window.clearTimeout(Se)}function Be(){e.active||(Re(),Se=window.setTimeout(()=>{W.value&&(C.value=!0)},100))}function $e(){Re()}function Ee(s){s||(Re(),C.value=!1)}Ie(W,s=>{s||(C.value=!1)}),Ze(()=>{xo(()=>{const s=p.value;s&&(e.disabled?s.removeAttribute("tabindex"):s.tabIndex=y.value?-1:0)})}),_t(h,e.onResize);const{inlineThemeDisabled:Oe}=e,Te=T(()=>{const{size:s}=e,{common:{cubicBezierEaseInOut:g},self:{fontWeight:Q,borderRadius:Je,color:Qe,placeholderColor:et,textColor:De,paddingSingle:Ve,paddingMultiple:We,caretColor:tt,colorDisabled:ot,textColorDisabled:je,placeholderColorDisabled:xe,colorActive:t,boxShadowFocus:f,boxShadowActive:S,boxShadowHover:M,border:O,borderFocus:F,borderHover:$,borderActive:ee,arrowColor:me,arrowColorDisabled:$t,loadingColor:Et,colorActiveWarning:Lt,boxShadowFocusWarning:Nt,boxShadowActiveWarning:At,boxShadowHoverWarning:Ht,borderWarning:Dt,borderFocusWarning:Vt,borderHoverWarning:Wt,borderActiveWarning:jt,colorActiveError:Kt,boxShadowFocusError:Ut,boxShadowActiveError:qt,boxShadowHoverError:Gt,borderError:Xt,borderFocusError:Yt,borderHoverError:Zt,borderActiveError:Jt,clearColor:Qt,clearColorHover:eo,clearColorPressed:to,clearSize:oo,arrowSize:no,[Y("height",s)]:lo,[Y("fontSize",s)]:ro}}=k.value,Ke=Fe(Ve),Ue=Fe(We);return{"--n-bezier":g,"--n-border":O,"--n-border-active":ee,"--n-border-focus":F,"--n-border-hover":$,"--n-border-radius":Je,"--n-box-shadow-active":S,"--n-box-shadow-focus":f,"--n-box-shadow-hover":M,"--n-caret-color":tt,"--n-color":Qe,"--n-color-active":t,"--n-color-disabled":ot,"--n-font-size":ro,"--n-height":lo,"--n-padding-single-top":Ke.top,"--n-padding-multiple-top":Ue.top,"--n-padding-single-right":Ke.right,"--n-padding-multiple-right":Ue.right,"--n-padding-single-left":Ke.left,"--n-padding-multiple-left":Ue.left,"--n-padding-single-bottom":Ke.bottom,"--n-padding-multiple-bottom":Ue.bottom,"--n-placeholder-color":et,"--n-placeholder-color-disabled":xe,"--n-text-color":De,"--n-text-color-disabled":je,"--n-arrow-color":me,"--n-arrow-color-disabled":$t,"--n-loading-color":Et,"--n-color-active-warning":Lt,"--n-box-shadow-focus-warning":Nt,"--n-box-shadow-active-warning":At,"--n-box-shadow-hover-warning":Ht,"--n-border-warning":Dt,"--n-border-focus-warning":Vt,"--n-border-hover-warning":Wt,"--n-border-active-warning":jt,"--n-color-active-error":Kt,"--n-box-shadow-focus-error":Ut,"--n-box-shadow-active-error":qt,"--n-box-shadow-hover-error":Gt,"--n-border-error":Xt,"--n-border-focus-error":Yt,"--n-border-hover-error":Zt,"--n-border-active-error":Jt,"--n-clear-size":oo,"--n-clear-color":Qt,"--n-clear-color-hover":eo,"--n-clear-color-pressed":to,"--n-arrow-size":no,"--n-font-weight":Q}}),fe=Oe?He("internal-selection",T(()=>e.size[0]),Te,e):void 0;return{mergedTheme:k,mergedClearable:R,mergedClsPrefix:o,rtlEnabled:l,patternInputFocused:y,filterablePlaceholder:V,label:X,selected:W,showTagsPanel:C,isComposing:U,counterRef:w,counterWrapperRef:m,patternInputMirrorRef:r,patternInputRef:d,selfRef:h,multipleElRef:i,singleElRef:b,patternInputWrapperRef:p,overflowRef:P,inputTagElRef:z,handleMouseDown:A,handleFocusin:x,handleClear:N,handleMouseEnter:D,handleMouseLeave:q,handleDeleteOption:K,handlePatternKeyDown:re,handlePatternInputInput:a,handlePatternInputBlur:ye,handlePatternInputFocus:ue,handleMouseEnterCounter:Be,handleMouseLeaveCounter:$e,handleFocusout:E,handleCompositionEnd:G,handleCompositionStart:v,onPopoverUpdateShow:Ee,focus:ae,focusInput:we,blur:he,blurInput:be,updateCounter:pe,getCounter:Me,getTail:_e,renderLabel:e.renderLabel,cssVars:Oe?void 0:Te,themeClass:fe==null?void 0:fe.themeClass,onRender:fe==null?void 0:fe.onRender}},render(){const{status:e,multiple:o,size:n,disabled:l,filterable:r,maxTagCount:d,bordered:h,clsPrefix:i,ellipsisTagPopoverProps:b,onRender:p,renderTag:w,renderLabel:m}=this;p==null||p();const P=d==="responsive",z=typeof d=="number",C=P||z,y=c(yo,null,{default:()=>c(Ho,{clsPrefix:i,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>{var k,R;return(R=(k=this.$slots).arrow)===null||R===void 0?void 0:R.call(k)}})});let I;if(o){const{labelField:k}=this,R=u=>c("div",{class:`${i}-base-selection-tag-wrapper`,key:u.value},w?w({option:u,handleClose:()=>{this.handleDeleteOption(u)}}):c(at,{size:n,closable:!u.disabled,disabled:l,onClose:()=>{this.handleDeleteOption(u)},internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>m?m(u,!0):Pe(u[k],u,!0)})),V=()=>(z?this.selectedOptions.slice(0,d):this.selectedOptions).map(R),X=r?c("div",{class:`${i}-base-selection-input-tag`,ref:"inputTagElRef",key:"__input-tag__"},c("input",Object.assign({},this.inputProps,{ref:"patternInputRef",tabindex:-1,disabled:l,value:this.pattern,autofocus:this.autofocus,class:`${i}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),c("span",{ref:"patternInputMirrorRef",class:`${i}-base-selection-input-tag__mirror`},this.pattern)):null,W=P?()=>c("div",{class:`${i}-base-selection-tag-wrapper`,ref:"counterWrapperRef"},c(at,{size:n,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:l})):void 0;let H;if(z){const u=this.selectedOptions.length-d;u>0&&(H=c("div",{class:`${i}-base-selection-tag-wrapper`,key:"__counter__"},c(at,{size:n,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,disabled:l},{default:()=>`+${u}`})))}const ne=P?r?c(pt,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:V,counter:W,tail:()=>X}):c(pt,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:V,counter:W}):z&&H?V().concat(H):V(),le=C?()=>c("div",{class:`${i}-base-selection-popover`},P?V():this.selectedOptions.map(R)):void 0,ce=C?Object.assign({show:this.showTagsPanel,trigger:"hover",overlap:!0,placement:"top",width:"trigger",onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover},b):null,J=(this.selected?!1:this.active?!this.pattern&&!this.isComposing:!0)?c("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`},c("div",{class:`${i}-base-selection-placeholder__inner`},this.placeholder)):null,oe=r?c("div",{ref:"patternInputWrapperRef",class:`${i}-base-selection-tags`},ne,P?null:X,y):c("div",{ref:"multipleElRef",class:`${i}-base-selection-tags`,tabindex:l?void 0:0},ne,y);I=c(wo,null,C?c(Bo,Object.assign({},ce,{scrollable:!0,style:"max-height: calc(var(--v-target-height) * 6.6);"}),{trigger:()=>oe,default:le}):oe,J)}else if(r){const k=this.pattern||this.isComposing,R=this.active?!k:!this.selected,V=this.active?!1:this.selected;I=c("div",{ref:"patternInputWrapperRef",class:`${i}-base-selection-label`,title:this.patternInputFocused?void 0:xt(this.label)},c("input",Object.assign({},this.inputProps,{ref:"patternInputRef",class:`${i}-base-selection-input`,value:this.active?this.pattern:"",placeholder:"",readonly:l,disabled:l,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),V?c("div",{class:`${i}-base-selection-label__render-label ${i}-base-selection-overlay`,key:"input"},c("div",{class:`${i}-base-selection-overlay__wrapper`},w?w({option:this.selectedOption,handleClose:()=>{}}):m?m(this.selectedOption,!0):Pe(this.label,this.selectedOption,!0))):null,R?c("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`,key:"placeholder"},c("div",{class:`${i}-base-selection-overlay__wrapper`},this.filterablePlaceholder)):null,y)}else I=c("div",{ref:"singleElRef",class:`${i}-base-selection-label`,tabindex:this.disabled?void 0:0},this.label!==void 0?c("div",{class:`${i}-base-selection-input`,title:xt(this.label),key:"input"},c("div",{class:`${i}-base-selection-input__content`},w?w({option:this.selectedOption,handleClose:()=>{}}):m?m(this.selectedOption,!0):Pe(this.label,this.selectedOption,!0))):c("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`,key:"placeholder"},c("div",{class:`${i}-base-selection-placeholder__inner`},this.placeholder)),y);return c("div",{ref:"selfRef",class:[`${i}-base-selection`,this.rtlEnabled&&`${i}-base-selection--rtl`,this.themeClass,e&&`${i}-base-selection--${e}-status`,{[`${i}-base-selection--active`]:this.active,[`${i}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${i}-base-selection--disabled`]:this.disabled,[`${i}-base-selection--multiple`]:this.multiple,[`${i}-base-selection--focus`]:this.focused}],style:this.cssVars,onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},I,h?c("div",{class:`${i}-base-selection__border`}):null,h?c("div",{class:`${i}-base-selection__state-border`}):null)}});function Ye(e){return e.type==="group"}function Bt(e){return e.type==="ignored"}function st(e,o){try{return!!(1+o.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch{return!1}}function dn(e,o){return{getIsGroup:Ye,getIgnored:Bt,getKey(l){return Ye(l)?l.name||l.key||"key-required":l[e]},getChildren(l){return l[o]}}}function un(e,o,n,l){if(!o)return e;function r(d){if(!Array.isArray(d))return[];const h=[];for(const i of d)if(Ye(i)){const b=r(i[l]);b.length&&h.push(Object.assign({},i,{[l]:b}))}else{if(Bt(i))continue;o(n,i)&&h.push(i)}return h}return r(e)}function hn(e,o,n){const l=new Map;return e.forEach(r=>{Ye(r)?r[n].forEach(d=>{l.set(d[o],d)}):l.set(r[o],r)}),l}const fn=se([L("select",`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 font-weight: var(--n-font-weight);
 `),L("select-menu",`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[Ot({originalTransition:"background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)"})])]),vn=Object.assign(Object.assign({},Ce.props),{to:dt.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearCreatedOptionsOnClear:{type:Boolean,default:!0},clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},keyboard:{type:Boolean,default:!0},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,menuSize:{type:String},filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:"bottom-start"},widthMode:{type:String,default:"trigger"},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],ellipsisTagPopoverProps:Object,consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},childrenField:{type:String,default:"children"},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:"show"},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},scrollbarProps:Object,onChange:[Function,Array],items:Array}),wn=ge({name:"Select",props:vn,slots:Object,setup(e){const{mergedClsPrefixRef:o,mergedBorderedRef:n,namespaceRef:l,inlineThemeDisabled:r,mergedComponentPropsRef:d}=Ae(e),h=Ce("Select","-select",fn,Po,e,o),i=_(e.defaultValue),b=te(e,"value"),p=mt(b,i),w=_(!1),m=_(""),P=No(e,["items","options"]),z=_([]),C=_([]),y=T(()=>C.value.concat(z.value).concat(P.value)),I=T(()=>{const{filter:t}=e;if(t)return t;const{labelField:f,valueField:S}=e;return(M,O)=>{if(!O)return!1;const F=O[f];if(typeof F=="string")return st(M,F);const $=O[S];return typeof $=="string"?st(M,$):typeof $=="number"?st(M,String($)):!1}}),k=T(()=>{if(e.remote)return P.value;{const{value:t}=y,{value:f}=m;return!f.length||!e.filterable?t:un(t,I.value,f,e.childrenField)}}),R=T(()=>{const{valueField:t,childrenField:f}=e,S=dn(t,f);return Ao(k.value,S)}),V=T(()=>hn(y.value,e.valueField,e.childrenField)),X=_(!1),W=mt(te(e,"show"),X),H=_(null),ne=_(null),le=_(null),{localeRef:ce}=Pt("Select"),de=T(()=>{var t;return(t=e.placeholder)!==null&&t!==void 0?t:ce.value.placeholder}),J=[],oe=_(new Map),u=T(()=>{const{fallbackOption:t}=e;if(t===void 0){const{labelField:f,valueField:S}=e;return M=>({[f]:String(M),[S]:M})}return t===!1?!1:f=>Object.assign(t(f),{value:f})});function x(t){const f=e.remote,{value:S}=oe,{value:M}=V,{value:O}=u,F=[];return t.forEach($=>{if(M.has($))F.push(M.get($));else if(f&&S.has($))F.push(S.get($));else if(O){const ee=O($);ee&&F.push(ee)}}),F}const E=T(()=>{if(e.multiple){const{value:t}=p;return Array.isArray(t)?x(t):[]}return null}),N=T(()=>{const{value:t}=p;return!e.multiple&&!Array.isArray(t)?t===null?null:x([t])[0]||null:null}),D=zo(e,{mergedSize:t=>{var f,S;const{size:M}=e;if(M)return M;const{mergedSize:O}=t||{};if(O!=null&&O.value)return O.value;const F=(S=(f=d==null?void 0:d.value)===null||f===void 0?void 0:f.Select)===null||S===void 0?void 0:S.size;return F||"medium"}}),{mergedSizeRef:q,mergedDisabledRef:A,mergedStatusRef:K}=D;function U(t,f){const{onChange:S,"onUpdate:value":M,onUpdateValue:O}=e,{nTriggerFormChange:F,nTriggerFormInput:$}=D;S&&ve(S,t,f),O&&ve(O,t,f),M&&ve(M,t,f),i.value=t,F(),$()}function re(t){const{onBlur:f}=e,{nTriggerFormBlur:S}=D;f&&ve(f,t),S()}function ie(){const{onClear:t}=e;t&&ve(t)}function a(t){const{onFocus:f,showOnFocus:S}=e,{nTriggerFormFocus:M}=D;f&&ve(f,t),M(),S&&he()}function v(t){const{onSearch:f}=e;f&&ve(f,t)}function G(t){const{onScroll:f}=e;f&&ve(f,t)}function ue(){var t;const{remote:f,multiple:S}=e;if(f){const{value:M}=oe;if(S){const{valueField:O}=e;(t=E.value)===null||t===void 0||t.forEach(F=>{M.set(F[O],F)})}else{const O=N.value;O&&M.set(O[e.valueField],O)}}}function ye(t){const{onUpdateShow:f,"onUpdate:show":S}=e;f&&ve(f,t),S&&ve(S,t),X.value=t}function he(){A.value||(ye(!0),X.value=!0,e.filterable&&We())}function ae(){ye(!1)}function we(){m.value="",C.value=J}const be=_(!1);function pe(){e.filterable&&(be.value=!0)}function Me(){e.filterable&&(be.value=!1,W.value||we())}function _e(){A.value||(W.value?e.filterable?We():ae():he())}function Se(t){var f,S;!((S=(f=le.value)===null||f===void 0?void 0:f.selfRef)===null||S===void 0)&&S.contains(t.relatedTarget)||(w.value=!1,re(t),ae())}function Re(t){a(t),w.value=!0}function Be(){w.value=!0}function $e(t){var f;!((f=H.value)===null||f===void 0)&&f.$el.contains(t.relatedTarget)||(w.value=!1,re(t),ae())}function Ee(){var t;(t=H.value)===null||t===void 0||t.focus(),ae()}function Oe(t){var f;W.value&&(!((f=H.value)===null||f===void 0)&&f.$el.contains(Oo(t))||ae())}function Te(t){if(!Array.isArray(t))return[];if(u.value)return Array.from(t);{const{remote:f}=e,{value:S}=V;if(f){const{value:M}=oe;return t.filter(O=>S.has(O)||M.has(O))}else return t.filter(M=>S.has(M))}}function fe(t){s(t.rawNode)}function s(t){if(A.value)return;const{tag:f,remote:S,clearFilterAfterSelect:M,valueField:O}=e;if(f&&!S){const{value:F}=C,$=F[0]||null;if($){const ee=z.value;ee.length?ee.push($):z.value=[$],C.value=J}}if(S&&oe.value.set(t[O],t),e.multiple){const F=Te(p.value),$=F.findIndex(ee=>ee===t[O]);if(~$){if(F.splice($,1),f&&!S){const ee=g(t[O]);~ee&&(z.value.splice(ee,1),M&&(m.value=""))}}else F.push(t[O]),M&&(m.value="");U(F,x(F))}else{if(f&&!S){const F=g(t[O]);~F?z.value=[z.value[F]]:z.value=J}Ve(),ae(),U(t[O],t)}}function g(t){return z.value.findIndex(S=>S[e.valueField]===t)}function Q(t){W.value||he();const{value:f}=t.target;m.value=f;const{tag:S,remote:M}=e;if(v(f),S&&!M){if(!f){C.value=J;return}const{onCreate:O}=e,F=O?O(f):{[e.labelField]:f,[e.valueField]:f},{valueField:$,labelField:ee}=e;P.value.some(me=>me[$]===F[$]||me[ee]===F[ee])||z.value.some(me=>me[$]===F[$]||me[ee]===F[ee])?C.value=J:C.value=[F]}}function Je(t){t.stopPropagation();const{multiple:f,tag:S,remote:M,clearCreatedOptionsOnClear:O}=e;!f&&e.filterable&&ae(),S&&!M&&O&&(z.value=J),ie(),f?U([],[]):U(null,null)}function Qe(t){!Ne(t,"action")&&!Ne(t,"empty")&&!Ne(t,"header")&&t.preventDefault()}function et(t){G(t)}function De(t){var f,S,M,O,F;if(!e.keyboard){t.preventDefault();return}switch(t.key){case" ":if(e.filterable)break;t.preventDefault();case"Enter":if(!(!((f=H.value)===null||f===void 0)&&f.isComposing)){if(W.value){const $=(S=le.value)===null||S===void 0?void 0:S.getPendingTmNode();$?fe($):e.filterable||(ae(),Ve())}else if(he(),e.tag&&be.value){const $=C.value[0];if($){const ee=$[e.valueField],{value:me}=p;e.multiple&&Array.isArray(me)&&me.includes(ee)||s($)}}}t.preventDefault();break;case"ArrowUp":if(t.preventDefault(),e.loading)return;W.value&&((M=le.value)===null||M===void 0||M.prev());break;case"ArrowDown":if(t.preventDefault(),e.loading)return;W.value?(O=le.value)===null||O===void 0||O.next():he();break;case"Escape":W.value&&(To(t),ae()),(F=H.value)===null||F===void 0||F.focus();break}}function Ve(){var t;(t=H.value)===null||t===void 0||t.focus()}function We(){var t;(t=H.value)===null||t===void 0||t.focusInput()}function tt(){var t;W.value&&((t=ne.value)===null||t===void 0||t.syncPosition())}ue(),Ie(te(e,"options"),ue);const ot={focus:()=>{var t;(t=H.value)===null||t===void 0||t.focus()},focusInput:()=>{var t;(t=H.value)===null||t===void 0||t.focusInput()},blur:()=>{var t;(t=H.value)===null||t===void 0||t.blur()},blurInput:()=>{var t;(t=H.value)===null||t===void 0||t.blurInput()}},je=T(()=>{const{self:{menuBoxShadow:t}}=h.value;return{"--n-menu-box-shadow":t}}),xe=r?He("select",void 0,je,e):void 0;return Object.assign(Object.assign({},ot),{mergedStatus:K,mergedClsPrefix:o,mergedBordered:n,namespace:l,treeMate:R,isMounted:Io(),triggerRef:H,menuRef:le,pattern:m,uncontrolledShow:X,mergedShow:W,adjustedTo:dt(e),uncontrolledValue:i,mergedValue:p,followerRef:ne,localizedPlaceholder:de,selectedOption:N,selectedOptions:E,mergedSize:q,mergedDisabled:A,focused:w,activeWithoutMenuOpen:be,inlineThemeDisabled:r,onTriggerInputFocus:pe,onTriggerInputBlur:Me,handleTriggerOrMenuResize:tt,handleMenuFocus:Be,handleMenuBlur:$e,handleMenuTabOut:Ee,handleTriggerClick:_e,handleToggle:fe,handleDeleteOption:s,handlePatternInput:Q,handleClear:Je,handleTriggerBlur:Se,handleTriggerFocus:Re,handleKeydown:De,handleMenuAfterLeave:we,handleMenuClickOutside:Oe,handleMenuScroll:et,handleMenuKeydown:De,handleMenuMousedown:Qe,mergedTheme:h,cssVars:r?void 0:je,themeClass:xe==null?void 0:xe.themeClass,onRender:xe==null?void 0:xe.onRender})},render(){return c("div",{class:`${this.mergedClsPrefix}-select`},c($o,null,{default:()=>[c(Eo,null,{default:()=>c(cn,{ref:"triggerRef",inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,ellipsisTagPopoverProps:this.ellipsisTagPopoverProps,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{arrow:()=>{var e,o;return[(o=(e=this.$slots).arrow)===null||o===void 0?void 0:o.call(e)]}})}),c(Lo,{ref:"followerRef",show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===dt.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?"target":void 0,minWidth:"target",placement:this.placement},{default:()=>c(It,{name:"fade-in-scale-up-transition",appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{default:()=>{var e,o,n;return this.mergedShow||this.displayDirective==="show"?((e=this.onRender)===null||e===void 0||e.call(this),Ro(c(en,Object.assign({},this.menuProps,{ref:"menuRef",onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,(o=this.menuProps)===null||o===void 0?void 0:o.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:this.menuSize,renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[(n=this.menuProps)===null||n===void 0?void 0:n.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange,scrollbarProps:this.scrollbarProps}),{empty:()=>{var l,r;return[(r=(l=this.$slots).empty)===null||r===void 0?void 0:r.call(l)]},header:()=>{var l,r;return[(r=(l=this.$slots).header)===null||r===void 0?void 0:r.call(l)]},action:()=>{var l,r;return[(r=(l=this.$slots).action)===null||r===void 0?void 0:r.call(l)]}}),this.displayDirective==="show"?[[ko,this.mergedShow],[bt,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[bt,this.handleMenuClickOutside,void 0,{capture:!0}]])):null}})})]}))}});export{en as N,Uo as V,wn as _,at as a,Zo as b,dn as c,it as m};
