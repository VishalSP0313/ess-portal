import{C as X,J as ee,K as re,N as te,O as ne,W as ie,X as ae,a as U,d as Y,g as Z,l as $}from"./chunk-OYOOBKU6.js";import"./chunk-GTXCIVHX.js";import{A as le,B as pe,C as ue,d as j,e as G,f as K,h as q,u as J,v as oe,w as se,x as ce,y as me,z as de}from"./chunk-R4UHNKMR.js";import{$b as z,Ab as _,Bb as B,Fb as x,Gb as W,Kb as y,Lb as v,Mb as b,Qa as s,Qb as D,Rb as w,Sb as h,Tb as N,Ub as d,W as S,Wb as F,Y as P,Za as T,Zb as V,_ as M,_b as L,da as E,db as f,dc as H,ea as I,eb as R,fa as C,ga as O,ib as l,nc as Q,ob as p,rb as c,rc as k,sb as i,tb as o,ub as g,wa as A}from"./chunk-YRTN5C3M.js";var ve=["determinateSpinner"];function be(n,a){if(n&1&&(C(),i(0,"svg",11),g(1,"circle",12),o()),n&2){let e=W();p("viewBox",e._viewBox()),s(),w("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),p("r",e._circleRadius())}}var we=new P("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:ge})}),ge=100,ke=10,he=(()=>{class n{_elementRef=M(A);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=M(we),r=X(),t=this._elementRef.nativeElement;this._noopAnimations=r==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=t.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&r==="reduced-motion"&&t.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=ge;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-ke)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=f({type:n,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(r,t){if(r&1&&y(ve,5),r&2){let m;v(m=b())&&(t._determinateCircle=m.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(r,t){r&2&&(p("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",t.mode==="determinate"?t.value:null)("mode",t.mode),N("mat-"+t.color),w("width",t.diameter,"px")("height",t.diameter,"px")("--mat-progress-spinner-size",t.diameter+"px")("--mat-progress-spinner-active-indicator-width",t.diameter+"px"),h("_mat-animation-noopable",t._noopAnimations)("mdc-circular-progress--indeterminate",t.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",k],diameter:[2,"diameter","diameter",k],strokeWidth:[2,"strokeWidth","strokeWidth",k]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(r,t){if(r&1&&(l(0,be,2,8,"ng-template",null,0,H),i(2,"div",2,1),C(),i(4,"svg",3),g(5,"circle",4),o()(),O(),i(6,"div",5)(7,"div",6)(8,"div",7),_(9,8),o(),i(10,"div",9),_(11,8),o(),i(12,"div",10),_(13,8),o()()()),r&2){let m=D(1);s(4),p("viewBox",t._viewBox()),s(),w("stroke-dasharray",t._strokeCircumference(),"px")("stroke-dashoffset",t._strokeDashOffset(),"px")("stroke-width",t._circleStrokeWidth(),"%"),p("r",t._circleRadius()),s(4),c("ngTemplateOutlet",m),s(2),c("ngTemplateOutlet",m),s(2),c("ngTemplateOutlet",m)}},dependencies:[K],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var fe=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275mod=R({type:n});static \u0275inj=S({imports:[J]})}return n})();var Ce=["chatBody"];function xe(n,a){n&1&&(i(0,"div",14)(1,"mat-icon"),d(2,"smart_toy"),o()())}function Se(n,a){n&1&&(i(0,"div",14)(1,"mat-icon"),d(2,"person"),o()())}function Pe(n,a){if(n&1&&(i(0,"div",11),l(1,xe,3,0,"div",12),i(2,"div",13),d(3),o(),l(4,Se,3,0,"div",12),o()),n&2){let e=a.$implicit;h("user-row",e.role==="user"),s(),c("ngIf",e.role==="assistant"),s(),h("user-bubble",e.role==="user")("assistant-bubble",e.role==="assistant"),s(),F(" ",e.content," "),s(),c("ngIf",e.role==="user")}}function Ee(n,a){n&1&&(i(0,"div",11)(1,"div",14)(2,"mat-icon"),d(3,"smart_toy"),o()(),i(4,"div",15),g(5,"mat-spinner",16),o()())}var _e=class n{constructor(a){this.cdr=a}chatBody;userInput="";isLoading=!1;messages=[{role:"assistant",content:`Hi! I'm your HR Policy Assistant. Ask me anything about leave policies, attendance rules, or company benefits.

(Note: This is currently running on mock responses. Real AI integration with .NET RAG backend coming soon!)`}];policyAnswers=[{keywords:["sick","sick leave"],answer:"According to HR policy, you are entitled to 12 sick leaves per year."},{keywords:["casual","casual leave"],answer:"You get 8 casual leaves per year as per company policy."},{keywords:["annual leave","vacation"],answer:"Employees get 15 annual leaves per year, accrued monthly."},{keywords:["probation"],answer:"New employees are on probation for 6 months from their joining date."},{keywords:["notice period","resign"],answer:"A notice period of 2 months is required for resignation."},{keywords:["working hours","office hours","timing"],answer:"Standard working hours are 9:30 AM to 6:30 PM, Monday to Friday."},{keywords:["remote","work from home","wfh"],answer:"Employees can work remotely up to 2 days per week with manager approval."},{keywords:["maternity"],answer:"Maternity leave is 26 weeks as per company policy."},{keywords:["paternity"],answer:"Paternity leave is 2 weeks for new fathers."}];ngAfterViewChecked(){this.scrollToBottom()}scrollToBottom(){try{this.chatBody.nativeElement.scrollTop=this.chatBody.nativeElement.scrollHeight}catch{}}sendMessage(){if(!this.userInput.trim())return;let a=this.userInput;this.messages.push({role:"user",content:a}),this.userInput="",this.isLoading=!0,this.cdr.detectChanges(),setTimeout(()=>{let e=this.findAnswer(a);this.messages.push({role:"assistant",content:e}),this.isLoading=!1,this.cdr.detectChanges()},1200)}findAnswer(a){let e=a.toLowerCase();for(let r of this.policyAnswers)if(r.keywords.some(t=>e.includes(t)))return r.answer;return"I don't have specific information about that in the current HR policy. Once the full RAG-based backend is integrated, I'll be able to search through complete policy documents to give you a precise answer."}onKeyPress(a){a.key==="Enter"&&!a.shiftKey&&(a.preventDefault(),this.sendMessage())}static \u0275fac=function(e){return new(e||n)(T(Q))};static \u0275cmp=f({type:n,selectors:[["app-chatbot"]],viewQuery:function(e,r){if(e&1&&y(Ce,5),e&2){let t;v(t=b())&&(r.chatBody=t.first)}},decls:20,vars:5,consts:[["chatBody",""],[1,"chatbot-container"],[1,"chat-card"],[1,"header-icon"],[1,"chat-body"],["class","message-row",3,"user-row",4,"ngFor","ngForOf"],["class","message-row",4,"ngIf"],[1,"chat-input-row"],["appearance","outline",1,"chat-input"],["matInput","","placeholder","Ask about leave policy, working hours...",3,"ngModelChange","keydown","ngModel","disabled"],["mat-fab","","color","primary",3,"click","disabled"],[1,"message-row"],["class","avatar",4,"ngIf"],[1,"message-bubble"],[1,"avatar"],[1,"message-bubble","assistant-bubble"],["diameter","20"]],template:function(e,r){if(e&1){let t=B();i(0,"div",1)(1,"mat-card",2)(2,"mat-card-header")(3,"mat-icon",3),d(4,"smart_toy"),o(),i(5,"mat-card-title"),d(6,"HR Policy Assistant"),o(),i(7,"mat-card-subtitle"),d(8,"Ask me about leave, attendance, or company policies"),o()(),i(9,"mat-card-content")(10,"div",4,0),l(12,Pe,5,9,"div",5)(13,Ee,6,0,"div",6),o(),i(14,"div",7)(15,"mat-form-field",8)(16,"input",9),z("ngModelChange",function(u){return E(t),L(r.userInput,u)||(r.userInput=u),I(u)}),x("keydown",function(u){return r.onKeyPress(u)}),o()(),i(17,"button",10),x("click",function(){return r.sendMessage()}),i(18,"mat-icon"),d(19,"send"),o()()()()()()}e&2&&(s(12),c("ngForOf",r.messages),s(),c("ngIf",r.isLoading),s(3),V("ngModel",r.userInput),c("disabled",r.isLoading),s(),c("disabled",r.isLoading||!r.userInput.trim()))},dependencies:[q,j,G,$,U,Y,Z,le,oe,ce,de,me,se,re,ee,ne,te,ae,ie,ue,pe,fe,he],styles:[".chatbot-container[_ngcontent-%COMP%]{height:calc(100vh - 140px);display:flex}.chat-card[_ngcontent-%COMP%]{width:100%;display:flex;flex-direction:column}.chat-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.chat-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;overflow:hidden}.header-icon[_ngcontent-%COMP%]{color:#1976d2;font-size:28px;width:28px;height:28px}.chat-body[_ngcontent-%COMP%]{flex:1;overflow-y:auto;padding:1rem 0;display:flex;flex-direction:column;gap:1rem}.message-row[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:8px}.message-row.user-row[_ngcontent-%COMP%]{flex-direction:row-reverse}.avatar[_ngcontent-%COMP%]{width:32px;height:32px;border-radius:50%;background:#e3f2fd;display:flex;align-items:center;justify-content:center;flex-shrink:0}.avatar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px;color:#1976d2}.message-bubble[_ngcontent-%COMP%]{max-width:65%;padding:10px 14px;border-radius:12px;font-size:14px;line-height:1.5;white-space:pre-wrap}.assistant-bubble[_ngcontent-%COMP%]{background:#f1f3f4;color:#333;border-top-left-radius:4px}.user-bubble[_ngcontent-%COMP%]{background:#1976d2;color:#fff;border-top-right-radius:4px}.chat-input-row[_ngcontent-%COMP%]{display:flex;gap:8px;align-items:center;padding-top:1rem;border-top:.5px solid #eee}.chat-input[_ngcontent-%COMP%]{flex:1}"]})};export{_e as Chatbot};
