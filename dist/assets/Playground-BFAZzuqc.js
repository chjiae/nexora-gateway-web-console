import{d as ae,i as b,r as _,b7 as Rt,b8 as Tt,b9 as de,ba as zt,m as $t,a8 as Pt,D as He,R as kt,L as Wt,N as Bt,I as Lt,ag as At,y as X,az as Et,n,p as d,C as R,A as B,G as Ot,a4 as ue,a0 as We,V as pe,q as jt,t as Ne,aq as ve,ab as It,P as Ht,x as Nt,aB as Dt,bb as Ft,bc as Mt,bd as Vt,be as Ut,as as ge,aa as N,al as se,bf as Xt,z as Jt,F as D,E as ie,c as he,e as U,a as j,w as M,U as me,X as xe,Y as le,B as Gt,o as K,g as Q,ac as qt}from"./index-CNKoLl3Y.js";import{A as Yt}from"./Add-CrzxOqc8.js";import{e as Kt,f as Be,o as Qt,u as Le}from"./Popover-P2OvhyUE.js";import{u as Zt}from"./get--L176CxE.js";import{u as ea,_ as ta}from"./use-message-BFY_oAvZ.js";import{_ as aa,a as na}from"./Select-Ba0YjGsA.js";import{_ as ra}from"./Switch-B2e_HUSq.js";import"./next-frame-once-C5Ksf8W7.js";import"./Suffix-BHTDfAS4.js";import"./Checkmark-N_VeJHPt.js";const oa=Be(".v-x-scroll",{overflow:"auto",scrollbarWidth:"none"},[Be("&::-webkit-scrollbar",{width:0,height:0})]),sa=ae({name:"XScroll",props:{disabled:Boolean,onScroll:Function},setup(){const e=_(null);function r(l){!(l.currentTarget.offsetWidth<l.currentTarget.scrollWidth)||l.deltaY===0||(l.currentTarget.scrollLeft+=l.deltaY+l.deltaX,l.preventDefault())}const i=Rt();return oa.mount({id:"vueuc/x-scroll",head:!0,anchorMetaName:Kt,ssr:i}),Object.assign({selfRef:e,handleWheel:r},{scrollTo(...l){var y;(y=e.value)===null||y===void 0||y.scrollTo(...l)}})},render(){return b("div",{ref:"selfRef",onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:"v-x-scroll"},this.$slots)}});var ia=/\s/;function la(e){for(var r=e.length;r--&&ia.test(e.charAt(r)););return r}var da=/^\s+/;function ca(e){return e&&e.slice(0,la(e)+1).replace(da,"")}var Ae=NaN,ba=/^[-+]0x[0-9a-f]+$/i,fa=/^0b[01]+$/i,ua=/^0o[0-7]+$/i,pa=parseInt;function Ee(e){if(typeof e=="number")return e;if(Tt(e))return Ae;if(de(e)){var r=typeof e.valueOf=="function"?e.valueOf():e;e=de(r)?r+"":r}if(typeof e!="string")return e===0?e:+e;e=ca(e);var i=fa.test(e);return i||ua.test(e)?pa(e.slice(2),i?2:8):ba.test(e)?Ae:+e}var ye=function(){return zt.Date.now()},va="Expected a function",ga=Math.max,ha=Math.min;function ma(e,r,i){var v,l,y,g,f,h,x=0,S=!1,$=!1,L=!0;if(typeof e!="function")throw new TypeError(va);r=Ee(r)||0,de(i)&&(S=!!i.leading,$="maxWait"in i,y=$?ga(Ee(i.maxWait)||0,r):y,L="trailing"in i?!!i.trailing:L);function w(s){var m=v,I=l;return v=l=void 0,x=s,g=e.apply(I,m),g}function C(s){return x=s,f=setTimeout(W,r),S?w(s):g}function T(s){var m=s-h,I=s-x,F=r-m;return $?ha(F,y-I):F}function k(s){var m=s-h,I=s-x;return h===void 0||m>=r||m<0||$&&I>=y}function W(){var s=ye();if(k(s))return P(s);f=setTimeout(W,T(s))}function P(s){return f=void 0,L&&v?w(s):(v=l=void 0,g)}function A(){f!==void 0&&clearTimeout(f),x=0,v=h=l=f=void 0}function u(){return f===void 0?g:P(ye())}function p(){var s=ye(),m=k(s);if(v=arguments,l=this,h=s,m){if(f===void 0)return C(h);if($)return clearTimeout(f),f=setTimeout(W,r),w(h)}return f===void 0&&(f=setTimeout(W,r)),g}return p.cancel=A,p.flush=u,p}var xa="Expected a function";function ya(e,r,i){var v=!0,l=!0;if(typeof e!="function")throw new TypeError(xa);return de(i)&&(v="leading"in i?!!i.leading:v,l="trailing"in i?!!i.trailing:l),ma(e,r,{leading:v,maxWait:r,trailing:l})}const Ce=$t("n-tabs"),De={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:"if"},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},wa=ae({__TAB_PANE__:!0,name:"TabPane",alias:["TabPanel"],props:De,slots:Object,setup(e){const r=He(Ce,null);return r||Pt("tab-pane","`n-tab-pane` must be placed inside `n-tabs`."),{style:r.paneStyleRef,class:r.paneClassRef,mergedClsPrefix:r.mergedClsPrefixRef}},render(){return b("div",{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),Sa=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},Et(De,["displayDirective"])),_e=ae({__TAB__:!0,inheritAttrs:!1,name:"Tab",props:Sa,setup(e){const{mergedClsPrefixRef:r,valueRef:i,typeRef:v,closableRef:l,tabStyleRef:y,addTabStyleRef:g,tabClassRef:f,addTabClassRef:h,tabChangeIdRef:x,onBeforeLeaveRef:S,triggerRef:$,handleAdd:L,activateTab:w,handleClose:C}=He(Ce);return{trigger:$,mergedClosable:X(()=>{if(e.internalAddable)return!1;const{closable:T}=e;return T===void 0?l.value:T}),style:y,addStyle:g,tabClass:f,addTabClass:h,clsPrefix:r,value:i,type:v,handleClose(T){T.stopPropagation(),!e.disabled&&C(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){L();return}const{name:T}=e,k=++x.id;if(T!==i.value){const{value:W}=S;W?Promise.resolve(W(e.name,i.value)).then(P=>{P&&x.id===k&&w(T)}):w(T)}}}},render(){const{internalAddable:e,clsPrefix:r,name:i,disabled:v,label:l,tab:y,value:g,mergedClosable:f,trigger:h,$slots:{default:x}}=this,S=l??y;return b("div",{class:`${r}-tabs-tab-wrapper`},this.internalLeftPadded?b("div",{class:`${r}-tabs-tab-pad`}):null,b("div",Object.assign({key:i,"data-name":i,"data-disabled":v?!0:void 0},kt({class:[`${r}-tabs-tab`,g===i&&`${r}-tabs-tab--active`,v&&`${r}-tabs-tab--disabled`,f&&`${r}-tabs-tab--closable`,e&&`${r}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:h==="click"?this.activateTab:void 0,onMouseenter:h==="hover"?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),b("span",{class:`${r}-tabs-tab__label`},e?b(Wt,null,b("div",{class:`${r}-tabs-tab__height-placeholder`}," "),b(Bt,{clsPrefix:r},{default:()=>b(Yt,null)})):x?x():typeof S=="object"?S:Lt(S??i)),f&&this.type==="card"?b(At,{clsPrefix:r,class:`${r}-tabs-tab__close`,onClick:this.handleClose,disabled:v}):null))}}),_a=n("tabs",`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[d("segment-type",[n("tabs-rail",[R("&.transition-disabled",[n("tabs-capsule",`
 transition: none;
 `)])])]),d("top",[n("tab-pane",`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),d("left",[n("tab-pane",`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),d("left, right",`
 flex-direction: row;
 `,[n("tabs-bar",`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),n("tabs-tab",`
 padding: var(--n-tab-padding-vertical); 
 `)]),d("right",`
 flex-direction: row-reverse;
 `,[n("tab-pane",`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),n("tabs-bar",`
 left: 0;
 `)]),d("bottom",`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[n("tab-pane",`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),n("tabs-bar",`
 top: 0;
 `)]),n("tabs-rail",`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[n("tabs-capsule",`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),n("tabs-tab-wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[n("tabs-tab",`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[d("active",`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),R("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])])]),d("flex",[n("tabs-nav",`
 width: 100%;
 position: relative;
 `,[n("tabs-wrapper",`
 width: 100%;
 `,[n("tabs-tab",`
 margin-right: 0;
 `)])])]),n("tabs-nav",`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[B("prefix, suffix",`
 display: flex;
 align-items: center;
 `),B("prefix","padding-right: 16px;"),B("suffix","padding-left: 16px;")]),d("top, bottom",[R(">",[n("tabs-nav",[n("tabs-nav-scroll-wrapper",[R("&::before",`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),R("&::after",`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),d("shadow-start",[R("&::before",`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),d("shadow-end",[R("&::after",`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),d("left, right",[n("tabs-nav-scroll-content",`
 flex-direction: column;
 `),R(">",[n("tabs-nav",[n("tabs-nav-scroll-wrapper",[R("&::before",`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),R("&::after",`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),d("shadow-start",[R("&::before",`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),d("shadow-end",[R("&::after",`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),n("tabs-nav-scroll-wrapper",`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[n("tabs-nav-y-scroll",`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[R("&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb",`
 width: 0;
 height: 0;
 display: none;
 `)]),R("&::before, &::after",`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),n("tabs-nav-scroll-content",`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),n("tabs-wrapper",`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),n("tabs-tab-wrapper",`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),n("tabs-tab",`
 cursor: pointer;
 white-space: nowrap;
 flex-wrap: nowrap;
 display: inline-flex;
 align-items: center;
 color: var(--n-tab-text-color);
 font-size: var(--n-tab-font-size);
 background-clip: padding-box;
 padding: var(--n-tab-padding);
 transition:
 box-shadow .3s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[d("disabled",{cursor:"not-allowed"}),B("close",`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),B("label",`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),n("tabs-bar",`
 position: absolute;
 bottom: 0;
 height: 2px;
 border-radius: 1px;
 background-color: var(--n-bar-color);
 transition:
 left .2s var(--n-bezier),
 max-width .2s var(--n-bezier),
 opacity .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[R("&.transition-disabled",`
 transition: none;
 `),d("disabled",`
 background-color: var(--n-tab-text-color-disabled)
 `)]),n("tabs-pane-wrapper",`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),n("tab-pane",`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[R("&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),R("&.next-transition-leave-active, &.prev-transition-leave-active",`
 position: absolute;
 `),R("&.next-transition-enter-from, &.prev-transition-leave-to",`
 transform: translateX(32px);
 opacity: 0;
 `),R("&.next-transition-leave-to, &.prev-transition-enter-from",`
 transform: translateX(-32px);
 opacity: 0;
 `),R("&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to",`
 transform: translateX(0);
 opacity: 1;
 `)]),n("tabs-tab-pad",`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),d("line-type, bar-type",[n("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[R("&:hover",{color:"var(--n-tab-text-color-hover)"}),d("active",`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),d("disabled",{color:"var(--n-tab-text-color-disabled)"})])]),n("tabs-nav",[d("line-type",[d("top",[B("prefix, suffix",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),n("tabs-nav-scroll-content",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),n("tabs-bar",`
 bottom: -1px;
 `)]),d("left",[B("prefix, suffix",`
 border-right: 1px solid var(--n-tab-border-color);
 `),n("tabs-nav-scroll-content",`
 border-right: 1px solid var(--n-tab-border-color);
 `),n("tabs-bar",`
 right: -1px;
 `)]),d("right",[B("prefix, suffix",`
 border-left: 1px solid var(--n-tab-border-color);
 `),n("tabs-nav-scroll-content",`
 border-left: 1px solid var(--n-tab-border-color);
 `),n("tabs-bar",`
 left: -1px;
 `)]),d("bottom",[B("prefix, suffix",`
 border-top: 1px solid var(--n-tab-border-color);
 `),n("tabs-nav-scroll-content",`
 border-top: 1px solid var(--n-tab-border-color);
 `),n("tabs-bar",`
 top: -1px;
 `)]),B("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 `),n("tabs-nav-scroll-content",`
 transition: border-color .3s var(--n-bezier);
 `),n("tabs-bar",`
 border-radius: 0;
 `)]),d("card-type",[B("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 `),n("tabs-pad",`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),n("tabs-tab-pad",`
 transition: border-color .3s var(--n-bezier);
 `),n("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 border: 1px solid var(--n-tab-border-color);
 background-color: var(--n-tab-color);
 box-sizing: border-box;
 position: relative;
 vertical-align: bottom;
 display: flex;
 justify-content: space-between;
 font-size: var(--n-tab-font-size);
 color: var(--n-tab-text-color);
 `,[d("addable",`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[B("height-placeholder",`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),Ot("disabled",[R("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])]),d("closable","padding-right: 8px;"),d("active",`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),d("disabled","color: var(--n-tab-text-color-disabled);")])]),d("left, right",`
 flex-direction: column; 
 `,[B("prefix, suffix",`
 padding: var(--n-tab-padding-vertical);
 `),n("tabs-wrapper",`
 flex-direction: column;
 `),n("tabs-tab-wrapper",`
 flex-direction: column;
 `,[n("tabs-tab-pad",`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),d("top",[d("card-type",[n("tabs-scroll-padding","border-bottom: 1px solid var(--n-tab-border-color);"),B("prefix, suffix",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),n("tabs-tab",`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[d("active",`
 border-bottom: 1px solid #0000;
 `)]),n("tabs-tab-pad",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),n("tabs-pad",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),d("left",[d("card-type",[n("tabs-scroll-padding","border-right: 1px solid var(--n-tab-border-color);"),B("prefix, suffix",`
 border-right: 1px solid var(--n-tab-border-color);
 `),n("tabs-tab",`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[d("active",`
 border-right: 1px solid #0000;
 `)]),n("tabs-tab-pad",`
 border-right: 1px solid var(--n-tab-border-color);
 `),n("tabs-pad",`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),d("right",[d("card-type",[n("tabs-scroll-padding","border-left: 1px solid var(--n-tab-border-color);"),B("prefix, suffix",`
 border-left: 1px solid var(--n-tab-border-color);
 `),n("tabs-tab",`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[d("active",`
 border-left: 1px solid #0000;
 `)]),n("tabs-tab-pad",`
 border-left: 1px solid var(--n-tab-border-color);
 `),n("tabs-pad",`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),d("bottom",[d("card-type",[n("tabs-scroll-padding","border-top: 1px solid var(--n-tab-border-color);"),B("prefix, suffix",`
 border-top: 1px solid var(--n-tab-border-color);
 `),n("tabs-tab",`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[d("active",`
 border-top: 1px solid #0000;
 `)]),n("tabs-tab-pad",`
 border-top: 1px solid var(--n-tab-border-color);
 `),n("tabs-pad",`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),we=ya,Ca=Object.assign(Object.assign({},Ne.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:"click"},type:{type:String,default:"bar"},closable:Boolean,justifyContent:String,size:String,placement:{type:String,default:"top"},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),Ra=ae({name:"Tabs",props:Ca,slots:Object,setup(e,{slots:r}){var i,v,l,y;const{mergedClsPrefixRef:g,inlineThemeDisabled:f,mergedComponentPropsRef:h}=jt(e),x=Ne("Tabs","-tabs",_a,Ut,e,g),S=_(null),$=_(null),L=_(null),w=_(null),C=_(null),T=_(null),k=_(!0),W=_(!0),P=Le(e,["labelSize","size"]),A=X(()=>{var t,a;if(P.value)return P.value;const o=(a=(t=h==null?void 0:h.value)===null||t===void 0?void 0:t.Tabs)===null||a===void 0?void 0:a.size;return o||"medium"}),u=Le(e,["activeName","value"]),p=_((v=(i=u.value)!==null&&i!==void 0?i:e.defaultValue)!==null&&v!==void 0?v:r.default?(y=(l=ue(r.default())[0])===null||l===void 0?void 0:l.props)===null||y===void 0?void 0:y.name:null),s=Zt(u,p),m={id:0},I=X(()=>{if(!(!e.justifyContent||e.type==="card"))return{display:"flex",justifyContent:e.justifyContent}});ve(s,()=>{m.id=0,ne(),Re()});function F(){var t;const{value:a}=s;return a===null?null:(t=S.value)===null||t===void 0?void 0:t.querySelector(`[data-name="${a}"]`)}function Z(t){if(e.type==="card")return;const{value:a}=$;if(!a)return;const o=a.style.opacity==="0";if(t){const c=`${g.value}-tabs-bar--disabled`,{barWidth:z,placement:E}=e;if(t.dataset.disabled==="true"?a.classList.add(c):a.classList.remove(c),["top","bottom"].includes(E)){if(H(["top","maxHeight","height"]),typeof z=="number"&&t.offsetWidth>=z){const O=Math.floor((t.offsetWidth-z)/2)+t.offsetLeft;a.style.left=`${O}px`,a.style.maxWidth=`${z}px`}else a.style.left=`${t.offsetLeft}px`,a.style.maxWidth=`${t.offsetWidth}px`;a.style.width="8192px",o&&(a.style.transition="none"),a.offsetWidth,o&&(a.style.transition="",a.style.opacity="1")}else{if(H(["left","maxWidth","width"]),typeof z=="number"&&t.offsetHeight>=z){const O=Math.floor((t.offsetHeight-z)/2)+t.offsetTop;a.style.top=`${O}px`,a.style.maxHeight=`${z}px`}else a.style.top=`${t.offsetTop}px`,a.style.maxHeight=`${t.offsetHeight}px`;a.style.height="8192px",o&&(a.style.transition="none"),a.offsetHeight,o&&(a.style.transition="",a.style.opacity="1")}}}function ee(){if(e.type==="card")return;const{value:t}=$;t&&(t.style.opacity="0")}function H(t){const{value:a}=$;if(a)for(const o of t)a.style[o]=""}function ne(){if(e.type==="card")return;const t=F();t?Z(t):ee()}function Re(){var t;const a=(t=C.value)===null||t===void 0?void 0:t.$el;if(!a)return;const o=F();if(!o)return;const{scrollLeft:c,offsetWidth:z}=a,{offsetLeft:E,offsetWidth:O}=o;c>E?a.scrollTo({top:0,left:E,behavior:"smooth"}):E+O>c+z&&a.scrollTo({top:0,left:E+O-z,behavior:"smooth"})}const re=_(null);let ce=0,V=null;function Fe(t){const a=re.value;if(a){ce=t.getBoundingClientRect().height;const o=`${ce}px`,c=()=>{a.style.height=o,a.style.maxHeight=o};V?(c(),V(),V=null):V=c}}function Me(t){const a=re.value;if(a){const o=t.getBoundingClientRect().height,c=()=>{document.body.offsetHeight,a.style.maxHeight=`${o}px`,a.style.height=`${Math.max(ce,o)}px`};V?(V(),V=null,c()):V=c}}function Ve(){const t=re.value;if(t){t.style.maxHeight="",t.style.height="";const{paneWrapperStyle:a}=e;if(typeof a=="string")t.style.cssText=a;else if(a){const{maxHeight:o,height:c}=a;o!==void 0&&(t.style.maxHeight=o),c!==void 0&&(t.style.height=c)}}}const Te={value:[]},ze=_("next");function Ue(t){const a=s.value;let o="next";for(const c of Te.value){if(c===a)break;if(c===t){o="prev";break}}ze.value=o,Xe(t)}function Xe(t){const{onActiveNameChange:a,onUpdateValue:o,"onUpdate:value":c}=e;a&&ie(a,t),o&&ie(o,t),c&&ie(c,t),p.value=t}function Je(t){const{onClose:a}=e;a&&ie(a,t)}function $e(){const{value:t}=$;if(!t)return;const a="transition-disabled";t.classList.add(a),ne(),t.classList.remove(a)}const J=_(null);function be({transitionDisabled:t}){const a=S.value;if(!a)return;t&&a.classList.add("transition-disabled");const o=F();o&&J.value&&(J.value.style.width=`${o.offsetWidth}px`,J.value.style.height=`${o.offsetHeight}px`,J.value.style.transform=`translateX(${o.offsetLeft-Dt(getComputedStyle(a).paddingLeft)}px)`,t&&J.value.offsetWidth),t&&a.classList.remove("transition-disabled")}ve([s],()=>{e.type==="segment"&&ge(()=>{be({transitionDisabled:!1})})}),It(()=>{e.type==="segment"&&be({transitionDisabled:!0})});let Pe=0;function Ge(t){var a;if(t.contentRect.width===0&&t.contentRect.height===0||Pe===t.contentRect.width)return;Pe=t.contentRect.width;const{type:o}=e;if((o==="line"||o==="bar")&&$e(),o!=="segment"){const{placement:c}=e;fe((c==="top"||c==="bottom"?(a=C.value)===null||a===void 0?void 0:a.$el:T.value)||null)}}const qe=we(Ge,64);ve([()=>e.justifyContent,()=>e.size],()=>{ge(()=>{const{type:t}=e;(t==="line"||t==="bar")&&$e()})});const G=_(!1);function Ye(t){var a;const{target:o,contentRect:{width:c,height:z}}=t,E=o.parentElement.parentElement.offsetWidth,O=o.parentElement.parentElement.offsetHeight,{placement:Y}=e;if(!G.value)Y==="top"||Y==="bottom"?E<c&&(G.value=!0):O<z&&(G.value=!0);else{const{value:te}=w;if(!te)return;Y==="top"||Y==="bottom"?E-c>te.$el.offsetWidth&&(G.value=!1):O-z>te.$el.offsetHeight&&(G.value=!1)}fe(((a=C.value)===null||a===void 0?void 0:a.$el)||null)}const Ke=we(Ye,64);function Qe(){const{onAdd:t}=e;t&&t(),ge(()=>{const a=F(),{value:o}=C;!a||!o||o.scrollTo({left:a.offsetLeft,top:0,behavior:"smooth"})})}function fe(t){if(!t)return;const{placement:a}=e;if(a==="top"||a==="bottom"){const{scrollLeft:o,scrollWidth:c,offsetWidth:z}=t;k.value=o<=0,W.value=o+z>=c}else{const{scrollTop:o,scrollHeight:c,offsetHeight:z}=t;k.value=o<=0,W.value=o+z>=c}}const Ze=we(t=>{fe(t.target)},64);Jt(Ce,{triggerRef:D(e,"trigger"),tabStyleRef:D(e,"tabStyle"),tabClassRef:D(e,"tabClass"),addTabStyleRef:D(e,"addTabStyle"),addTabClassRef:D(e,"addTabClass"),paneClassRef:D(e,"paneClass"),paneStyleRef:D(e,"paneStyle"),mergedClsPrefixRef:g,typeRef:D(e,"type"),closableRef:D(e,"closable"),valueRef:s,tabChangeIdRef:m,onBeforeLeaveRef:D(e,"onBeforeLeave"),activateTab:Ue,handleClose:Je,handleAdd:Qe}),Qt(()=>{ne(),Re()}),Ht(()=>{const{value:t}=L;if(!t)return;const{value:a}=g,o=`${a}-tabs-nav-scroll-wrapper--shadow-start`,c=`${a}-tabs-nav-scroll-wrapper--shadow-end`;k.value?t.classList.remove(o):t.classList.add(o),W.value?t.classList.remove(c):t.classList.add(c)});const et={syncBarPosition:()=>{ne()}},tt=()=>{be({transitionDisabled:!0})},ke=X(()=>{const{value:t}=A,{type:a}=e,o={card:"Card",bar:"Bar",line:"Line",segment:"Segment"}[a],c=`${t}${o}`,{self:{barColor:z,closeIconColor:E,closeIconColorHover:O,closeIconColorPressed:Y,tabColor:te,tabBorderColor:at,paneTextColor:nt,tabFontWeight:rt,tabBorderRadius:ot,tabFontWeightActive:st,colorSegment:it,fontWeightStrong:lt,tabColorSegment:dt,closeSize:ct,closeIconSize:bt,closeColorHover:ft,closeColorPressed:ut,closeBorderRadius:pt,[N("panePadding",t)]:oe,[N("tabPadding",c)]:vt,[N("tabPaddingVertical",c)]:gt,[N("tabGap",c)]:ht,[N("tabGap",`${c}Vertical`)]:mt,[N("tabTextColor",a)]:xt,[N("tabTextColorActive",a)]:yt,[N("tabTextColorHover",a)]:wt,[N("tabTextColorDisabled",a)]:St,[N("tabFontSize",t)]:_t},common:{cubicBezierEaseInOut:Ct}}=x.value;return{"--n-bezier":Ct,"--n-color-segment":it,"--n-bar-color":z,"--n-tab-font-size":_t,"--n-tab-text-color":xt,"--n-tab-text-color-active":yt,"--n-tab-text-color-disabled":St,"--n-tab-text-color-hover":wt,"--n-pane-text-color":nt,"--n-tab-border-color":at,"--n-tab-border-radius":ot,"--n-close-size":ct,"--n-close-icon-size":bt,"--n-close-color-hover":ft,"--n-close-color-pressed":ut,"--n-close-border-radius":pt,"--n-close-icon-color":E,"--n-close-icon-color-hover":O,"--n-close-icon-color-pressed":Y,"--n-tab-color":te,"--n-tab-font-weight":rt,"--n-tab-font-weight-active":st,"--n-tab-padding":vt,"--n-tab-padding-vertical":gt,"--n-tab-gap":ht,"--n-tab-gap-vertical":mt,"--n-pane-padding-left":se(oe,"left"),"--n-pane-padding-right":se(oe,"right"),"--n-pane-padding-top":se(oe,"top"),"--n-pane-padding-bottom":se(oe,"bottom"),"--n-font-weight-strong":lt,"--n-tab-color-segment":dt}}),q=f?Nt("tabs",X(()=>`${A.value[0]}${e.type[0]}`),ke,e):void 0;return Object.assign({mergedClsPrefix:g,mergedValue:s,renderedNames:new Set,segmentCapsuleElRef:J,tabsPaneWrapperRef:re,tabsElRef:S,barElRef:$,addTabInstRef:w,xScrollInstRef:C,scrollWrapperElRef:L,addTabFixed:G,tabWrapperStyle:I,handleNavResize:qe,mergedSize:A,handleScroll:Ze,handleTabsResize:Ke,cssVars:f?void 0:ke,themeClass:q==null?void 0:q.themeClass,animationDirection:ze,renderNameListRef:Te,yScrollElRef:T,handleSegmentResize:tt,onAnimationBeforeLeave:Fe,onAnimationEnter:Me,onAnimationAfterEnter:Ve,onRender:q==null?void 0:q.onRender},et)},render(){const{mergedClsPrefix:e,type:r,placement:i,addTabFixed:v,addable:l,mergedSize:y,renderNameListRef:g,onRender:f,paneWrapperClass:h,paneWrapperStyle:x,$slots:{default:S,prefix:$,suffix:L}}=this;f==null||f();const w=S?ue(S()).filter(p=>p.type.__TAB_PANE__===!0):[],C=S?ue(S()).filter(p=>p.type.__TAB__===!0):[],T=!C.length,k=r==="card",W=r==="segment",P=!k&&!W&&this.justifyContent;g.value=[];const A=()=>{const p=b("div",{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},P?null:b("div",{class:`${e}-tabs-scroll-padding`,style:i==="top"||i==="bottom"?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),T?w.map((s,m)=>(g.value.push(s.props.name),Se(b(_e,Object.assign({},s.props,{internalCreatedByPane:!0,internalLeftPadded:m!==0&&(!P||P==="center"||P==="start"||P==="end")}),s.children?{default:s.children.tab}:void 0)))):C.map((s,m)=>(g.value.push(s.props.name),Se(m!==0&&!P?Ie(s):s))),!v&&l&&k?je(l,(T?w.length:C.length)!==0):null,P?null:b("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return b("div",{ref:"tabsElRef",class:`${e}-tabs-nav-scroll-content`},k&&l?b(pe,{onResize:this.handleTabsResize},{default:()=>p}):p,k?b("div",{class:`${e}-tabs-pad`}):null,k?null:b("div",{ref:"barElRef",class:`${e}-tabs-bar`}))},u=W?"top":i;return b("div",{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${r}-type`,`${e}-tabs--${y}-size`,P&&`${e}-tabs--flex`,`${e}-tabs--${u}`],style:this.cssVars},b("div",{class:[`${e}-tabs-nav--${r}-type`,`${e}-tabs-nav--${u}`,`${e}-tabs-nav`]},We($,p=>p&&b("div",{class:`${e}-tabs-nav__prefix`},p)),W?b(pe,{onResize:this.handleSegmentResize},{default:()=>b("div",{class:`${e}-tabs-rail`,ref:"tabsElRef"},b("div",{class:`${e}-tabs-capsule`,ref:"segmentCapsuleElRef"},b("div",{class:`${e}-tabs-wrapper`},b("div",{class:`${e}-tabs-tab`}))),T?w.map((p,s)=>(g.value.push(p.props.name),b(_e,Object.assign({},p.props,{internalCreatedByPane:!0,internalLeftPadded:s!==0}),p.children?{default:p.children.tab}:void 0))):C.map((p,s)=>(g.value.push(p.props.name),s===0?p:Ie(p))))}):b(pe,{onResize:this.handleNavResize},{default:()=>b("div",{class:`${e}-tabs-nav-scroll-wrapper`,ref:"scrollWrapperElRef"},["top","bottom"].includes(u)?b(sa,{ref:"xScrollInstRef",onScroll:this.handleScroll},{default:A}):b("div",{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:"yScrollElRef"},A()))}),v&&l&&k?je(l,!0):null,We(L,p=>p&&b("div",{class:`${e}-tabs-nav__suffix`},p))),T&&(this.animated&&(u==="top"||u==="bottom")?b("div",{ref:"tabsPaneWrapperRef",style:x,class:[`${e}-tabs-pane-wrapper`,h]},Oe(w,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):Oe(w,this.mergedValue,this.renderedNames)))}});function Oe(e,r,i,v,l,y,g){const f=[];return e.forEach(h=>{const{name:x,displayDirective:S,"display-directive":$}=h.props,L=C=>S===C||$===C,w=r===x;if(h.key!==void 0&&(h.key=x),w||L("show")||L("show:lazy")&&i.has(x)){i.has(x)||i.add(x);const C=!L("if");f.push(C?Ft(h,[[Xt,w]]):h)}}),g?b(Mt,{name:`${g}-transition`,onBeforeLeave:v,onEnter:l,onAfterEnter:y},{default:()=>f}):f}function je(e,r){return b(_e,{ref:"addTabInstRef",key:"__addable",name:"__addable",internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:r,disabled:typeof e=="object"&&e.disabled})}function Ie(e){const r=Vt(e);return r.props?r.props.internalLeftPadded=!0:r.props={internalLeftPadded:!0},r}function Se(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes("internalLeftPadded")||e.dynamicProps.push("internalLeftPadded"):e.dynamicProps=["internalLeftPadded"],e}const Ta={class:"flex gap-4 h-[calc(100vh-120px)]"},za={class:"w-1/2 flex flex-col gap-2"},$a={class:"flex items-center gap-3 mb-2"},Pa={class:"flex gap-2"},ka={class:"w-1/2 flex flex-col"},Wa={class:"flex items-center gap-3 mb-2"},Ba={class:"flex-1 border rounded-lg overflow-auto p-4 bg-zinc-900/50"},La={key:0,class:"text-sm whitespace-pre-wrap font-mono"},Aa={key:1,class:"flex items-center justify-center h-full text-gray-500 text-sm"},Ua=ae({__name:"Playground",setup(e){const r=ea(),i=_("openai"),v=_("gpt-4o-mini"),l=_(!1),y=_(!1),g=_(""),f=_(null),h=_(null),x=_(null),S=[{label:"OpenAI",value:"openai"},{label:"Anthropic",value:"anthropic"}],$=[{label:"GPT-4o",value:"gpt-4o"},{label:"GPT-4o Mini",value:"gpt-4o-mini"},{label:"Claude Sonnet 4",value:"claude-sonnet-4-20250514"}],L=X(()=>i.value==="anthropic"?JSON.stringify({model:v.value,max_tokens:1024,messages:[{role:"user",content:"Hello, introduce yourself briefly."}],stream:l.value},null,2):JSON.stringify({model:v.value,messages:[{role:"user",content:"Hello, introduce yourself briefly."}],stream:l.value,temperature:.7},null,2)),w=_(L.value),C=X(()=>i.value==="anthropic"?"/v1/messages":"/v1/chat/completions"),T=X(()=>{const A=localStorage.getItem("token")||"sk-your-key",u=w.value.replace(/\n/g,"\\n").replace(/"/g,'\\"');return`curl -X POST "${window.location.origin}${C.value}" \\
  -H "Authorization: Bearer ${A}" \\
  -H "Content-Type: application/json" \\
  -d "${u}"`});async function k(){var u,p,s;y.value=!0,g.value="",f.value=null,h.value=null,x.value=null;const A=Date.now();try{const m=await qt.post(C.value,JSON.parse(w.value),{validateStatus:()=>!0});h.value=Date.now()-A,f.value=m.status,(u=m.data)!=null&&u.usage&&(x.value=`in:${m.data.usage.prompt_tokens||0} out:${m.data.usage.completion_tokens||0}`),g.value=JSON.stringify(m.data,null,2)}catch(m){h.value=Date.now()-A,f.value=((p=m.response)==null?void 0:p.status)||0,g.value=JSON.stringify(((s=m.response)==null?void 0:s.data)||{error:m.message},null,2)}finally{y.value=!1}}function W(){navigator.clipboard.writeText(w.value),r.success("JSON copied")}function P(){navigator.clipboard.writeText(T.value),r.success("cURL copied")}return(A,u)=>{const p=aa,s=ra,m=ta,I=wa,F=Ra,Z=Gt,ee=na;return K(),he("div",Ta,[U("div",za,[U("div",$a,[j(p,{value:i.value,"onUpdate:value":u[0]||(u[0]=H=>i.value=H),options:S,style:{width:"120px"}},null,8,["value"]),j(p,{value:v.value,"onUpdate:value":u[1]||(u[1]=H=>v.value=H),options:$,style:{width:"180px"}},null,8,["value"]),j(s,{value:l.value,"onUpdate:value":u[2]||(u[2]=H=>l.value=H)},null,8,["value"]),u[4]||(u[4]=U("span",{class:"text-xs text-gray-400 ml-1"},"Stream",-1))]),j(F,{type:"segment"},{default:M(()=>[j(I,{name:"json",tab:"JSON"},{default:M(()=>[j(m,{value:w.value,"onUpdate:value":u[3]||(u[3]=H=>w.value=H),type:"textarea",autosize:{minRows:12,maxRows:30},class:"font-mono text-sm"},null,8,["value"])]),_:1}),j(I,{name:"curl",tab:"cURL"},{default:M(()=>[j(m,{value:T.value,type:"textarea",readonly:"",rows:8,class:"font-mono text-xs"},null,8,["value"])]),_:1})]),_:1}),U("div",Pa,[j(Z,{type:"primary",loading:y.value,onClick:k},{default:M(()=>[...u[5]||(u[5]=[Q("Send",-1)])]),_:1},8,["loading"]),j(Z,{onClick:W},{default:M(()=>[...u[6]||(u[6]=[Q("Copy JSON",-1)])]),_:1}),j(Z,{onClick:P},{default:M(()=>[...u[7]||(u[7]=[Q("Copy cURL",-1)])]),_:1})])]),U("div",ka,[U("div",Wa,[u[8]||(u[8]=U("span",{class:"text-sm text-gray-400"},"Response",-1)),f.value?(K(),me(ee,{key:0,type:f.value<400?"success":"error",size:"small"},{default:M(()=>[Q(le(f.value),1)]),_:1},8,["type"])):xe("",!0),h.value?(K(),me(ee,{key:1,size:"small",type:"info"},{default:M(()=>[Q(le(h.value)+"ms",1)]),_:1})):xe("",!0),x.value?(K(),me(ee,{key:2,size:"small",type:"info"},{default:M(()=>[Q(le(x.value),1)]),_:1})):xe("",!0)]),U("div",Ba,[g.value?(K(),he("pre",La,le(g.value),1)):(K(),he("div",Aa," Send a request to see the response "))])])])}}});export{Ua as default};
