import{_ as J,a as X}from"./Grid-0KxkxFCp.js";import{n as s,A as z,d as k,i as o,a0 as S,q as A,t as w,a1 as j,x as B,y,a2 as Y,p as $,C as h,a3 as R,G as N,a4 as Z,a5 as ee,m as te,z as ne,a6 as ie,N as T,a7 as I,L as E,a8 as se,D as oe,F,a9 as re,aa as g,E as O,c as ae,e as le,a as l,w as m,_ as ce,o as de}from"./index-CNKoLl3Y.js";import{g as pe}from"./get-slot-Bk_rJcZu.js";import{F as ue}from"./Checkmark-N_VeJHPt.js";import"./next-frame-once-C5Ksf8W7.js";const fe=s("statistic",[z("label",`
 font-weight: var(--n-label-font-weight);
 transition: .3s color var(--n-bezier);
 font-size: var(--n-label-font-size);
 color: var(--n-label-text-color);
 `),s("statistic-value",`
 margin-top: 4px;
 font-weight: var(--n-value-font-weight);
 `,[z("prefix",`
 margin: 0 4px 0 0;
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-prefix-text-color);
 `,[s("icon",{verticalAlign:"-0.125em"})]),z("content",`
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-text-color);
 `),z("suffix",`
 margin: 0 0 0 4px;
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-suffix-text-color);
 `,[s("icon",{verticalAlign:"-0.125em"})])])]),ve=Object.assign(Object.assign({},w.props),{tabularNums:Boolean,label:String,value:[String,Number]}),me=k({name:"Statistic",props:ve,slots:Object,setup(e){const{mergedClsPrefixRef:t,inlineThemeDisabled:n,mergedRtlRef:i}=A(e),c=w("Statistic","-statistic",fe,Y,e,t),u=j("Statistic",i,t),r=y(()=>{const{self:{labelFontWeight:C,valueFontSize:x,valueFontWeight:b,valuePrefixTextColor:f,labelTextColor:v,valueSuffixTextColor:a,valueTextColor:d,labelFontSize:_},common:{cubicBezierEaseInOut:P}}=c.value;return{"--n-bezier":P,"--n-label-font-size":_,"--n-label-font-weight":C,"--n-label-text-color":v,"--n-value-font-weight":b,"--n-value-font-size":x,"--n-value-prefix-text-color":f,"--n-value-suffix-text-color":a,"--n-value-text-color":d}}),p=n?B("statistic",void 0,r,e):void 0;return{rtlEnabled:u,mergedClsPrefix:t,cssVars:n?void 0:r,themeClass:p==null?void 0:p.themeClass,onRender:p==null?void 0:p.onRender}},render(){var e;const{mergedClsPrefix:t,$slots:{default:n,label:i,prefix:c,suffix:u}}=this;return(e=this.onRender)===null||e===void 0||e.call(this),o("div",{class:[`${t}-statistic`,this.themeClass,this.rtlEnabled&&`${t}-statistic--rtl`],style:this.cssVars},S(i,r=>o("div",{class:`${t}-statistic__label`},this.label||r)),o("div",{class:`${t}-statistic-value`,style:{fontVariantNumeric:this.tabularNums?"tabular-nums":""}},S(c,r=>r&&o("span",{class:`${t}-statistic-value__prefix`},r)),this.value!==void 0?o("span",{class:`${t}-statistic-value__content`},this.value):S(n,r=>r&&o("span",{class:`${t}-statistic-value__content`},r)),S(u,r=>r&&o("span",{class:`${t}-statistic-value__suffix`},r))))}}),he=s("steps",`
 width: 100%;
 display: flex;
`,[s("step",`
 position: relative;
 display: flex;
 flex: 1;
 `,[$("disabled","cursor: not-allowed"),$("clickable",`
 cursor: pointer;
 `),h("&:last-child",[s("step-splitor","display: none;")])]),s("step-splitor",`
 background-color: var(--n-splitor-color);
 margin-top: calc(var(--n-step-header-font-size) / 2);
 height: 1px;
 flex: 1;
 align-self: flex-start;
 margin-left: 12px;
 margin-right: 12px;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),s("step-content","flex: 1;",[s("step-content-header",`
 color: var(--n-header-text-color);
 margin-top: calc(var(--n-indicator-size) / 2 - var(--n-step-header-font-size) / 2);
 line-height: var(--n-step-header-font-size);
 font-size: var(--n-step-header-font-size);
 position: relative;
 display: flex;
 font-weight: var(--n-step-header-font-weight);
 margin-left: 9px;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[z("title",`
 white-space: nowrap;
 flex: 0;
 `)]),z("description",`
 color: var(--n-description-text-color);
 margin-top: 12px;
 margin-left: 9px;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `)]),s("step-indicator",`
 background-color: var(--n-indicator-color);
 box-shadow: 0 0 0 1px var(--n-indicator-border-color);
 height: var(--n-indicator-size);
 width: var(--n-indicator-size);
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 `,[s("step-indicator-slot",`
 position: relative;
 width: var(--n-indicator-icon-size);
 height: var(--n-indicator-icon-size);
 font-size: var(--n-indicator-icon-size);
 line-height: var(--n-indicator-icon-size);
 `,[z("index",`
 display: inline-block;
 text-align: center;
 position: absolute;
 left: 0;
 top: 0;
 white-space: nowrap;
 font-size: var(--n-indicator-index-font-size);
 width: var(--n-indicator-icon-size);
 height: var(--n-indicator-icon-size);
 line-height: var(--n-indicator-icon-size);
 color: var(--n-indicator-text-color);
 transition: color .3s var(--n-bezier);
 `,[R()]),s("icon",`
 color: var(--n-indicator-text-color);
 transition: color .3s var(--n-bezier);
 `,[R()]),s("base-icon",`
 color: var(--n-indicator-text-color);
 transition: color .3s var(--n-bezier);
 `,[R()])])]),$("vertical","flex-direction: column;",[N("show-description",[h(">",[s("step","padding-bottom: 8px;")])]),h(">",[s("step","margin-bottom: 16px;",[h("&:last-child","margin-bottom: 0;"),h(">",[s("step-indicator",[h(">",[s("step-splitor",`
 position: absolute;
 bottom: -8px;
 width: 1px;
 margin: 0 !important;
 left: calc(var(--n-indicator-size) / 2);
 height: calc(100% - var(--n-indicator-size));
 `)])]),s("step-content",[z("description","margin-top: 8px;")])])])])]),$("content-bottom",[N("vertical",[h(">",[s("step","flex-direction: column",[h(">",[s("step-line","display: flex;",[h(">",[s("step-splitor",`
 margin-top: 0;
 align-self: center;
 `)])])]),h(">",[s("step-content","margin-top: calc(var(--n-indicator-size) / 2 - var(--n-step-header-font-size) / 2);",[s("step-content-header",`
 margin-left: 0;
 `),s("step-content__description",`
 margin-left: 0;
 `)])])])])])])]);function ge(e,t){return typeof e!="object"||e===null||Array.isArray(e)?null:(e.props||(e.props={}),e.props.internalIndex=t+1,e)}function xe(e){return e.map((t,n)=>ge(t,n))}const be=Object.assign(Object.assign({},w.props),{current:Number,status:{type:String,default:"process"},size:{type:String,default:"medium"},vertical:Boolean,contentPlacement:{type:String,default:"right"},"onUpdate:current":[Function,Array],onUpdateCurrent:[Function,Array]}),V=te("n-steps"),_e=k({name:"Steps",props:be,slots:Object,setup(e,{slots:t}){const{mergedClsPrefixRef:n,mergedRtlRef:i}=A(e),c=j("Steps",i,n),u=w("Steps","-steps",he,ee,e,n);return ne(V,{props:e,mergedThemeRef:u,mergedClsPrefixRef:n,stepsSlots:t}),{mergedClsPrefix:n,rtlEnabled:c}},render(){const{mergedClsPrefix:e}=this;return o("div",{class:[`${e}-steps`,this.rtlEnabled&&`${e}-steps--rtl`,this.vertical&&`${e}-steps--vertical`,this.contentPlacement==="bottom"&&`${e}-steps--content-bottom`]},xe(Z(pe(this))))}}),ze={status:String,title:String,description:String,disabled:Boolean,internalIndex:{type:Number,default:0}},Ce=k({name:"Step",props:ze,slots:Object,setup(e){const t=oe(V,null);t||se("step","`n-step` must be placed inside `n-steps`.");const{inlineThemeDisabled:n}=A(),{props:i,mergedThemeRef:c,mergedClsPrefixRef:u,stepsSlots:r}=t,p=F(i,"vertical"),C=F(i,"contentPlacement"),x=y(()=>{const{status:a}=e;if(a)return a;{const{internalIndex:d}=e,{current:_}=i;if(_===void 0)return"process";if(d<_)return"finish";if(d===_)return i.status||"process";if(d>_)return"wait"}return"process"}),b=y(()=>{const{value:a}=x,{size:d}=i,{common:{cubicBezierEaseInOut:_},self:{stepHeaderFontWeight:P,[g("stepHeaderFontSize",d)]:U,[g("indicatorIndexFontSize",d)]:D,[g("indicatorSize",d)]:W,[g("indicatorIconSize",d)]:H,[g("indicatorTextColor",a)]:K,[g("indicatorBorderColor",a)]:M,[g("headerTextColor",a)]:L,[g("splitorColor",a)]:G,[g("indicatorColor",a)]:q,[g("descriptionTextColor",a)]:Q}}=c.value;return{"--n-bezier":_,"--n-description-text-color":Q,"--n-header-text-color":L,"--n-indicator-border-color":M,"--n-indicator-color":q,"--n-indicator-icon-size":H,"--n-indicator-index-font-size":D,"--n-indicator-size":W,"--n-indicator-text-color":K,"--n-splitor-color":G,"--n-step-header-font-size":U,"--n-step-header-font-weight":P}}),f=n?B("step",y(()=>{const{value:a}=x,{size:d}=i;return`${a[0]}${d[0]}`}),b,i):void 0,v=y(()=>{if(e.disabled)return;const{onUpdateCurrent:a,"onUpdate:current":d}=i;return a||d?()=>{a&&O(a,e.internalIndex),d&&O(d,e.internalIndex)}:void 0});return{stepsSlots:r,mergedClsPrefix:u,vertical:p,mergedStatus:x,handleStepClick:v,cssVars:n?void 0:b,themeClass:f==null?void 0:f.themeClass,onRender:f==null?void 0:f.onRender,contentPlacement:C}},render(){const{mergedClsPrefix:e,onRender:t,handleStepClick:n,disabled:i,contentPlacement:c,vertical:u}=this,r=S(this.$slots.default,f=>{const v=f||this.description;return v?o("div",{class:`${e}-step-content__description`},v):null}),p=o("div",{class:`${e}-step-splitor`}),C=o("div",{class:`${e}-step-indicator`,key:c},o("div",{class:`${e}-step-indicator-slot`},o(ie,null,{default:()=>S(this.$slots.icon,f=>{const{mergedStatus:v,stepsSlots:a}=this;return v==="finish"||v==="error"?v==="finish"?o(T,{clsPrefix:e,key:"finish"},{default:()=>I(a["finish-icon"],()=>[o(ue,null)])}):v==="error"?o(T,{clsPrefix:e,key:"error"},{default:()=>I(a["error-icon"],()=>[o(re,null)])}):null:f||o("div",{key:this.internalIndex,class:`${e}-step-indicator-slot__index`},this.internalIndex)})})),u?p:null),x=o("div",{class:`${e}-step-content`},o("div",{class:`${e}-step-content-header`},o("div",{class:`${e}-step-content-header__title`},I(this.$slots.title,()=>[this.title])),!u&&c==="right"?p:null),r);let b;return!u&&c==="bottom"?b=o(E,null,o("div",{class:`${e}-step-line`},C,p),x):b=o(E,null,C,x),t==null||t(),o("div",{class:[`${e}-step`,i&&`${e}-step--disabled`,!i&&n&&`${e}-step--clickable`,this.themeClass,r&&`${e}-step--show-description`,`${e}-step--${this.mergedStatus}-status`],style:this.cssVars,onClick:n},b)}}),Se=(e,t)=>{const n=e.__vccOpts||e;for(const[i,c]of t)n[i]=c;return n},ye={};function $e(e,t){const n=me,i=ce,c=J,u=X,r=Ce,p=_e;return de(),ae("div",null,[t[0]||(t[0]=le("h2",{class:"text-xl font-semibold mb-6"},"Overview",-1)),l(u,{cols:4,"x-gap":16,"y-gap":16,responsive:"screen"},{default:m(()=>[l(c,null,{default:m(()=>[l(i,null,{default:m(()=>[l(n,{label:"Active API Keys",value:0})]),_:1})]),_:1}),l(c,null,{default:m(()=>[l(i,null,{default:m(()=>[l(n,{label:"Providers",value:0})]),_:1})]),_:1}),l(c,null,{default:m(()=>[l(i,null,{default:m(()=>[l(n,{label:"Endpoints",value:0})]),_:1})]),_:1}),l(c,null,{default:m(()=>[l(i,null,{default:m(()=>[l(n,{label:"Model Routes",value:0})]),_:1})]),_:1})]),_:1}),l(i,{class:"mt-6",title:"Quick Start"},{default:m(()=>[l(p,{current:0,vertical:""},{default:m(()=>[l(r,{title:"Create a Provider",description:"Register an upstream AI provider (e.g., OpenAI, Anthropic, DeepSeek)"}),l(r,{title:"Add an Endpoint",description:"Configure the provider endpoint URL, protocol support, and API key"}),l(r,{title:"Create a Model Route",description:"Map model aliases to upstream models and protocols"}),l(r,{title:"Generate an API Key",description:"Create API keys to access models through the gateway"}),l(r,{title:"Start Using",description:"Use Chat, Playground, or integrate via OpenAI/Anthropic compatible API"})]),_:1})]),_:1})])}const Ae=Se(ye,[["render",$e]]);export{Ae as default};
