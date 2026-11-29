(function(){
if(window.__runnerStarted)return;
window.__runnerStarted=true;
try{
document.getElementById('loading').insertAdjacentHTML('afterend',"\n  <div id=\"poster\" aria-hidden=\"true\"><div class=\"solar\"></div><div class=\"rays\"></div></div>\n  <div id=\"mount\"></div><div id=\"flash\"></div><div id=\"damage-edge\" aria-hidden=\"true\"></div>\n  <header class=\"topline\">\n    <div class=\"brand\"><span class=\"bolt\" aria-hidden=\"true\"></span><span>MJ 宇宙<span class=\"brand-sub\">街机厅</span></span></div>\n    <div class=\"tools\"><button type=\"button\" id=\"settings-open\" class=\"circle text-tool\" hidden>设置</button><button id=\"sound\" class=\"circle\" aria-label=\"关闭音效\" title=\"声音\"></button><button id=\"pause\" class=\"circle\" aria-label=\"暂停游戏\" title=\"暂停（Esc）\"><i class=\"pause-mark\"></i></button><button type=\"button\" id=\"opening-skip\" class=\"circle text-tool\" hidden>跳过</button></div>\n  </header>\n  <video id=\"opening-video\" aria-label=\"灭霸开场短片\" preload=\"none\" playsinline webkit-playsinline disablepictureinpicture disableremoteplayback hidden data-src=\"media/opening-71d7711dbc61a7b5.mp4\"></video>\n  <section id=\"menu\" class=\"home\" hidden>\n    <div class=\"home-copy\">\n      <span class=\"genre\">无尽跑酷</span>\n      <h1><span>蚁人</span><strong>“霸”道狂奔</strong></h1>\n      <p class=\"lead\">逃开巨型黄瓜的追赶。</p>\n      <div class=\"menu-actions\"><button id=\"start\" class=\"primary\"><i class=\"play-mark\"></i>开始狂奔</button><button id=\"tutorial-open\" class=\"secondary\" type=\"button\">新手教程</button><button id=\"shop-open\" class=\"secondary\">MJ 商店</button><button id=\"help\" class=\"secondary\">怎么玩</button></div>\n    </div>\n    <div class=\"record\"><span>个人最佳</span><strong id=\"home-best\">0</strong><span>米</span></div>\n  </section>\n  <div id=\"revive-badge\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\" hidden><span>免费复活 <b>×<span id=\"revive-count\">3</span></b></span></div>\n  <section id=\"hud\" hidden aria-label=\"跑酷进度\">\n    <div class=\"odometer\"><strong id=\"distance\">0</strong><span>米</span></div>\n    <div class=\"chase\"><span>追逐余量</span><div id=\"lives\" aria-label=\"还有3次机会\"><i></i><i></i><i></i></div></div>\n    <div class=\"harvest\">\n      <div class=\"harvest-total\"><i class=\"yam-icon\" aria-hidden=\"true\"></i><span>本局紫薯</span><strong id=\"run-potatoes\">0</strong></div>\n      <div class=\"energy-caption\"><span>能量</span><b id=\"energy-value\">0%</b></div>\n      <div id=\"energy-gauge\" role=\"progressbar\" aria-label=\"变大能量\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\"><i></i></div>\n      <small id=\"run-effects\" hidden></small>\n    </div>\n  </section>\n  <section id=\"shop\" hidden aria-labelledby=\"shop-title\">\n    <div class=\"shop-top\">\n      <button id=\"shop-close\" type=\"button\" aria-label=\"返回标题\">‹ 返回</button>\n      <div class=\"shop-wallet\"><i class=\"yam-icon\" aria-hidden=\"true\"></i><span>紫薯</span><strong id=\"shop-money\">0</strong></div>\n    </div>\n    <div class=\"shop-sheet\">\n      <div class=\"shop-heading\"><h2 id=\"shop-title\">MJ 补给商店</h2><span class=\"gem-total\"><i aria-hidden=\"true\"></i>时间宝石 <b id=\"shop-gems\">0</b></span></div>\n      <div class=\"shop-tabs\" role=\"group\" aria-label=\"商品分类\">\n        <button type=\"button\" data-shelf=\"bento\" aria-pressed=\"true\">67 盒饭</button>\n        <button type=\"button\" data-shelf=\"drink\" aria-pressed=\"false\">67 饮料</button>\n        <button type=\"button\" data-shelf=\"special\" aria-pressed=\"false\">永久道具</button>\n        <button type=\"button\" data-shelf=\"training\" aria-pressed=\"false\">能力升级</button>\n        <button type=\"button\" data-shelf=\"exchange\" aria-pressed=\"false\">兑换</button>\n      </div>\n      <div class=\"shop-scroller\" tabindex=\"-1\">\n        <div id=\"shop-items\"></div>\n        <article id=\"exchange-offer\" class=\"shop-product\" hidden>\n          <span class=\"exchange-gem\" aria-hidden=\"true\"></span>\n          <div><h3>时间宝石换紫薯</h3><p>每颗换 91 个紫薯，也可以留着复活。</p></div>\n          <div class=\"shop-product-actions\"><button type=\"button\" id=\"shop-exchange\" class=\"shop-buy\" aria-label=\"用1颗时间宝石兑换91个紫薯\">兑换 91 紫薯</button></div>\n        </article>\n      </div>\n      <div class=\"shop-kit\"><span>下局补给</span><strong id=\"shop-purchase\">每种限购一份</strong><button id=\"shop-try\" type=\"button\" hidden>练习商店</button></div>\n      <p id=\"shop-feedback\" aria-live=\"polite\" role=\"status\"></p>\n    </div>\n  </section>\n  <div id=\"prompt\" role=\"status\" hidden></div>\n  <aside id=\"berry-warning\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\" hidden>\n    <span class=\"berry-warning-icon\" aria-hidden=\"true\">🍓</span>\n    <span class=\"berry-warning-copy\"><b></b><strong></strong></span>\n  </aside>\n  <div id=\"pilot-cue\" role=\"status\" hidden><i aria-hidden=\"true\"></i><b></b></div>\n  <div id=\"wet-control\" hidden><b>湿滑通道</b><span id=\"wet-direction\">按住滑动</span><span id=\"wet-radar\" role=\"img\"><i></i><i></i><i></i></span></div>\n  <button type=\"button\" id=\"tutorial-skip\" class=\"circle text-tool\" aria-label=\"跳过教程\" hidden>跳过</button>\n  <div id=\"touch-actions\" class=\"touch-actions\" hidden><button data-act=\"left\" aria-label=\"向左\">←</button><button data-act=\"right\" aria-label=\"向右\">→</button><button data-act=\"jump\" aria-label=\"跳跃\">↑ <span>跳跃</span></button><button data-act=\"slide\" aria-label=\"下滑\">↓ <span>下滑</span></button></div>\n  <aside id=\"clown-greeting\" aria-labelledby=\"clown-speaker\" hidden>\n    <div class=\"speech-bubble\">\n      <strong id=\"clown-speaker\">小丑</strong>\n      <p id=\"clown-line\">你必须吃完这些东西，不然讲解石和汪警卫会来陪你。</p>\n    </div>\n  </aside>\n  <span id=\"defeat-description\" class=\"sr-only\" role=\"status\" aria-live=\"polite\"></span>\n  <section id=\"diner-ui\" hidden aria-label=\"餐厅点餐\">\n    <div class=\"order-ticket\">\n      <div class=\"order-head\"><h2 id=\"order-title\" tabindex=\"-1\" aria-describedby=\"clown-line\">点菜单</h2>\n        <div id=\"meal-lives\" role=\"img\" aria-label=\"剩余3格血量\"><i></i><i></i><i></i></div>\n        <div id=\"meal-timer\" aria-label=\"本单剩余时间\" style=\"--time-left:100%\">\n          <span class=\"meal-stopwatch\" aria-hidden=\"true\"></span><span class=\"time-value\"><strong id=\"meal-clock\" role=\"timer\" aria-live=\"off\">0.0</strong><span>秒</span></span>\n          <span class=\"time-track\" aria-hidden=\"true\"><i></i></span>\n        </div>\n      </div>\n      <ol id=\"meal-menu\" aria-label=\"用餐顺序\"></ol>\n      <p id=\"food-status\" role=\"status\" aria-live=\"polite\">按菜单顺序吃完这餐</p>\n    </div>\n    <div id=\"plates\" aria-label=\"桌上的食物\"></div>\n  </section>\n  <template id=\"help-content\">\n    <table class=\"controls-table\" aria-label=\"触屏与键盘操作对照\">\n      <thead><tr><th scope=\"col\">动作</th><th scope=\"col\">触屏操作</th><th scope=\"col\">键盘操作</th></tr></thead>\n      <tbody>\n        <tr><th scope=\"row\">转弯与闪避</th><td>向左或向右滑动</td><td>← / → 或 A / D</td></tr>\n        <tr><th scope=\"row\">跳跃</th><td>向上滑动</td><td>↑、W 或空格</td></tr>\n        <tr><th scope=\"row\">下滑</th><td>向下滑动</td><td>↓ 或 S</td></tr>\n        <tr><th scope=\"row\">湿滑通道</th><td>按住屏幕，左右拖动</td><td>按住 ← / → 或 A / D</td></tr>\n        <tr><th scope=\"row\">巨大化</th><td>能量满时双击跑道</td><td>能量满时按 E</td></tr>\n        <tr><th scope=\"row\">点选菜品</th><td>轻点对应食物</td><td>Tab 选择，Enter 确认</td></tr>\n        <tr><th scope=\"row\">暂停</th><td>轻点暂停按钮</td><td>Esc 或 P</td></tr>\n      </tbody>\n    </table>\n    <details class=\"help-rule\"><summary>跑道与障碍</summary>\n      <p>紫薯标示转弯方向和起跳位置。遇到断崖时跳跃，遇到收缩环时下滑。在湿滑通道内，沿路面完整的一侧滑行。</p>\n      <p>草莓塔从左侧飞来时向右闪避，从右侧飞来时向左闪避。遇到贵宾犬时向左闪避，遇到安全帽鸭时向右闪避。</p>\n    </details>\n    <details class=\"help-rule\"><summary>能量与补给</summary>\n      <p>在无尽模式中，能量为空时，收集 <strong id=\"help-energy-goal\"></strong> 个紫薯即可蓄满。巨大化持续 7 秒，期间仍需手动转弯。</p>\n      <p>巨大化期间接触草莓塔，或跳过餐车接住盒饭，均可恢复 1 格生命值，最多恢复至本局上限。携带小浣熊时，每次巨大化结束会获得一份随机补给。可在商店升级生命值上限和蓄能速度。</p>\n    </details>\n    <details class=\"help-rule\"><summary>餐厅与复活</summary>\n      <p>进入六七餐厅后，在倒计时结束前按菜单顺序点击食物。点错会扣除 1 格生命值，并从第一道菜重新开始，倒计时继续。</p>\n      <p>无尽模式中，用餐超时或生命值耗尽时可选择复活。本局首次使用时间宝石复活消耗 1 颗，此后每次多消耗 1 颗。持有滚木辣条时，每局另有 3 次免费复活机会。两种方式均提供 3 秒无敌时间。</p>\n    </details>\n  </template>\n  <section id=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"modal-title\" hidden><div class=\"dialog\"><span id=\"modal-kicker\"></span><h2 id=\"modal-title\"></h2><div id=\"modal-copy\"></div><div id=\"modal-actions\"></div></div></section>\n  ");
/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="128",n=100,i=300,r=301,s=302,a=303,o=304,l=306,c=307,h=1e3,u=1001,d=1002,p=1003,m=1004,f=1005,g=1006,v=1007,y=1008,x=1009,_=1012,w=1014,b=1015,M=1016,S=1020,T=1022,E=1023,A=1026,L=1027,R=33776,C=33777,P=33778,D=33779,I=35840,N=35841,B=35842,z=35843,F=37492,O=37496,H=2300,G=2301,U=2302,k=2400,V=2401,W=2402,j=2500,q=2501,X=3e3,Y=3001,Z=3007,J=3002,Q=3004,K=3005,$=3006,tt=7680,et=35044,nt=35048,it="300 es";class rt{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const st=[];for(let t=0;t<256;t++)st[t]=(t<16?"0":"")+t.toString(16);let at=1234567;const ot=Math.PI/180,lt=180/Math.PI;function ct(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(st[255&t]+st[t>>8&255]+st[t>>16&255]+st[t>>24&255]+"-"+st[255&e]+st[e>>8&255]+"-"+st[e>>16&15|64]+st[e>>24&255]+"-"+st[63&n|128]+st[n>>8&255]+"-"+st[n>>16&255]+st[n>>24&255]+st[255&i]+st[i>>8&255]+st[i>>16&255]+st[i>>24&255]).toUpperCase()}function ht(t,e,n){return Math.max(e,Math.min(n,t))}function ut(t,e){return(t%e+e)%e}function dt(t,e,n){return(1-n)*t+n*e}function pt(t){return 0==(t&t-1)&&0!==t}function mt(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ft(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}var gt=Object.freeze({__proto__:null,DEG2RAD:ot,RAD2DEG:lt,generateUUID:ct,clamp:ht,euclideanModulo:ut,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:dt,damp:function(t,e,n,i){return dt(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(ut(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){return void 0!==t&&(at=t%2147483647),at=16807*at%2147483647,(at-1)/2147483646},degToRad:function(t){return t*ot},radToDeg:function(t){return t*lt},isPowerOfTwo:pt,ceilPowerOfTwo:mt,floorPowerOfTwo:ft,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}});class vt{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this)}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this)}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}vt.prototype.isVector2=!0;class yt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],v=i[1],y=i[4],x=i[7],_=i[2],w=i[5],b=i[8];return r[0]=s*m+a*v+o*_,r[3]=s*f+a*y+o*w,r[6]=s*g+a*x+o*b,r[1]=l*m+c*v+h*_,r[4]=l*f+c*y+h*w,r[7]=l*g+c*x+h*b,r[2]=u*m+d*v+p*_,r[5]=u*f+d*y+p*w,r[8]=u*g+d*x+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=e,n[4]*=e,n[7]*=e,this}rotate(t){const e=Math.cos(t),n=Math.sin(t),i=this.elements,r=i[0],s=i[3],a=i[6],o=i[1],l=i[4],c=i[7];return i[0]=e*r+n*o,i[3]=e*s+n*l,i[6]=e*a+n*c,i[1]=-n*r+e*o,i[4]=-n*s+e*l,i[7]=-n*a+e*c,this}translate(t,e){const n=this.elements;return n[0]+=t*n[2],n[3]+=t*n[5],n[6]+=t*n[8],n[1]+=e*n[2],n[4]+=e*n[5],n[7]+=e*n[8],this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}let xt;yt.prototype.isMatrix3=!0;class _t{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===xt&&(xt=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),xt.width=t.width,xt.height=t.height;const n=xt.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xt}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}}let wt=0;class bt extends rt{constructor(t=bt.DEFAULT_IMAGE,e=bt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=1,c=3e3){super(),Object.defineProperty(this,"id",{value:wt++}),this.uuid=ct(),this.name="",this.image=t,this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.image=t.image,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(void 0!==this.image){const i=this.image;if(void 0===i.uuid&&(i.uuid=ct()),!e&&void 0===t.images[i.uuid]){let e;if(Array.isArray(i)){e=[];for(let t=0,n=i.length;t<n;t++)i[t].isDataTexture?e.push(Mt(i[t].image)):e.push(Mt(i[t]))}else e=Mt(i);t.images[i.uuid]={uuid:i.uuid,url:e}}n.image=i.uuid}return e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case h:t.x=t.x-Math.floor(t.x);break;case u:t.x=t.x<0?0:1;break;case d:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case h:t.y=t.y-Math.floor(t.y);break;case u:t.y=t.y<0?0:1;break;case d:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&this.version++}}function Mt(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?_t.getDataURL(t):t.data?{data:Array.prototype.slice.call(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}bt.DEFAULT_IMAGE=void 0,bt.DEFAULT_MAPPING=i,bt.prototype.isTexture=!0;class St{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this)}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this)}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,v=(g+1)/2,y=(c+u)/4,x=(h+m)/4,_=(p+f)/4;return t>o&&t>v?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=y/n,r=x/n):o>v?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=y/i,r=_/i):v<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=x/r,i=_/r),this.set(n,i,r,e),this}let v=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(f-p)/v,this.y=(h-m)/v,this.z=(u-c)/v,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}St.prototype.isVector4=!0;class Tt extends rt{constructor(t,e,n){super(),this.width=t,this.height=e,this.depth=1,this.scissor=new St(0,0,t,e),this.scissorTest=!1,this.viewport=new St(0,0,t,e),n=n||{},this.texture=new bt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=1,this.texture.generateMipmaps=void 0!==n.generateMipmaps&&n.generateMipmaps,this.texture.minFilter=void 0!==n.minFilter?n.minFilter:g,this.depthBuffer=void 0===n.depthBuffer||n.depthBuffer,this.stencilBuffer=void 0!==n.stencilBuffer&&n.stencilBuffer,this.depthTexture=void 0!==n.depthTexture?n.depthTexture:null}setTexture(t){t.image={width:this.width,height:this.height,depth:this.depth},this.texture=t}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.depthTexture=t.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.prototype.isWebGLRenderTarget=!0;class Et extends Tt{constructor(t,e,n){super(t,e,n),this.samples=4}copy(t){return super.copy.call(this,t),this.samples=t.samples,this}}Et.prototype.isWebGLMultisampleRenderTarget=!0;class At{constructor(t=0,e=0,n=0,i=1){this._x=t,this._y=e,this._z=n,this._w=i}static slerp(t,e,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(t,e,i)}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){if(!t||!t.isEuler)throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!1!==e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t,e){return void 0!==e?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(t,e)):this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){this.copy(t).slerp(e,n)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}}At.prototype.isQuaternion=!0;class Lt{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this)}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this)}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t,e){return void 0!==e?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(t,e)):(this.x*=t.x,this.y*=t.y,this.z*=t.z,this)}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return t&&t.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Ct.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ct.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=o*e+s*i-a*n,c=o*n+a*e-r*i,h=o*i+r*n-s*e,u=-r*e-s*n-a*i;return this.x=l*o+u*-r+c*-a-h*-s,this.y=c*o+u*-s+h*-r-l*-a,this.z=h*o+u*-a+l*-s-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t,e){return void 0!==e?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(t,e)):this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rt.copy(this).projectOnVector(t),this.sub(Rt)}reflect(t){return this.sub(Rt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}Lt.prototype.isVector3=!0;const Rt=new Lt,Ct=new At;class Pt{constructor(t=new Lt(1/0,1/0,1/0),e=new Lt(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(let o=0,l=t.length;o<l;o+=3){const l=t[o],c=t[o+1],h=t[o+2];l<e&&(e=l),c<n&&(n=c),h<i&&(i=h),l>r&&(r=l),c>s&&(s=c),h>a&&(a=h)}return this.min.set(e,n,i),this.max.set(r,s,a),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(let o=0,l=t.count;o<l;o++){const l=t.getX(o),c=t.getY(o),h=t.getZ(o);l<e&&(e=l),c<n&&(n=c),h<i&&(i=h),l>r&&(r=l),c>s&&(s=c),h>a&&(a=h)}return this.min.set(e,n,i),this.max.set(r,s,a),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=It.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t){return this.makeEmpty(),this.expandByObject(t)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return void 0===t&&(console.warn("THREE.Box3: .getCenter() target is now required"),t=new Lt),this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return void 0===t&&(console.warn("THREE.Box3: .getSize() target is now required"),t=new Lt),this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t){t.updateWorldMatrix(!1,!1);const e=t.geometry;void 0!==e&&(null===e.boundingBox&&e.computeBoundingBox(),Nt.copy(e.boundingBox),Nt.applyMatrix4(t.matrixWorld),this.union(Nt));const n=t.children;for(let t=0,e=n.length;t<e;t++)this.expandByObject(n[t]);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return void 0===e&&(console.warn("THREE.Box3: .getParameter() target is now required"),e=new Lt),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,It),It.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ut),kt.subVectors(this.max,Ut),Bt.subVectors(t.a,Ut),zt.subVectors(t.b,Ut),Ft.subVectors(t.c,Ut),Ot.subVectors(zt,Bt),Ht.subVectors(Ft,zt),Gt.subVectors(Bt,Ft);let e=[0,-Ot.z,Ot.y,0,-Ht.z,Ht.y,0,-Gt.z,Gt.y,Ot.z,0,-Ot.x,Ht.z,0,-Ht.x,Gt.z,0,-Gt.x,-Ot.y,Ot.x,0,-Ht.y,Ht.x,0,-Gt.y,Gt.x,0];return!!jt(e,Bt,zt,Ft,kt)&&(e=[1,0,0,0,1,0,0,0,1],!!jt(e,Bt,zt,Ft,kt)&&(Vt.crossVectors(Ot,Ht),e=[Vt.x,Vt.y,Vt.z],jt(e,Bt,zt,Ft,kt)))}clampPoint(t,e){return void 0===e&&(console.warn("THREE.Box3: .clampPoint() target is now required"),e=new Lt),e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return It.copy(t).clamp(this.min,this.max).sub(t).length()}getBoundingSphere(t){return void 0===t&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(t.center),t.radius=.5*this.getSize(It).length(),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Dt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dt)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}Pt.prototype.isBox3=!0;const Dt=[new Lt,new Lt,new Lt,new Lt,new Lt,new Lt,new Lt,new Lt],It=new Lt,Nt=new Pt,Bt=new Lt,zt=new Lt,Ft=new Lt,Ot=new Lt,Ht=new Lt,Gt=new Lt,Ut=new Lt,kt=new Lt,Vt=new Lt,Wt=new Lt;function jt(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Wt.fromArray(t,s);const a=r.x*Math.abs(Wt.x)+r.y*Math.abs(Wt.y)+r.z*Math.abs(Wt.z),o=e.dot(Wt),l=n.dot(Wt),c=i.dot(Wt);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const qt=new Pt,Xt=new Lt,Yt=new Lt,Zt=new Lt;class Jt{constructor(t=new Lt,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):qt.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return void 0===e&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),e=new Lt),e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return void 0===t&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),t=new Pt),this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){Zt.subVectors(t,this.center);const e=Zt.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.add(Zt.multiplyScalar(n/t)),this.radius+=n}return this}union(t){return Yt.subVectors(t.center,this.center).normalize().multiplyScalar(t.radius),this.expandByPoint(Xt.copy(t.center).add(Yt)),this.expandByPoint(Xt.copy(t.center).sub(Yt)),this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const Qt=new Lt,Kt=new Lt,$t=new Lt,te=new Lt,ee=new Lt,ne=new Lt,ie=new Lt;class re{constructor(t=new Lt,e=new Lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return void 0===e&&(console.warn("THREE.Ray: .at() target is now required"),e=new Lt),e.copy(this.direction).multiplyScalar(t).add(this.origin)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qt)),this}closestPointToPoint(t,e){void 0===e&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),e=new Lt),e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qt.copy(this.direction).multiplyScalar(e).add(this.origin),Qt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Kt.copy(t).add(e).multiplyScalar(.5),$t.copy(e).sub(t).normalize(),te.copy(this.origin).sub(Kt);const r=.5*t.distanceTo(e),s=-this.direction.dot($t),a=te.dot(this.direction),o=-te.dot($t),l=te.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy($t).multiplyScalar(u).add(Kt),d}intersectSphere(t,e){Qt.subVectors(t.center,this.origin);const n=Qt.dot(this.direction),i=Qt.dot(Qt)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return a<0&&o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||n!=n)&&(n=r),(s<i||i!=i)&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,Qt)}intersectTriangle(t,e,n,i,r){ee.subVectors(e,t),ne.subVectors(n,t),ie.crossVectors(ee,ne);let s,a=this.direction.dot(ie);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}te.subVectors(this.origin,t);const o=s*this.direction.dot(ne.crossVectors(te,ne));if(o<0)return null;const l=s*this.direction.dot(ee.cross(te));if(l<0)return null;if(o+l>a)return null;const c=-s*te.dot(ie);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class se{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new se).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ae.setFromMatrixColumn(t,0).length(),r=1/ae.setFromMatrixColumn(t,1).length(),s=1/ae.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){t&&t.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(le,t,ce)}lookAt(t,e,n){const i=this.elements;return de.subVectors(t,e),0===de.lengthSq()&&(de.z=1),de.normalize(),he.crossVectors(n,de),0===he.lengthSq()&&(1===Math.abs(n.z)?de.x+=1e-4:de.z+=1e-4,de.normalize(),he.crossVectors(n,de)),he.normalize(),ue.crossVectors(de,he),i[0]=he.x,i[4]=ue.x,i[8]=de.x,i[1]=he.y,i[5]=ue.y,i[9]=de.y,i[2]=he.z,i[6]=ue.z,i[10]=de.z,this}multiply(t,e){return void 0!==e?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(t,e)):this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],v=n[3],y=n[7],x=n[11],_=n[15],w=i[0],b=i[4],M=i[8],S=i[12],T=i[1],E=i[5],A=i[9],L=i[13],R=i[2],C=i[6],P=i[10],D=i[14],I=i[3],N=i[7],B=i[11],z=i[15];return r[0]=s*w+a*T+o*R+l*I,r[4]=s*b+a*E+o*C+l*N,r[8]=s*M+a*A+o*P+l*B,r[12]=s*S+a*L+o*D+l*z,r[1]=c*w+h*T+u*R+d*I,r[5]=c*b+h*E+u*C+d*N,r[9]=c*M+h*A+u*P+d*B,r[13]=c*S+h*L+u*D+d*z,r[2]=p*w+m*T+f*R+g*I,r[6]=p*b+m*E+f*C+g*N,r[10]=p*M+m*A+f*P+g*B,r[14]=p*S+m*L+f*D+g*z,r[3]=v*w+y*T+x*R+_*I,r[7]=v*b+y*E+x*C+_*N,r[11]=v*M+y*A+x*P+_*B,r[15]=v*S+y*L+x*D+_*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],v=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,y=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,_=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,w=e*v+n*y+i*x+r*_;if(0===w)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=v*b,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*b,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*b,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*b,t[4]=y*b,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*b,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*b,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*b,t[8]=x*b,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*b,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*b,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*b,t[12]=_*b,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*b,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*b,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n){return this.set(1,e,n,0,t,1,n,0,t,e,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,v=o*l,y=o*c,x=o*h,_=n.x,w=n.y,b=n.z;return i[0]=(1-(m+g))*_,i[1]=(d+x)*_,i[2]=(p-y)*_,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(u+g))*w,i[6]=(f+v)*w,i[7]=0,i[8]=(p+y)*b,i[9]=(f-v)*b,i[10]=(1-(u+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ae.set(i[0],i[1],i[2]).length();const s=ae.set(i[4],i[5],i[6]).length(),a=ae.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],oe.copy(this);const o=1/r,l=1/s,c=1/a;return oe.elements[0]*=o,oe.elements[1]*=o,oe.elements[2]*=o,oe.elements[4]*=l,oe.elements[5]*=l,oe.elements[6]*=l,oe.elements[8]*=c,oe.elements[9]*=c,oe.elements[10]*=c,e.setFromRotationMatrix(oe),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s){void 0===s&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,o=2*r/(e-t),l=2*r/(n-i),c=(e+t)/(e-t),h=(n+i)/(n-i),u=-(s+r)/(s-r),d=-2*s*r/(s-r);return a[0]=o,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=l,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=d,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,r,s){const a=this.elements,o=1/(e-t),l=1/(n-i),c=1/(s-r),h=(e+t)*o,u=(n+i)*l,d=(s+r)*c;return a[0]=2*o,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*c,a[14]=-d,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}se.prototype.isMatrix4=!0;const ae=new Lt,oe=new se,le=new Lt(0,0,0),ce=new Lt(1,1,1),he=new Lt,ue=new Lt,de=new Lt,pe=new se,me=new At;class fe{constructor(t=0,e=0,n=0,i=fe.DefaultOrder){this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e,n){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e=e||this._order){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!1!==n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pe.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pe,e,n)}setFromVector3(t,e){return this.set(t.x,t.y,t.z,e||this._order)}reorder(t){return me.setFromEuler(this),this.setFromQuaternion(me,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}toVector3(t){return t?t.set(this._x,this._y,this._z):new Lt(this._x,this._y,this._z)}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}}fe.prototype.isEuler=!0,fe.DefaultOrder="XYZ",fe.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class ge{constructor(){this.mask=1}set(t){this.mask=1<<t|0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}}let ve=0;const ye=new Lt,xe=new At,_e=new se,we=new Lt,be=new Lt,Me=new Lt,Se=new At,Te=new Lt(1,0,0),Ee=new Lt(0,1,0),Ae=new Lt(0,0,1),Le={type:"added"},Re={type:"removed"};class Ce extends rt{constructor(){super(),Object.defineProperty(this,"id",{value:ve++}),this.uuid=ct(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DefaultUp.clone();const t=new Lt,e=new fe,n=new At,i=new Lt(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new yt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ce.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new ge,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xe.setFromAxisAngle(t,e),this.quaternion.multiply(xe),this}rotateOnWorldAxis(t,e){return xe.setFromAxisAngle(t,e),this.quaternion.premultiply(xe),this}rotateX(t){return this.rotateOnAxis(Te,t)}rotateY(t){return this.rotateOnAxis(Ee,t)}rotateZ(t){return this.rotateOnAxis(Ae,t)}translateOnAxis(t,e){return ye.copy(t).applyQuaternion(this.quaternion),this.position.add(ye.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Te,t)}translateY(t){return this.translateOnAxis(Ee,t)}translateZ(t){return this.translateOnAxis(Ae,t)}localToWorld(t){return t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return t.applyMatrix4(_e.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?we.copy(t):we.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),be.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_e.lookAt(be,we,this.up):_e.lookAt(we,be,this.up),this.quaternion.setFromRotationMatrix(_e),i&&(_e.extractRotation(i.matrixWorld),xe.setFromRotationMatrix(_e),this.quaternion.premultiply(xe.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Le)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Re)),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Re)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),_e.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),_e.multiply(t.parent.matrixWorld)),t.applyMatrix4(_e),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getWorldPosition(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),t=new At),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(be,t,Me),t}getWorldScale(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(be,Se,t),t}getWorldDirection(t){void 0===t&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++)t[e].updateWorldMatrix(!1,!0)}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),"{}"!==JSON.stringify(this.userData)&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}Ce.DefaultUp=new Lt(0,1,0),Ce.DefaultMatrixAutoUpdate=!0,Ce.prototype.isObject3D=!0;const Pe=new Lt,De=new Lt,Ie=new yt;class Ne{constructor(t=new Lt(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pe.subVectors(n,e).cross(De.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return void 0===e&&(console.warn("THREE.Plane: .projectPoint() target is now required"),e=new Lt),e.copy(this.normal).multiplyScalar(-this.distanceToPoint(t)).add(t)}intersectLine(t,e){void 0===e&&(console.warn("THREE.Plane: .intersectLine() target is now required"),e=new Lt);const n=t.delta(Pe),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(n).multiplyScalar(r).add(t.start)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return void 0===t&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),t=new Lt),t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ie.getNormalMatrix(t),i=this.coplanarPoint(Pe).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}Ne.prototype.isPlane=!0;const Be=new Lt,ze=new Lt,Fe=new Lt,Oe=new Lt,He=new Lt,Ge=new Lt,Ue=new Lt,ke=new Lt,Ve=new Lt,We=new Lt;class je{constructor(t=new Lt,e=new Lt,n=new Lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){void 0===i&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new Lt),i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Be.subVectors(i,e),ze.subVectors(n,e),Fe.subVectors(t,e);const s=Be.dot(Be),a=Be.dot(ze),o=Be.dot(Fe),l=ze.dot(ze),c=ze.dot(Fe),h=s*l-a*a;if(void 0===r&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),r=new Lt),0===h)return r.set(-2,-1,-1);const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Oe),Oe.x>=0&&Oe.y>=0&&Oe.x+Oe.y<=1}static getUV(t,e,n,i,r,s,a,o){return this.getBarycoord(t,e,n,i,Oe),o.set(0,0),o.addScaledVector(r,Oe.x),o.addScaledVector(s,Oe.y),o.addScaledVector(a,Oe.z),o}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),ze.subVectors(t,e),Be.cross(ze).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),ze.subVectors(this.a,this.b),.5*Be.cross(ze).length()}getMidpoint(t){return void 0===t&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),t=new Lt),t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return void 0===t&&(console.warn("THREE.Triangle: .getPlane() target is now required"),t=new Ne),t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return je.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){void 0===e&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),e=new Lt);const n=this.a,i=this.b,r=this.c;let s,a;He.subVectors(i,n),Ge.subVectors(r,n),ke.subVectors(t,n);const o=He.dot(ke),l=Ge.dot(ke);if(o<=0&&l<=0)return e.copy(n);Ve.subVectors(t,i);const c=He.dot(Ve),h=Ge.dot(Ve);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(He,s);We.subVectors(t,r);const d=He.dot(We),p=Ge.dot(We);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ge,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Ue.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Ue,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(He,s).addScaledVector(Ge,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let qe=0;function Xe(){Object.defineProperty(this,"id",{value:qe++}),this.uuid=ct(),this.name="",this.type="Material",this.fog=!0,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tt,this.stencilZFail=tt,this.stencilZPass=tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}Xe.prototype=Object.assign(Object.create(rt.prototype),{constructor:Xe,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if("shading"===e){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===n;continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.")}},toJSON:function(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(n.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),0!==this.side&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaToCoverage&&(n.alphaToCoverage=this.alphaToCoverage),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=this.premultipliedAlpha),!0===this.wireframe&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.morphTargets&&(n.morphTargets=!0),!0===this.morphNormals&&(n.morphNormals=!0),!0===this.skinning&&(n.skinning=!0),!0===this.flatShading&&(n.flatShading=this.flatShading),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),"{}"!==JSON.stringify(this.userData)&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n},clone:function(){return(new this.constructor).copy(this)},copy:function(t){this.name=t.name,this.fog=t.fog,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),Object.defineProperty(Xe.prototype,"needsUpdate",{set:function(t){!0===t&&this.version++}});const Ye={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ze={h:0,s:0,l:0},Je={h:0,s:0,l:0};function Qe(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function Ke(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function $e(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}class tn{constructor(t,e,n){return void 0===e&&void 0===n?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):"number"==typeof t?this.setHex(t):"string"==typeof t&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,this}setRGB(t,e,n){return this.r=t,this.g=e,this.b=n,this}setHSL(t,e,n){if(t=ut(t,1),e=ht(e,0,1),n=ht(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Qe(r,i,t+1/3),this.g=Qe(r,i,t),this.b=Qe(r,i,t-1/3)}return this}setStyle(t){function e(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(t)){let t;const i=n[1],r=n[2];switch(i){case"rgb":case"rgba":if(t=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return this.r=Math.min(255,parseInt(t[1],10))/255,this.g=Math.min(255,parseInt(t[2],10))/255,this.b=Math.min(255,parseInt(t[3],10))/255,e(t[4]),this;if(t=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return this.r=Math.min(100,parseInt(t[1],10))/100,this.g=Math.min(100,parseInt(t[2],10))/100,this.b=Math.min(100,parseInt(t[3],10))/100,e(t[4]),this;break;case"hsl":case"hsla":if(t=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r)){const n=parseFloat(t[1])/360,i=parseInt(t[2],10)/100,r=parseInt(t[3],10)/100;return e(t[4]),this.setHSL(n,i,r)}}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const t=n[1],e=t.length;if(3===e)return this.r=parseInt(t.charAt(0)+t.charAt(0),16)/255,this.g=parseInt(t.charAt(1)+t.charAt(1),16)/255,this.b=parseInt(t.charAt(2)+t.charAt(2),16)/255,this;if(6===e)return this.r=parseInt(t.charAt(0)+t.charAt(1),16)/255,this.g=parseInt(t.charAt(2)+t.charAt(3),16)/255,this.b=parseInt(t.charAt(4)+t.charAt(5),16)/255,this}return t&&t.length>0?this.setColorName(t):this}setColorName(t){const e=Ye[t.toLowerCase()];return void 0!==e?this.setHex(e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copyGammaToLinear(t,e=2){return this.r=Math.pow(t.r,e),this.g=Math.pow(t.g,e),this.b=Math.pow(t.b,e),this}copyLinearToGamma(t,e=2){const n=e>0?1/e:1;return this.r=Math.pow(t.r,n),this.g=Math.pow(t.g,n),this.b=Math.pow(t.b,n),this}convertGammaToLinear(t){return this.copyGammaToLinear(this,t),this}convertLinearToGamma(t){return this.copyLinearToGamma(this,t),this}copySRGBToLinear(t){return this.r=Ke(t.r),this.g=Ke(t.g),this.b=Ke(t.b),this}copyLinearToSRGB(t){return this.r=$e(t.r),this.g=$e(t.g),this.b=$e(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return 255*this.r<<16^255*this.g<<8^255*this.b<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(t){void 0===t&&(console.warn("THREE.Color: .getHSL() target is now required"),t={h:0,s:0,l:0});const e=this.r,n=this.g,i=this.b,r=Math.max(e,n,i),s=Math.min(e,n,i);let a,o;const l=(s+r)/2;if(s===r)a=0,o=0;else{const t=r-s;switch(o=l<=.5?t/(r+s):t/(2-r-s),r){case e:a=(n-i)/t+(n<i?6:0);break;case n:a=(i-e)/t+2;break;case i:a=(e-n)/t+4}a/=6}return t.h=a,t.s=o,t.l=l,t}getStyle(){return"rgb("+(255*this.r|0)+","+(255*this.g|0)+","+(255*this.b|0)+")"}offsetHSL(t,e,n){return this.getHSL(Ze),Ze.h+=t,Ze.s+=e,Ze.l+=n,this.setHSL(Ze.h,Ze.s,Ze.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ze),t.getHSL(Je);const n=dt(Ze.h,Je.h,e),i=dt(Ze.s,Je.s,e),r=dt(Ze.l,Je.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),!0===t.normalized&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}tn.NAMES=Ye,tn.prototype.isColor=!0,tn.prototype.r=1,tn.prototype.g=1,tn.prototype.b=1;class en extends Xe{constructor(t){super(),this.type="MeshBasicMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this}}en.prototype.isMeshBasicMaterial=!0;const nn=new Lt,rn=new vt;class sn{constructor(t,e,n){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=!0===n,this.usage=et,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}copyColorsArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),r=new tn),e[n++]=r.r,e[n++]=r.g,e[n++]=r.b}return this}copyVector2sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),r=new vt),e[n++]=r.x,e[n++]=r.y}return this}copyVector3sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),r=new Lt),e[n++]=r.x,e[n++]=r.y,e[n++]=r.z}return this}copyVector4sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),r=new St),e[n++]=r.x,e[n++]=r.y,e[n++]=r.z,e[n++]=r.w}return this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXY(e,rn.x,rn.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){return this.array[t*this.itemSize]}setX(t,e){return this.array[t*this.itemSize]=e,this}getY(t){return this.array[t*this.itemSize+1]}setY(t,e){return this.array[t*this.itemSize+1]=e,this}getZ(t){return this.array[t*this.itemSize+2]}setZ(t,e){return this.array[t*this.itemSize+2]=e,this}getW(t){return this.array[t*this.itemSize+3]}setW(t,e){return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==et&&(t.usage=this.usage),0===this.updateRange.offset&&-1===this.updateRange.count||(t.updateRange=this.updateRange),t}}sn.prototype.isBufferAttribute=!0;class an extends sn{constructor(t,e,n){super(new Int8Array(t),e,n)}}class on extends sn{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class ln extends sn{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}}class cn extends sn{constructor(t,e,n){super(new Int16Array(t),e,n)}}class hn extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class un extends sn{constructor(t,e,n){super(new Int32Array(t),e,n)}}class dn extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pn extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}pn.prototype.isFloat16BufferAttribute=!0;class mn extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}class fn extends sn{constructor(t,e,n){super(new Float64Array(t),e,n)}}function gn(t){if(0===t.length)return-1/0;let e=t[0];for(let n=1,i=t.length;n<i;++n)t[n]>e&&(e=t[n]);return e}const vn={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function yn(t,e){return new vn[t](e)}let xn=0;const _n=new se,wn=new Ce,bn=new Lt,Mn=new Pt,Sn=new Pt,Tn=new Lt;class En extends rt{constructor(){super(),Object.defineProperty(this,"id",{value:xn++}),this.uuid=ct(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gn(t)>65535?dn:hn)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new yt).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return wn.lookAt(t),wn.updateMatrix(),this.applyMatrix4(wn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new mn(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new Pt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new Lt(-1/0,-1/0,-1/0),new Lt(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Mn.setFromBufferAttribute(n),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new Jt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new Lt,1/0);if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Sn.setFromBufferAttribute(n),this.morphTargetsRelative?(Tn.addVectors(Mn.min,Sn.min),Mn.expandByPoint(Tn),Tn.addVectors(Mn.max,Sn.max),Mn.expandByPoint(Tn)):(Mn.expandByPoint(Sn.min),Mn.expandByPoint(Sn.max))}Mn.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Tn.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Tn));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Tn.fromBufferAttribute(s,e),a&&(bn.fromBufferAttribute(t,e),Tn.add(bn)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;void 0===e.tangent&&this.setAttribute("tangent",new sn(new Float32Array(4*a),4));const o=e.tangent.array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new Lt,c[t]=new Lt;const h=new Lt,u=new Lt,d=new Lt,p=new vt,m=new vt,f=new vt,g=new Lt,v=new Lt;function y(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(v),c[e].add(v),c[n].add(v))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)y(n[t+0],n[t+1],n[t+2])}const _=new Lt,w=new Lt,b=new Lt,M=new Lt;function S(t){b.fromArray(r,3*t),M.copy(b);const e=l[t];_.copy(e),_.sub(b.multiplyScalar(b.dot(e))).normalize(),w.crossVectors(M,e);const n=w.dot(c[t])<0?-1:1;o[4*t]=_.x,o[4*t+1]=_.y,o[4*t+2]=_.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)S(n[t+0]),S(n[t+1]),S(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new sn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new Lt,r=new Lt,s=new Lt,a=new Lt,o=new Lt,l=new Lt,c=new Lt,h=new Lt;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(t,e){if(!t||!t.isBufferGeometry)return void console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",t);void 0===e&&(e=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(void 0===t.attributes[i])continue;const r=n[i].array,s=t.attributes[i],a=s.array,o=s.itemSize*e,l=Math.min(a.length,r.length-o);for(let t=0,e=o;t<l;t++,e++)r[e]=a[t]}return this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let t=0,r=e.length;t<r;t++){a=e[t]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new sn(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new En,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new En).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}En.prototype.isBufferGeometry=!0;const An=new se,Ln=new re,Rn=new Jt,Cn=new Lt,Pn=new Lt,Dn=new Lt,In=new Lt,Nn=new Lt,Bn=new Lt,zn=new Lt,Fn=new Lt,On=new Lt,Hn=new vt,Gn=new vt,Un=new vt,kn=new Lt,Vn=new Lt;class Wn extends Ce{constructor(t=new En,e=new en){super(),this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0===i)return;if(null===n.boundingSphere&&n.computeBoundingSphere(),Rn.copy(n.boundingSphere),Rn.applyMatrix4(r),!1===t.ray.intersectsSphere(Rn))return;if(An.copy(r).invert(),Ln.copy(t.ray).applyMatrix4(An),null!==n.boundingBox&&!1===Ln.intersectsBox(n.boundingBox))return;let s;if(n.isBufferGeometry){const r=n.index,a=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative,c=n.attributes.uv,h=n.attributes.uv2,u=n.groups,d=n.drawRange;if(null!==r)if(Array.isArray(i))for(let n=0,p=u.length;n<p;n++){const p=u[n],m=i[p.materialIndex];for(let n=Math.max(p.start,d.start),i=Math.min(p.start+p.count,d.start+d.count);n<i;n+=3){const i=r.getX(n),u=r.getX(n+1),d=r.getX(n+2);s=jn(this,m,t,Ln,a,o,l,c,h,i,u,d),s&&(s.faceIndex=Math.floor(n/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{for(let n=Math.max(0,d.start),u=Math.min(r.count,d.start+d.count);n<u;n+=3){const u=r.getX(n),d=r.getX(n+1),p=r.getX(n+2);s=jn(this,i,t,Ln,a,o,l,c,h,u,d,p),s&&(s.faceIndex=Math.floor(n/3),e.push(s))}}else if(void 0!==a)if(Array.isArray(i))for(let n=0,r=u.length;n<r;n++){const r=u[n],p=i[r.materialIndex];for(let n=Math.max(r.start,d.start),i=Math.min(r.start+r.count,d.start+d.count);n<i;n+=3){s=jn(this,p,t,Ln,a,o,l,c,h,n,n+1,n+2),s&&(s.faceIndex=Math.floor(n/3),s.face.materialIndex=r.materialIndex,e.push(s))}}else{for(let n=Math.max(0,d.start),r=Math.min(a.count,d.start+d.count);n<r;n+=3){s=jn(this,i,t,Ln,a,o,l,c,h,n,n+1,n+2),s&&(s.faceIndex=Math.floor(n/3),e.push(s))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}function jn(t,e,n,i,r,s,a,o,l,c,h,u){Cn.fromBufferAttribute(r,c),Pn.fromBufferAttribute(r,h),Dn.fromBufferAttribute(r,u);const d=t.morphTargetInfluences;if(e.morphTargets&&s&&d){zn.set(0,0,0),Fn.set(0,0,0),On.set(0,0,0);for(let t=0,e=s.length;t<e;t++){const e=d[t],n=s[t];0!==e&&(In.fromBufferAttribute(n,c),Nn.fromBufferAttribute(n,h),Bn.fromBufferAttribute(n,u),a?(zn.addScaledVector(In,e),Fn.addScaledVector(Nn,e),On.addScaledVector(Bn,e)):(zn.addScaledVector(In.sub(Cn),e),Fn.addScaledVector(Nn.sub(Pn),e),On.addScaledVector(Bn.sub(Dn),e)))}Cn.add(zn),Pn.add(Fn),Dn.add(On)}t.isSkinnedMesh&&e.skinning&&(t.boneTransform(c,Cn),t.boneTransform(h,Pn),t.boneTransform(u,Dn));const p=function(t,e,n,i,r,s,a,o){let l;if(l=1===e.side?i.intersectTriangle(a,s,r,!0,o):i.intersectTriangle(r,s,a,2!==e.side,o),null===l)return null;Vn.copy(o),Vn.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Vn);return c<n.near||c>n.far?null:{distance:c,point:Vn.clone(),object:t}}(t,e,n,i,Cn,Pn,Dn,kn);if(p){o&&(Hn.fromBufferAttribute(o,c),Gn.fromBufferAttribute(o,h),Un.fromBufferAttribute(o,u),p.uv=je.getUV(kn,Cn,Pn,Dn,Hn,Gn,Un,new vt)),l&&(Hn.fromBufferAttribute(l,c),Gn.fromBufferAttribute(l,h),Un.fromBufferAttribute(l,u),p.uv2=je.getUV(kn,Cn,Pn,Dn,Hn,Gn,Un,new vt));const t={a:c,b:h,c:u,normal:new Lt,materialIndex:0};je.getNormal(Cn,Pn,Dn,t.normal),p.face=t}return p}Wn.prototype.isMesh=!0;class qn extends En{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,v){const y=s/f,x=p/g,_=s/2,w=p/2,b=m/2,M=f+1,S=g+1;let T=0,E=0;const A=new Lt;for(let s=0;s<S;s++){const a=s*x-w;for(let o=0;o<M;o++){const u=o*y-_;A[t]=u*i,A[e]=a*r,A[n]=b,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),T+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+M*t,i=u+e+M*(t+1),r=u+(e+1)+M*(t+1),s=u+(e+1)+M*t;o.push(n,i,s),o.push(i,r,s),E+=6}a.addGroup(d,E,v),d+=E,u+=T}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new mn(l,3)),this.setAttribute("normal",new mn(c,3)),this.setAttribute("uv",new mn(h,2))}}function Xn(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Yn(t){const e={};for(let n=0;n<t.length;n++){const i=Xn(t[n]);for(const t in i)e[t]=i[t]}return e}const Zn={clone:Xn,merge:Yn};class Jn extends Xe{constructor(t){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&(void 0!==t.attributes&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(t))}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xn(t.uniforms),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.lights=t.lights,this.clipping=t.clipping,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}Jn.prototype.isShaderMaterial=!0;class Qn extends Ce{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){void 0===t&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}Qn.prototype.isCamera=!0;class Kn extends Qn{constructor(t=50,e=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*lt*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ot*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*lt*Math.atan(Math.tan(.5*ot*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ot*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}Kn.prototype.isPerspectiveCamera=!0;const $n=90;class ti extends Ce{constructor(t,e,n){if(super(),this.type="CubeCamera",!0!==n.isWebGLCubeRenderTarget)return void console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");this.renderTarget=n;const i=new Kn($n,1,t,e);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new Lt(1,0,0)),this.add(i);const r=new Kn($n,1,t,e);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new Lt(-1,0,0)),this.add(r);const s=new Kn($n,1,t,e);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(new Lt(0,1,0)),this.add(s);const a=new Kn($n,1,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new Lt(0,-1,0)),this.add(a);const o=new Kn($n,1,t,e);o.layers=this.layers,o.up.set(0,-1,0),o.lookAt(new Lt(0,0,1)),this.add(o);const l=new Kn($n,1,t,e);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new Lt(0,0,-1)),this.add(l)}update(t,e){null===this.parent&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,s,a,o,l]=this.children,c=t.xr.enabled,h=t.getRenderTarget();t.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,s),t.setRenderTarget(n,3),t.render(e,a),t.setRenderTarget(n,4),t.render(e,o),n.texture.generateMipmaps=u,t.setRenderTarget(n,5),t.render(e,l),t.setRenderTarget(h),t.xr.enabled=c}}class ei extends bt{constructor(t,e,n,i,s,a,o,l,c,h){super(t=void 0!==t?t:[],e=void 0!==e?e:r,n,i,s,a,o=void 0!==o?o:T,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}ei.prototype.isCubeTexture=!0;class ni extends Tt{constructor(t,e,n){Number.isInteger(e)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),e=n),super(t,t,e),e=e||{},this.texture=new ei(void 0,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:g,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.format=E,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new qn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Xn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const s=new Wn(i,r),a=e.minFilter;e.minFilter===y&&(e.minFilter=g);return new ti(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}ni.prototype.isWebGLCubeRenderTarget=!0;class ii extends bt{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.image={data:t||null,width:e||1,height:n||1},this.magFilter=void 0!==l?l:p,this.minFilter=void 0!==c?c:p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}ii.prototype.isDataTexture=!0;const ri=new Jt,si=new Lt;class ai{constructor(t=new Ne,e=new Ne,n=new Ne,i=new Ne,r=new Ne,s=new Ne){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],s=n[2],a=n[3],o=n[4],l=n[5],c=n[6],h=n[7],u=n[8],d=n[9],p=n[10],m=n[11],f=n[12],g=n[13],v=n[14],y=n[15];return e[0].setComponents(a-i,h-o,m-u,y-f).normalize(),e[1].setComponents(a+i,h+o,m+u,y+f).normalize(),e[2].setComponents(a+r,h+l,m+d,y+g).normalize(),e[3].setComponents(a-r,h-l,m-d,y-g).normalize(),e[4].setComponents(a-s,h-c,m-p,y-v).normalize(),e[5].setComponents(a+s,h+c,m+p,y+v).normalize(),this}intersectsObject(t){const e=t.geometry;return null===e.boundingSphere&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(si.x=i.normal.x>0?t.max.x:t.min.x,si.y=i.normal.y>0?t.max.y:t.min.y,si.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(si)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function oi(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function li(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);void 0===s?i.set(e,function(e,i){const r=e.array,s=e.usage,a=t.createBuffer();t.bindBuffer(i,a),t.bufferData(i,r,s),e.onUploadCallback();let o=5126;return r instanceof Float32Array?o=5126:r instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):r instanceof Uint16Array?e.isFloat16BufferAttribute?n?o=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):o=5123:r instanceof Int16Array?o=5122:r instanceof Uint32Array?o=5125:r instanceof Int32Array?o=5124:r instanceof Int8Array?o=5120:r instanceof Uint8Array&&(o=5121),{buffer:a,type:o,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version}}(e,r)):s.version<e.version&&(!function(e,i,r){const s=i.array,a=i.updateRange;t.bindBuffer(r,e),-1===a.count?t.bufferSubData(r,0,s):(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1)}(s.buffer,e,r),s.version=e.version)}}}class ci extends En{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(f,2))}}const hi={alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef ALPHATEST\n\tif ( diffuseColor.a < ALPHATEST ) discard;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",begin_vertex:"vec3 transformed = vec3( position );",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\treturn vec2( -1.04, 1.04 ) * a004 + r.zw;\n}\nfloat punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n#if defined ( PHYSICALLY_CORRECT_LIGHTS )\n\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\tif( cutoffDistance > 0.0 ) {\n\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t}\n\treturn distanceFalloff;\n#else\n\tif( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\treturn pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t}\n\treturn 1.0;\n#endif\n}\nvec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );\n\treturn ( 1.0 - specularColor ) * fresnel + specularColor;\n}\nvec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );\n\tvec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;\n\treturn Fr * fresnel + F0;\n}\nfloat G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\tfloat gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\treturn 1.0 / ( gl * gv );\n}\nfloat G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\nvec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( incidentLight.direction + viewDir );\n\tfloat dotNL = saturate( dot( normal, incidentLight.direction ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\tfloat D = D_GGX( alpha, dotNH );\n\treturn F * ( G * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\nvec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\treturn specularColor * brdf.x + brdf.y;\n}\nvoid BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\tvec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\tvec3 FssEss = F * brdf.x + brdf.y;\n\tfloat Ess = brdf.x + brdf.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\nfloat G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );\n\tfloat dotNH = saturate( dot( geometry.normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n}\nfloat GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {\n\treturn ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );\n}\nfloat BlinnExponentToGGXRoughness( const in float blinnExponent ) {\n\treturn sqrt( 2.0 / ( blinnExponent + 2.0 ) );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie(float roughness, float NoH) {\n\tfloat invAlpha = 1.0 / roughness;\n\tfloat cos2h = NoH * NoH;\n\tfloat sin2h = max(1.0 - cos2h, 0.0078125);\treturn (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);\n}\nfloat V_Neubelt(float NoV, float NoL) {\n\treturn saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));\n}\nvec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {\n\tvec3 N = geometry.normal;\n\tvec3 V = geometry.viewDir;\n\tvec3 H = normalize( V + L );\n\tfloat dotNH = saturate( dot( N, H ) );\n\treturn specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );\n}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vUv );\n\t\tvec2 dSTdy = dFdy( vUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );\n\t\tvec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement(a) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract(sin(sn) * c);\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\nstruct GeometricContext {\n\tvec3 position;\n\tvec3 normal;\n\tvec3 viewDir;\n#ifdef CLEARCOAT\n\tvec3 clearcoatNormal;\n#endif\n};\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nvec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\tfloat distance = dot( planeNormal, point - pointOnPlane );\n\treturn - distance * planeNormal + point;\n}\nfloat sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn sign( dot( point - pointOnPlane, planeNormal ) );\n}\nvec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat linearToRelativeLuminance( const in vec3 color ) {\n\tvec3 weights = vec3( 0.2126, 0.7152, 0.0722 );\n\treturn dot( weights, color.rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_maxMipLevel 8.0\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_maxTileSize 256.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\tfloat texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );\n\t\tvec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );\n\t\tvec2 f = fract( uv );\n\t\tuv += 0.5 - f;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tif ( mipInt < cubeUV_maxMipLevel ) {\n\t\t\tuv.y += 2.0 * cubeUV_maxTileSize;\n\t\t}\n\t\tuv.y += filterInt * 2.0 * cubeUV_minTileSize;\n\t\tuv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );\n\t\tuv *= texelSize;\n\t\tvec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.x += texelSize;\n\t\tvec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.y += texelSize;\n\t\tvec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.x -= texelSize;\n\t\tvec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tvec3 tm = mix( tl, tr, f.x );\n\t\tvec3 bm = mix( bl, br, f.x );\n\t\treturn mix( tm, bm, f.y );\n\t}\n\t#define r0 1.0\n\t#define v0 0.339\n\t#define m0 - 2.0\n\t#define r1 0.8\n\t#define v1 0.276\n\t#define m1 - 1.0\n\t#define r4 0.4\n\t#define v4 0.046\n\t#define m4 2.0\n\t#define r5 0.305\n\t#define v5 0.016\n\t#define m5 3.0\n\t#define r6 0.21\n\t#define v6 0.0038\n\t#define m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= r1 ) {\n\t\t\tmip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;\n\t\t} else if ( roughness >= r4 ) {\n\t\t\tmip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;\n\t\t} else if ( roughness >= r5 ) {\n\t\t\tmip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;\n\t\t} else if ( roughness >= r6 ) {\n\t\t\tmip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_INSTANCING\n\tmat3 m = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );\n\ttransformedNormal = m * transformedNormal;\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vUv );\n\temissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",encodings_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",encodings_pars_fragment:"\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 GammaToLinear( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );\n}\nvec4 LinearToGamma( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );\n}\nvec4 sRGBToLinear( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 RGBEToLinear( in vec4 value ) {\n\treturn vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );\n}\nvec4 LinearToRGBE( in vec4 value ) {\n\tfloat maxComponent = max( max( value.r, value.g ), value.b );\n\tfloat fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );\n\treturn vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );\n}\nvec4 RGBMToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * value.a * maxRange, 1.0 );\n}\nvec4 LinearToRGBM( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat M = clamp( maxRGB / maxRange, 0.0, 1.0 );\n\tM = ceil( M * 255.0 ) / 255.0;\n\treturn vec4( value.rgb / ( M * maxRange ), M );\n}\nvec4 RGBDToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );\n}\nvec4 LinearToRGBD( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat D = max( maxRange / maxRGB, 1.0 );\n\tD = clamp( floor( D ) / 255.0, 0.0, 1.0 );\n\treturn vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );\n}\nconst mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );\nvec4 LinearToLogLuv( in vec4 value ) {\n\tvec3 Xp_Y_XYZp = cLogLuvM * value.rgb;\n\tXp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );\n\tvec4 vResult;\n\tvResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;\n\tfloat Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;\n\tvResult.w = fract( Le );\n\tvResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;\n\treturn vResult;\n}\nconst mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );\nvec4 LogLuvToLinear( in vec4 value ) {\n\tfloat Le = value.z * 255.0 + value.w;\n\tvec3 Xp_Y_XYZp;\n\tXp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );\n\tXp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;\n\tXp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;\n\tvec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;\n\treturn vec4( max( vRGB, 0.0 ), 1.0 );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifndef ENVMAP_TYPE_CUBE_UV\n\t\tenvColor = envMapTexelToLinear( envColor );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\tuniform int maxMipLevel;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#if defined( USE_ENVMAP )\n\t#ifdef ENVMAP_MODE_REFRACTION\n\t\tuniform float refractionRatio;\n\t#endif\n\tvec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {\n\t\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t#else\n\t\t\tvec4 envMapColor = vec4( 0.0 );\n\t\t#endif\n\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t}\n\tfloat getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {\n\t\tfloat maxMIPLevelScalar = float( maxMIPLevel );\n\t\tfloat sigma = PI * roughness * roughness / ( 1.0 + roughness );\n\t\tfloat desiredMIPLevel = maxMIPLevelScalar + log2( sigma );\n\t\treturn clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );\n\t}\n\tvec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( -viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( -viewDir, normal, refractionRatio );\n\t\t#endif\n\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\tfloat specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t#endif\n\t\treturn envMapColor.rgb * envMapIntensity;\n\t}\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tfogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float fogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, fogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float fogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn texture2D( gradientMap, coord ).rgb;\n\t#else\n\t\treturn ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\treflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_vertex:"vec3 diffuse = vec3( 1.0 );\nGeometricContext geometry;\ngeometry.position = mvPosition.xyz;\ngeometry.normal = normalize( transformedNormal );\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );\nGeometricContext backGeometry;\nbackGeometry.position = geometry.position;\nbackGeometry.normal = -geometry.normal;\nbackGeometry.viewDir = geometry.viewDir;\nvLightFront = vec3( 0.0 );\nvIndirectFront = vec3( 0.0 );\n#ifdef DOUBLE_SIDED\n\tvLightBack = vec3( 0.0 );\n\tvIndirectBack = vec3( 0.0 );\n#endif\nIncidentLight directLight;\nfloat dotNL;\nvec3 directLightColor_Diffuse;\nvIndirectFront += getAmbientLightIrradiance( ambientLightColor );\nvIndirectFront += getLightProbeIrradiance( lightProbe, geometry );\n#ifdef DOUBLE_SIDED\n\tvIndirectBack += getAmbientLightIrradiance( ambientLightColor );\n\tvIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );\n#endif\n#if NUM_POINT_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tgetPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tgetSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_DIR_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tgetDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\tvIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\nuniform vec3 lightProbe[ 9 ];\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {\n\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treturn irradiance;\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tdirectLight.color = directionalLight.color;\n\t\tdirectLight.direction = directionalLight.direction;\n\t\tdirectLight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tvec3 lVector = pointLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tdirectLight.color = pointLight.color;\n\t\tdirectLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );\n\t\tdirectLight.visible = ( directLight.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tvec3 lVector = spotLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tfloat angleCos = dot( directLight.direction, spotLight.direction );\n\t\tif ( angleCos > spotLight.coneCos ) {\n\t\t\tfloat spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\t\tdirectLight.color = spotLight.color;\n\t\t\tdirectLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tdirectLight.visible = true;\n\t\t} else {\n\t\t\tdirectLight.color = vec3( 0.0 );\n\t\t\tdirectLight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {\n\t\tfloat dotNL = dot( geometry.normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tirradiance *= PI;\n\t\t#endif\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon\n#define Material_LightProbeLOD( material )\t(0)",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong\n#define Material_LightProbeLOD( material )\t(0)",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;\nmaterial.specularRoughness = min( material.specularRoughness, 1.0 );\n#ifdef REFLECTIVITY\n\tmaterial.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );\n#endif\n#ifdef CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheen;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat specularRoughness;\n\tvec3 specularColor;\n#ifdef CLEARCOAT\n\tfloat clearcoat;\n\tfloat clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tvec3 sheenColor;\n#endif\n};\n#define MAXIMUM_SPECULAR_COEFFICIENT 0.16\n#define DEFAULT_SPECULAR_COEFFICIENT 0.04\nfloat clearcoatDHRApprox( const in float roughness, const in float dotNL ) {\n\treturn DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometry.normal;\n\t\tvec3 viewDir = geometry.viewDir;\n\t\tvec3 position = geometry.position;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.specularRoughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(\t\t0, 1,\t\t0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = ccDotNL * directLight.color;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tccIrradiance *= PI;\n\t\t#endif\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t\treflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(\n\t\t\tmaterial.specularRoughness,\n\t\t\tdirectLight.direction,\n\t\t\tgeometry,\n\t\t\tmaterial.sheenColor\n\t\t);\n\t#else\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);\n\t#endif\n\treflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t\tfloat ccDotNL = ccDotNV;\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\tfloat clearcoatInv = 1.0 - clearcoatDHR;\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\tBRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );\n\treflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nGeometricContext geometry;\ngeometry.position = - vViewPosition;\ngeometry.normal = normal;\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n#ifdef CLEARCOAT\n\tgeometry.clearcoatNormal = clearcoatNormal;\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointDirectLightIrradiance( pointLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotDirectLightIrradiance( spotLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\tirradiance += getLightProbeIrradiance( lightProbe, geometry );\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\t\tvec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tlightMapIrradiance *= PI;\n\t\t#endif\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\tradiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );\n\t#ifdef CLEARCOAT\n\t\tclearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 texelColor = texture2D( map, vUv );\n\ttexelColor = mapTexelToLinear( texelColor );\n\tdiffuseColor *= texelColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n#endif\n#ifdef USE_MAP\n\tvec4 mapTexel = texture2D( map, uv );\n\tdiffuseColor *= mapTexelToLinear( mapTexel );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\tuniform mat3 uvTransform;\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifndef USE_MORPHNORMALS\n\t\tuniform float morphTargetInfluences[ 8 ];\n\t#else\n\t\tuniform float morphTargetInfluences[ 4 ];\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t#ifndef USE_MORPHNORMALS\n\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );\n\tvec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\t#ifdef USE_TANGENT\n\t\tvec3 tangent = normalize( vTangent );\n\t\tvec3 bitangent = normalize( vBitangent );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\ttangent = tangent * faceDirection;\n\t\t\tbitangent = bitangent * faceDirection;\n\t\t#endif\n\t\t#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tmat3 vTBN = mat3( tangent, bitangent, normal );\n\t\t#endif\n\t#endif\n#endif\nvec3 geometryNormal = normal;",normal_fragment_maps:"#ifdef OBJECTSPACE_NORMALMAP\n\tnormal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( TANGENTSPACE_NORMALMAP )\n\tvec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\t#ifdef USE_TANGENT\n\t\tnormal = normalize( vTBN * mapN );\n\t#else\n\t\tnormal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );\n\t#endif\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )\n\tvec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {\n\t\tvec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );\n\t\tvec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );\n\t\tvec2 st0 = dFdx( vUv.st );\n\t\tvec2 st1 = dFdy( vUv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );\n\t\treturn normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef CLEARCOAT\n\tvec3 clearcoatNormal = geometryNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\t#ifdef USE_TANGENT\n\t\tclearcoatNormal = normalize( vTBN * clearcoatMapN );\n\t#else\n\t\tclearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );\n\t#endif\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {\n\treturn linearClipZ * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn (( near + viewZ ) * far ) / (( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * invClipZ - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );\n\t\tbool inFrustum = all( inFrustumVec );\n\t\tbvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );\n\t\tbool frustumTest = all( frustumTestVec );\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), \n\t\t\t\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t\tf.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), \n\t\t\t\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t\tf.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0\n\t\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\tvec4 shadowWorldPosition;\n\t#endif\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\t#ifdef BONE_TEXTURE\n\t\tuniform highp sampler2D boneTexture;\n\t\tuniform int boneTextureSize;\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tfloat j = i * 4.0;\n\t\t\tfloat x = mod( j, float( boneTextureSize ) );\n\t\t\tfloat y = floor( j / float( boneTextureSize ) );\n\t\t\tfloat dx = 1.0 / float( boneTextureSize );\n\t\t\tfloat dy = 1.0 / float( boneTextureSize );\n\t\t\ty = dy * ( y + 0.5 );\n\t\t\tvec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );\n\t\t\tvec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );\n\t\t\tvec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );\n\t\t\tvec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );\n\t\t\tmat4 bone = mat4( v1, v2, v3, v4 );\n\t\t\treturn bone;\n\t\t}\n\t#else\n\t\tuniform mat4 boneMatrices[ MAX_BONES ];\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tmat4 bone = boneMatrices[ int(i) ];\n\t\t\treturn bone;\n\t\t}\n\t#endif\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn toneMappingExposure * color;\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(\t1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,\t1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,\t1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmissionmap_fragment:"#ifdef USE_TRANSMISSIONMAP\n\ttotalTransmission *= texture2D( transmissionMap, vUv ).r;\n#endif",transmissionmap_pars_fragment:"#ifdef USE_TRANSMISSIONMAP\n\tuniform sampler2D transmissionMap;\n#endif",uv_pars_fragment:"#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )\n\tvarying vec2 vUv;\n#endif",uv_pars_vertex:"#ifdef USE_UV\n\t#ifdef UVS_VERTEX_ONLY\n\t\tvec2 vUv;\n\t#else\n\t\tvarying vec2 vUv;\n\t#endif\n\tuniform mat3 uvTransform;\n#endif",uv_vertex:"#ifdef USE_UV\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n#endif",uv2_pars_fragment:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvarying vec2 vUv2;\n#endif",uv2_pars_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tattribute vec2 uv2;\n\tvarying vec2 vUv2;\n\tuniform mat3 uv2Transform;\n#endif",uv2_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_frag:"uniform sampler2D t2D;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",cube_frag:"#include <envmap_common_pars_fragment>\nuniform float opacity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\tvec3 vReflect = vWorldDirection;\n\t#include <envmap_fragment>\n\tgl_FragColor = envColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",depth_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tvec4 texColor = texture2D( tEquirect, sampleUV );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <color_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\n\t\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\t\treflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshbasic_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_ENVMAP\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"uniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <fog_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <emissivemap_fragment>\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;\n\t#else\n\t\treflectedLight.indirectDiffuse += vIndirectFront;\n\t#endif\n\t#include <lightmap_fragment>\n\treflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;\n\t#else\n\t\treflectedLight.directDiffuse = vLightFront;\n\t#endif\n\treflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <lights_lambert_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t\tmatcapColor = matcapTexelToLinear( matcapColor );\n\t#else\n\t\tvec4 matcapColor = vec4( 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#ifndef FLAT_SHADED\n\t\tvNormal = normalize( transformedNormal );\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define REFLECTIVITY\n\t#define CLEARCOAT\n\t#define TRANSMISSION\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef TRANSMISSION\n\tuniform float transmission;\n#endif\n#ifdef REFLECTIVITY\n\tuniform float reflectivity;\n#endif\n#ifdef CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheen;\n#endif\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <transmissionmap_pars_fragment>\n#include <bsdfs>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <lights_physical_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#ifdef TRANSMISSION\n\t\tfloat totalTransmission = transmission;\n\t#endif\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <transmissionmap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#ifdef TRANSMISSION\n\t\tdiffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );\n\t#endif\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",normal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n}",normal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <color_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",shadow_vert:"#include <common>\n#include <fog_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}"},ui={common:{diffuse:{value:new tn(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new yt},uv2Transform:{value:new yt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tn(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new yt}},sprite:{diffuse:{value:new tn(15658734)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new yt}}},di={basic:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.fog]),vertexShader:hi.meshbasic_vert,fragmentShader:hi.meshbasic_frag},lambert:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.fog,ui.lights,{emissive:{value:new tn(0)}}]),vertexShader:hi.meshlambert_vert,fragmentShader:hi.meshlambert_frag},phong:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.fog,ui.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30}}]),vertexShader:hi.meshphong_vert,fragmentShader:hi.meshphong_frag},standard:{uniforms:Yn([ui.common,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.roughnessmap,ui.metalnessmap,ui.fog,ui.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hi.meshphysical_vert,fragmentShader:hi.meshphysical_frag},toon:{uniforms:Yn([ui.common,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.gradientmap,ui.fog,ui.lights,{emissive:{value:new tn(0)}}]),vertexShader:hi.meshtoon_vert,fragmentShader:hi.meshtoon_frag},matcap:{uniforms:Yn([ui.common,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.fog,{matcap:{value:null}}]),vertexShader:hi.meshmatcap_vert,fragmentShader:hi.meshmatcap_frag},points:{uniforms:Yn([ui.points,ui.fog]),vertexShader:hi.points_vert,fragmentShader:hi.points_frag},dashed:{uniforms:Yn([ui.common,ui.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hi.linedashed_vert,fragmentShader:hi.linedashed_frag},depth:{uniforms:Yn([ui.common,ui.displacementmap]),vertexShader:hi.depth_vert,fragmentShader:hi.depth_frag},normal:{uniforms:Yn([ui.common,ui.bumpmap,ui.normalmap,ui.displacementmap,{opacity:{value:1}}]),vertexShader:hi.normal_vert,fragmentShader:hi.normal_frag},sprite:{uniforms:Yn([ui.sprite,ui.fog]),vertexShader:hi.sprite_vert,fragmentShader:hi.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null}},vertexShader:hi.background_vert,fragmentShader:hi.background_frag},cube:{uniforms:Yn([ui.envmap,{opacity:{value:1}}]),vertexShader:hi.cube_vert,fragmentShader:hi.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hi.equirect_vert,fragmentShader:hi.equirect_frag},distanceRGBA:{uniforms:Yn([ui.common,ui.displacementmap,{referencePosition:{value:new Lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hi.distanceRGBA_vert,fragmentShader:hi.distanceRGBA_frag},shadow:{uniforms:Yn([ui.lights,ui.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:hi.shadow_vert,fragmentShader:hi.shadow_frag}};function pi(t,e,n,i,r){const s=new tn(0);let a,o,c=0,h=null,u=0,d=null;function p(t,e){n.buffers.color.setClear(t.r,t.g,t.b,e,r)}return{getClearColor:function(){return s},setClearColor:function(t,e=1){s.set(t),c=e,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(t){c=t,p(s,c)},render:function(n,r,m,f){let g=!0===r.isScene?r.background:null;g&&g.isTexture&&(g=e.get(g));const v=t.xr,y=v.getSession&&v.getSession();y&&"additive"===y.environmentBlendMode&&(g=null),null===g?p(s,c):g&&g.isColor&&(p(g,1),f=!0),(t.autoClear||f)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),g&&(g.isCubeTexture||g.mapping===l)?(void 0===o&&(o=new Wn(new qn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Xn(di.cube.uniforms),vertexShader:di.cube.vertexShader,fragmentShader:di.cube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g._needsFlipEnvMap?-1:1,h===g&&u===g.version&&d===t.toneMapping||(o.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),n.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(void 0===a&&(a=new Wn(new ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:Xn(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=g,!0===g.matrixAutoUpdate&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&d===t.toneMapping||(a.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),n.unshift(a,a.geometry,a.material,0,0,null))}}}function mi(t,e,n,i){const r=t.getParameter(34921),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=d(null);let c=l;function h(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function u(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function d(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function p(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function m(t){f(t,0)}function f(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function g(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,r,s,a,o){!0!==i.isWebGL2||5124!==r&&5125!==r?t.vertexAttribPointer(e,n,r,s,a,o):t.vertexAttribIPointer(e,n,r,a,o)}function y(){x(),c!==l&&(c=l,h(c.object))}function x(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,u,y,x){let _=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=d(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(y,u,l);c!==e&&(c=e,h(c.object)),_=function(t,e){const n=c.attributes,i=t.attributes;let r=0;for(const t in i){const e=n[t],s=i[t];if(void 0===e)return!0;if(e.attribute!==s)return!0;if(e.data!==s.data)return!0;r++}return c.attributesNum!==r||c.index!==e}(y,x),_&&function(t,e){const n={},i=t.attributes;let r=0;for(const t in i){const e=i[t],s={};s.attribute=e,e.data&&(s.data=e.data),n[t]=s,r++}c.attributes=n,c.attributesNum=r,c.index=e}(y,x)}else{const t=!0===l.wireframe;c.geometry===y.id&&c.program===u.id&&c.wireframe===t||(c.geometry=y.id,c.program=u.id,c.wireframe=t,_=!0)}!0===r.isInstancedMesh&&(_=!0),null!==x&&n.update(x,34963),_&&(!function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;p();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const i=c[e];if(i>=0){const s=l[e];if(void 0!==s){const e=s.normalized,r=s.itemSize,a=n.get(s);if(void 0===a)continue;const l=a.buffer,c=a.type,h=a.bytesPerElement;if(s.isInterleavedBufferAttribute){const n=s.data,a=n.stride,u=s.offset;n&&n.isInstancedInterleavedBuffer?(f(i,n.meshPerAttribute),void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)):m(i),t.bindBuffer(34962,l),v(i,r,c,e,a*h,u*h)}else s.isInstancedBufferAttribute?(f(i,s.meshPerAttribute),void 0===o._maxInstanceCount&&(o._maxInstanceCount=s.meshPerAttribute*s.count)):m(i),t.bindBuffer(34962,l),v(i,r,c,e,0,0)}else if("instanceMatrix"===e){const e=n.get(r.instanceMatrix);if(void 0===e)continue;const s=e.buffer,a=e.type;f(i+0,1),f(i+1,1),f(i+2,1),f(i+3,1),t.bindBuffer(34962,s),t.vertexAttribPointer(i+0,4,a,!1,64,0),t.vertexAttribPointer(i+1,4,a,!1,64,16),t.vertexAttribPointer(i+2,4,a,!1,64,32),t.vertexAttribPointer(i+3,4,a,!1,64,48)}else if("instanceColor"===e){const e=n.get(r.instanceColor);if(void 0===e)continue;const s=e.buffer,a=e.type;f(i,1),t.bindBuffer(34962,s),t.vertexAttribPointer(i,3,a,!1,12,0)}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(i,n);break;case 3:t.vertexAttrib3fv(i,n);break;case 4:t.vertexAttrib4fv(i,n);break;default:t.vertexAttrib1fv(i,n)}}}}g()}(r,l,u,y),null!==x&&t.bindBuffer(34963,n.get(x).buffer))},reset:y,resetDefaultState:x,dispose:function(){y();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)u(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)u(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)u(i[t].object),delete i[t];delete n[t.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fi(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)}}function gi(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(35633,36338).precision>0&&t.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(35633,36337).precision>0&&t.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&t instanceof WebGL2RenderingContext||"undefined"!=typeof WebGL2ComputeRenderingContext&&t instanceof WebGL2ComputeRenderingContext;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=!0===n.logarithmicDepthBuffer,c=t.getParameter(34930),h=t.getParameter(35660),u=t.getParameter(3379),d=t.getParameter(34076),p=t.getParameter(34921),m=t.getParameter(36347),f=t.getParameter(36348),g=t.getParameter(36349),v=h>0,y=s||e.has("OES_texture_float");return{isWebGL2:s,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:c,maxVertexTextures:h,maxTextureSize:u,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:g,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:s?t.getParameter(36183):0}}function vi(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Ne,o=new yt,l={value:null,needsUpdate:!1};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e,s){const a=0!==t.length||e||0!==i||r;return r=e,n=h(t,s,0),i=t.length,a},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(e,a,o){const u=e.clippingPlanes,d=e.clipIntersection,p=e.clipShadows,m=t.get(e);if(!r||null===u||0===u.length||s&&!p)s?h(null):c();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=h(u,a,e,o);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function yi(t){let e=new WeakMap;function n(t,e){return e===a?t.mapping=r:e===o&&(t.mapping=s),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===a||s===o){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=t.getRenderTarget(),o=new ni(s.height/2);return o.fromEquirectangularTexture(t,r),e.set(r,o),t.setRenderTarget(a),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function xi(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function _i(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}const o=new(gn(n)>65535?dn:hn)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(t){const n=t.attributes;for(const t in n)e.update(n[t],34962);const i=t.morphAttributes;for(const t in i){const n=i[t];for(let t=0,i=n.length;t<i;t++)e.update(n[t],34962)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function wi(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)}}function bi(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case 4:e.triangles+=i*(t/3);break;case 1:e.lines+=i*(t/2);break;case 3:e.lines+=i*(t-1);break;case 2:e.lines+=i*t;break;case 0:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Mi(t,e){return t[0]-e[0]}function Si(t,e){return Math.abs(e[1])-Math.abs(t[1])}function Ti(t){const e={},n=new Float32Array(8),i=[];for(let t=0;t<8;t++)i[t]=[t,0];return{update:function(r,s,a,o){const l=r.morphTargetInfluences,c=void 0===l?0:l.length;let h=e[s.id];if(void 0===h){h=[];for(let t=0;t<c;t++)h[t]=[t,0];e[s.id]=h}for(let t=0;t<c;t++){const e=h[t];e[0]=t,e[1]=l[t]}h.sort(Si);for(let t=0;t<8;t++)t<c&&h[t][1]?(i[t][0]=h[t][0],i[t][1]=h[t][1]):(i[t][0]=Number.MAX_SAFE_INTEGER,i[t][1]=0);i.sort(Mi);const u=a.morphTargets&&s.morphAttributes.position,d=a.morphNormals&&s.morphAttributes.normal;let p=0;for(let t=0;t<8;t++){const e=i[t],r=e[0],a=e[1];r!==Number.MAX_SAFE_INTEGER&&a?(u&&s.getAttribute("morphTarget"+t)!==u[r]&&s.setAttribute("morphTarget"+t,u[r]),d&&s.getAttribute("morphNormal"+t)!==d[r]&&s.setAttribute("morphNormal"+t,d[r]),n[t]=a,p+=a):(u&&!0===s.hasAttribute("morphTarget"+t)&&s.deleteAttribute("morphTarget"+t),d&&!0===s.hasAttribute("morphNormal"+t)&&s.deleteAttribute("morphNormal"+t),n[t]=0)}const m=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(t,"morphTargetBaseInfluence",m),o.getUniforms().setValue(t,"morphTargetInfluences",n)}}}function Ei(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(t){const a=i.render.frame,o=t.geometry,l=e.get(t,o);return r.get(l)!==a&&(e.update(l),r.set(l,a)),t.isInstancedMesh&&(!1===t.hasEventListener("dispose",s)&&t.addEventListener("dispose",s),n.update(t.instanceMatrix,34962),null!==t.instanceColor&&n.update(t.instanceColor,34962)),l},dispose:function(){r=new WeakMap}}}di.physical={uniforms:Yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new vt(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new tn(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:hi.meshphysical_vert,fragmentShader:hi.meshphysical_frag};class Ai extends bt{constructor(t=null,e=1,n=1,i=1){super(null),this.image={data:t,width:e,height:n,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Ai.prototype.isDataTexture2DArray=!0;class Li extends bt{constructor(t=null,e=1,n=1,i=1){super(null),this.image={data:t,width:e,height:n,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Li.prototype.isDataTexture3D=!0;const Ri=new bt,Ci=new Ai,Pi=new Li,Di=new ei,Ii=[],Ni=[],Bi=new Float32Array(16),zi=new Float32Array(9),Fi=new Float32Array(4);function Oi(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ii[r];if(void 0===s&&(s=new Float32Array(r),Ii[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function Hi(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Gi(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ui(t,e){let n=Ni[e];void 0===n&&(n=new Int32Array(e),Ni[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ki(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Vi(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Hi(n,e))return;t.uniform2fv(this.addr,e),Gi(n,e)}}function Wi(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Hi(n,e))return;t.uniform3fv(this.addr,e),Gi(n,e)}}function ji(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Hi(n,e))return;t.uniform4fv(this.addr,e),Gi(n,e)}}function qi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;Fi.set(i),t.uniformMatrix2fv(this.addr,!1,Fi),Gi(n,i)}}function Xi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;zi.set(i),t.uniformMatrix3fv(this.addr,!1,zi),Gi(n,i)}}function Yi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;Bi.set(i),t.uniformMatrix4fv(this.addr,!1,Bi),Gi(n,i)}}function Zi(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ji(t,e){const n=this.cache;Hi(n,e)||(t.uniform2iv(this.addr,e),Gi(n,e))}function Qi(t,e){const n=this.cache;Hi(n,e)||(t.uniform3iv(this.addr,e),Gi(n,e))}function Ki(t,e){const n=this.cache;Hi(n,e)||(t.uniform4iv(this.addr,e),Gi(n,e))}function $i(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tr(t,e){const n=this.cache;Hi(n,e)||(t.uniform2uiv(this.addr,e),Gi(n,e))}function er(t,e){const n=this.cache;Hi(n,e)||(t.uniform3uiv(this.addr,e),Gi(n,e))}function nr(t,e){const n=this.cache;Hi(n,e)||(t.uniform4uiv(this.addr,e),Gi(n,e))}function ir(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.safeSetTexture2D(e||Ri,r)}function rr(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Pi,r)}function sr(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.safeSetTextureCube(e||Di,r)}function ar(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ci,r)}function or(t,e){t.uniform1fv(this.addr,e)}function lr(t,e){const n=Oi(e,this.size,2);t.uniform2fv(this.addr,n)}function cr(t,e){const n=Oi(e,this.size,3);t.uniform3fv(this.addr,n)}function hr(t,e){const n=Oi(e,this.size,4);t.uniform4fv(this.addr,n)}function ur(t,e){const n=Oi(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dr(t,e){const n=Oi(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function pr(t,e){const n=Oi(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mr(t,e){t.uniform1iv(this.addr,e)}function fr(t,e){t.uniform2iv(this.addr,e)}function gr(t,e){t.uniform3iv(this.addr,e)}function vr(t,e){t.uniform4iv(this.addr,e)}function yr(t,e){t.uniform1uiv(this.addr,e)}function xr(t,e){t.uniform2uiv(this.addr,e)}function _r(t,e){t.uniform3uiv(this.addr,e)}function wr(t,e){t.uniform4uiv(this.addr,e)}function br(t,e,n){const i=e.length,r=Ui(n,i);t.uniform1iv(this.addr,r);for(let t=0;t!==i;++t)n.safeSetTexture2D(e[t]||Ri,r[t])}function Mr(t,e,n){const i=e.length,r=Ui(n,i);t.uniform1iv(this.addr,r);for(let t=0;t!==i;++t)n.safeSetTextureCube(e[t]||Di,r[t])}function Sr(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=function(t){switch(t){case 5126:return ki;case 35664:return Vi;case 35665:return Wi;case 35666:return ji;case 35674:return qi;case 35675:return Xi;case 35676:return Yi;case 5124:case 35670:return Zi;case 35667:case 35671:return Ji;case 35668:case 35672:return Qi;case 35669:case 35673:return Ki;case 5125:return $i;case 36294:return tr;case 36295:return er;case 36296:return nr;case 35678:case 36198:case 36298:case 36306:case 35682:return ir;case 35679:case 36299:case 36307:return rr;case 35680:case 36300:case 36308:case 36293:return sr;case 36289:case 36303:case 36311:case 36292:return ar}}(e.type)}function Tr(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=function(t){switch(t){case 5126:return or;case 35664:return lr;case 35665:return cr;case 35666:return hr;case 35674:return ur;case 35675:return dr;case 35676:return pr;case 5124:case 35670:return mr;case 35667:case 35671:return fr;case 35668:case 35672:return gr;case 35669:case 35673:return vr;case 5125:return yr;case 36294:return xr;case 36295:return _r;case 36296:return wr;case 35678:case 36198:case 36298:case 36306:case 35682:return br;case 35680:case 36300:case 36308:case 36293:return Mr}}(e.type)}function Er(t){this.id=t,this.seq=[],this.map={}}Tr.prototype.updateCache=function(t){const e=this.cache;t instanceof Float32Array&&e.length!==t.length&&(this.cache=new Float32Array(t.length)),Gi(e,t)},Er.prototype.setValue=function(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}};const Ar=/(\w+)(\])?(\[|\.)?/g;function Lr(t,e){t.seq.push(e),t.map[e.id]=e}function Rr(t,e,n){const i=t.name,r=i.length;for(Ar.lastIndex=0;;){const s=Ar.exec(i),a=Ar.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){Lr(n,void 0===c?new Sr(o,t,e):new Tr(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new Er(o),Lr(n,t)),n=t}}}function Cr(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);Rr(n,t.getUniformLocation(e,n.name),this)}}function Pr(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}Cr.prototype.setValue=function(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)},Cr.prototype.setOptional=function(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)},Cr.upload=function(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}},Cr.seqWithValue=function(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n};let Dr=0;function Ir(t){switch(t){case X:return["Linear","( value )"];case Y:return["sRGB","( value )"];case J:return["RGBE","( value )"];case Q:return["RGBM","( value, 7.0 )"];case K:return["RGBM","( value, 16.0 )"];case $:return["RGBD","( value, 256.0 )"];case Z:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case 3003:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",t),["Linear","( value )"]}}function Nr(t,e,n){const i=t.getShaderParameter(e,35713),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";return"THREE.WebGLShader: gl.getShaderInfoLog() "+n+"\n"+r+function(t){const e=t.split("\n");for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join("\n")}(t.getShaderSource(e))}function Br(t,e){const n=Ir(e);return"vec4 "+t+"( vec4 value ) { return "+n[0]+"ToLinear"+n[1]+"; }"}function zr(t,e){const n=Ir(e);return"vec4 "+t+"( vec4 value ) { return LinearTo"+n[0]+n[1]+"; }"}function Fr(t,e){let n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="OptimizedCineon";break;case 4:n="ACESFilmic";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Or(t){return""!==t}function Hr(t,e){return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gr(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ur=/^[ \t]*#include +<([\w\d./]+)>/gm;function kr(t){return t.replace(Ur,Vr)}function Vr(t,e){const n=hi[e];if(void 0===n)throw new Error("Can not resolve #include <"+e+">");return kr(n)}const Wr=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,jr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(t){return t.replace(jr,Yr).replace(Wr,Xr)}function Xr(t,e,n,i){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Yr(t,e,n,i)}function Yr(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Zr(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Jr(t,e,n,i){const a=t.getContext(),o=n.defines;let h=n.vertexShader,u=n.fragmentShader;const d=function(t){let e="SHADOWMAP_TYPE_BASIC";return 1===t.shadowMapType?e="SHADOWMAP_TYPE_PCF":2===t.shadowMapType?e="SHADOWMAP_TYPE_PCF_SOFT":3===t.shadowMapType&&(e="SHADOWMAP_TYPE_VSM"),e}(n),p=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case r:case s:e="ENVMAP_TYPE_CUBE";break;case l:case c:e="ENVMAP_TYPE_CUBE_UV"}return e}(n),m=function(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case s:case c:e="ENVMAP_MODE_REFRACTION"}return e}(n),f=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD"}return e}(n),g=t.gammaFactor>0?t.gammaFactor:1,v=n.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUV||t.bumpMap||t.tangentSpaceNormalMap||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Or).join("\n")}(n),y=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(o),x=a.createProgram();let _,w,b=n.glslVersion?"#version "+n.glslVersion+"\n":"";n.isRawShaderMaterial?(_=[y].filter(Or).join("\n"),_.length>0&&(_+="\n"),w=[v,y].filter(Or).join("\n"),w.length>0&&(w+="\n")):(_=[Zr(n),"#define SHADER_NAME "+n.shaderName,y,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+g,"#define MAX_BONES "+n.maxBones,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.displacementMap&&n.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.useVertexTexture?"#define BONE_TEXTURE":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&!1===n.flatShading?"#define USE_MORPHNORMALS":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(Or).join("\n"),w=[v,Zr(n),"#define SHADER_NAME "+n.shaderName,y,n.alphaTest?"#define ALPHATEST "+n.alphaTest+(n.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+m:"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.sheen?"#define USE_SHEEN":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(n.extensionShaderTextureLOD||n.envMap)&&n.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",0!==n.toneMapping?"#define TONE_MAPPING":"",0!==n.toneMapping?hi.tonemapping_pars_fragment:"",0!==n.toneMapping?Fr("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",hi.encodings_pars_fragment,n.map?Br("mapTexelToLinear",n.mapEncoding):"",n.matcap?Br("matcapTexelToLinear",n.matcapEncoding):"",n.envMap?Br("envMapTexelToLinear",n.envMapEncoding):"",n.emissiveMap?Br("emissiveMapTexelToLinear",n.emissiveMapEncoding):"",n.lightMap?Br("lightMapTexelToLinear",n.lightMapEncoding):"",zr("linearToOutputTexel",n.outputEncoding),n.depthPacking?"#define DEPTH_PACKING "+n.depthPacking:"","\n"].filter(Or).join("\n")),h=kr(h),h=Hr(h,n),h=Gr(h,n),u=kr(u),u=Hr(u,n),u=Gr(u,n),h=qr(h),u=qr(u),n.isWebGL2&&!0!==n.isRawShaderMaterial&&(b="#version 300 es\n",_=["#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+_,w=["#define varying in",n.glslVersion===it?"":"out highp vec4 pc_fragColor;",n.glslVersion===it?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+w);const M=b+w+u,S=Pr(a,35633,b+_+h),T=Pr(a,35632,M);if(a.attachShader(x,S),a.attachShader(x,T),void 0!==n.index0AttributeName?a.bindAttribLocation(x,0,n.index0AttributeName):!0===n.morphTargets&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x),t.debug.checkShaderErrors){const t=a.getProgramInfoLog(x).trim(),e=a.getShaderInfoLog(S).trim(),n=a.getShaderInfoLog(T).trim();let i=!0,r=!0;if(!1===a.getProgramParameter(x,35714)){i=!1;const e=Nr(a,S,"vertex"),n=Nr(a,T,"fragment");console.error("THREE.WebGLProgram: shader error: ",a.getError(),"35715",a.getProgramParameter(x,35715),"gl.getProgramInfoLog",t,e,n)}else""!==t?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",t):""!==e&&""!==n||(r=!1);r&&(this.diagnostics={runnable:i,programLog:t,vertexShader:{log:e,prefix:_},fragmentShader:{log:n,prefix:w}})}let E,A;return a.deleteShader(S),a.deleteShader(T),this.getUniforms=function(){return void 0===E&&(E=new Cr(a,x)),E},this.getAttributes=function(){return void 0===A&&(A=function(t,e){const n={},i=t.getProgramParameter(e,35721);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r).name;n[i]=t.getAttribLocation(e,i)}return n}(a,x)),A},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.name=n.shaderName,this.id=Dr++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}function Qr(t,e,n,i,r,s){const a=[],o=i.isWebGL2,h=i.logarithmicDepthBuffer,u=i.floatVertexTextures,d=i.maxVertexUniforms,p=i.vertexTextures;let m=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},g=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(t){let e;return t&&t.isTexture?e=t.encoding:t&&t.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),e=t.texture.encoding):e=X,e}return{getParameters:function(r,a,g,y,x){const _=y.fog,w=r.isMeshStandardMaterial?y.environment:null,b=e.get(r.envMap||w),M=f[r.type],S=x.isSkinnedMesh?function(t){const e=t.skeleton.bones;if(u)return 1024;{const t=d,n=Math.floor((t-20)/4),i=Math.min(n,e.length);return i<e.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+e.length+" bones. This GPU supports "+i+"."),0):i}}(x):0;let T,E;if(null!==r.precision&&(m=i.getMaxPrecision(r.precision),m!==r.precision&&console.warn("THREE.WebGLProgram.getParameters:",r.precision,"not supported, using",m,"instead.")),M){const t=di[M];T=t.vertexShader,E=t.fragmentShader}else T=r.vertexShader,E=r.fragmentShader;const A=t.getRenderTarget();return{isWebGL2:o,shaderID:M,shaderName:r.type,vertexShader:T,fragmentShader:E,defines:r.defines,isRawShaderMaterial:!0===r.isRawShaderMaterial,glslVersion:r.glslVersion,precision:m,instancing:!0===x.isInstancedMesh,instancingColor:!0===x.isInstancedMesh&&null!==x.instanceColor,supportsVertexTextures:p,outputEncoding:null!==A?v(A.texture):t.outputEncoding,map:!!r.map,mapEncoding:v(r.map),matcap:!!r.matcap,matcapEncoding:v(r.matcap),envMap:!!b,envMapMode:b&&b.mapping,envMapEncoding:v(b),envMapCubeUV:!!b&&(b.mapping===l||b.mapping===c),lightMap:!!r.lightMap,lightMapEncoding:v(r.lightMap),aoMap:!!r.aoMap,emissiveMap:!!r.emissiveMap,emissiveMapEncoding:v(r.emissiveMap),bumpMap:!!r.bumpMap,normalMap:!!r.normalMap,objectSpaceNormalMap:1===r.normalMapType,tangentSpaceNormalMap:0===r.normalMapType,clearcoatMap:!!r.clearcoatMap,clearcoatRoughnessMap:!!r.clearcoatRoughnessMap,clearcoatNormalMap:!!r.clearcoatNormalMap,displacementMap:!!r.displacementMap,roughnessMap:!!r.roughnessMap,metalnessMap:!!r.metalnessMap,specularMap:!!r.specularMap,alphaMap:!!r.alphaMap,gradientMap:!!r.gradientMap,sheen:!!r.sheen,transmissionMap:!!r.transmissionMap,combine:r.combine,vertexTangents:r.normalMap&&r.vertexTangents,vertexColors:r.vertexColors,vertexAlphas:!0===r.vertexColors&&x.geometry&&x.geometry.attributes.color&&4===x.geometry.attributes.color.itemSize,vertexUvs:!!(r.map||r.bumpMap||r.normalMap||r.specularMap||r.alphaMap||r.emissiveMap||r.roughnessMap||r.metalnessMap||r.clearcoatMap||r.clearcoatRoughnessMap||r.clearcoatNormalMap||r.displacementMap||r.transmissionMap),uvsVertexOnly:!(r.map||r.bumpMap||r.normalMap||r.specularMap||r.alphaMap||r.emissiveMap||r.roughnessMap||r.metalnessMap||r.clearcoatNormalMap||r.transmissionMap||!r.displacementMap),fog:!!_,useFog:r.fog,fogExp2:_&&_.isFogExp2,flatShading:!!r.flatShading,sizeAttenuation:r.sizeAttenuation,logarithmicDepthBuffer:h,skinning:r.skinning&&S>0,maxBones:S,useVertexTexture:u,morphTargets:r.morphTargets,morphNormals:r.morphNormals,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:r.dithering,shadowMapEnabled:t.shadowMap.enabled&&g.length>0,shadowMapType:t.shadowMap.type,toneMapping:r.toneMapped?t.toneMapping:0,physicallyCorrectLights:t.physicallyCorrectLights,premultipliedAlpha:r.premultipliedAlpha,alphaTest:r.alphaTest,doubleSided:2===r.side,flipSided:1===r.side,depthPacking:void 0!==r.depthPacking&&r.depthPacking,index0AttributeName:r.index0AttributeName,extensionDerivatives:r.extensions&&r.extensions.derivatives,extensionFragDepth:r.extensions&&r.extensions.fragDepth,extensionDrawBuffers:r.extensions&&r.extensions.drawBuffers,extensionShaderTextureLOD:r.extensions&&r.extensions.shaderTextureLOD,rendererExtensionFragDepth:o||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:o||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:o||n.has("EXT_shader_texture_lod"),customProgramCacheKey:r.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.fragmentShader),n.push(e.vertexShader)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);if(!1===e.isRawShaderMaterial){for(let t=0;t<g.length;t++)n.push(e[g[t]]);n.push(t.outputEncoding),n.push(t.gammaFactor)}return n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=f[t.type];let n;if(e){const t=di[e];n=Zn.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=a.length;t<e;t++){const e=a[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Jr(t,n,e,r),a.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=a.indexOf(t);a[e]=a[a.length-1],a.pop(),t.destroy()}},programs:a}}function Kr(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function $r(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program!==e.program?t.program.id-e.program.id:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function ts(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function es(t){const e=[];let n=0;const i=[],r=[],s={id:-1};function a(i,r,a,o,l,c){let h=e[n];const u=t.get(a);return void 0===h?(h={id:i.id,object:i,geometry:r,material:a,program:u.program||s,groupOrder:o,renderOrder:i.renderOrder,z:l,group:c},e[n]=h):(h.id=i.id,h.object=i,h.geometry=r,h.material=a,h.program=u.program||s,h.groupOrder=o,h.renderOrder=i.renderOrder,h.z=l,h.group=c),n++,h}return{opaque:i,transparent:r,init:function(){n=0,i.length=0,r.length=0},push:function(t,e,n,s,o,l){const c=a(t,e,n,s,o,l);(!0===n.transparent?r:i).push(c)},unshift:function(t,e,n,s,o,l){const c=a(t,e,n,s,o,l);(!0===n.transparent?r:i).unshift(c)},finish:function(){for(let t=n,i=e.length;t<i;t++){const n=e[t];if(null===n.id)break;n.id=null,n.object=null,n.geometry=null,n.material=null,n.program=null,n.group=null}},sort:function(t,e){i.length>1&&i.sort(t||$r),r.length>1&&r.sort(e||ts)}}}function ns(t){let e=new WeakMap;return{get:function(n,i){let r;return!1===e.has(n)?(r=new es(t),e.set(n,[r])):i>=e.get(n).length?(r=new es(t),e.get(n).push(r)):r=e.get(n)[i],r},dispose:function(){e=new WeakMap}}}function is(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Lt,color:new tn};break;case"SpotLight":n={position:new Lt,direction:new Lt,color:new tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Lt,color:new tn,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Lt,skyColor:new tn,groundColor:new tn};break;case"RectAreaLight":n={color:new tn,position:new Lt,halfWidth:new Lt,halfHeight:new Lt}}return t[e.id]=n,n}}}let rs=0;function ss(t,e){return(e.castShadow?1:0)-(t.castShadow?1:0)}function as(t,e){const n=new is,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let t=0;t<9;t++)r.probe.push(new Lt);const s=new Lt,a=new se,o=new se;return{setup:function(s){let a=0,o=0,l=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let c=0,h=0,u=0,d=0,p=0,m=0,f=0,g=0;s.sort(ss);for(let t=0,e=s.length;t<e;t++){const e=s[t],v=e.color,y=e.intensity,x=e.distance,_=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)a+=v.r*y,o+=v.g*y,l+=v.b*y;else if(e.isLightProbe)for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],y);else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[c]=n,r.directionalShadowMap[c]=_,r.directionalShadowMatrix[c]=e.shadow.matrix,m++}r.directional[c]=t,c++}else if(e.isSpotLight){const t=n.get(e);if(t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(v).multiplyScalar(y),t.distance=x,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.spotShadow[u]=n,r.spotShadowMap[u]=_,r.spotShadowMatrix[u]=e.shadow.matrix,g++}r.spot[u]=t,u++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(v).multiplyScalar(y),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[d]=t,d++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[h]=n,r.pointShadowMap[h]=_,r.pointShadowMatrix[h]=e.shadow.matrix,f++}r.point[h]=t,h++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(y),t.groundColor.copy(e.groundColor).multiplyScalar(y),r.hemi[p]=t,p++}}d>0&&(e.isWebGL2||!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=ui.LTC_FLOAT_1,r.rectAreaLTC2=ui.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=ui.LTC_HALF_1,r.rectAreaLTC2=ui.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=l;const v=r.hash;v.directionalLength===c&&v.pointLength===h&&v.spotLength===u&&v.rectAreaLength===d&&v.hemiLength===p&&v.numDirectionalShadows===m&&v.numPointShadows===f&&v.numSpotShadows===g||(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=h,r.hemi.length=p,r.directionalShadow.length=m,r.directionalShadowMap.length=m,r.pointShadow.length=f,r.pointShadowMap.length=f,r.spotShadow.length=g,r.spotShadowMap.length=g,r.directionalShadowMatrix.length=m,r.pointShadowMatrix.length=f,r.spotShadowMatrix.length=g,v.directionalLength=c,v.pointLength=h,v.spotLength=u,v.rectAreaLength=d,v.hemiLength=p,v.numDirectionalShadows=m,v.numPointShadows=f,v.numSpotShadows=g,r.version=rs++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),t.direction.normalize(),h++}}},state:r}}function os(t,e){const n=new as(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(){n.setup(i)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function ls(t,e){let n=new WeakMap;return{get:function(i,r=0){let s;return!1===n.has(i)?(s=new os(t,e),n.set(i,[s])):r>=n.get(i).length?(s=new os(t,e),n.get(i).push(s)):s=n.get(i)[r],s},dispose:function(){n=new WeakMap}}}class cs extends Xe{constructor(t){super(),this.type="MeshDepthMaterial",this.depthPacking=3200,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}cs.prototype.isMeshDepthMaterial=!0;class hs extends Xe{constructor(t){super(),this.type="MeshDistanceMaterial",this.referencePosition=new Lt,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}hs.prototype.isMeshDistanceMaterial=!0;function us(t,e,n){let i=new ai;const r=new vt,s=new vt,a=new St,o=[],l=[],c={},h=n.maxTextureSize,u={0:1,1:0,2:2},d=new Jn({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );\n\tfor ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean * HALF_SAMPLE_RATE;\n\tsquared_mean = squared_mean * HALF_SAMPLE_RATE;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const f=new En;f.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Wn(f,d),y=this;function x(n,i){const r=e.update(v);d.uniforms.shadow_pass.value=n.map.texture,d.uniforms.resolution.value=n.mapSize,d.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,d,v,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,m,v,null)}function _(t,e,n){const i=t<<0|e<<1|n<<2;let r=o[i];return void 0===r&&(r=new cs({depthPacking:3201,morphTargets:t,skinning:e}),o[i]=r),r}function w(t,e,n){const i=t<<0|e<<1|n<<2;let r=l[i];return void 0===r&&(r=new hs({morphTargets:t,skinning:e}),l[i]=r),r}function b(e,n,i,r,s,a,o){let l=null,h=_,d=e.customDepthMaterial;if(!0===r.isPointLight&&(h=w,d=e.customDistanceMaterial),void 0===d){let t=!1;!0===i.morphTargets&&(t=n.morphAttributes&&n.morphAttributes.position&&n.morphAttributes.position.length>0);let r=!1;!0===e.isSkinnedMesh&&(!0===i.skinning?r=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",e));l=h(t,r,!0===e.isInstancedMesh)}else l=d;if(t.localClippingEnabled&&!0===i.clipShadows&&0!==i.clippingPlanes.length){const t=l.uuid,e=i.uuid;let n=c[t];void 0===n&&(n={},c[t]=n);let r=n[e];void 0===r&&(r=l.clone(),n[e]=r),l=r}return l.visible=i.visible,l.wireframe=i.wireframe,l.side=3===o?null!==i.shadowSide?i.shadowSide:i.side:null!==i.shadowSide?i.shadowSide:u[i.side],l.clipShadows=i.clipShadows,l.clippingPlanes=i.clippingPlanes,l.clipIntersection=i.clipIntersection,l.wireframeLinewidth=i.wireframeLinewidth,l.linewidth=i.linewidth,!0===r.isPointLight&&!0===l.isMeshDistanceMaterial&&(l.referencePosition.setFromMatrixPosition(r.matrixWorld),l.nearDistance=s,l.farDistance=a),l}function M(n,r,s,a,o){if(!1===n.visible)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&3===o)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const i=e.update(n),r=n.material;if(Array.isArray(r)){const e=i.groups;for(let l=0,c=e.length;l<c;l++){const c=e[l],h=r[c.materialIndex];if(h&&h.visible){const e=b(n,i,h,a,s.near,s.far,o);t.renderBufferDirect(s,null,i,e,n,c)}}}else if(r.visible){const e=b(n,i,r,a,s.near,s.far,o);t.renderBufferDirect(s,null,i,e,n,null)}}const l=n.children;for(let t=0,e=l.length;t<e;t++)M(l[t],r,s,a,o)}this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1,this.render=function(e,n,o){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const l=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);for(let l=0,c=e.length;l<c;l++){const c=e[l],u=c.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",c,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;r.copy(u.mapSize);const m=u.getFrameExtents();if(r.multiply(m),s.copy(u.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/m.x),r.x=s.x*m.x,u.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/m.y),r.y=s.y*m.y,u.mapSize.y=s.y)),null===u.map&&!u.isPointLightShadow&&3===this.type){const t={minFilter:g,magFilter:g,format:E};u.map=new Tt(r.x,r.y,t),u.map.texture.name=c.name+".shadowMap",u.mapPass=new Tt(r.x,r.y,t),u.camera.updateProjectionMatrix()}if(null===u.map){const t={minFilter:p,magFilter:p,format:E};u.map=new Tt(r.x,r.y,t),u.map.texture.name=c.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const f=u.getViewportCount();for(let t=0;t<f;t++){const e=u.getViewport(t);a.set(s.x*e.x,s.y*e.y,s.x*e.z,s.y*e.w),d.viewport(a),u.updateMatrices(c,t),i=u.getFrustum(),M(n,o,u.camera,c,this.type)}u.isPointLightShadow||3!==this.type||x(u,o),u.needsUpdate=!1}y.needsUpdate=!1,t.setRenderTarget(l,c,u)}}function ds(t,e,i){const r=i.isWebGL2;const s=new function(){let e=!1;const n=new St;let i=null;const r=new St(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},a=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(t){t?z(2929):F(2929)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){if(e)switch(e){case 0:t.depthFunc(512);break;case 1:t.depthFunc(519);break;case 2:t.depthFunc(513);break;case 3:t.depthFunc(515);break;case 4:t.depthFunc(514);break;case 5:t.depthFunc(518);break;case 6:t.depthFunc(516);break;case 7:t.depthFunc(517);break;default:t.depthFunc(515)}else t.depthFunc(515);i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},o=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(t){e||(t?z(2960):F(2960))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}};let l={},c=null,h={},u=null,d=!1,p=null,m=null,f=null,g=null,v=null,y=null,x=null,_=!1,w=null,b=null,M=null,S=null,T=null;const E=t.getParameter(35661);let A=!1,L=0;const R=t.getParameter(7938);-1!==R.indexOf("WebGL")?(L=parseFloat(/^WebGL (\d)/.exec(R)[1]),A=L>=1):-1!==R.indexOf("OpenGL ES")&&(L=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),A=L>=2);let C=null,P={};const D=new St(0,0,t.canvas.width,t.canvas.height),I=new St(0,0,t.canvas.width,t.canvas.height);function N(e,n,i){const r=new Uint8Array(4),s=t.createTexture();t.bindTexture(e,s),t.texParameteri(e,10241,9728),t.texParameteri(e,10240,9728);for(let e=0;e<i;e++)t.texImage2D(n+e,0,6408,1,1,0,6408,5121,r);return s}const B={};function z(e){!0!==l[e]&&(t.enable(e),l[e]=!0)}function F(e){!1!==l[e]&&(t.disable(e),l[e]=!1)}B[3553]=N(3553,3553,1),B[34067]=N(34067,34069,6),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(2929),a.setFunc(3),U(!1),k(1),z(2884),G(0);const O={[n]:32774,101:32778,102:32779};if(r)O[103]=32775,O[104]=32776;else{const t=e.get("EXT_blend_minmax");null!==t&&(O[103]=t.MIN_EXT,O[104]=t.MAX_EXT)}const H={200:0,201:1,202:768,204:770,210:776,208:774,206:772,203:769,205:771,209:775,207:773};function G(e,i,r,s,a,o,l,c){if(0!==e){if(!1===d&&(z(3042),d=!0),5===e)a=a||i,o=o||r,l=l||s,i===m&&a===v||(t.blendEquationSeparate(O[i],O[a]),m=i,v=a),r===f&&s===g&&o===y&&l===x||(t.blendFuncSeparate(H[r],H[s],H[o],H[l]),f=r,g=s,y=o,x=l),p=e,_=null;else if(e!==p||c!==_){if(m===n&&v===n||(t.blendEquation(32774),m=n,v=n),c)switch(e){case 1:t.blendFuncSeparate(1,771,1,771);break;case 2:t.blendFunc(1,1);break;case 3:t.blendFuncSeparate(0,0,769,771);break;case 4:t.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(770,771,1,771);break;case 2:t.blendFunc(770,1);break;case 3:t.blendFunc(0,769);break;case 4:t.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}f=null,g=null,y=null,x=null,p=e,_=c}}else!0===d&&(F(3042),d=!1)}function U(e){w!==e&&(e?t.frontFace(2304):t.frontFace(2305),w=e)}function k(e){0!==e?(z(2884),e!==b&&(1===e?t.cullFace(1029):2===e?t.cullFace(1028):t.cullFace(1032))):F(2884),b=e}function V(e,n,i){e?(z(32823),S===n&&T===i||(t.polygonOffset(n,i),S=n,T=i)):F(32823)}function W(e){void 0===e&&(e=33984+E-1),C!==e&&(t.activeTexture(e),C=e)}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:F,bindFramebuffer:function(e,n){null===n&&null!==c&&(n=c),h[e]!==n&&(t.bindFramebuffer(e,n),h[e]=n,r&&(36009===e&&(h[36160]=n),36160===e&&(h[36009]=n)))},bindXRFramebuffer:function(e){e!==c&&(t.bindFramebuffer(36160,e),c=e)},useProgram:function(e){return u!==e&&(t.useProgram(e),u=e,!0)},setBlending:G,setMaterial:function(t,e){2===t.side?F(2884):z(2884);let n=1===t.side;e&&(n=!n),U(n),1===t.blending&&!1===t.transparent?G(0):G(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),s.setMask(t.colorWrite);const i=t.stencilWrite;o.setTest(i),i&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),V(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?z(32926):F(32926)},setFlipSided:U,setCullFace:k,setLineWidth:function(e){e!==M&&(A&&t.lineWidth(e),M=e)},setPolygonOffset:V,setScissorTest:function(t){t?z(3089):F(3089)},activeTexture:W,bindTexture:function(e,n){null===C&&W();let i=P[C];void 0===i&&(i={type:void 0,texture:void 0},P[C]=i),i.type===e&&i.texture===n||(t.bindTexture(e,n||B[e]),i.type=e,i.texture=n)},unbindTexture:function(){const e=P[C];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===D.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),D.copy(e))},viewport:function(e){!1===I.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),I.copy(e))},reset:function(){t.disable(3042),t.disable(2884),t.disable(2929),t.disable(32823),t.disable(3089),t.disable(2960),t.disable(32926),t.blendEquation(32774),t.blendFunc(1,0),t.blendFuncSeparate(1,0,1,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(513),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(519,0,4294967295),t.stencilOp(7680,7680,7680),t.clearStencil(0),t.cullFace(1029),t.frontFace(2305),t.polygonOffset(0,0),t.activeTexture(33984),t.bindFramebuffer(36160,null),!0===r&&(t.bindFramebuffer(36009,null),t.bindFramebuffer(36008,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},C=null,P={},c=null,h={},u=null,d=!1,p=null,m=null,f=null,g=null,v=null,y=null,x=null,_=!1,w=null,b=null,M=null,S=null,T=null,D.set(0,0,t.canvas.width,t.canvas.height),I.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}}}function ps(t,e,n,i,r,s,a){const o=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,x=r.maxTextureSize,R=r.maxSamples,C=new WeakMap;let P,D=!1;try{D="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function I(t,e){return D?new OffscreenCanvas(t,e):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function N(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?ft:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===P&&(P=I(s,a));const o=n?I(s,a):P;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function B(t){return pt(t.width)&&pt(t.height)}function z(t,e){return t.generateMipmaps&&e&&t.minFilter!==p&&t.minFilter!==g}function F(e,n,r,s){t.generateMipmap(e);i.get(n).__maxMipLevel=Math.log2(Math.max(r,s))}function O(n,i,r){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let s=i;return 6403===i&&(5126===r&&(s=33326),5131===r&&(s=33325),5121===r&&(s=33321)),6407===i&&(5126===r&&(s=34837),5131===r&&(s=34843),5121===r&&(s=32849)),6408===i&&(5126===r&&(s=34836),5131===r&&(s=34842),5121===r&&(s=32856)),33325!==s&&33326!==s&&34842!==s&&34836!==s||e.get("EXT_color_buffer_float"),s}function H(t){return t===p||t===m||t===f?9728:9729}function G(e){const n=e.target;n.removeEventListener("dispose",G),function(e){const n=i.get(e);if(void 0===n.__webglInit)return;t.deleteTexture(n.__webglTexture),i.remove(e)}(n),n.isVideoTexture&&C.delete(n),a.memory.textures--}function U(e){const n=e.target;n.removeEventListener("dispose",U),function(e){const n=e.texture,r=i.get(e),s=i.get(n);if(!e)return;void 0!==s.__webglTexture&&t.deleteTexture(s.__webglTexture);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]),r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer),r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer&&t.deleteRenderbuffer(r.__webglColorRenderbuffer),r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer);i.remove(n),i.remove(e)}(n),a.memory.textures--}let k=0;function V(t,e){const r=i.get(t);if(t.isVideoTexture&&function(t){const e=a.render.frame;C.get(t)!==e&&(C.set(t,e),t.update())}(t),t.version>0&&r.__version!==t.version){const n=t.image;if(void 0===n)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else{if(!1!==n.complete)return void Z(r,t,e);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.activeTexture(33984+e),n.bindTexture(3553,r.__webglTexture)}function W(e,r){const a=i.get(e);e.version>0&&a.__version!==e.version?function(e,i,r){if(6!==i.image.length)return;Y(e,i),n.activeTexture(33984+r),n.bindTexture(34067,e.__webglTexture),t.pixelStorei(37440,i.flipY),t.pixelStorei(37441,i.premultiplyAlpha),t.pixelStorei(3317,i.unpackAlignment),t.pixelStorei(37443,0);const a=i&&(i.isCompressedTexture||i.image[0].isCompressedTexture),l=i.image[0]&&i.image[0].isDataTexture,h=[];for(let t=0;t<6;t++)h[t]=a||l?l?i.image[t].image:i.image[t]:N(i.image[t],!1,!0,c);const u=h[0],d=B(u)||o,p=s.convert(i.format),m=s.convert(i.type),f=O(i.internalFormat,p,m);let g;if(X(34067,i,d),a){for(let t=0;t<6;t++){g=h[t].mipmaps;for(let e=0;e<g.length;e++){const r=g[e];i.format!==E&&i.format!==T?null!==p?n.compressedTexImage2D(34069+t,e,f,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):n.texImage2D(34069+t,e,f,r.width,r.height,0,p,m,r.data)}}e.__maxMipLevel=g.length-1}else{g=i.mipmaps;for(let t=0;t<6;t++)if(l){n.texImage2D(34069+t,0,f,h[t].width,h[t].height,0,p,m,h[t].data);for(let e=0;e<g.length;e++){const i=g[e].image[t].image;n.texImage2D(34069+t,e+1,f,i.width,i.height,0,p,m,i.data)}}else{n.texImage2D(34069+t,0,f,p,m,h[t]);for(let e=0;e<g.length;e++){const i=g[e];n.texImage2D(34069+t,e+1,f,p,m,i.image[t])}}e.__maxMipLevel=g.length}z(i,d)&&F(34067,i,u.width,u.height);e.__version=i.version,i.onUpdate&&i.onUpdate(i)}(a,e,r):(n.activeTexture(33984+r),n.bindTexture(34067,a.__webglTexture))}const j={[h]:10497,[u]:33071,[d]:33648},q={[p]:9728,[m]:9984,[f]:9986,[g]:9729,[v]:9985,[y]:9987};function X(n,s,a){if(a?(t.texParameteri(n,10242,j[s.wrapS]),t.texParameteri(n,10243,j[s.wrapT]),32879!==n&&35866!==n||t.texParameteri(n,32882,j[s.wrapR]),t.texParameteri(n,10240,q[s.magFilter]),t.texParameteri(n,10241,q[s.minFilter])):(t.texParameteri(n,10242,33071),t.texParameteri(n,10243,33071),32879!==n&&35866!==n||t.texParameteri(n,32882,33071),s.wrapS===u&&s.wrapT===u||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,10240,H(s.magFilter)),t.texParameteri(n,10241,H(s.minFilter)),s.minFilter!==p&&s.minFilter!==g&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.type===b&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===M&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Y(e,n){void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",G),e.__webglTexture=t.createTexture(),a.memory.textures++)}function Z(e,i,r){let a=3553;i.isDataTexture2DArray&&(a=35866),i.isDataTexture3D&&(a=32879),Y(e,i),n.activeTexture(33984+r),n.bindTexture(a,e.__webglTexture),t.pixelStorei(37440,i.flipY),t.pixelStorei(37441,i.premultiplyAlpha),t.pixelStorei(3317,i.unpackAlignment),t.pixelStorei(37443,0);const l=function(t){return!o&&(t.wrapS!==u||t.wrapT!==u||t.minFilter!==p&&t.minFilter!==g)}(i)&&!1===B(i.image),c=N(i.image,l,!1,x),h=B(c)||o,d=s.convert(i.format);let m,f=s.convert(i.type),v=O(i.internalFormat,d,f);X(a,i,h);const y=i.mipmaps;if(i.isDepthTexture)v=6402,o?v=i.type===b?36012:i.type===w?33190:i.type===S?35056:33189:i.type===b&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),i.format===A&&6402===v&&i.type!==_&&i.type!==w&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),i.type=_,f=s.convert(i.type)),i.format===L&&6402===v&&(v=34041,i.type!==S&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),i.type=S,f=s.convert(i.type))),n.texImage2D(3553,0,v,c.width,c.height,0,d,f,null);else if(i.isDataTexture)if(y.length>0&&h){for(let t=0,e=y.length;t<e;t++)m=y[t],n.texImage2D(3553,t,v,m.width,m.height,0,d,f,m.data);i.generateMipmaps=!1,e.__maxMipLevel=y.length-1}else n.texImage2D(3553,0,v,c.width,c.height,0,d,f,c.data),e.__maxMipLevel=0;else if(i.isCompressedTexture){for(let t=0,e=y.length;t<e;t++)m=y[t],i.format!==E&&i.format!==T?null!==d?n.compressedTexImage2D(3553,t,v,m.width,m.height,0,m.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):n.texImage2D(3553,t,v,m.width,m.height,0,d,f,m.data);e.__maxMipLevel=y.length-1}else if(i.isDataTexture2DArray)n.texImage3D(35866,0,v,c.width,c.height,c.depth,0,d,f,c.data),e.__maxMipLevel=0;else if(i.isDataTexture3D)n.texImage3D(32879,0,v,c.width,c.height,c.depth,0,d,f,c.data),e.__maxMipLevel=0;else if(y.length>0&&h){for(let t=0,e=y.length;t<e;t++)m=y[t],n.texImage2D(3553,t,v,d,f,m);i.generateMipmaps=!1,e.__maxMipLevel=y.length-1}else n.texImage2D(3553,0,v,d,f,c),e.__maxMipLevel=0;z(i,h)&&F(a,i,c.width,c.height),e.__version=i.version,i.onUpdate&&i.onUpdate(i)}function J(e,r,a,o){const l=r.texture,c=s.convert(l.format),h=s.convert(l.type),u=O(l.internalFormat,c,h);32879===o||35866===o?n.texImage3D(o,0,u,r.width,r.height,r.depth,0,c,h,null):n.texImage2D(o,0,u,r.width,r.height,0,c,h,null),n.bindFramebuffer(36160,e),t.framebufferTexture2D(36160,a,o,i.get(l).__webglTexture,0),n.bindFramebuffer(36160,null)}function Q(e,n,i){if(t.bindRenderbuffer(36161,e),n.depthBuffer&&!n.stencilBuffer){let r=33189;if(i){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===b?r=36012:e.type===w&&(r=33190));const i=$(n);t.renderbufferStorageMultisample(36161,i,r,n.width,n.height)}else t.renderbufferStorage(36161,r,n.width,n.height);t.framebufferRenderbuffer(36160,36096,36161,e)}else if(n.depthBuffer&&n.stencilBuffer){if(i){const e=$(n);t.renderbufferStorageMultisample(36161,e,35056,n.width,n.height)}else t.renderbufferStorage(36161,34041,n.width,n.height);t.framebufferRenderbuffer(36160,33306,36161,e)}else{const e=n.texture,r=s.convert(e.format),a=s.convert(e.type),o=O(e.internalFormat,r,a);if(i){const e=$(n);t.renderbufferStorageMultisample(36161,e,o,n.width,n.height)}else t.renderbufferStorage(36161,o,n.width,n.height)}t.bindRenderbuffer(36161,null)}function K(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(36160,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),V(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture;if(r.depthTexture.format===A)t.framebufferTexture2D(36160,36096,3553,s,0);else{if(r.depthTexture.format!==L)throw new Error("Unknown depthTexture format");t.framebufferTexture2D(36160,33306,3553,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(36160,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),Q(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(36160,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),Q(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(36160,null)}function $(t){return o&&t.isWebGLMultisampleRenderTarget?Math.min(R,t.samples):0}let tt=!1,et=!1;this.allocateTextureUnit=function(){const t=k;return t>=l&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+l),k+=1,t},this.resetTextureUnits=function(){k=0},this.setTexture2D=V,this.setTexture2DArray=function(t,e){const r=i.get(t);t.version>0&&r.__version!==t.version?Z(r,t,e):(n.activeTexture(33984+e),n.bindTexture(35866,r.__webglTexture))},this.setTexture3D=function(t,e){const r=i.get(t);t.version>0&&r.__version!==t.version?Z(r,t,e):(n.activeTexture(33984+e),n.bindTexture(32879,r.__webglTexture))},this.setTextureCube=W,this.setupRenderTarget=function(e){const r=e.texture,l=i.get(e),c=i.get(r);e.addEventListener("dispose",U),c.__webglTexture=t.createTexture(),c.__version=r.version,a.memory.textures++;const h=!0===e.isWebGLCubeRenderTarget,u=!0===e.isWebGLMultisampleRenderTarget,d=r.isDataTexture3D||r.isDataTexture2DArray,p=B(e)||o;if(!o||r.format!==T||r.type!==b&&r.type!==M||(r.format=E,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),h){l.__webglFramebuffer=[];for(let e=0;e<6;e++)l.__webglFramebuffer[e]=t.createFramebuffer()}else if(l.__webglFramebuffer=t.createFramebuffer(),u)if(o){l.__webglMultisampledFramebuffer=t.createFramebuffer(),l.__webglColorRenderbuffer=t.createRenderbuffer(),t.bindRenderbuffer(36161,l.__webglColorRenderbuffer);const i=s.convert(r.format),a=s.convert(r.type),o=O(r.internalFormat,i,a),c=$(e);t.renderbufferStorageMultisample(36161,c,o,e.width,e.height),n.bindFramebuffer(36160,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(36160,36064,36161,l.__webglColorRenderbuffer),t.bindRenderbuffer(36161,null),e.depthBuffer&&(l.__webglDepthRenderbuffer=t.createRenderbuffer(),Q(l.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(h){n.bindTexture(34067,c.__webglTexture),X(34067,r,p);for(let t=0;t<6;t++)J(l.__webglFramebuffer[t],e,36064,34069+t);z(r,p)&&F(34067,r,e.width,e.height),n.bindTexture(34067,null)}else{let t=3553;if(d)if(o){t=r.isDataTexture3D?32879:35866}else console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.");n.bindTexture(t,c.__webglTexture),X(t,r,p),J(l.__webglFramebuffer,e,36064,t),z(r,p)&&F(3553,r,e.width,e.height),n.bindTexture(3553,null)}e.depthBuffer&&K(e)},this.updateRenderTargetMipmap=function(t){const e=t.texture;if(z(e,B(t)||o)){const r=t.isWebGLCubeRenderTarget?34067:3553,s=i.get(e).__webglTexture;n.bindTexture(r,s),F(r,e,t.width,t.height),n.bindTexture(r,null)}},this.updateMultisampleRenderTarget=function(e){if(e.isWebGLMultisampleRenderTarget)if(o){const r=e.width,s=e.height;let a=16384;e.depthBuffer&&(a|=256),e.stencilBuffer&&(a|=1024);const o=i.get(e);n.bindFramebuffer(36008,o.__webglMultisampledFramebuffer),n.bindFramebuffer(36009,o.__webglFramebuffer),t.blitFramebuffer(0,0,r,s,0,0,r,s,a,9728),n.bindFramebuffer(36008,null),n.bindFramebuffer(36009,o.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")},this.safeSetTexture2D=function(t,e){t&&t.isWebGLRenderTarget&&(!1===tt&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),tt=!0),t=t.texture),V(t,e)},this.safeSetTextureCube=function(t,e){t&&t.isWebGLCubeRenderTarget&&(!1===et&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),et=!0),t=t.texture),W(t,e)}}function ms(t,e,n){const i=n.isWebGL2;return{convert:function(t){let n;if(t===x)return 5121;if(1017===t)return 32819;if(1018===t)return 32820;if(1019===t)return 33635;if(1010===t)return 5120;if(1011===t)return 5122;if(t===_)return 5123;if(1013===t)return 5124;if(t===w)return 5125;if(t===b)return 5126;if(t===M)return i?5131:(n=e.get("OES_texture_half_float"),null!==n?n.HALF_FLOAT_OES:null);if(1021===t)return 6406;if(t===T)return 6407;if(t===E)return 6408;if(1024===t)return 6409;if(1025===t)return 6410;if(t===A)return 6402;if(t===L)return 34041;if(1028===t)return 6403;if(1029===t)return 36244;if(1030===t)return 33319;if(1031===t)return 33320;if(1032===t)return 36248;if(1033===t)return 36249;if(t===R||t===C||t===P||t===D){if(n=e.get("WEBGL_compressed_texture_s3tc"),null===n)return null;if(t===R)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===C)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===P)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===D)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===I||t===N||t===B||t===z){if(n=e.get("WEBGL_compressed_texture_pvrtc"),null===n)return null;if(t===I)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===N)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===B)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===z)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(36196===t)return n=e.get("WEBGL_compressed_texture_etc1"),null!==n?n.COMPRESSED_RGB_ETC1_WEBGL:null;if((t===F||t===O)&&(n=e.get("WEBGL_compressed_texture_etc"),null!==n)){if(t===F)return n.COMPRESSED_RGB8_ETC2;if(t===O)return n.COMPRESSED_RGBA8_ETC2_EAC}return 37808===t||37809===t||37810===t||37811===t||37812===t||37813===t||37814===t||37815===t||37816===t||37817===t||37818===t||37819===t||37820===t||37821===t||37840===t||37841===t||37842===t||37843===t||37844===t||37845===t||37846===t||37847===t||37848===t||37849===t||37850===t||37851===t||37852===t||37853===t?(n=e.get("WEBGL_compressed_texture_astc"),null!==n?t:null):36492===t?(n=e.get("EXT_texture_compression_bptc"),null!==n?t:null):t===S?i?34042:(n=e.get("WEBGL_depth_texture"),null!==n?n.UNSIGNED_INT_24_8_WEBGL:null):void 0}}}class fs extends Kn{constructor(t=[]){super(),this.cameras=t}}fs.prototype.isArrayCamera=!0;class gs extends Ce{constructor(){super(),this.type="Group"}}gs.prototype.isGroup=!0;const vs={type:"move"};class ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Lt),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Lt),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState)if(null!==a&&(i=e.getPose(t.targetRaySpace,n),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vs))),l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n);if(void 0===l.joints[i.jointName]){const t=new gs;t.matrixAutoUpdate=!1,t.visible=!1,l.joints[i.jointName]=t,l.add(t)}const r=l.joints[i.jointName];null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}}class xs extends rt{constructor(t,e){super();const n=this,i=t.state;let r=null,s=1,a=null,o="local-floor",l=null;const c=[],h=new Map,u=new Kn;u.layers.enable(1),u.viewport=new St;const d=new Kn;d.layers.enable(2),d.viewport=new St;const p=[u,d],m=new fs;m.layers.enable(1),m.layers.enable(2);let f=null,g=null;function v(t){const e=h.get(t.inputSource);e&&e.dispatchEvent({type:t.type,data:t.inputSource})}function y(){h.forEach((function(t,e){t.disconnect(e)})),h.clear(),f=null,g=null,i.bindXRFramebuffer(null),t.setRenderTarget(t.getRenderTarget()),S.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}function x(t){const e=r.inputSources;for(let t=0;t<c.length;t++)h.set(e[t],c[t]);for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=h.get(n);i&&(i.dispatchEvent({type:"disconnected",data:n}),h.delete(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e],i=h.get(n);i&&i.dispatchEvent({type:"connected",data:n})}}this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getGripSpace()},this.getHand=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){s=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){o=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return r},this.setSession=async function(t){if(r=t,null!==r){r.addEventListener("select",v),r.addEventListener("selectstart",v),r.addEventListener("selectend",v),r.addEventListener("squeeze",v),r.addEventListener("squeezestart",v),r.addEventListener("squeezeend",v),r.addEventListener("end",y),r.addEventListener("inputsourceschange",x);const t=e.getContextAttributes();!0!==t.xrCompatible&&await e.makeXRCompatible();const i={antialias:t.antialias,alpha:t.alpha,depth:t.depth,stencil:t.stencil,framebufferScaleFactor:s},l=new XRWebGLLayer(r,e,i);r.updateRenderState({baseLayer:l}),a=await r.requestReferenceSpace(o),S.setContext(r),S.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};const _=new Lt,w=new Lt;function b(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.getCamera=function(t){m.near=d.near=u.near=t.near,m.far=d.far=u.far=t.far,f===m.near&&g===m.far||(r.updateRenderState({depthNear:m.near,depthFar:m.far}),f=m.near,g=m.far);const e=t.parent,n=m.cameras;b(m,e);for(let t=0;t<n.length;t++)b(n[t],e);t.matrixWorld.copy(m.matrixWorld),t.matrix.copy(m.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale);const i=t.children;for(let t=0,e=i.length;t<e;t++)i[t].updateMatrixWorld(!0);return 2===n.length?function(t,e,n){_.setFromMatrixPosition(e.matrixWorld),w.setFromMatrixPosition(n.matrixWorld);const i=_.distanceTo(w),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,v=o+m,y=d-f,x=p+(i-f),b=l*o/v*g,M=c*o/v*g;t.projectionMatrix.makePerspective(y,x,b,M,g,v)}(m,u,d):m.projectionMatrix.copy(u.projectionMatrix),m};let M=null;const S=new oi;S.setAnimationLoop((function(t,e){if(l=e.getViewerPose(a),null!==l){const t=l.views,e=r.renderState.baseLayer;i.bindXRFramebuffer(e.framebuffer);let n=!1;t.length!==m.cameras.length&&(m.cameras.length=0,n=!0);for(let i=0;i<t.length;i++){const r=t[i],s=e.getViewport(r),a=p[i];a.matrix.fromArray(r.transform.matrix),a.projectionMatrix.fromArray(r.projectionMatrix),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&m.matrix.copy(a.matrix),!0===n&&m.cameras.push(a)}}const n=r.inputSources;for(let t=0;t<c.length;t++){const i=c[t],r=n[t];i.update(r,e,a)}M&&M(t,e)})),this.setAnimationLoop=function(t){M=t},this.dispose=function(){}}}function _s(t){function e(e,n){e.opacity.value=n.opacity,n.color&&e.diffuse.value.copy(n.color),n.emissive&&e.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(e.map.value=n.map),n.alphaMap&&(e.alphaMap.value=n.alphaMap),n.specularMap&&(e.specularMap.value=n.specularMap);const i=t.get(n).envMap;if(i){e.envMap.value=i,e.flipEnvMap.value=i.isCubeTexture&&i._needsFlipEnvMap?-1:1,e.reflectivity.value=n.reflectivity,e.refractionRatio.value=n.refractionRatio;const r=t.get(i).__maxMipLevel;void 0!==r&&(e.maxMipLevel.value=r)}let r,s;n.lightMap&&(e.lightMap.value=n.lightMap,e.lightMapIntensity.value=n.lightMapIntensity),n.aoMap&&(e.aoMap.value=n.aoMap,e.aoMapIntensity.value=n.aoMapIntensity),n.map?r=n.map:n.specularMap?r=n.specularMap:n.displacementMap?r=n.displacementMap:n.normalMap?r=n.normalMap:n.bumpMap?r=n.bumpMap:n.roughnessMap?r=n.roughnessMap:n.metalnessMap?r=n.metalnessMap:n.alphaMap?r=n.alphaMap:n.emissiveMap?r=n.emissiveMap:n.clearcoatMap?r=n.clearcoatMap:n.clearcoatNormalMap?r=n.clearcoatNormalMap:n.clearcoatRoughnessMap&&(r=n.clearcoatRoughnessMap),void 0!==r&&(r.isWebGLRenderTarget&&(r=r.texture),!0===r.matrixAutoUpdate&&r.updateMatrix(),e.uvTransform.value.copy(r.matrix)),n.aoMap?s=n.aoMap:n.lightMap&&(s=n.lightMap),void 0!==s&&(s.isWebGLRenderTarget&&(s=s.texture),!0===s.matrixAutoUpdate&&s.updateMatrix(),e.uv2Transform.value.copy(s.matrix))}function n(e,n){e.roughness.value=n.roughness,e.metalness.value=n.metalness,n.roughnessMap&&(e.roughnessMap.value=n.roughnessMap),n.metalnessMap&&(e.metalnessMap.value=n.metalnessMap),n.emissiveMap&&(e.emissiveMap.value=n.emissiveMap),n.bumpMap&&(e.bumpMap.value=n.bumpMap,e.bumpScale.value=n.bumpScale,1===n.side&&(e.bumpScale.value*=-1)),n.normalMap&&(e.normalMap.value=n.normalMap,e.normalScale.value.copy(n.normalScale),1===n.side&&e.normalScale.value.negate()),n.displacementMap&&(e.displacementMap.value=n.displacementMap,e.displacementScale.value=n.displacementScale,e.displacementBias.value=n.displacementBias);t.get(n).envMap&&(e.envMapIntensity.value=n.envMapIntensity)}return{refreshFogUniforms:function(t,e){t.fogColor.value.copy(e.color),e.isFog?(t.fogNear.value=e.near,t.fogFar.value=e.far):e.isFogExp2&&(t.fogDensity.value=e.density)},refreshMaterialUniforms:function(t,i,r,s){i.isMeshBasicMaterial?e(t,i):i.isMeshLambertMaterial?(e(t,i),function(t,e){e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap)}(t,i)):i.isMeshToonMaterial?(e(t,i),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap);e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshPhongMaterial?(e(t,i),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4),e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshStandardMaterial?(e(t,i),i.isMeshPhysicalMaterial?function(t,e){n(t,e),t.reflectivity.value=e.reflectivity,t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.sheen&&t.sheen.value.copy(e.sheen);e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap);e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap);e.clearcoatNormalMap&&(t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),t.clearcoatNormalMap.value=e.clearcoatNormalMap,1===e.side&&t.clearcoatNormalScale.value.negate());t.transmission.value=e.transmission,e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap)}(t,i):n(t,i)):i.isMeshMatcapMaterial?(e(t,i),function(t,e){e.matcap&&(t.matcap.value=e.matcap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshDepthMaterial?(e(t,i),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshDistanceMaterial?(e(t,i),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias);t.referencePosition.value.copy(e.referencePosition),t.nearDistance.value=e.nearDistance,t.farDistance.value=e.farDistance}(t,i)):i.isMeshNormalMaterial?(e(t,i),function(t,e){e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity}(t,i),i.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,i)):i.isPointsMaterial?function(t,e,n,i){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*n,t.scale.value=.5*i,e.map&&(t.map.value=e.map);e.alphaMap&&(t.alphaMap.value=e.alphaMap);let r;e.map?r=e.map:e.alphaMap&&(r=e.alphaMap);void 0!==r&&(!0===r.matrixAutoUpdate&&r.updateMatrix(),t.uvTransform.value.copy(r.matrix))}(t,i,r,s):i.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map);e.alphaMap&&(t.alphaMap.value=e.alphaMap);let n;e.map?n=e.map:e.alphaMap&&(n=e.alphaMap);void 0!==n&&(!0===n.matrixAutoUpdate&&n.updateMatrix(),t.uvTransform.value.copy(n.matrix))}(t,i):i.isShadowMaterial?(t.color.value.copy(i.color),t.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ws(t){const e=void 0!==(t=t||{}).canvas?t.canvas:function(){const t=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return t.style.display="block",t}(),n=void 0!==t.context?t.context:null,i=void 0!==t.alpha&&t.alpha,r=void 0===t.depth||t.depth,s=void 0===t.stencil||t.stencil,a=void 0!==t.antialias&&t.antialias,o=void 0===t.premultipliedAlpha||t.premultipliedAlpha,l=void 0!==t.preserveDrawingBuffer&&t.preserveDrawingBuffer,c=void 0!==t.powerPreference?t.powerPreference:"default",h=void 0!==t.failIfMajorPerformanceCaveat&&t.failIfMajorPerformanceCaveat;let u=null,d=null;const p=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=X,this.physicallyCorrectLights=!1,this.toneMapping=0,this.toneMappingExposure=1;const f=this;let g=!1,v=0,y=0,_=null,w=-1,S=null;const T=new St,A=new St;let L=null,R=e.width,C=e.height,P=1,D=null,I=null;const N=new St(0,0,R,C),B=new St(0,0,R,C);let z=!1;const F=new ai;let O=!1,H=!1;const G=new se,U=new Lt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return null===_?P:1}let W,j,q,Y,Z,J,Q,K,$,tt,et,nt,it,rt,st,at,ot,lt,ct,ht,ut,dt,pt=n;function ft(t,n){for(let i=0;i<t.length;i++){const r=t[i],s=e.getContext(r,n);if(null!==s)return s}return null}try{const t={alpha:i,depth:r,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",_t,!1),null===pt){const e=["webgl2","webgl","experimental-webgl"];if(!0===f.isWebGL1Renderer&&e.shift(),pt=ft(e,t),null===pt)throw ft(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}void 0===pt.getShaderPrecisionFormat&&(pt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function gt(){W=new xi(pt),j=new gi(pt,W,t),W.init(j),ut=new ms(pt,W,j),q=new ds(pt,W,j),Y=new bi(pt),Z=new Kr,J=new ps(pt,W,q,Z,j,ut,Y),Q=new yi(f),K=new li(pt,j),dt=new mi(pt,W,K,j),$=new _i(pt,K,Y,dt),tt=new Ei(pt,$,K,Y),lt=new Ti(pt),st=new vi(Z),et=new Qr(f,Q,W,j,dt,st),nt=new _s(Z),it=new ns(Z),rt=new ls(W,j),ot=new pi(f,Q,q,tt,o),at=new us(f,tt,j),ct=new fi(pt,W,Y,j),ht=new wi(pt,W,Y,j),Y.programs=et.programs,f.capabilities=j,f.extensions=W,f.properties=Z,f.renderLists=it,f.shadowMap=at,f.state=q,f.info=Y}gt();const yt=new xs(f,pt);function xt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const t=Y.autoReset,e=at.enabled,n=at.autoUpdate,i=at.needsUpdate,r=at.type;gt(),Y.autoReset=t,at.enabled=e,at.autoUpdate=n,at.needsUpdate=i,at.type=r}function wt(t){const e=t.target;e.removeEventListener("dispose",wt),function(t){(function(t){const e=Z.get(t).programs;void 0!==e&&e.forEach((function(t){et.releaseProgram(t)}))})(t),Z.remove(t)}(e)}this.xr=yt,this.getContext=function(){return pt},this.getContextAttributes=function(){return pt.getContextAttributes()},this.forceContextLoss=function(){const t=W.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=W.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(t){void 0!==t&&(P=t,this.setSize(R,C,!1))},this.getSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),t=new vt),t.set(R,C)},this.setSize=function(t,n,i){yt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(R=t,C=n,e.width=Math.floor(t*P),e.height=Math.floor(n*P),!1!==i&&(e.style.width=t+"px",e.style.height=n+"px"),this.setViewport(0,0,t,n))},this.getDrawingBufferSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),t=new vt),t.set(R*P,C*P).floor()},this.setDrawingBufferSize=function(t,n,i){R=t,C=n,P=i,e.width=Math.floor(t*i),e.height=Math.floor(n*i),this.setViewport(0,0,t,n)},this.getCurrentViewport=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),t=new St),t.copy(T)},this.getViewport=function(t){return t.copy(N)},this.setViewport=function(t,e,n,i){t.isVector4?N.set(t.x,t.y,t.z,t.w):N.set(t,e,n,i),q.viewport(T.copy(N).multiplyScalar(P).floor())},this.getScissor=function(t){return t.copy(B)},this.setScissor=function(t,e,n,i){t.isVector4?B.set(t.x,t.y,t.z,t.w):B.set(t,e,n,i),q.scissor(A.copy(B).multiplyScalar(P).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(t){q.setScissorTest(z=t)},this.setOpaqueSort=function(t){D=t},this.setTransparentSort=function(t){I=t},this.getClearColor=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),t=new tn),t.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(t,e,n){let i=0;(void 0===t||t)&&(i|=16384),(void 0===e||e)&&(i|=256),(void 0===n||n)&&(i|=1024),pt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",_t,!1),it.dispose(),rt.dispose(),Z.dispose(),Q.dispose(),tt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Mt),yt.removeEventListener("sessionend",Tt),Et.stop()},this.renderBufferImmediate=function(t,e){dt.initAttributes();const n=Z.get(t);t.hasPositions&&!n.position&&(n.position=pt.createBuffer()),t.hasNormals&&!n.normal&&(n.normal=pt.createBuffer()),t.hasUvs&&!n.uv&&(n.uv=pt.createBuffer()),t.hasColors&&!n.color&&(n.color=pt.createBuffer());const i=e.getAttributes();t.hasPositions&&(pt.bindBuffer(34962,n.position),pt.bufferData(34962,t.positionArray,35048),dt.enableAttribute(i.position),pt.vertexAttribPointer(i.position,3,5126,!1,0,0)),t.hasNormals&&(pt.bindBuffer(34962,n.normal),pt.bufferData(34962,t.normalArray,35048),dt.enableAttribute(i.normal),pt.vertexAttribPointer(i.normal,3,5126,!1,0,0)),t.hasUvs&&(pt.bindBuffer(34962,n.uv),pt.bufferData(34962,t.uvArray,35048),dt.enableAttribute(i.uv),pt.vertexAttribPointer(i.uv,2,5126,!1,0,0)),t.hasColors&&(pt.bindBuffer(34962,n.color),pt.bufferData(34962,t.colorArray,35048),dt.enableAttribute(i.color),pt.vertexAttribPointer(i.color,3,5126,!1,0,0)),dt.disableUnusedAttributes(),pt.drawArrays(4,0,t.count),t.count=0},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=k);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=It(t,e,i,r);q.setMaterial(i,a);let l=n.index;const c=n.attributes.position;if(null===l){if(void 0===c||0===c.count)return}else if(0===l.count)return;let h,u=1;!0===i.wireframe&&(l=$.getWireframeAttribute(n),u=2),(i.morphTargets||i.morphNormals)&&lt.update(r,n,i,o),dt.setup(r,i,o,n,l);let d=ct;null!==l&&(h=K.get(l),d=ht,d.setIndex(h));const p=null!==l?l.count:c.count,m=n.drawRange.start*u,f=n.drawRange.count*u,g=null!==s?s.start*u:0,v=null!==s?s.count*u:1/0,y=Math.max(m,g),x=Math.min(p,m+f,g+v)-1,_=Math.max(0,x-y+1);if(0!==_){if(r.isMesh)!0===i.wireframe?(q.setLineWidth(i.wireframeLinewidth*V()),d.setMode(1)):d.setMode(4);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),q.setLineWidth(t*V()),r.isLineSegments?d.setMode(1):r.isLineLoop?d.setMode(2):d.setMode(3)}else r.isPoints?d.setMode(0):r.isSprite&&d.setMode(4);if(r.isInstancedMesh)d.renderInstances(y,_,r.count);else if(n.isInstancedBufferGeometry){const t=Math.min(n.instanceCount,n._maxInstanceCount);d.renderInstances(y,_,t)}else d.render(y,_)}},this.compile=function(t,e){d=rt.get(t),d.init(),t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(d.pushLight(t),t.castShadow&&d.pushShadow(t))})),d.setupLights(),t.traverse((function(e){const n=e.material;if(n)if(Array.isArray(n))for(let i=0;i<n.length;i++){Pt(n[i],t,e)}else Pt(n,t,e)}))};let bt=null;function Mt(){Et.stop()}function Tt(){Et.start()}const Et=new oi;function At(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)d.pushLight(t),t.castShadow&&d.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||F.intersectsSprite(t)){i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G);const e=tt.update(t),r=t.material;r.visible&&u.push(t,e,r,n,U.z,null)}}else if(t.isImmediateRenderObject)i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G),u.push(t,null,t.material,n,U.z,null);else if((t.isMesh||t.isLine||t.isPoints)&&(t.isSkinnedMesh&&t.skeleton.frame!==Y.render.frame&&(t.skeleton.update(),t.skeleton.frame=Y.render.frame),!t.frustumCulled||F.intersectsObject(t))){i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G);const e=tt.update(t),r=t.material;if(Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&u.push(t,e,o,n,U.z,a)}}else r.visible&&u.push(t,e,r,n,U.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)At(r[t],e,n,i)}function Rt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;if(n.isArrayCamera){const t=n.cameras;for(let n=0,i=t.length;n<i;n++){const i=t[n];a.layers.test(i.layers)&&(q.viewport(T.copy(i.viewport)),d.setupLightsView(i),Ct(a,e,i,o,l,c))}}else Ct(a,e,n,o,l,c)}}function Ct(t,e,n,i,r,s){if(t.onBeforeRender(f,e,n,i,r,s),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),t.isImmediateRenderObject){const i=It(n,e,r,t);q.setMaterial(r),dt.reset(),function(t,e){t.render((function(t){f.renderBufferImmediate(t,e)}))}(t,i)}else f.renderBufferDirect(n,e,i,r,t,s);t.onAfterRender(f,e,n,i,r,s)}function Pt(t,e,n){!0!==e.isScene&&(e=k);const i=Z.get(t),r=d.state.lights,s=d.state.shadowsArray,a=r.state.version,o=et.getParameters(t,r.state,s,e,n),l=et.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=Q.get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",wt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return Dt(t,o),h}else o.uniforms=et.getUniforms(t),t.onBuild(o,f),t.onBeforeCompile(o,f),h=et.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=st.uniform),Dt(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotShadowMatrix.value=r.state.spotShadowMatrix,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix);const p=h.getUniforms(),m=Cr.seqWithValue(p.seq,u);return i.currentProgram=h,i.uniformsList=m,h}function Dt(t,e){const n=Z.get(t);n.outputEncoding=e.outputEncoding,n.instancing=e.instancing,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas}function It(t,e,n,i){!0!==e.isScene&&(e=k),J.resetTextureUnits();const r=e.fog,s=n.isMeshStandardMaterial?e.environment:null,a=null===_?f.outputEncoding:_.texture.encoding,o=Q.get(n.envMap||s),l=!0===n.vertexColors&&i.geometry&&i.geometry.attributes.color&&4===i.geometry.attributes.color.itemSize,c=Z.get(n),h=d.state.lights;if(!0===O&&(!0===H||t!==S)){const e=t===S&&n.id===w;st.setState(n,t,e)}let u=!1;n.version===c.__version?c.needsLights&&c.lightsStateVersion!==h.state.version||c.outputEncoding!==a||i.isInstancedMesh&&!1===c.instancing?u=!0:i.isInstancedMesh||!0!==c.instancing?c.envMap!==o||n.fog&&c.fog!==r?u=!0:void 0===c.numClippingPlanes||c.numClippingPlanes===st.numPlanes&&c.numIntersection===st.numIntersection?c.vertexAlphas!==l&&(u=!0):u=!0:u=!0:(u=!0,c.__version=n.version);let p=c.currentProgram;!0===u&&(p=Pt(n,e,i));let m=!1,g=!1,v=!1;const y=p.getUniforms(),x=c.uniforms;if(q.useProgram(p.program)&&(m=!0,g=!0,v=!0),n.id!==w&&(w=n.id,g=!0),m||S!==t){if(y.setValue(pt,"projectionMatrix",t.projectionMatrix),j.logarithmicDepthBuffer&&y.setValue(pt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),S!==t&&(S=t,g=!0,v=!0),n.isShaderMaterial||n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshStandardMaterial||n.envMap){const e=y.map.cameraPosition;void 0!==e&&e.setValue(pt,U.setFromMatrixPosition(t.matrixWorld))}(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)&&y.setValue(pt,"isOrthographic",!0===t.isOrthographicCamera),(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial||n.isShadowMaterial||n.skinning)&&y.setValue(pt,"viewMatrix",t.matrixWorldInverse)}if(n.skinning){y.setOptional(pt,i,"bindMatrix"),y.setOptional(pt,i,"bindMatrixInverse");const t=i.skeleton;if(t){const e=t.bones;if(j.floatVertexTextures){if(null===t.boneTexture){let n=Math.sqrt(4*e.length);n=mt(n),n=Math.max(n,4);const i=new Float32Array(n*n*4);i.set(t.boneMatrices);const r=new ii(i,n,n,E,b);t.boneMatrices=i,t.boneTexture=r,t.boneTextureSize=n}y.setValue(pt,"boneTexture",t.boneTexture,J),y.setValue(pt,"boneTextureSize",t.boneTextureSize)}else y.setOptional(pt,t,"boneMatrices")}}var M,T;return(g||c.receiveShadow!==i.receiveShadow)&&(c.receiveShadow=i.receiveShadow,y.setValue(pt,"receiveShadow",i.receiveShadow)),g&&(y.setValue(pt,"toneMappingExposure",f.toneMappingExposure),c.needsLights&&(T=v,(M=x).ambientLightColor.needsUpdate=T,M.lightProbe.needsUpdate=T,M.directionalLights.needsUpdate=T,M.directionalLightShadows.needsUpdate=T,M.pointLights.needsUpdate=T,M.pointLightShadows.needsUpdate=T,M.spotLights.needsUpdate=T,M.spotLightShadows.needsUpdate=T,M.rectAreaLights.needsUpdate=T,M.hemisphereLights.needsUpdate=T),r&&n.fog&&nt.refreshFogUniforms(x,r),nt.refreshMaterialUniforms(x,n,P,C),Cr.upload(pt,c.uniformsList,x,J)),n.isShaderMaterial&&!0===n.uniformsNeedUpdate&&(Cr.upload(pt,c.uniformsList,x,J),n.uniformsNeedUpdate=!1),n.isSpriteMaterial&&y.setValue(pt,"center",i.center),y.setValue(pt,"modelViewMatrix",i.modelViewMatrix),y.setValue(pt,"normalMatrix",i.normalMatrix),y.setValue(pt,"modelMatrix",i.matrixWorld),p}Et.setAnimationLoop((function(t){bt&&bt(t)})),"undefined"!=typeof window&&Et.setContext(window),this.setAnimationLoop=function(t){bt=t,yt.setAnimationLoop(t),null===t?Et.stop():Et.start()},yt.addEventListener("sessionstart",Mt),yt.addEventListener("sessionend",Tt),this.render=function(t,e){let n,i;if(void 0!==arguments[2]&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),n=arguments[2]),void 0!==arguments[3]&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),i=arguments[3]),void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===g)return;!0===t.autoUpdate&&t.updateMatrixWorld(),null===e.parent&&e.updateMatrixWorld(),!0===yt.enabled&&!0===yt.isPresenting&&(e=yt.getCamera(e)),!0===t.isScene&&t.onBeforeRender(f,t,e,n||_),d=rt.get(t,m.length),d.init(),m.push(d),G.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),F.setFromProjectionMatrix(G),H=this.localClippingEnabled,O=st.init(this.clippingPlanes,H,e),u=it.get(t,p.length),u.init(),p.push(u),At(t,e,0,f.sortObjects),u.finish(),!0===f.sortObjects&&u.sort(D,I),!0===O&&st.beginShadows();const r=d.state.shadowsArray;at.render(r,t,e),d.setupLights(),d.setupLightsView(e),!0===O&&st.endShadows(),!0===this.info.autoReset&&this.info.reset(),void 0!==n&&this.setRenderTarget(n),ot.render(u,t,e,i);const s=u.opaque,a=u.transparent;s.length>0&&Rt(s,t,e),a.length>0&&Rt(a,t,e),null!==_&&(J.updateRenderTargetMipmap(_),J.updateMultisampleRenderTarget(_)),!0===t.isScene&&t.onAfterRender(f,t,e),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1),dt.resetDefaultState(),w=-1,S=null,m.pop(),d=m.length>0?m[m.length-1]:null,p.pop(),u=p.length>0?p[p.length-1]:null},this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return _},this.setRenderTarget=function(t,e=0,n=0){_=t,v=e,y=n,t&&void 0===Z.get(t).__webglFramebuffer&&J.setupRenderTarget(t);let i=null,r=!1,s=!1;if(t){const n=t.texture;(n.isDataTexture3D||n.isDataTexture2DArray)&&(s=!0);const a=Z.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(i=a[e],r=!0):i=t.isWebGLMultisampleRenderTarget?Z.get(t).__webglMultisampledFramebuffer:a,T.copy(t.viewport),A.copy(t.scissor),L=t.scissorTest}else T.copy(N).multiplyScalar(P).floor(),A.copy(B).multiplyScalar(P).floor(),L=z;if(q.bindFramebuffer(36160,i),q.viewport(T),q.scissor(A),q.setScissorTest(L),r){const i=Z.get(t.texture);pt.framebufferTexture2D(36160,36064,34069+e,i.__webglTexture,n)}else if(s){const i=Z.get(t.texture),r=e||0;pt.framebufferTextureLayer(36160,36064,i.__webglTexture,n||0,r)}},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=Z.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){q.bindFramebuffer(36160,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==E&&ut.convert(o)!==pt.getParameter(35739))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===M&&(W.has("EXT_color_buffer_half_float")||j.isWebGL2&&W.has("EXT_color_buffer_float"));if(!(l===x||ut.convert(l)===pt.getParameter(35738)||l===b&&(j.isWebGL2||W.has("OES_texture_float")||W.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");36053===pt.checkFramebufferStatus(36160)?e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&pt.readPixels(e,n,i,r,ut.convert(o),ut.convert(l),s):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const t=null!==_?Z.get(_).__webglFramebuffer:null;q.bindFramebuffer(36160,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i),a=ut.convert(e.format);J.setTexture2D(e,0),pt.copyTexImage2D(3553,n,a,t.x,t.y,r,s,0),q.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=ut.convert(n.format),o=ut.convert(n.type);J.setTexture2D(n,0),pt.pixelStorei(37440,n.flipY),pt.pixelStorei(37441,n.premultiplyAlpha),pt.pixelStorei(3317,n.unpackAlignment),e.isDataTexture?pt.texSubImage2D(3553,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?pt.compressedTexSubImage2D(3553,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):pt.texSubImage2D(3553,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&pt.generateMipmap(3553),q.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(f.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const{width:s,height:a,data:o}=n.image,l=ut.convert(i.format),c=ut.convert(i.type);let h;if(i.isDataTexture3D)J.setTexture3D(i,0),h=32879;else{if(!i.isDataTexture2DArray)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(i,0),h=35866}pt.pixelStorei(37440,i.flipY),pt.pixelStorei(37441,i.premultiplyAlpha),pt.pixelStorei(3317,i.unpackAlignment);const u=pt.getParameter(3314),d=pt.getParameter(32878),p=pt.getParameter(3316),m=pt.getParameter(3315),g=pt.getParameter(32877);pt.pixelStorei(3314,s),pt.pixelStorei(32878,a),pt.pixelStorei(3316,t.min.x),pt.pixelStorei(3315,t.min.y),pt.pixelStorei(32877,t.min.z),pt.texSubImage3D(h,r,e.x,e.y,e.z,t.max.x-t.min.x+1,t.max.y-t.min.y+1,t.max.z-t.min.z+1,l,c,o),pt.pixelStorei(3314,u),pt.pixelStorei(32878,d),pt.pixelStorei(3316,p),pt.pixelStorei(3315,m),pt.pixelStorei(32877,g),0===r&&i.generateMipmaps&&pt.generateMipmap(h),q.unbindTexture()},this.initTexture=function(t){J.setTexture2D(t,0),q.unbindTexture()},this.resetState=function(){v=0,y=0,_=null,q.reset(),dt.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class bs extends ws{}bs.prototype.isWebGL1Renderer=!0;class Ms{constructor(t,e=25e-5){this.name="",this.color=new tn(t),this.density=e}clone(){return new Ms(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}Ms.prototype.isFogExp2=!0;class Ss{constructor(t,e=1,n=1e3){this.name="",this.color=new tn(t),this.near=e,this.far=n}clone(){return new Ss(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}Ss.prototype.isFog=!0;class Ts extends Ce{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.autoUpdate=t.autoUpdate,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.background&&(e.object.background=this.background.toJSON(t)),null!==this.environment&&(e.object.environment=this.environment.toJSON(t)),null!==this.fog&&(e.object.fog=this.fog.toJSON()),e}}Ts.prototype.isScene=!0;class Es{constructor(t,e){this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=et,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=ct(),this.onUploadCallback=function(){}}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=ct()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new Es(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=ct()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}Es.prototype.isInterleavedBuffer=!0;const As=new Lt;class Ls{constructor(t,e,n,i){this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=!0===i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.applyMatrix4(t),this.setXYZ(e,As.x,As.y,As.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.applyNormalMatrix(t),this.setXYZ(e,As.x,As.y,As.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.transformDirection(t),this.setXYZ(e,As.x,As.y,As.z);return this}setX(t,e){return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){return this.data.array[t*this.data.stride+this.offset]}getY(t){return this.data.array[t*this.data.stride+this.offset+1]}getZ(t){return this.data.array[t*this.data.stride+this.offset+2]}getW(t){return this.data.array[t*this.data.stride+this.offset+3]}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ls(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}Ls.prototype.isInterleavedBufferAttribute=!0;class Rs extends Xe{constructor(t){super(),this.type="SpriteMaterial",this.color=new tn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this}}let Cs;Rs.prototype.isSpriteMaterial=!0;const Ps=new Lt,Ds=new Lt,Is=new Lt,Ns=new vt,Bs=new vt,zs=new se,Fs=new Lt,Os=new Lt,Hs=new Lt,Gs=new vt,Us=new vt,ks=new vt;class Vs extends Ce{constructor(t){if(super(),this.type="Sprite",void 0===Cs){Cs=new En;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new Es(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ls(e,3,0,!1)),Cs.setAttribute("uv",new Ls(e,2,3,!1))}this.geometry=Cs,this.material=void 0!==t?t:new Rs,this.center=new vt(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),zs.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&Ds.multiplyScalar(-Is.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;Ws(Fs.set(-.5,-.5,0),Is,s,Ds,i,r),Ws(Os.set(.5,-.5,0),Is,s,Ds,i,r),Ws(Hs.set(.5,.5,0),Is,s,Ds,i,r),Gs.set(0,0),Us.set(1,0),ks.set(1,1);let a=t.ray.intersectTriangle(Fs,Os,Hs,!1,Ps);if(null===a&&(Ws(Os.set(-.5,.5,0),Is,s,Ds,i,r),Us.set(0,1),a=t.ray.intersectTriangle(Fs,Hs,Os,!1,Ps),null===a))return;const o=t.ray.origin.distanceTo(Ps);o<t.near||o>t.far||e.push({distance:o,point:Ps.clone(),uv:je.getUV(Ps,Fs,Os,Hs,Gs,Us,ks,new vt),face:null,object:this})}copy(t){return super.copy(t),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function Ws(t,e,n,i,r,s){Ns.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(Bs.x=s*Ns.x-r*Ns.y,Bs.y=r*Ns.x+s*Ns.y):Bs.copy(Ns),t.copy(e),t.x+=Bs.x,t.y+=Bs.y,t.applyMatrix4(zs)}Vs.prototype.isSprite=!0;const js=new Lt,qs=new Lt;class Xs extends Ce{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0){e=Math.abs(e);const n=this.levels;let i;for(i=0;i<n.length&&!(e<n[i].distance);i++);return n.splice(i,0,{distance:e,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i&&!(t<e[n].distance);n++);return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){js.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(js);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){js.setFromMatrixPosition(t.matrixWorld),qs.setFromMatrixPosition(this.matrixWorld);const n=js.distanceTo(qs)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r&&n>=e[i].distance;i++)e[i-1].object.visible=!1,e[i].object.visible=!0;for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance})}return e}}const Ys=new Lt,Zs=new St,Js=new St,Qs=new Lt,Ks=new se;class $s extends Wn{constructor(t,e){super(t,e),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new se,this.bindMatrixInverse=new se}copy(t){return super.copy(t),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new St,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.x=e.getX(n),t.y=e.getY(n),t.z=e.getZ(n),t.w=e.getW(n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),"attached"===this.bindMode?this.bindMatrixInverse.copy(this.matrixWorld).invert():"detached"===this.bindMode?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(t,e){const n=this.skeleton,i=this.geometry;Zs.fromBufferAttribute(i.attributes.skinIndex,t),Js.fromBufferAttribute(i.attributes.skinWeight,t),Ys.fromBufferAttribute(i.attributes.position,t).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Js.getComponent(t);if(0!==i){const r=Zs.getComponent(t);Ks.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Qs.copy(Ys).applyMatrix4(Ks),i)}}return e.applyMatrix4(this.bindMatrixInverse)}}$s.prototype.isSkinnedMesh=!0;class ta extends Ce{constructor(){super(),this.type="Bone"}}ta.prototype.isBone=!0;const ea=new se,na=new se;class ia{constructor(t=[],e=[]){this.uuid=ct(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new se;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:na;ea.multiplyMatrices(r,e[i]),ea.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new ia(this.bones,this.boneInverses)}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new ta),this.bones.push(r),this.boneInverses.push((new se).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}const ra=new se,sa=new se,aa=[],oa=new Wn;class la extends Wn{constructor(t,e,n){super(t,e),this.instanceMatrix=new sn(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(t){return super.copy(t),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,void 0!==oa.material)for(let r=0;r<i;r++){this.getMatrixAt(r,ra),sa.multiplyMatrices(n,ra),oa.matrixWorld=sa,oa.raycast(t,aa);for(let t=0,n=aa.length;t<n;t++){const n=aa[t];n.instanceId=r,n.object=this,e.push(n)}aa.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new sn(new Float32Array(3*this.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}la.prototype.isInstancedMesh=!0;class ca extends Xe{constructor(t){super(),this.type="LineBasicMaterial",this.color=new tn(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.morphTargets=t.morphTargets,this}}ca.prototype.isLineBasicMaterial=!0;const ha=new Lt,ua=new Lt,da=new se,pa=new re,ma=new Jt;class fa extends Ce{constructor(t=new En,e=new ca){super(),this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.isBufferGeometry)if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)ha.fromBufferAttribute(e,t-1),ua.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new mn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else t.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,!1===t.ray.intersectsSphere(ma))return;da.copy(i).invert(),pa.copy(t.ray).applyMatrix4(da);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new Lt,c=new Lt,h=new Lt,u=new Lt,d=this.isLineSegments?2:1;if(n.isBufferGeometry){const i=n.index,r=n.attributes.position;if(null!==i){for(let n=Math.max(0,s.start),a=Math.min(i.count,s.start+s.count)-1;n<a;n+=d){const s=i.getX(n),a=i.getX(n+1);l.fromBufferAttribute(r,s),c.fromBufferAttribute(r,a);if(pa.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const d=t.ray.origin.distanceTo(u);d<t.near||d>t.far||e.push({distance:d,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(r.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(r,n),c.fromBufferAttribute(r,n+1);if(pa.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}fa.prototype.isLine=!0;const ga=new Lt,va=new Lt;class ya extends fa{constructor(t,e){super(t,e),this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.isBufferGeometry)if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)ga.fromBufferAttribute(e,t),va.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+ga.distanceTo(va);t.setAttribute("lineDistance",new mn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else t.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}ya.prototype.isLineSegments=!0;class xa extends fa{constructor(t,e){super(t,e),this.type="LineLoop"}}xa.prototype.isLineLoop=!0;class _a extends Xe{constructor(t){super(),this.type="PointsMaterial",this.color=new tn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.morphTargets=t.morphTargets,this}}_a.prototype.isPointsMaterial=!0;const wa=new se,ba=new re,Ma=new Jt,Sa=new Lt;class Ta extends Ce{constructor(t=new En,e=new _a){super(),this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),this.material=t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=r,!1===t.ray.intersectsSphere(Ma))return;wa.copy(i).invert(),ba.copy(t.ray).applyMatrix4(wa);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a;if(n.isBufferGeometry){const r=n.index,a=n.attributes.position;if(null!==r){for(let n=Math.max(0,s.start),l=Math.min(r.count,s.start+s.count);n<l;n++){const s=r.getX(n);Sa.fromBufferAttribute(a,s),Ea(Sa,s,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(a.count,s.start+s.count);n<r;n++)Sa.fromBufferAttribute(a,n),Ea(Sa,n,o,i,t,e,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}function Ea(t,e,n,i,r,s,a){const o=ba.distanceSqToPoint(t);if(o<n){const n=new Lt;ba.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}Ta.prototype.isPoints=!0;class Aa extends bt{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.format=void 0!==a?a:T,this.minFilter=void 0!==s?s:g,this.magFilter=void 0!==r?r:g,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}Aa.prototype.isVideoTexture=!0;class La extends bt{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}La.prototype.isCompressedTexture=!0;class Ra extends bt{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.needsUpdate=!0}}Ra.prototype.isCanvasTexture=!0;class Ca extends bt{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:A)!==A&&c!==L)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===A&&(n=_),void 0===n&&c===L&&(n=S),super(null,i,r,s,a,o,c,n,l),this.image={width:t,height:e},this.magFilter=void 0!==a?a:p,this.minFilter=void 0!==o?o:p,this.flipY=!1,this.generateMipmaps=!1}}Ca.prototype.isDepthTexture=!0;class Pa extends En{constructor(t=1,e=8,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new Lt,c=new vt;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new mn(s,3)),this.setAttribute("normal",new mn(a,3)),this.setAttribute("uv",new mn(o,2))}}class Da extends En{constructor(t=1,e=1,n=1,i=8,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function v(n){const r=p,s=new vt,m=new Lt;let v=0;const y=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const _=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=y*r,m.y=f*x,m.z=y*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=_+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),v+=3}l.addGroup(g,v,!0===n?1:2),g+=v}!function(){const s=new Lt,v=new Lt;let y=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,y=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);v.x=y*l,v.y=-g*n+f,v.z=y*m,h.push(v.x,v.y,v.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),y+=6}l.addGroup(g,y,0),g+=y}(),!1===s&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new mn(h,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2))}}class Ia extends Da{constructor(t=1,e=1,n=8,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}}class Na extends En{constructor(t,e,n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new Lt,i=new Lt,r=new Lt;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new Lt;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new Lt;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new Lt,e=new Lt,n=new Lt,i=new Lt,a=new vt,o=new vt,l=new vt;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new mn(r,3)),this.setAttribute("normal",new mn(r.slice(),3)),this.setAttribute("uv",new mn(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}}class Ba extends Na{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}}const za=new Lt,Fa=new Lt,Oa=new Lt,Ha=new je;class Ga extends En{constructor(t,e){if(super(),this.type="EdgesGeometry",this.parameters={thresholdAngle:e},e=void 0!==e?e:1,!0===t.isGeometry)return void console.error("THREE.EdgesGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");const n=Math.pow(10,4),i=Math.cos(ot*e),r=t.getIndex(),s=t.getAttribute("position"),a=r?r.count:s.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h={},u=[];for(let t=0;t<a;t+=3){r?(o[0]=r.getX(t),o[1]=r.getX(t+1),o[2]=r.getX(t+2)):(o[0]=t,o[1]=t+1,o[2]=t+2);const{a:e,b:a,c:d}=Ha;if(e.fromBufferAttribute(s,o[0]),a.fromBufferAttribute(s,o[1]),d.fromBufferAttribute(s,o[2]),Ha.getNormal(Oa),c[0]=`${Math.round(e.x*n)},${Math.round(e.y*n)},${Math.round(e.z*n)}`,c[1]=`${Math.round(a.x*n)},${Math.round(a.y*n)},${Math.round(a.z*n)}`,c[2]=`${Math.round(d.x*n)},${Math.round(d.y*n)},${Math.round(d.z*n)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=c[t],r=c[e],s=Ha[l[t]],a=Ha[l[e]],d=`${n}_${r}`,p=`${r}_${n}`;p in h&&h[p]?(Oa.dot(h[p].normal)<=i&&(u.push(s.x,s.y,s.z),u.push(a.x,a.y,a.z)),h[p]=null):d in h||(h[d]={index0:o[t],index1:o[e],normal:Oa.clone()})}}for(const t in h)if(h[t]){const{index0:e,index1:n}=h[t];za.fromBufferAttribute(s,e),Fa.fromBufferAttribute(s,n),u.push(za.x,za.y,za.z),u.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new mn(u,3))}}const Ua=function(t,e,n){n=n||2;const i=e&&e.length,r=i?e[0]*n:t.length;let s=ka(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=ka(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push($a(c));for(r.sort(Za),s=0;s<r.length;s++)Ja(r[s],n),n=Va(n,n.next);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?1/p:0}return Wa(s,a,n,o,l,p),a};function ka(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=co(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=co(s,t[s],t[s+1],a);return a&&io(a,a.next)&&(ho(a),a=a.next),a}function Va(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!io(i,i.next)&&0!==no(i.prev,i,i.next))i=i.next;else{if(ho(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function Wa(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{null===r.z&&(r.z=Ka(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?qa(t,i,r,s):ja(t))e.push(o.i/n),e.push(t.i/n),e.push(l.i/n),ho(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?Wa(t=Xa(Va(t),e,n),e,n,i,r,s,2):2===a&&Ya(t,e,n,i,r,s):Wa(Va(t),e,n,i,r,s,1);break}}function ja(t){const e=t.prev,n=t,i=t.next;if(no(e,n,i)>=0)return!1;let r=t.next.next;for(;r!==t.prev;){if(to(e.x,e.y,n.x,n.y,i.x,i.y,r.x,r.y)&&no(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function qa(t,e,n,i){const r=t.prev,s=t,a=t.next;if(no(r,s,a)>=0)return!1;const o=r.x<s.x?r.x<a.x?r.x:a.x:s.x<a.x?s.x:a.x,l=r.y<s.y?r.y<a.y?r.y:a.y:s.y<a.y?s.y:a.y,c=r.x>s.x?r.x>a.x?r.x:a.x:s.x>a.x?s.x:a.x,h=r.y>s.y?r.y>a.y?r.y:a.y:s.y>a.y?s.y:a.y,u=Ka(o,l,e,n,i),d=Ka(c,h,e,n,i);let p=t.prevZ,m=t.nextZ;for(;p&&p.z>=u&&m&&m.z<=d;){if(p!==t.prev&&p!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,p.x,p.y)&&no(p.prev,p,p.next)>=0)return!1;if(p=p.prevZ,m!==t.prev&&m!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,m.x,m.y)&&no(m.prev,m,m.next)>=0)return!1;m=m.nextZ}for(;p&&p.z>=u;){if(p!==t.prev&&p!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,p.x,p.y)&&no(p.prev,p,p.next)>=0)return!1;p=p.prevZ}for(;m&&m.z<=d;){if(m!==t.prev&&m!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,m.x,m.y)&&no(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Xa(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!io(r,s)&&ro(r,i,i.next,s)&&oo(r,s)&&oo(s,r)&&(e.push(r.i/n),e.push(i.i/n),e.push(s.i/n),ho(i),ho(i.next),i=t=s),i=i.next}while(i!==t);return Va(i)}function Ya(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&eo(a,t)){let o=lo(a,t);return a=Va(a,a.next),o=Va(o,o.next),Wa(a,e,n,i,r,s),void Wa(o,e,n,i,r,s)}t=t.next}a=a.next}while(a!==t)}function Za(t,e){return t.x-e.x}function Ja(t,e){if(e=function(t,e){let n=e;const i=t.x,r=t.y;let s,a=-1/0;do{if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const t=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(t<=i&&t>a){if(a=t,t===i){if(r===n.y)return n;if(r===n.next.y)return n.next}s=n.x<n.next.x?n:n.next}}n=n.next}while(n!==e);if(!s)return null;if(i===a)return s;const o=s,l=s.x,c=s.y;let h,u=1/0;n=s;do{i>=n.x&&n.x>=l&&i!==n.x&&to(r<c?i:a,r,l,c,r<c?a:i,r,n.x,n.y)&&(h=Math.abs(r-n.y)/(i-n.x),oo(n,t)&&(h<u||h===u&&(n.x>s.x||n.x===s.x&&Qa(s,n)))&&(s=n,u=h)),n=n.next}while(n!==o);return s}(t,e)){const n=lo(e,t);Va(e,e.next),Va(n,n.next)}}function Qa(t,e){return no(t.prev,t,e.prev)<0&&no(e.next,t,t.next)<0}function Ka(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=32767*(t-n)*r)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=32767*(e-i)*r)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $a(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function to(t,e,n,i,r,s,a,o){return(r-a)*(e-o)-(t-a)*(s-o)>=0&&(t-a)*(i-o)-(n-a)*(e-o)>=0&&(n-a)*(s-o)-(r-a)*(i-o)>=0}function eo(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ro(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(oo(t,e)&&oo(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(no(t.prev,t,e.prev)||no(t,e.prev,e))||io(t,e)&&no(t.prev,t,t.next)>0&&no(e.prev,e,e.next)>0)}function no(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function io(t,e){return t.x===e.x&&t.y===e.y}function ro(t,e,n,i){const r=ao(no(t,e,n)),s=ao(no(t,e,i)),a=ao(no(n,i,t)),o=ao(no(n,i,e));return r!==s&&a!==o||(!(0!==r||!so(t,n,e))||(!(0!==s||!so(t,i,e))||(!(0!==a||!so(n,t,i))||!(0!==o||!so(n,e,i)))))}function so(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ao(t){return t>0?1:t<0?-1:0}function oo(t,e){return no(t.prev,t,t.next)<0?no(t,e,t.next)>=0&&no(t,t.prev,e)>=0:no(t,e,t.prev)<0||no(t,t.next,e)<0}function lo(t,e){const n=new uo(t.i,t.x,t.y),i=new uo(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function co(t,e,n,i){const r=new uo(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ho(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function uo(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}class po{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return po.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];mo(t),fo(n,t);let s=t.length;e.forEach(mo);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,fo(n,e[t]);const a=Ua(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function mo(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function fo(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class go extends En{constructor(t,e){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1;let l=void 0!==e.depth?e.depth:100,c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:6,u=void 0!==e.bevelSize?e.bevelSize:h-2,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:vo;void 0!==e.amount&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),l=e.amount);let g,v,y,x,_,w=!1;m&&(g=m.getSpacedPoints(o),w=!0,c=!1,v=m.computeFrenetFrames(o,!1),y=new Lt,x=new Lt,_=new Lt),c||(p=0,h=0,u=0,d=0);const b=t.extractPoints(a);let M=b.shape;const S=b.holes;if(!po.isClockWise(M)){M=M.reverse();for(let t=0,e=S.length;t<e;t++){const e=S[t];po.isClockWise(e)&&(S[t]=e.reverse())}}const T=po.triangulateShape(M,S),E=M;for(let t=0,e=S.length;t<e;t++){const e=S[t];M=M.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),e.clone().multiplyScalar(n).add(t)}const L=M.length,R=T.length;function C(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new vt(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new vt(i/s,r/s)}const P=[];for(let t=0,e=E.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=C(E[t],E[n],E[i]);const D=[];let I,N=P.concat();for(let t=0,e=S.length;t<e;t++){const e=S[t];I=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),I[t]=C(e[t],e[i],e[r]);D.push(I),N=N.concat(I)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=S.length;t<e;t++){const e=S[t];I=D[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],I[t],i);F(r.x,r.y,-n)}}}const B=u+d;for(let t=0;t<L;t++){const e=c?A(M[t],N[t],B):M[t];w?(x.copy(v.normals[0]).multiplyScalar(e.x),y.copy(v.binormals[0]).multiplyScalar(e.y),_.copy(g[0]).add(x).add(y),F(_.x,_.y,_.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<L;e++){const n=c?A(M[e],N[e],B):M[e];w?(x.copy(v.normals[t]).multiplyScalar(n.x),y.copy(v.binormals[t]).multiplyScalar(n.y),_.copy(g[t]).add(x).add(y),F(_.x,_.y,_.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=S.length;t<e;t++){const e=S[t];I=D[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],I[t],i);w?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function z(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=L*t,s=L*(t+1);H(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function O(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);U(a[0]),U(a[1]),U(a[2])}function H(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);U(o[0]),U(o[1]),U(o[3]),U(o[1]),U(o[2]),U(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function U(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=L*t;for(let t=0;t<R;t++){const n=T[t];O(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=L*t;for(let t=0;t<R;t++){const n=T[t];O(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<R;t++){const e=T[t];O(e[2],e[1],e[0])}for(let t=0;t<R;t++){const e=T[t];O(e[0]+L*o,e[1]+L*o,e[2]+L*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;z(E,e),e+=E.length;for(let t=0,n=S.length;t<n;t++){const n=S[t];z(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new mn(i,3)),this.setAttribute("uv",new mn(r,2)),this.computeVertexNormals()}toJSON(){const t=En.prototype.toJSON.call(this);return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}}const vo={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new vt(s,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<.01?[new vt(a,1-l),new vt(c,1-u),new vt(d,1-m),new vt(f,1-v)]:[new vt(o,1-l),new vt(h,1-u),new vt(p,1-m),new vt(g,1-v)]}};class yo extends Na{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}}class xo extends En{constructor(t,e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ht(i,0,2*Math.PI);const r=[],s=[],a=[],o=1/e,l=new Lt,c=new vt;for(let r=0;r<=e;r++){const h=n+r*o*i,u=Math.sin(h),d=Math.cos(h);for(let n=0;n<=t.length-1;n++)l.x=t[n].x*u,l.y=t[n].y,l.z=t[n].x*d,s.push(l.x,l.y,l.z),c.x=r/e,c.y=n/(t.length-1),a.push(c.x,c.y)}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(a,o,l)}if(this.setIndex(r),this.setAttribute("position",new mn(s,3)),this.setAttribute("uv",new mn(a,2)),this.computeVertexNormals(),i===2*Math.PI){const n=this.attributes.normal.array,i=new Lt,r=new Lt,s=new Lt,a=e*t.length*3;for(let e=0,o=0;e<t.length;e++,o+=3)i.x=n[o+0],i.y=n[o+1],i.z=n[o+2],r.x=n[a+o+0],r.y=n[a+o+1],r.z=n[a+o+2],s.addVectors(i,r).normalize(),n[o+0]=n[a+o+0]=s.x,n[o+1]=n[a+o+1]=s.y,n[o+2]=n[a+o+2]=s.z}}}class _o extends Na{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}}class wo extends En{constructor(t,e,n){super(),this.type="ParametricGeometry",this.parameters={func:t,slices:e,stacks:n};const i=[],r=[],s=[],a=[],o=1e-5,l=new Lt,c=new Lt,h=new Lt,u=new Lt,d=new Lt;t.length<3&&console.error("THREE.ParametricGeometry: Function must now modify a Vector3 as third parameter.");const p=e+1;for(let i=0;i<=n;i++){const p=i/n;for(let n=0;n<=e;n++){const i=n/e;t(i,p,c),r.push(c.x,c.y,c.z),i-o>=0?(t(i-o,p,h),u.subVectors(c,h)):(t(i+o,p,h),u.subVectors(h,c)),p-o>=0?(t(i,p-o,h),d.subVectors(c,h)):(t(i,p+o,h),d.subVectors(h,c)),l.crossVectors(u,d).normalize(),s.push(l.x,l.y,l.z),a.push(i,p)}}for(let t=0;t<n;t++)for(let n=0;n<e;n++){const e=t*p+n,r=t*p+n+1,s=(t+1)*p+n+1,a=(t+1)*p+n;i.push(e,r,a),i.push(r,s,a)}this.setIndex(i),this.setAttribute("position",new mn(r,3)),this.setAttribute("normal",new mn(s,3)),this.setAttribute("uv",new mn(a,2))}}class bo extends En{constructor(t=.5,e=1,n=8,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new Lt,p=new vt;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new mn(o,3)),this.setAttribute("normal",new mn(l,3)),this.setAttribute("uv",new mn(c,2))}}class Mo extends En{constructor(t,e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===po.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===po.isClockWise(e)&&(h[t]=e.reverse())}const u=po.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new mn(i,3)),this.setAttribute("normal",new mn(r,3)),this.setAttribute("uv",new mn(s,2))}toJSON(){const t=En.prototype.toJSON.call(this);return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}}class So extends En{constructor(t=1,e=8,n=6,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new Lt,u=new Lt,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],v=d/n;let y=0;0==d&&0==s?y=.5/e:d==n&&o==Math.PI&&(y=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+v*a),h.y=t*Math.cos(s+v*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+v*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+y,1-v),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(f,2))}}class To extends Na{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}}class Eo extends go{constructor(t,e={}){const n=e.font;if(!n||!n.isFont)return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new En;const i=n.generateShapes(t,e.size);e.depth=void 0!==e.height?e.height:50,void 0===e.bevelThickness&&(e.bevelThickness=10),void 0===e.bevelSize&&(e.bevelSize=8),void 0===e.bevelEnabled&&(e.bevelEnabled=!1),super(i,e),this.type="TextGeometry"}}class Ao extends En{constructor(t=1,e=.4,n=8,i=6,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new Lt,h=new Lt,u=new Lt;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new mn(a,3)),this.setAttribute("normal",new mn(o,3)),this.setAttribute("uv",new mn(l,2))}}class Lo extends En{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new Lt,u=new Lt,d=new Lt,p=new Lt,m=new Lt,f=new Lt,g=new Lt;for(let a=0;a<=n;++a){const y=a/n*r*Math.PI*2;v(y,r,s,t,d),v(y+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function v(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new mn(o,3)),this.setAttribute("normal",new mn(l,3)),this.setAttribute("uv",new mn(c,2))}}class Ro extends En{constructor(t,e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new Lt,o=new Lt,l=new vt;let c=new Lt;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new mn(h,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2))}toJSON(){const t=En.prototype.toJSON.call(this);return t.path=this.parameters.path.toJSON(),t}}class Co extends En{constructor(t){if(super(),this.type="WireframeGeometry",!0===t.isGeometry)return void console.error("THREE.WireframeGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");const e=[],n=[0,0],i={},r=new Lt;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,e=o.length;t<e;++t){const e=o[t],r=e.start;for(let t=r,s=r+e.count;t<s;t+=3)for(let e=0;e<3;e++){const r=a.getX(t+e),s=a.getX(t+(e+1)%3);n[0]=Math.min(r,s),n[1]=Math.max(r,s);const o=n[0]+","+n[1];void 0===i[o]&&(i[o]={index1:n[0],index2:n[1]})}}for(const t in i){const n=i[t];r.fromBufferAttribute(s,n.index1),e.push(r.x,r.y,r.z),r.fromBufferAttribute(s,n.index2),e.push(r.x,r.y,r.z)}}else{const n=t.attributes.position;for(let t=0,i=n.count/3;t<i;t++)for(let i=0;i<3;i++){const s=3*t+i;r.fromBufferAttribute(n,s),e.push(r.x,r.y,r.z);const a=3*t+(i+1)%3;r.fromBufferAttribute(n,a),e.push(r.x,r.y,r.z)}}this.setAttribute("position",new mn(e,3))}}var Po=Object.freeze({__proto__:null,BoxGeometry:qn,BoxBufferGeometry:qn,CircleGeometry:Pa,CircleBufferGeometry:Pa,ConeGeometry:Ia,ConeBufferGeometry:Ia,CylinderGeometry:Da,CylinderBufferGeometry:Da,DodecahedronGeometry:Ba,DodecahedronBufferGeometry:Ba,EdgesGeometry:Ga,ExtrudeGeometry:go,ExtrudeBufferGeometry:go,IcosahedronGeometry:yo,IcosahedronBufferGeometry:yo,LatheGeometry:xo,LatheBufferGeometry:xo,OctahedronGeometry:_o,OctahedronBufferGeometry:_o,ParametricGeometry:wo,ParametricBufferGeometry:wo,PlaneGeometry:ci,PlaneBufferGeometry:ci,PolyhedronGeometry:Na,PolyhedronBufferGeometry:Na,RingGeometry:bo,RingBufferGeometry:bo,ShapeGeometry:Mo,ShapeBufferGeometry:Mo,SphereGeometry:So,SphereBufferGeometry:So,TetrahedronGeometry:To,TetrahedronBufferGeometry:To,TextGeometry:Eo,TextBufferGeometry:Eo,TorusGeometry:Ao,TorusBufferGeometry:Ao,TorusKnotGeometry:Lo,TorusKnotBufferGeometry:Lo,TubeGeometry:Ro,TubeBufferGeometry:Ro,WireframeGeometry:Co});class Do extends Xe{constructor(t){super(),this.type="ShadowMaterial",this.color=new tn(0),this.transparent=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this}}Do.prototype.isShadowMaterial=!0;class Io extends Jn{constructor(t){super(t),this.type="RawShaderMaterial"}}Io.prototype.isRawShaderMaterial=!0;class No extends Xe{constructor(t){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this.vertexTangents=t.vertexTangents,this}}No.prototype.isMeshStandardMaterial=!0;class Bo extends No{constructor(t){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=ht(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.reflectivity=t.reflectivity,t.sheen?this.sheen=(this.sheen||new tn).copy(t.sheen):this.sheen=null,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this}}Bo.prototype.isMeshPhysicalMaterial=!0;class zo extends Xe{constructor(t){super(),this.type="MeshPhongMaterial",this.color=new tn(16777215),this.specular=new tn(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}zo.prototype.isMeshPhongMaterial=!0;class Fo extends Xe{constructor(t){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new tn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this}}Fo.prototype.isMeshToonMaterial=!0;class Oo extends Xe{constructor(t){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}Oo.prototype.isMeshNormalMaterial=!0;class Ho extends Xe{constructor(t){super(),this.type="MeshLambertMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this}}Ho.prototype.isMeshLambertMaterial=!0;class Go extends Xe{constructor(t){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new tn(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}Go.prototype.isMeshMatcapMaterial=!0;class Uo extends ca{constructor(t){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}Uo.prototype.isLineDashedMaterial=!0;var ko=Object.freeze({__proto__:null,ShadowMaterial:Do,SpriteMaterial:Rs,RawShaderMaterial:Io,ShaderMaterial:Jn,PointsMaterial:_a,MeshPhysicalMaterial:Bo,MeshStandardMaterial:No,MeshPhongMaterial:zo,MeshToonMaterial:Fo,MeshNormalMaterial:Oo,MeshLambertMaterial:Ho,MeshDepthMaterial:cs,MeshDistanceMaterial:hs,MeshBasicMaterial:en,MeshMatcapMaterial:Go,LineDashedMaterial:Uo,LineBasicMaterial:ca,Material:Xe});const Vo={arraySlice:function(t,e,n){return Vo.isTypedArray(t)?new t.constructor(t.subarray(e,void 0!==n?n:t.length)):t.slice(e,n)},convertArray:function(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)},isTypedArray:function(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)},getKeyframeOrder:function(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n},sortedArray:function(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r},flattenJSON:function(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)},subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=Vo.convertArray(l,e.times.constructor),e.values=Vo.convertArray(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=Vo.arraySlice(i.values,t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=Vo.arraySlice(i.values,t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=Vo.arraySlice(t.resultBuffer,e,n)}if("quaternion"===r){(new At).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)At.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=q,t}};class Wo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,t,r)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.beforeStart_(0,t,i);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.beforeStart_(0,t,i);if(void 0===i)return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,r,t)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}Wo.prototype.beforeStart_=Wo.prototype.copySampleValue_,Wo.prototype.afterEnd_=Wo.prototype.copySampleValue_;class jo extends Wo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k,endingEnd:k}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case V:r=t,a=2*e-n;break;case W:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case V:s=t,o=2*n-e;break;case W:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,v=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+v*s[l+t]+y*s[o+t]+x*s[h+t];return r}}class qo extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Xo extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Yo{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo.convertArray(e,this.TimeBufferType),this.values=Vo.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo.convertArray(t.times,Array),values:Vo.convertArray(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case H:e=this.InterpolantFactoryMethodDiscrete;break;case G:e=this.InterpolantFactoryMethodLinear;break;case U:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return H;case this.InterpolantFactoryMethodLinear:return G;case this.InterpolantFactoryMethodSmooth:return U}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=Vo.arraySlice(n,r,s),this.values=Vo.arraySlice(this.values,r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&Vo.isTypedArray(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=Vo.arraySlice(this.times),e=Vo.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===U,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=Vo.arraySlice(t,0,s),this.values=Vo.arraySlice(e,0,s*n)):(this.times=t,this.values=e),this}clone(){const t=Vo.arraySlice(this.times,0),e=Vo.arraySlice(this.values,0),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Yo.prototype.TimeBufferType=Float32Array,Yo.prototype.ValueBufferType=Float32Array,Yo.prototype.DefaultInterpolation=G;class Zo extends Yo{}Zo.prototype.ValueTypeName="bool",Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=H,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Jo extends Yo{}Jo.prototype.ValueTypeName="color";class Qo extends Yo{}Qo.prototype.ValueTypeName="number";class Ko extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)At.slerpFlat(r,0,s,l-a,s,l,o);return r}}class $o extends Yo{InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}}$o.prototype.ValueTypeName="quaternion",$o.prototype.DefaultInterpolation=G,$o.prototype.InterpolantFactoryMethodSmooth=void 0;class tl extends Yo{}tl.prototype.ValueTypeName="string",tl.prototype.ValueBufferType=Array,tl.prototype.DefaultInterpolation=H,tl.prototype.InterpolantFactoryMethodLinear=void 0,tl.prototype.InterpolantFactoryMethodSmooth=void 0;class el extends Yo{}el.prototype.ValueTypeName="vector";class nl{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ct(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(il(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(Yo.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=Vo.getKeyframeOrder(a);a=Vo.sortedArray(a,1,l),o=Vo.sortedArray(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new Qo(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];Vo.flattenJSON(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new Qo(".morphTargetInfluence["+n+"]",t,s))}o=t.length*(s||1)}else{const s=".bones["+e[t].name+"]";n(el,s+".position",r,"pos",i),n($o,s+".quaternion",r,"rot",i),n(el,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function il(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qo;case"vector":case"vector2":case"vector3":case"vector4":return el;case"color":return Jo;case"quaternion":return $o;case"bool":case"boolean":return Zo;case"string":return tl}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];Vo.flattenJSON(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const rl={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class sl{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const al=new sl;class ol{constructor(t){this.manager=void 0!==t?t:al,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const ll={};class cl extends ol{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;if(void 0!==ll[t])return void ll[t].push({onLoad:e,onProgress:n,onError:i});const a=t.match(/^data:(.*?)(;base64)?,(.*)$/);let o;if(a){const n=a[1],s=!!a[2];let o=a[3];o=decodeURIComponent(o),s&&(o=atob(o));try{let i;const s=(this.responseType||"").toLowerCase();switch(s){case"arraybuffer":case"blob":const t=new Uint8Array(o.length);for(let e=0;e<o.length;e++)t[e]=o.charCodeAt(e);i="blob"===s?new Blob([t.buffer],{type:n}):t.buffer;break;case"document":const e=new DOMParser;i=e.parseFromString(o,n);break;case"json":i=JSON.parse(o);break;default:i=o}setTimeout((function(){e&&e(i),r.manager.itemEnd(t)}),0)}catch(e){setTimeout((function(){i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}),0)}}else{ll[t]=[],ll[t].push({onLoad:e,onProgress:n,onError:i}),o=new XMLHttpRequest,o.open("GET",t,!0),o.addEventListener("load",(function(e){const n=this.response,i=ll[t];if(delete ll[t],200===this.status||0===this.status){0===this.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),rl.add(t,n);for(let t=0,e=i.length;t<e;t++){const e=i[t];e.onLoad&&e.onLoad(n)}r.manager.itemEnd(t)}else{for(let t=0,n=i.length;t<n;t++){const n=i[t];n.onError&&n.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}}),!1),o.addEventListener("progress",(function(e){const n=ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onProgress&&i.onProgress(e)}}),!1),o.addEventListener("error",(function(e){const n=ll[t];delete ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}),!1),o.addEventListener("abort",(function(e){const n=ll[t];delete ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}),!1),void 0!==this.responseType&&(o.responseType=this.responseType),void 0!==this.withCredentials&&(o.withCredentials=this.withCredentials),o.overrideMimeType&&o.overrideMimeType(void 0!==this.mimeType?this.mimeType:"text/plain");for(const t in this.requestHeader)o.setRequestHeader(t,this.requestHeader[t]);o.send(null)}return r.manager.itemStart(t),o}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class hl extends ol{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function o(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1),rl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.substr(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ul extends ol{constructor(t){super(t)}load(t,e,n,i){const r=new ei,s=new hl(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}}class dl extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new ii,a=new cl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){const n=r.parse(t);n&&(void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:u,s.wrapT=void 0!==n.wrapT?n.wrapT:u,s.magFilter=void 0!==n.magFilter?n.magFilter:g,s.minFilter=void 0!==n.minFilter?n.minFilter:g,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=y),1===n.mipmapCount&&(s.minFilter=g),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n))}),n,i),s}}class pl extends ol{constructor(t){super(t)}load(t,e,n,i){const r=new bt,s=new hl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(n){r.image=n;const i=t.search(/\.jpe?g($|\?)/i)>0||0===t.search(/^data\:image\/jpeg/);r.format=i?T:E,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}}class ml{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new vt:new Lt);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Lt,i=[],r=[],s=[],a=new Lt,o=new se;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new Lt),i[e].normalize()}r[0]=new Lt,s[0]=new Lt;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ht(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ht(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fl extends ml{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new vt,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}fl.prototype.isEllipseCurve=!0;class gl extends fl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.type="ArcCurve"}}function vl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}gl.prototype.isArcCurve=!0;const yl=new Lt,xl=new vl,_l=new vl,wl=new vl;class bl extends ml{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Lt){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(yl.subVectors(i[0],i[1]).add(i[0]),a=yl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(yl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=yl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),xl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),_l.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),wl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(xl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),_l.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),wl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(xl.calc(c),_l.calc(c),wl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new Lt).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ml(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Sl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Tl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}bl.prototype.isCatmullRomCurve3=!0;class El extends ml{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Tl(t,i.x,r.x,s.x,a.x),Tl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}El.prototype.isCubicBezierCurve=!0;class Al extends ml{constructor(t=new Lt,e=new Lt,n=new Lt,i=new Lt){super(),this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Tl(t,i.x,r.x,s.x,a.x),Tl(t,i.y,r.y,s.y,a.y),Tl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}Al.prototype.isCubicBezierCurve3=!0;class Ll extends ml{constructor(t=new vt,e=new vt){super(),this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e){const n=e||new vt;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Ll.prototype.isLineCurve=!0;class Rl extends ml{constructor(t=new Lt,e=new Lt){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends ml{constructor(t=new vt,e=new vt,n=new vt){super(),this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Sl(t,i.x,r.x,s.x),Sl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Cl.prototype.isQuadraticBezierCurve=!0;class Pl extends ml{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Sl(t,i.x,r.x,s.x),Sl(t,i.y,r.y,s.y),Sl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Pl.prototype.isQuadraticBezierCurve3=!0;class Dl extends ml{constructor(t=[]){super(),this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Ml(a,o.x,l.x,c.x,h.x),Ml(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new vt).fromArray(n))}return this}}Dl.prototype.isSplineCurve=!0;var Il=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:bl,CubicBezierCurve:El,CubicBezierCurve3:Al,EllipseCurve:fl,LineCurve:Ll,LineCurve3:Rl,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Dl});class Nl extends ml{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new Ll(e,t))}getPoint(t){const e=t*this.getLength(),n=this.getCurveLengths();let i=0;for(;i<n.length;){if(n[i]>=e){const t=n[i]-e,r=this.curves[i],s=r.getLength(),a=0===s?0:1-t/s;return r.getPointAt(a)}i++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s&&s.isEllipseCurve?2*t:s&&(s.isLineCurve||s.isLineCurve3)?1:s&&s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Il[n.type]).fromJSON(n))}return this}}class Bl extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ll(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Cl(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new El(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new fl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zl extends Bl{constructor(t){super(t),this.uuid=ct(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new Bl).fromJSON(n))}return this}}class Fl extends Ce{constructor(t,e=1){super(),this.type="Light",this.color=new tn(t),this.intensity=e}dispose(){}copy(t){return super.copy(t),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}Fl.prototype.isLight=!0;class Ol extends Fl{constructor(t,e,n){super(t,n),this.type="HemisphereLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.groundColor=new tn(e)}copy(t){return Fl.prototype.copy.call(this,t),this.groundColor.copy(t.groundColor),this}}Ol.prototype.isHemisphereLight=!0;const Hl=new se,Gl=new Lt,Ul=new Lt;class kl{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(e.projectionMatrix),n.multiply(e.matrixWorldInverse)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vl extends kl{constructor(){super(new Kn(50,1,.5,500)),this.focus=1}updateMatrices(t){const e=this.camera,n=2*lt*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}Vl.prototype.isSpotLightShadow=!0;class Wl extends Fl{constructor(t,e,n=0,i=Math.PI/3,r=0,s=1){super(t,e),this.type="SpotLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}Wl.prototype.isSpotLight=!0;const jl=new se,ql=new Lt,Xl=new Lt;class Yl extends kl{constructor(){super(new Kn(90,1,.5,500)),this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new Lt(1,0,0),new Lt(-1,0,0),new Lt(0,0,1),new Lt(0,0,-1),new Lt(0,1,0),new Lt(0,-1,0)],this._cubeUps=[new Lt(0,1,0),new Lt(0,1,0),new Lt(0,1,0),new Lt(0,1,0),new Lt(0,0,1),new Lt(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ql.setFromMatrixPosition(t.matrixWorld),n.position.copy(ql),Xl.copy(n.position),Xl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-ql.x,-ql.y,-ql.z),jl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl)}}Yl.prototype.isPointLightShadow=!0;class Zl extends Fl{constructor(t,e,n=0,i=1){super(t,e),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}Zl.prototype.isPointLight=!0;class Jl extends Qn{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}Jl.prototype.isOrthographicCamera=!0;class Ql extends kl{constructor(){super(new Jl(-5,5,5,-5,.5,500))}}Ql.prototype.isDirectionalLightShadow=!0;class Kl extends Fl{constructor(t,e){super(t,e),this.type="DirectionalLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.target=new Ce,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}Kl.prototype.isDirectionalLight=!0;class $l extends Fl{constructor(t,e){super(t,e),this.type="AmbientLight"}}$l.prototype.isAmbientLight=!0;class tc extends Fl{constructor(t,e,n=10,i=10){super(t,e),this.type="RectAreaLight",this.width=n,this.height=i}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}tc.prototype.isRectAreaLight=!0;class ec{constructor(){this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new Lt)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}ec.prototype.isSphericalHarmonics3=!0;class nc extends Fl{constructor(t=new ec,e=1){super(void 0,e),this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}nc.prototype.isLightProbe=!0;class ic extends ol{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new cl(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=new ko[t.type];if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=(new tn).setHex(t.sheen)),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),1!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.skinning&&(i.skinning=t.skinning),void 0!==t.morphTargets&&(i.morphTargets=t.morphTargets),void 0!==t.morphNormals&&(i.morphNormals=t.morphNormals),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.vertexTangents&&(i.vertexTangents=t.vertexTangents),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new tn).setHex(r.value);break;case"v2":i.uniforms[e].value=(new vt).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new Lt).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new St).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new yt).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new se).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.shading&&(i.flatShading=1===t.shading),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new vt).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new vt).fromArray(t.clearcoatNormalScale)),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),i}setTextures(t){return this.textures=t,this}}class rc{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.substr(0,e+1)}}class sc extends En{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}clone(){return(new this.constructor).copy(this)}toJSON(){const t=super.toJSON(this);return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}sc.prototype.isInstancedBufferGeometry=!0;class ac extends sn{constructor(t,e,n,i){"number"==typeof n&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(t,e,n),this.meshPerAttribute=i||1}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}ac.prototype.isInstancedBufferAttribute=!0;class oc extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers[e],r=new Uint32Array(i).buffer;return n[e]=r,r}(t,r.buffer),a=yn(r.type,s),o=new Es(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new sc:new En,s=t.data.index;if(void 0!==s){const t=yn(s.type,s.array);r.setIndex(new sn(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new Ls(e,n.itemSize,n.offset,n.normalized)}else{const t=yn(n.type,n.array);s=new(n.isInstancedBufferAttribute?ac:sn)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),void 0!==n.updateRange&&(s.updateRange.offset=n.updateRange.offset,s.updateRange.count=n.updateRange.count),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new Ls(e,r.itemSize,r.offset,r.normalized)}else{const t=yn(r.type,r.array);a=new sn(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new Lt;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new Jt(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const lc={UVMapping:i,CubeReflectionMapping:r,CubeRefractionMapping:s,EquirectangularReflectionMapping:a,EquirectangularRefractionMapping:o,CubeUVReflectionMapping:l,CubeUVRefractionMapping:c},cc={RepeatWrapping:h,ClampToEdgeWrapping:u,MirroredRepeatWrapping:d},hc={NearestFilter:p,NearestMipmapNearestFilter:m,NearestMipmapLinearFilter:f,LinearFilter:g,LinearMipmapNearestFilter:v,LinearMipmapLinearFilter:y};class uc extends ol{constructor(t){super(t),"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader,fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){rl.add(t,n),e&&e(n),r.manager.itemEnd(t)})).catch((function(e){i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)})),r.manager.itemStart(t)}}uc.prototype.isImageBitmapLoader=!0;class dc{constructor(){this.type="ShapePath",this.color=new tn,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Bl,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t,e){function n(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new zl;r.curves=i.curves,e.push(r)}return e}function i(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const r=po.isClockWise,s=this.subPaths;if(0===s.length)return[];if(!0===e)return n(s);let a,o,l;const c=[];if(1===s.length)return o=s[0],l=new zl,l.curves=o.curves,c.push(l),c;let h=!r(s[0].getPoints());h=t?!h:h;const u=[],d=[];let p,m,f=[],g=0;d[g]=void 0,f[g]=[];for(let e=0,n=s.length;e<n;e++)o=s[e],p=o.getPoints(),a=r(p),a=t?!a:a,a?(!h&&d[g]&&g++,d[g]={s:new zl,p:p},d[g].s.curves=o.curves,h&&g++,f[g]=[]):f[g].push({h:o,p:p[0]});if(!d[0])return n(s);if(d.length>1){let t=!1;const e=[];for(let t=0,e=d.length;t<e;t++)u[t]=[];for(let n=0,r=d.length;n<r;n++){const r=f[n];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<d.length;r++)i(a.p,d[r].p)&&(n!==r&&e.push({froms:n,tos:r,hole:s}),o?(o=!1,u[r].push(a)):t=!0);o&&u[n].push(a)}}e.length>0&&(t||(f=u))}for(let t=0,e=d.length;t<e;t++){l=d[t].s,c.push(l),m=f[t];for(let t=0,e=m.length;t<e;t++)l.holes.push(m[t].h)}return c}}class pc{constructor(t){this.type="Font",this.data=t}generateShapes(t,e=100){const n=[],i=function(t,e,n){const i=Array.from(t),r=e/n.resolution,s=(n.boundingBox.yMax-n.boundingBox.yMin+n.underlineThickness)*r,a=[];let o=0,l=0;for(let t=0;t<i.length;t++){const e=i[t];if("\n"===e)o=0,l-=s;else{const t=mc(e,r,o,l,n);o+=t.offsetX,a.push(t.path)}}return a}(t,e,this.data);for(let t=0,e=i.length;t<e;t++)Array.prototype.push.apply(n,i[t].toShapes());return n}}function mc(t,e,n,i,r){const s=r.glyphs[t]||r.glyphs["?"];if(!s)return void console.error('THREE.Font: character "'+t+'" does not exists in font family '+r.familyName+".");const a=new dc;let o,l,c,h,u,d,p,m;if(s.o){const t=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let r=0,s=t.length;r<s;){switch(t[r++]){case"m":o=t[r++]*e+n,l=t[r++]*e+i,a.moveTo(o,l);break;case"l":o=t[r++]*e+n,l=t[r++]*e+i,a.lineTo(o,l);break;case"q":c=t[r++]*e+n,h=t[r++]*e+i,u=t[r++]*e+n,d=t[r++]*e+i,a.quadraticCurveTo(u,d,c,h);break;case"b":c=t[r++]*e+n,h=t[r++]*e+i,u=t[r++]*e+n,d=t[r++]*e+i,p=t[r++]*e+n,m=t[r++]*e+i,a.bezierCurveTo(u,d,p,m,c,h)}}}return{offsetX:s.ha*e,path:a}}pc.prototype.isFont=!0;let fc;const gc={getContext:function(){return void 0===fc&&(fc=new(window.AudioContext||window.webkitAudioContext)),fc},setContext:function(t){fc=t}};class vc extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{const t=n.slice(0);gc.getContext().decodeAudioData(t,(function(t){e(t)}))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}}class yc extends nc{constructor(t,e,n=1){super(void 0,n);const i=(new tn).set(t),r=(new tn).set(e),s=new Lt(i.r,i.g,i.b),a=new Lt(r.r,r.g,r.b),o=Math.sqrt(Math.PI),l=o*Math.sqrt(.75);this.sh.coefficients[0].copy(s).add(a).multiplyScalar(o),this.sh.coefficients[1].copy(s).sub(a).multiplyScalar(l)}}yc.prototype.isHemisphereLightProbe=!0;class xc extends nc{constructor(t,e=1){super(void 0,e);const n=(new tn).set(t);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}xc.prototype.isAmbientLightProbe=!0;const _c=new se,wc=new se;class bc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Mc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Mc(){return("undefined"==typeof performance?Date:performance).now()}const Sc=new Lt,Tc=new At,Ec=new Lt,Ac=new Lt;class Lc extends Ce{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Rc=new Lt,Cc=new At,Pc=new Lt,Dc=new Lt;class Ic{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}}class Nc{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){At.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;At.multiplyQuaternionsFlat(t,s,t,e,t,n),At.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Bc="\\[\\]\\.:\\/",zc=new RegExp("[\\[\\]\\.:\\/]","g"),Fc="[^\\[\\]\\.:\\/]",Oc="[^"+Bc.replace("\\.","")+"]",Hc=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Gc=/(WCOD+)?/.source.replace("WCOD",Oc),Uc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),kc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Vc=new RegExp("^"+Hc+Gc+Uc+kc+"$"),Wc=["material","materials","bones"];class jc{constructor(t,e,n){this.path=e,this.parsedPath=n||jc.parseTrackName(e),this.node=jc.findNode(t,this.parsedPath.nodeName)||t,this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new jc.Composite(t,e,n):new jc(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zc,"")}static parseTrackName(t){const e=Vc.exec(t);if(!e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Wc.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(!e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.node[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=jc.findNode(this.rootNode,e.nodeName)||this.rootNode,this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.isBufferGeometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jc.Composite=class{constructor(t,e,n){const i=n||jc.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jc.prototype.GetterByBindingType=[jc.prototype._getValue_direct,jc.prototype._getValue_array,jc.prototype._getValue_arrayElement,jc.prototype._getValue_toArray],jc.prototype.SetterByBindingTypeAndVersioning=[[jc.prototype._setValue_direct,jc.prototype._setValue_direct_setNeedsUpdate,jc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_array,jc.prototype._setValue_array_setNeedsUpdate,jc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_arrayElement,jc.prototype._setValue_arrayElement_setNeedsUpdate,jc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_fromArray,jc.prototype._setValue_fromArray_setNeedsUpdate,jc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qc{constructor(){this.uuid=ct(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new jc(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new jc(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new jc(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}qc.prototype.isAnimationObjectGroup=!0;class Xc{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:k,endingEnd:k};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;if(i<0||0===n)return;this._startTime=null,e=n*i}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;switch(this.blendMode){case q:for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);break;case j:default:for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=V,i.endingEnd=V):(i.endingStart=t?this.zeroSlopeAtStart?V:k:W,i.endingEnd=e?this.zeroSlopeAtEnd?V:k:W)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}class Yc extends rt{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Nc(jc.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new qo(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?nl.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:j),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Xc(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?nl.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}}Yc.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class Zc{constructor(t){"string"==typeof t&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),t=arguments[1]),this.value=t}clone(){return new Zc(void 0===this.value.clone?this.value:this.value.clone())}}class Jc extends Es{constructor(t,e,n=1){super(t,e),this.meshPerAttribute=n||1}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}Jc.prototype.isInstancedInterleavedBuffer=!0;class Qc{constructor(t,e,n,i,r){this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}Qc.prototype.isGLBufferAttribute=!0;function Kc(t,e){return t.distance-e.distance}function $c(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)$c(i[t],e,n,!0)}}const th=new vt;class eh{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=th.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return void 0===t&&(console.warn("THREE.Box2: .getCenter() target is now required"),t=new vt),this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return void 0===t&&(console.warn("THREE.Box2: .getSize() target is now required"),t=new vt),this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return void 0===e&&(console.warn("THREE.Box2: .getParameter() target is now required"),e=new vt),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return void 0===e&&(console.warn("THREE.Box2: .clampPoint() target is now required"),e=new vt),e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return th.copy(t).clamp(this.min,this.max).sub(t).length()}intersect(t){return this.min.max(t.min),this.max.min(t.max),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}eh.prototype.isBox2=!0;const nh=new Lt,ih=new Lt;class rh{constructor(t=new Lt,e=new Lt){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return void 0===t&&(console.warn("THREE.Line3: .getCenter() target is now required"),t=new Lt),t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return void 0===t&&(console.warn("THREE.Line3: .delta() target is now required"),t=new Lt),t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return void 0===e&&(console.warn("THREE.Line3: .at() target is now required"),e=new Lt),this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){nh.subVectors(t,this.start),ih.subVectors(this.end,this.start);const n=ih.dot(ih);let i=ih.dot(nh)/n;return e&&(i=ht(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return void 0===n&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new Lt),this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}}class sh extends Ce{constructor(t){super(),this.material=t,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}sh.prototype.isImmediateRenderObject=!0;const ah=new Lt;const oh=new Lt,lh=new se,ch=new se;class hh extends ya{constructor(t){const e=uh(t),n=new En,i=[],r=[],s=new tn(0,0,1),a=new tn(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new mn(i,3)),n.setAttribute("color",new mn(r,3));super(n,new ca({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");ch.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(lh.multiplyMatrices(ch,r.matrixWorld),oh.setFromMatrixPosition(lh),i.setXYZ(n,oh.x,oh.y,oh.z),lh.multiplyMatrices(ch,r.parent.matrixWorld),oh.setFromMatrixPosition(lh),i.setXYZ(n+1,oh.x,oh.y,oh.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}}function uh(t){const e=[];t&&t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,uh(t.children[n]));return e}const dh=new Lt,ph=new tn,mh=new tn;class fh extends ya{constructor(t=10,e=10,n=4473924,i=8947848){n=new tn(n),i=new tn(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new En;c.setAttribute("position",new mn(o,3)),c.setAttribute("color",new mn(l,3));super(c,new ca({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}}const gh=new Lt,vh=new Lt,yh=new Lt;const xh=new Lt,_h=new Qn;function wh(t,e,n,i,r,s,a){xh.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],xh.x,xh.y,xh.z)}}const bh=new Pt;class Mh extends ya{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new En;r.setIndex(new sn(n,1)),r.setAttribute("position",new sn(i,3)),super(r,new ca({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&bh.setFromObject(this.object),bh.isEmpty())return;const e=bh.min,n=bh.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t){return ya.prototype.copy.call(this,t),this.object=t.object,this}}const Sh=new Lt;let Th,Eh;class Ah extends ya{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new En;n.setAttribute("position",new mn(e,3)),n.setAttribute("color",new mn([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new ca({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Lh=new Float32Array(1),Rh=new Int32Array(Lh.buffer);const Ch=Math.pow(2,8),Ph=[.125,.215,.35,.446,.526,.582],Dh=5+Ph.length,Ih=20,Nh={[X]:0,[Y]:1,[J]:2,[Q]:3,[K]:4,[$]:5,[Z]:6},Bh=new en({side:1,depthWrite:!1,depthTest:!1}),zh=new Wn(new qn,Bh),Fh=new Jl,{_lodPlanes:Oh,_sizeLods:Hh,_sigmas:Gh}=Yh(),Uh=new tn;let kh=null;const Vh=(1+Math.sqrt(5))/2,Wh=1/Vh,jh=[new Lt(1,1,1),new Lt(-1,1,1),new Lt(1,1,-1),new Lt(-1,1,-1),new Lt(0,Vh,Wh),new Lt(0,Vh,-Wh),new Lt(Wh,0,Vh),new Lt(-Wh,0,Vh),new Lt(Vh,Wh,0),new Lt(-Vh,Wh,0)];function qh(t){const e=Math.max(t.r,t.g,t.b),n=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);t.multiplyScalar(Math.pow(2,-n));return(n+128)/255}function Xh(t){return void 0!==t&&t.type===x&&(t.encoding===X||t.encoding===Y||t.encoding===Z)}function Yh(){const t=[],e=[],n=[];let i=8;for(let r=0;r<Dh;r++){const s=Math.pow(2,i);e.push(s);let a=1/s;r>4?a=Ph[r-8+4-1]:0==r&&(a=0),n.push(a);const o=1/(s-1),l=-o/2,c=1+o/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,p=3,m=2,f=1,g=new Float32Array(p*d*u),v=new Float32Array(m*d*u),y=new Float32Array(f*d*u);for(let t=0;t<u;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];g.set(i,p*d*t),v.set(h,m*d*t);const r=[t,t,t,t,t,t];y.set(r,f*d*t)}const x=new En;x.setAttribute("position",new sn(g,p)),x.setAttribute("uv",new sn(v,m)),x.setAttribute("faceIndex",new sn(y,f)),t.push(x),i>4&&i--}return{_lodPlanes:t,_sizeLods:e,_sigmas:n}}function Zh(t){const e=new Tt(3*Ch,3*Ch,t);return e.texture.mapping=l,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Jh(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Qh(){const t=new vt(1,1);return new Io({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:t},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform vec2 texelSize;\n\n\t\t\t${tu()}\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tvec2 f = fract( uv / texelSize - 0.5 );\n\t\t\t\tuv -= f * texelSize;\n\t\t\t\tvec3 tl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.x += texelSize.x;\n\t\t\t\tvec3 tr = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.y += texelSize.y;\n\t\t\t\tvec3 br = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.x -= texelSize.x;\n\t\t\t\tvec3 bl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\n\t\t\t\tvec3 tm = mix( tl, tr, f.x );\n\t\t\t\tvec3 bm = mix( bl, br, f.x );\n\t\t\t\tgl_FragColor.rgb = mix( tm, bm, f.y );\n\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}function Kh(){return new Io({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\t${tu()}\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}function $h(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute vec3 position;\n\t\tattribute vec2 uv;\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function tu(){return"\n\n\t\tuniform int inputEncoding;\n\t\tuniform int outputEncoding;\n\n\t\t#include <encodings_pars_fragment>\n\n\t\tvec4 inputTexelToLinear( vec4 value ) {\n\n\t\t\tif ( inputEncoding == 0 ) {\n\n\t\t\t\treturn value;\n\n\t\t\t} else if ( inputEncoding == 1 ) {\n\n\t\t\t\treturn sRGBToLinear( value );\n\n\t\t\t} else if ( inputEncoding == 2 ) {\n\n\t\t\t\treturn RGBEToLinear( value );\n\n\t\t\t} else if ( inputEncoding == 3 ) {\n\n\t\t\t\treturn RGBMToLinear( value, 7.0 );\n\n\t\t\t} else if ( inputEncoding == 4 ) {\n\n\t\t\t\treturn RGBMToLinear( value, 16.0 );\n\n\t\t\t} else if ( inputEncoding == 5 ) {\n\n\t\t\t\treturn RGBDToLinear( value, 256.0 );\n\n\t\t\t} else {\n\n\t\t\t\treturn GammaToLinear( value, 2.2 );\n\n\t\t\t}\n\n\t\t}\n\n\t\tvec4 linearToOutputTexel( vec4 value ) {\n\n\t\t\tif ( outputEncoding == 0 ) {\n\n\t\t\t\treturn value;\n\n\t\t\t} else if ( outputEncoding == 1 ) {\n\n\t\t\t\treturn LinearTosRGB( value );\n\n\t\t\t} else if ( outputEncoding == 2 ) {\n\n\t\t\t\treturn LinearToRGBE( value );\n\n\t\t\t} else if ( outputEncoding == 3 ) {\n\n\t\t\t\treturn LinearToRGBM( value, 7.0 );\n\n\t\t\t} else if ( outputEncoding == 4 ) {\n\n\t\t\t\treturn LinearToRGBM( value, 16.0 );\n\n\t\t\t} else if ( outputEncoding == 5 ) {\n\n\t\t\t\treturn LinearToRGBD( value, 256.0 );\n\n\t\t\t} else {\n\n\t\t\t\treturn LinearToGamma( value, 2.2 );\n\n\t\t\t}\n\n\t\t}\n\n\t\tvec4 envMapTexelToLinear( vec4 color ) {\n\n\t\t\treturn inputTexelToLinear( color );\n\n\t\t}\n\t"}ml.create=function(t,e){return console.log("THREE.Curve.create() has been deprecated"),t.prototype=Object.create(ml.prototype),t.prototype.constructor=t,t.prototype.getPoint=e,t},Bl.prototype.fromPoints=function(t){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(t)},fh.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")},hh.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")},ol.prototype.extractUrlBase=function(t){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),rc.extractUrlBase(t)},ol.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}},eh.prototype.center=function(t){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(t)},eh.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()},eh.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},eh.prototype.size=function(t){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(t)},Pt.prototype.center=function(t){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(t)},Pt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()},Pt.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},Pt.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)},Pt.prototype.size=function(t){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(t)},Jt.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()},ai.prototype.setFromMatrix=function(t){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(t)},rh.prototype.center=function(t){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(t)},yt.prototype.flattenToArrayOffset=function(t,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},yt.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)},yt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")},yt.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)},yt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")},yt.prototype.getInverse=function(t){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()},se.prototype.extractPosition=function(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)},se.prototype.flattenToArrayOffset=function(t,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},se.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),(new Lt).setFromMatrixColumn(this,3)},se.prototype.setRotationFromQuaternion=function(t){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(t)},se.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")},se.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.multiplyVector4=function(t){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")},se.prototype.rotateAxis=function(t){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),t.transformDirection(this)},se.prototype.crossVector=function(t){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")},se.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")},se.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")},se.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")},se.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")},se.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")},se.prototype.makeFrustum=function(t,e,n,i,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(t,e,i,n,r,s)},se.prototype.getInverse=function(t){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()},Ne.prototype.isIntersectionLine=function(t){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(t)},At.prototype.multiplyVector3=function(t){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),t.applyQuaternion(this)},At.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()},re.prototype.isIntersectionBox=function(t){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},re.prototype.isIntersectionPlane=function(t){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(t)},re.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)},je.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()},je.prototype.barycoordFromPoint=function(t,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(t,e)},je.prototype.midpoint=function(t){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(t)},je.prototypenormal=function(t){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(t)},je.prototype.plane=function(t){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(t)},je.barycoordFromPoint=function(t,e,n,i,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),je.getBarycoord(t,e,n,i,r)},je.normal=function(t,e,n,i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),je.getNormal(t,e,n,i)},zl.prototype.extractAllPoints=function(t){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(t)},zl.prototype.extrude=function(t){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new go(this,t)},zl.prototype.makeGeometry=function(t){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Mo(this,t)},vt.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},vt.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},vt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},Lt.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")},Lt.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")},Lt.prototype.getPositionFromMatrix=function(t){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(t)},Lt.prototype.getScaleFromMatrix=function(t){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(t)},Lt.prototype.getColumnFromMatrix=function(t,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,t)},Lt.prototype.applyProjection=function(t){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(t)},Lt.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},Lt.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},Lt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},St.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},St.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},Ce.prototype.getChildByName=function(t){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(t)},Ce.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")},Ce.prototype.translate=function(t,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,t)},Ce.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")},Ce.prototype.applyMatrix=function(t){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)},Object.defineProperties(Ce.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(t){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=t}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}}),Wn.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")},Object.defineProperties(Wn.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),0},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}}),$s.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")},Kn.prototype.setLens=function(t,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),void 0!==e&&(this.filmGauge=e),this.setFocalLength(t)},Object.defineProperties(Fl.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(t){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=t}},shadowCameraLeft:{set:function(t){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=t}},shadowCameraRight:{set:function(t){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=t}},shadowCameraTop:{set:function(t){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=t}},shadowCameraBottom:{set:function(t){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=t}},shadowCameraNear:{set:function(t){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=t}},shadowCameraFar:{set:function(t){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=t}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(t){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=t}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(t){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=t}},shadowMapHeight:{set:function(t){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=t}}}),Object.defineProperties(sn.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===nt},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(nt)}}}),sn.prototype.setDynamic=function(t){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(!0===t?nt:et),this},sn.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},sn.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")},En.prototype.addIndex=function(t){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(t)},En.prototype.addAttribute=function(t,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),e&&e.isBufferAttribute||e&&e.isInterleavedBufferAttribute?"index"===t?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(t,e):(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(t,new sn(arguments[1],arguments[2])))},En.prototype.addDrawCall=function(t,e,n){void 0!==n&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(t,e)},En.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()},En.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")},En.prototype.removeAttribute=function(t){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(t)},En.prototype.applyMatrix=function(t){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)},Object.defineProperties(En.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}}),Es.prototype.setDynamic=function(t){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(!0===t?nt:et),this},Es.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")},go.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")},go.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")},go.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")},Ts.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")},Zc.prototype.onUpdate=function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this},Object.defineProperties(Xe.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new tn}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(t){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===t}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(t){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=t}}}),Object.defineProperties(Jn.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(t){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=t}}}),ws.prototype.clearTarget=function(t,e,n,i){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(t),this.clear(e,n,i)},ws.prototype.animate=function(t){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(t)},ws.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()},ws.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()},ws.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision},ws.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()},ws.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")},ws.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")},ws.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")},ws.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")},ws.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")},ws.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")},ws.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures},ws.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")},ws.prototype.enableScissorTest=function(t){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(t)},ws.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")},ws.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")},ws.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")},ws.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")},ws.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")},ws.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")},ws.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")},ws.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")},ws.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")},ws.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()},Object.defineProperties(ws.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=t}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=t}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(t){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=!0===t?Y:X}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}}),Object.defineProperties(us.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}}),Object.defineProperties(Tt.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=t}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=t}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=t}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=t}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(t){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=t}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(t){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=t}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(t){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=t}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(t){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=t}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(t){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=t}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(t){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=t}}}),Lc.prototype.load=function(t){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return(new vc).load(t,(function(t){e.setBuffer(t)})),this},Ic.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()},ti.prototype.updateCubeMap=function(t,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(t,e)},ti.prototype.clear=function(t,e,n,i){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(t,e,n,i)},_t.crossOrigin=void 0,_t.loadTexture=function(t,e,n,i){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new pl;r.setCrossOrigin(this.crossOrigin);const s=r.load(t,n,void 0,i);return e&&(s.mapping=e),s},_t.loadTextureCube=function(t,e,n,i){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new ul;r.setCrossOrigin(this.crossOrigin);const s=r.load(t,n,void 0,i);return e&&(s.mapping=e),s},_t.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")},_t.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};const eu={createMultiMaterialObject:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")},detach:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")},attach:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")}};"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=4,t.AddEquation=n,t.AddOperation=2,t.AdditiveAnimationBlendMode=q,t.AdditiveBlending=2,t.AlphaFormat=1021,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=$l,t.AmbientLightProbe=xc,t.AnimationClip=nl,t.AnimationLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=nl.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=Yc,t.AnimationObjectGroup=qc,t.AnimationUtils=Vo,t.ArcCurve=gl,t.ArrayCamera=fs,t.ArrowHelper=class extends Ce{constructor(t=new Lt(0,0,1),e=new Lt(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===Th&&(Th=new En,Th.setAttribute("position",new mn([0,0,0,0,1,0],3)),Eh=new Da(0,.5,1,5,1),Eh.translate(0,-.5,0)),this.position.copy(e),this.line=new fa(Th,new ca({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Wn(Eh,new en({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Sh.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Sh,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}},t.Audio=Lc,t.AudioAnalyser=Ic,t.AudioContext=gc,t.AudioListener=class extends Ce{constructor(){super(),this.type="AudioListener",this.context=gc.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new bc}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Sc,Tc,Ec),Ac.set(0,0,-1).applyQuaternion(Tc),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Sc.x,t),e.positionY.linearRampToValueAtTime(Sc.y,t),e.positionZ.linearRampToValueAtTime(Sc.z,t),e.forwardX.linearRampToValueAtTime(Ac.x,t),e.forwardY.linearRampToValueAtTime(Ac.y,t),e.forwardZ.linearRampToValueAtTime(Ac.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(Sc.x,Sc.y,Sc.z),e.setOrientation(Ac.x,Ac.y,Ac.z,n.x,n.y,n.z)}},t.AudioLoader=vc,t.AxesHelper=Ah,t.AxisHelper=function(t){return console.warn("THREE.AxisHelper has been renamed to THREE.AxesHelper."),new Ah(t)},t.BackSide=1,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BinaryTextureLoader=function(t){return console.warn("THREE.BinaryTextureLoader has been renamed to THREE.DataTextureLoader."),new dl(t)},t.Bone=ta,t.BooleanKeyframeTrack=Zo,t.BoundingBoxHelper=function(t,e){return console.warn("THREE.BoundingBoxHelper has been deprecated. Creating a THREE.BoxHelper instead."),new Mh(t,e)},t.Box2=eh,t.Box3=Pt,t.Box3Helper=class extends ya{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new En;i.setIndex(new sn(n,1)),i.setAttribute("position",new mn([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new ca({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}},t.BoxBufferGeometry=qn,t.BoxGeometry=qn,t.BoxHelper=Mh,t.BufferAttribute=sn,t.BufferGeometry=En,t.BufferGeometryLoader=oc,t.ByteType=1010,t.Cache=rl,t.Camera=Qn,t.CameraHelper=class extends ya{constructor(t){const e=new En,n=new ca({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={},a=new tn(16755200),o=new tn(16711680),l=new tn(43775),c=new tn(16777215),h=new tn(3355443);function u(t,e,n){d(t,n),d(e,n)}function d(t,e){i.push(0,0,0),r.push(e.r,e.g,e.b),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}u("n1","n2",a),u("n2","n4",a),u("n4","n3",a),u("n3","n1",a),u("f1","f2",a),u("f2","f4",a),u("f4","f3",a),u("f3","f1",a),u("n1","f1",a),u("n2","f2",a),u("n3","f3",a),u("n4","f4",a),u("p","n1",o),u("p","n2",o),u("p","n3",o),u("p","n4",o),u("u1","u2",l),u("u2","u3",l),u("u3","u1",l),u("c","t",c),u("p","c",h),u("cn1","cn2",h),u("cn3","cn4",h),u("cf1","cf2",h),u("cf3","cf4",h),e.setAttribute("position",new mn(i,3)),e.setAttribute("color",new mn(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update()}update(){const t=this.geometry,e=this.pointMap;_h.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),wh("c",e,t,_h,0,0,-1),wh("t",e,t,_h,0,0,1),wh("n1",e,t,_h,-1,-1,-1),wh("n2",e,t,_h,1,-1,-1),wh("n3",e,t,_h,-1,1,-1),wh("n4",e,t,_h,1,1,-1),wh("f1",e,t,_h,-1,-1,1),wh("f2",e,t,_h,1,-1,1),wh("f3",e,t,_h,-1,1,1),wh("f4",e,t,_h,1,1,1),wh("u1",e,t,_h,.7,1.1,-1),wh("u2",e,t,_h,-.7,1.1,-1),wh("u3",e,t,_h,0,2,-1),wh("cf1",e,t,_h,-1,0,1),wh("cf2",e,t,_h,1,0,1),wh("cf3",e,t,_h,0,-1,1),wh("cf4",e,t,_h,0,1,1),wh("cn1",e,t,_h,-1,0,-1),wh("cn2",e,t,_h,1,0,-1),wh("cn3",e,t,_h,0,-1,-1),wh("cn4",e,t,_h,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasRenderer=function(){console.error("THREE.CanvasRenderer has been removed")},t.CanvasTexture=Ra,t.CatmullRomCurve3=bl,t.CineonToneMapping=3,t.CircleBufferGeometry=Pa,t.CircleGeometry=Pa,t.ClampToEdgeWrapping=u,t.Clock=bc,t.Color=tn,t.ColorKeyframeTrack=Jo,t.CompressedTexture=La,t.CompressedTextureLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new La,o=new cl(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=g),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=g),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeBufferGeometry=Ia,t.ConeGeometry=Ia,t.CubeCamera=ti,t.CubeReflectionMapping=r,t.CubeRefractionMapping=s,t.CubeTexture=ei,t.CubeTextureLoader=ul,t.CubeUVReflectionMapping=l,t.CubeUVRefractionMapping=c,t.CubicBezierCurve=El,t.CubicBezierCurve3=Al,t.CubicInterpolant=jo,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=ml,t.CurvePath=Nl,t.CustomBlending=5,t.CustomToneMapping=5,t.CylinderBufferGeometry=Da,t.CylinderGeometry=Da,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.DataTexture=ii,t.DataTexture2DArray=Ai,t.DataTexture3D=Li,t.DataTextureLoader=dl,t.DataUtils=class{static toHalfFloat(t){Lh[0]=t;const e=Rh[0];let n=e>>16&32768,i=e>>12&2047;const r=e>>23&255;return r<103?n:r>142?(n|=31744,n|=(255==r?0:1)&&8388607&e,n):r<113?(i|=2048,n|=(i>>114-r)+(i>>113-r&1),n):(n|=r-112<<10|i>>1,n+=1&i,n)}},t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=al,t.DepthFormat=A,t.DepthStencilFormat=L,t.DepthTexture=Ca,t.DirectionalLight=Kl,t.DirectionalLightHelper=class extends Ce{constructor(t,e,n){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,void 0===e&&(e=1);let i=new En;i.setAttribute("position",new mn([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new ca({fog:!1,toneMapped:!1});this.lightPlane=new fa(i,r),this.add(this.lightPlane),i=new En,i.setAttribute("position",new mn([0,0,0,0,0,1],3)),this.targetLine=new fa(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){gh.setFromMatrixPosition(this.light.matrixWorld),vh.setFromMatrixPosition(this.light.target.matrixWorld),yh.subVectors(vh,gh),this.lightPlane.lookAt(vh),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(vh),this.targetLine.scale.z=yh.length()}},t.DiscreteInterpolant=Xo,t.DodecahedronBufferGeometry=Ba,t.DodecahedronGeometry=Ba,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicBufferAttribute=function(t,e){return console.warn("THREE.DynamicBufferAttribute has been removed. Use new THREE.BufferAttribute().setUsage( THREE.DynamicDrawUsage ) instead."),new sn(t,e).setUsage(nt)},t.DynamicCopyUsage=35050,t.DynamicDrawUsage=nt,t.DynamicReadUsage=35049,t.EdgesGeometry=Ga,t.EdgesHelper=function(t,e){return console.warn("THREE.EdgesHelper has been removed. Use THREE.EdgesGeometry instead."),new ya(new Ga(t.geometry),new ca({color:void 0!==e?e:16777215}))},t.EllipseCurve=fl,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=a,t.EquirectangularRefractionMapping=o,t.Euler=fe,t.EventDispatcher=rt,t.ExtrudeBufferGeometry=go,t.ExtrudeGeometry=go,t.FaceColors=1,t.FileLoader=cl,t.FlatShading=1,t.Float16BufferAttribute=pn,t.Float32Attribute=function(t,e){return console.warn("THREE.Float32Attribute has been removed. Use new THREE.Float32BufferAttribute() instead."),new mn(t,e)},t.Float32BufferAttribute=mn,t.Float64Attribute=function(t,e){return console.warn("THREE.Float64Attribute has been removed. Use new THREE.Float64BufferAttribute() instead."),new fn(t,e)},t.Float64BufferAttribute=fn,t.FloatType=b,t.Fog=Ss,t.FogExp2=Ms,t.Font=pc,t.FontLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(t){let n;try{n=JSON.parse(t)}catch(e){console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),n=JSON.parse(t.substring(65,t.length-2))}const i=r.parse(n);e&&e(i)}),n,i)}parse(t){return new pc(t)}},t.FrontSide=0,t.Frustum=ai,t.GLBufferAttribute=Qc,t.GLSL1="100",t.GLSL3=it,t.GammaEncoding=Z,t.GreaterDepth=6,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=fh,t.Group=gs,t.HalfFloatType=M,t.HemisphereLight=Ol,t.HemisphereLightHelper=class extends Ce{constructor(t,e,n){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n;const i=new _o(e);i.rotateY(.5*Math.PI),this.material=new en({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new sn(s,3)),this.add(new Wn(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");ph.copy(this.light.color),mh.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?ph:mh;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}t.lookAt(dh.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.HemisphereLightProbe=yc,t.IcosahedronBufferGeometry=yo,t.IcosahedronGeometry=yo,t.ImageBitmapLoader=uc,t.ImageLoader=hl,t.ImageUtils=_t,t.ImmediateRenderObject=sh,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ac,t.InstancedBufferGeometry=sc,t.InstancedInterleavedBuffer=Jc,t.InstancedMesh=la,t.Int16Attribute=function(t,e){return console.warn("THREE.Int16Attribute has been removed. Use new THREE.Int16BufferAttribute() instead."),new cn(t,e)},t.Int16BufferAttribute=cn,t.Int32Attribute=function(t,e){return console.warn("THREE.Int32Attribute has been removed. Use new THREE.Int32BufferAttribute() instead."),new un(t,e)},t.Int32BufferAttribute=un,t.Int8Attribute=function(t,e){return console.warn("THREE.Int8Attribute has been removed. Use new THREE.Int8BufferAttribute() instead."),new an(t,e)},t.Int8BufferAttribute=an,t.IntType=1013,t.InterleavedBuffer=Es,t.InterleavedBufferAttribute=Ls,t.Interpolant=Wo,t.InterpolateDiscrete=H,t.InterpolateLinear=G,t.InterpolateSmooth=U,t.InvertStencilOp=5386,t.JSONLoader=function(){console.error("THREE.JSONLoader has been removed.")},t.KeepStencilOp=tt,t.KeyframeTrack=Yo,t.LOD=Xs,t.LatheBufferGeometry=xo,t.LatheGeometry=xo,t.Layers=ge,t.LensFlare=function(){console.error("THREE.LensFlare has been moved to /examples/jsm/objects/Lensflare.js")},t.LessDepth=2,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Fl,t.LightProbe=nc,t.Line=fa,t.Line3=rh,t.LineBasicMaterial=ca,t.LineCurve=Ll,t.LineCurve3=Rl,t.LineDashedMaterial=Uo,t.LineLoop=xa,t.LinePieces=1,t.LineSegments=ya,t.LineStrip=0,t.LinearEncoding=X,t.LinearFilter=g,t.LinearInterpolant=qo,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=y,t.LinearMipmapNearestFilter=v,t.LinearToneMapping=1,t.Loader=ol,t.LoaderUtils=rc,t.LoadingManager=sl,t.LogLuvEncoding=3003,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=Xe,t.MaterialLoader=ic,t.Math=gt,t.MathUtils=gt,t.Matrix3=yt,t.Matrix4=se,t.MaxEquation=104,t.Mesh=Wn,t.MeshBasicMaterial=en,t.MeshDepthMaterial=cs,t.MeshDistanceMaterial=hs,t.MeshFaceMaterial=function(t){return console.warn("THREE.MeshFaceMaterial has been removed. Use an Array instead."),t},t.MeshLambertMaterial=Ho,t.MeshMatcapMaterial=Go,t.MeshNormalMaterial=Oo,t.MeshPhongMaterial=zo,t.MeshPhysicalMaterial=Bo,t.MeshStandardMaterial=No,t.MeshToonMaterial=Fo,t.MinEquation=103,t.MirroredRepeatWrapping=d,t.MixOperation=1,t.MultiMaterial=function(t=[]){return console.warn("THREE.MultiMaterial has been removed. Use an Array instead."),t.isMultiMaterial=!0,t.materials=t,t.clone=function(){return t.slice()},t},t.MultiplyBlending=4,t.MultiplyOperation=0,t.NearestFilter=p,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=f,t.NearestMipmapNearestFilter=m,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColors=0,t.NoToneMapping=0,t.NormalAnimationBlendMode=j,t.NormalBlending=1,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=Qo,t.Object3D=Ce,t.ObjectLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?rc.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new cl(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;void 0!==a&&void 0!==a.type&&"geometry"!==a.type.toLowerCase()?r.parse(s,e):console.error("THREE.ObjectLoader: Can't load "+t)}),n,i)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e]instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new zl).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new ia).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};let i;if(void 0!==t){const r=new oc;for(let s=0,a=t.length;s<a;s++){let a;const o=t[s];switch(o.type){case"PlaneGeometry":case"PlaneBufferGeometry":a=new Po[o.type](o.width,o.height,o.widthSegments,o.heightSegments);break;case"BoxGeometry":case"BoxBufferGeometry":a=new Po[o.type](o.width,o.height,o.depth,o.widthSegments,o.heightSegments,o.depthSegments);break;case"CircleGeometry":case"CircleBufferGeometry":a=new Po[o.type](o.radius,o.segments,o.thetaStart,o.thetaLength);break;case"CylinderGeometry":case"CylinderBufferGeometry":a=new Po[o.type](o.radiusTop,o.radiusBottom,o.height,o.radialSegments,o.heightSegments,o.openEnded,o.thetaStart,o.thetaLength);break;case"ConeGeometry":case"ConeBufferGeometry":a=new Po[o.type](o.radius,o.height,o.radialSegments,o.heightSegments,o.openEnded,o.thetaStart,o.thetaLength);break;case"SphereGeometry":case"SphereBufferGeometry":a=new Po[o.type](o.radius,o.widthSegments,o.heightSegments,o.phiStart,o.phiLength,o.thetaStart,o.thetaLength);break;case"DodecahedronGeometry":case"DodecahedronBufferGeometry":case"IcosahedronGeometry":case"IcosahedronBufferGeometry":case"OctahedronGeometry":case"OctahedronBufferGeometry":case"TetrahedronGeometry":case"TetrahedronBufferGeometry":a=new Po[o.type](o.radius,o.detail);break;case"RingGeometry":case"RingBufferGeometry":a=new Po[o.type](o.innerRadius,o.outerRadius,o.thetaSegments,o.phiSegments,o.thetaStart,o.thetaLength);break;case"TorusGeometry":case"TorusBufferGeometry":a=new Po[o.type](o.radius,o.tube,o.radialSegments,o.tubularSegments,o.arc);break;case"TorusKnotGeometry":case"TorusKnotBufferGeometry":a=new Po[o.type](o.radius,o.tube,o.tubularSegments,o.radialSegments,o.p,o.q);break;case"TubeGeometry":case"TubeBufferGeometry":a=new Po[o.type]((new Il[o.path.type]).fromJSON(o.path),o.tubularSegments,o.radius,o.radialSegments,o.closed);break;case"LatheGeometry":case"LatheBufferGeometry":a=new Po[o.type](o.points,o.segments,o.phiStart,o.phiLength);break;case"PolyhedronGeometry":case"PolyhedronBufferGeometry":a=new Po[o.type](o.vertices,o.indices,o.radius,o.details);break;case"ShapeGeometry":case"ShapeBufferGeometry":i=[];for(let t=0,n=o.shapes.length;t<n;t++){const n=e[o.shapes[t]];i.push(n)}a=new Po[o.type](i,o.curveSegments);break;case"ExtrudeGeometry":case"ExtrudeBufferGeometry":i=[];for(let t=0,n=o.shapes.length;t<n;t++){const n=e[o.shapes[t]];i.push(n)}const t=o.options.extrudePath;void 0!==t&&(o.options.extrudePath=(new Il[t.type]).fromJSON(t)),a=new Po[o.type](i,o.options);break;case"BufferGeometry":case"InstancedBufferGeometry":a=r.parse(o);break;case"Geometry":console.error('THREE.ObjectLoader: Loading "Geometry" is not supported anymore.');break;default:console.warn('THREE.ObjectLoader: Unsupported geometry type "'+o.type+'"');continue}a.uuid=o.uuid,void 0!==o.name&&(a.name=o.name),!0===a.isBufferGeometry&&void 0!==o.userData&&(a.userData=o.userData),n[o.uuid]=a}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new ic;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];if("MultiMaterial"===s.type){const t=[];for(let e=0;e<s.materials.length;e++){const i=s.materials[e];void 0===n[i.uuid]&&(n[i.uuid]=r.parse(i)),t.push(n[i.uuid])}i[s.uuid]=t}else void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=nl.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:yn(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new sl(e);r=new hl(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){i[n.uuid]=[];for(let t=0,e=r.length;t<e;t++){const e=s(r[t]);null!==e&&(e instanceof HTMLImageElement?i[n.uuid].push(e):i[n.uuid].push(new ii(e.data,e.width,e.height)))}}else{const t=s(n.url);null!==t&&(i[n.uuid]=t)}}}return i}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];let a;void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const o=e[s.image];Array.isArray(o)?(a=new ei(o),6===o.length&&(a.needsUpdate=!0)):(a=o&&o.data?new ii(o.data,o.width,o.height):new bt(o),o&&(a.needsUpdate=!0)),a.uuid=s.uuid,void 0!==s.name&&(a.name=s.name),void 0!==s.mapping&&(a.mapping=n(s.mapping,lc)),void 0!==s.offset&&a.offset.fromArray(s.offset),void 0!==s.repeat&&a.repeat.fromArray(s.repeat),void 0!==s.center&&a.center.fromArray(s.center),void 0!==s.rotation&&(a.rotation=s.rotation),void 0!==s.wrap&&(a.wrapS=n(s.wrap[0],cc),a.wrapT=n(s.wrap[1],cc)),void 0!==s.format&&(a.format=s.format),void 0!==s.type&&(a.type=s.type),void 0!==s.encoding&&(a.encoding=s.encoding),void 0!==s.minFilter&&(a.minFilter=n(s.minFilter,hc)),void 0!==s.magFilter&&(a.magFilter=n(s.magFilter,hc)),void 0!==s.anisotropy&&(a.anisotropy=s.anisotropy),void 0!==s.flipY&&(a.flipY=s.flipY),void 0!==s.premultiplyAlpha&&(a.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(a.unpackAlignment=s.unpackAlignment),i[s.uuid]=a}return i}parseObject(t,e,n,i){let r,s,a;function o(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function l(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}switch(t.type){case"Scene":r=new Ts,void 0!==t.background&&Number.isInteger(t.background)&&(r.background=new tn(t.background)),void 0!==t.fog&&("Fog"===t.fog.type?r.fog=new Ss(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(r.fog=new Ms(t.fog.color,t.fog.density)));break;case"PerspectiveCamera":r=new Kn(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(r.focus=t.focus),void 0!==t.zoom&&(r.zoom=t.zoom),void 0!==t.filmGauge&&(r.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(r.filmOffset=t.filmOffset),void 0!==t.view&&(r.view=Object.assign({},t.view));break;case"OrthographicCamera":r=new Jl(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(r.zoom=t.zoom),void 0!==t.view&&(r.view=Object.assign({},t.view));break;case"AmbientLight":r=new $l(t.color,t.intensity);break;case"DirectionalLight":r=new Kl(t.color,t.intensity);break;case"PointLight":r=new Zl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":r=new tc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":r=new Wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":r=new Ol(t.color,t.groundColor,t.intensity);break;case"LightProbe":r=(new nc).fromJSON(t);break;case"SkinnedMesh":s=o(t.geometry),a=l(t.material),r=new $s(s,a),void 0!==t.bindMode&&(r.bindMode=t.bindMode),void 0!==t.bindMatrix&&r.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(r.skeleton=t.skeleton);break;case"Mesh":s=o(t.geometry),a=l(t.material),r=new Wn(s,a);break;case"InstancedMesh":s=o(t.geometry),a=l(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;r=new la(s,a,e),r.instanceMatrix=new sn(new Float32Array(n.array),16),void 0!==i&&(r.instanceColor=new sn(new Float32Array(i.array),i.itemSize));break;case"LOD":r=new Xs;break;case"Line":r=new fa(o(t.geometry),l(t.material));break;case"LineLoop":r=new xa(o(t.geometry),l(t.material));break;case"LineSegments":r=new ya(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":r=new Ta(o(t.geometry),l(t.material));break;case"Sprite":r=new Vs(l(t.material));break;case"Group":r=new gs;break;case"Bone":r=new ta;break;default:r=new Ce}if(r.uuid=t.uuid,void 0!==t.name&&(r.name=t.name),void 0!==t.matrix?(r.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(r.matrixAutoUpdate=t.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(void 0!==t.position&&r.position.fromArray(t.position),void 0!==t.rotation&&r.rotation.fromArray(t.rotation),void 0!==t.quaternion&&r.quaternion.fromArray(t.quaternion),void 0!==t.scale&&r.scale.fromArray(t.scale)),void 0!==t.castShadow&&(r.castShadow=t.castShadow),void 0!==t.receiveShadow&&(r.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(r.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(r.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(r.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&r.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(r.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(r.visible=t.visible),void 0!==t.frustumCulled&&(r.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(r.renderOrder=t.renderOrder),void 0!==t.userData&&(r.userData=t.userData),void 0!==t.layers&&(r.layers.mask=t.layers),void 0!==t.children){const s=t.children;for(let t=0;t<s.length;t++)r.add(this.parseObject(s[t],e,n,i))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];r.animations.push(i[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(r.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=r.getObjectByProperty("uuid",n.object);void 0!==i&&r.addLevel(i,n.distance)}}return r}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}setTexturePath(t){return console.warn("THREE.ObjectLoader: .setTexturePath() has been renamed to .setResourcePath()."),this.setResourcePath(t)}},t.ObjectSpaceNormalMap=1,t.OctahedronBufferGeometry=_o,t.OctahedronGeometry=_o,t.OneFactor=201,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=205,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Jl,t.PCFShadowMap=1,t.PCFSoftShadowMap=2,t.PMREMGenerator=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._blurMaterial=function(t){const e=new Float32Array(t),n=new Lt(0,1,0);return new Io({name:"SphericalGaussianBlur",defines:{n:t},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t${tu()}\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}(Ih),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){kh=this._renderer.getRenderTarget();const r=this._allocateTargets();return this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t){return this._fromTexture(t)}fromCubemap(t){return this._fromTexture(t)}compileCubemapShader(){null===this._cubemapShader&&(this._cubemapShader=Kh(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){null===this._equirectShader&&(this._equirectShader=Qh(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),null!==this._cubemapShader&&this._cubemapShader.dispose(),null!==this._equirectShader&&this._equirectShader.dispose();for(let t=0;t<Oh.length;t++)Oh[t].dispose()}_cleanup(t){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(kh),t.scissorTest=!1,Jh(t,0,0,t.width,t.height)}_fromTexture(t){kh=this._renderer.getRenderTarget();const e=this._allocateTargets(t);return this._textureToCubeUV(t,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(t){const e={magFilter:p,minFilter:p,generateMipmaps:!1,type:x,format:1023,encoding:Xh(t)?t.encoding:J,depthBuffer:!1},n=Zh(e);return n.depthBuffer=!t,this._pingPongRenderTarget=Zh(e),n}_compileMaterial(t){const e=new Wn(Oh[0],t);this._renderer.compile(e,Fh)}_sceneToCubeUV(t,e,n,i){const r=new Kn(90,1,e,n),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,c=o.outputEncoding,h=o.toneMapping;o.getClearColor(Uh),o.toneMapping=0,o.outputEncoding=X,o.autoClear=!1;let u=!1;const d=t.background;if(d){if(d.isColor){Bh.color.copy(d).convertSRGBToLinear(),t.background=null;const e=qh(Bh.color);Bh.opacity=e,u=!0}}else{Bh.color.copy(Uh).convertSRGBToLinear();const t=qh(Bh.color);Bh.opacity=t,u=!0}for(let e=0;e<6;e++){const n=e%3;0==n?(r.up.set(0,s[e],0),r.lookAt(a[e],0,0)):1==n?(r.up.set(0,0,s[e]),r.lookAt(0,a[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,a[e])),Jh(i,n*Ch,e>2?Ch:0,Ch,Ch),o.setRenderTarget(i),u&&o.render(zh,r),o.render(t,r)}o.toneMapping=h,o.outputEncoding=c,o.autoClear=l}_textureToCubeUV(t,e){const n=this._renderer;t.isCubeTexture?null==this._cubemapShader&&(this._cubemapShader=Kh()):null==this._equirectShader&&(this._equirectShader=Qh());const i=t.isCubeTexture?this._cubemapShader:this._equirectShader,r=new Wn(Oh[0],i),s=i.uniforms;s.envMap.value=t,t.isCubeTexture||s.texelSize.value.set(1/t.image.width,1/t.image.height),s.inputEncoding.value=Nh[t.encoding],s.outputEncoding.value=Nh[e.texture.encoding],Jh(e,0,0,3*Ch,2*Ch),n.setRenderTarget(e),n.render(r,Fh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<Dh;e++){const n=Math.sqrt(Gh[e]*Gh[e]-Gh[e-1]*Gh[e-1]),i=jh[(e-1)%jh.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Wn(Oh[i],l),h=l.uniforms,u=Hh[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ih;m>Ih&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ih;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0==t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a),h.dTheta.value=d,h.mipInt.value=8-n,h.inputEncoding.value=Nh[t.texture.encoding],h.outputEncoding.value=Nh[t.texture.encoding];const v=Hh[i];Jh(e,3*Math.max(0,Ch-2*v),(0===i?0:2*Ch)+2*v*(i>4?i-8+4:0),3*v,2*v),o.setRenderTarget(e),o.render(c,Fh)}},t.ParametricBufferGeometry=wo,t.ParametricGeometry=wo,t.Particle=function(t){return console.warn("THREE.Particle has been renamed to THREE.Sprite."),new Vs(t)},t.ParticleBasicMaterial=function(t){return console.warn("THREE.ParticleBasicMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.ParticleSystem=function(t,e){return console.warn("THREE.ParticleSystem has been renamed to THREE.Points."),new Ta(t,e)},t.ParticleSystemMaterial=function(t){return console.warn("THREE.ParticleSystemMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.Path=Bl,t.PerspectiveCamera=Kn,t.Plane=Ne,t.PlaneBufferGeometry=ci,t.PlaneGeometry=ci,t.PlaneHelper=class extends fa{constructor(t,e=1,n=16776960){const i=n,r=new En;r.setAttribute("position",new mn([1,-1,1,-1,1,1,-1,-1,1,1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,1,0,0,1,0,0,0],3)),r.computeBoundingSphere(),super(r,new ca({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new En;s.setAttribute("position",new mn([1,1,1,-1,1,1,-1,-1,1,1,1,1,-1,-1,1,1,-1,1],3)),s.computeBoundingSphere(),this.add(new Wn(s,new en({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){let e=-this.plane.constant;Math.abs(e)<1e-8&&(e=1e-8),this.scale.set(.5*this.size,.5*this.size,e),this.children[0].material.side=e<0?1:0,this.lookAt(this.plane.normal),super.updateMatrixWorld(t)}},t.PointCloud=function(t,e){return console.warn("THREE.PointCloud has been renamed to THREE.Points."),new Ta(t,e)},t.PointCloudMaterial=function(t){return console.warn("THREE.PointCloudMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.PointLight=Zl,t.PointLightHelper=class extends Wn{constructor(t,e,n){super(new So(e,4,2),new en({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.light.updateMatrixWorld(),this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Ta,t.PointsMaterial=_a,t.PolarGridHelper=class extends ya{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new tn(r),s=new tn(s);const a=[],o=[];for(let n=0;n<=e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<=n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new En;l.setAttribute("position",new mn(a,3)),l.setAttribute("color",new mn(o,3));super(l,new ca({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}},t.PolyhedronBufferGeometry=Na,t.PolyhedronGeometry=Na,t.PositionalAudio=class extends Lc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Rc,Cc,Pc),Dc.set(0,0,1).applyQuaternion(Cc);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Rc.x,t),e.positionY.linearRampToValueAtTime(Rc.y,t),e.positionZ.linearRampToValueAtTime(Rc.z,t),e.orientationX.linearRampToValueAtTime(Dc.x,t),e.orientationY.linearRampToValueAtTime(Dc.y,t),e.orientationZ.linearRampToValueAtTime(Dc.z,t)}else e.setPosition(Rc.x,Rc.y,Rc.z),e.setOrientation(Dc.x,Dc.y,Dc.z)}},t.PropertyBinding=jc,t.PropertyMixer=Nc,t.QuadraticBezierCurve=Cl,t.QuadraticBezierCurve3=Pl,t.Quaternion=At,t.QuaternionKeyframeTrack=$o,t.QuaternionLinearInterpolant=Ko,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=E,t.RGBAIntegerFormat=1033,t.RGBA_ASTC_10x10_Format=37819,t.RGBA_ASTC_10x5_Format=37816,t.RGBA_ASTC_10x6_Format=37817,t.RGBA_ASTC_10x8_Format=37818,t.RGBA_ASTC_12x10_Format=37820,t.RGBA_ASTC_12x12_Format=37821,t.RGBA_ASTC_4x4_Format=37808,t.RGBA_ASTC_5x4_Format=37809,t.RGBA_ASTC_5x5_Format=37810,t.RGBA_ASTC_6x5_Format=37811,t.RGBA_ASTC_6x6_Format=37812,t.RGBA_ASTC_8x5_Format=37813,t.RGBA_ASTC_8x6_Format=37814,t.RGBA_ASTC_8x8_Format=37815,t.RGBA_BPTC_Format=36492,t.RGBA_ETC2_EAC_Format=O,t.RGBA_PVRTC_2BPPV1_Format=z,t.RGBA_PVRTC_4BPPV1_Format=B,t.RGBA_S3TC_DXT1_Format=C,t.RGBA_S3TC_DXT3_Format=P,t.RGBA_S3TC_DXT5_Format=D,t.RGBDEncoding=$,t.RGBEEncoding=J,t.RGBEFormat=1023,t.RGBFormat=T,t.RGBIntegerFormat=1032,t.RGBM16Encoding=K,t.RGBM7Encoding=Q,t.RGB_ETC1_Format=36196,t.RGB_ETC2_Format=F,t.RGB_PVRTC_2BPPV1_Format=N,t.RGB_PVRTC_4BPPV1_Format=I,t.RGB_S3TC_DXT1_Format=R,t.RGFormat=1030,t.RGIntegerFormat=1031,t.RawShaderMaterial=Io,t.Ray=re,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new re(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ge,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e&&e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e&&e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!1,n=[]){return $c(t,this,n,e),n.sort(Kc),n}intersectObjects(t,e=!1,n=[]){for(let i=0,r=t.length;i<r;i++)$c(t[i],this,n,e);return n.sort(Kc),n}},t.RectAreaLight=tc,t.RedFormat=1028,t.RedIntegerFormat=1029,t.ReinhardToneMapping=2,t.RepeatWrapping=h,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingBufferGeometry=bo,t.RingGeometry=bo,t.SRGB8_ALPHA8_ASTC_10x10_Format=37851,t.SRGB8_ALPHA8_ASTC_10x5_Format=37848,t.SRGB8_ALPHA8_ASTC_10x6_Format=37849,t.SRGB8_ALPHA8_ASTC_10x8_Format=37850,t.SRGB8_ALPHA8_ASTC_12x10_Format=37852,t.SRGB8_ALPHA8_ASTC_12x12_Format=37853,t.SRGB8_ALPHA8_ASTC_4x4_Format=37840,t.SRGB8_ALPHA8_ASTC_5x4_Format=37841,t.SRGB8_ALPHA8_ASTC_5x5_Format=37842,t.SRGB8_ALPHA8_ASTC_6x5_Format=37843,t.SRGB8_ALPHA8_ASTC_6x6_Format=37844,t.SRGB8_ALPHA8_ASTC_8x5_Format=37845,t.SRGB8_ALPHA8_ASTC_8x6_Format=37846,t.SRGB8_ALPHA8_ASTC_8x8_Format=37847,t.Scene=Ts,t.SceneUtils=eu,t.ShaderChunk=hi,t.ShaderLib=di,t.ShaderMaterial=Jn,t.ShadowMaterial=Do,t.Shape=zl,t.ShapeBufferGeometry=Mo,t.ShapeGeometry=Mo,t.ShapePath=dc,t.ShapeUtils=po,t.ShortType=1011,t.Skeleton=ia,t.SkeletonHelper=hh,t.SkinnedMesh=$s,t.SmoothShading=2,t.Sphere=Jt,t.SphereBufferGeometry=So,t.SphereGeometry=So,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ht(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ec,t.SplineCurve=Dl,t.SpotLight=Wl,t.SpotLightHelper=class extends Ce{constructor(t,e){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e;const n=new En,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new mn(i,3));const r=new ca({fog:!1,toneMapped:!1});this.cone=new ya(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateMatrixWorld();const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ah.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ah),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=Vs,t.SpriteMaterial=Rs,t.SrcAlphaFactor=204,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=et,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Kn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Kn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep;const n=t.projectionMatrix.clone(),i=e.eyeSep/2,r=i*e.near/e.focus,s=e.near*Math.tan(ot*e.fov*.5)/e.zoom;let a,o;wc.elements[12]=-i,_c.elements[12]=i,a=-s*e.aspect+r,o=s*e.aspect+r,n.elements[0]=2*e.near/(o-a),n.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(n),a=-s*e.aspect-r,o=s*e.aspect-r,n.elements[0]=2*e.near/(o-a),n.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(n)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(wc),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(_c)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=tl,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronBufferGeometry=To,t.TetrahedronGeometry=To,t.TextBufferGeometry=Eo,t.TextGeometry=Eo,t.Texture=bt,t.TextureLoader=pl,t.TorusBufferGeometry=Ao,t.TorusGeometry=Ao,t.TorusKnotBufferGeometry=Lo,t.TorusKnotGeometry=Lo,t.Triangle=je,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeBufferGeometry=Ro,t.TubeGeometry=Ro,t.UVMapping=i,t.Uint16Attribute=function(t,e){return console.warn("THREE.Uint16Attribute has been removed. Use new THREE.Uint16BufferAttribute() instead."),new hn(t,e)},t.Uint16BufferAttribute=hn,t.Uint32Attribute=function(t,e){return console.warn("THREE.Uint32Attribute has been removed. Use new THREE.Uint32BufferAttribute() instead."),new dn(t,e)},t.Uint32BufferAttribute=dn,t.Uint8Attribute=function(t,e){return console.warn("THREE.Uint8Attribute has been removed. Use new THREE.Uint8BufferAttribute() instead."),new on(t,e)},t.Uint8BufferAttribute=on,t.Uint8ClampedAttribute=function(t,e){return console.warn("THREE.Uint8ClampedAttribute has been removed. Use new THREE.Uint8ClampedBufferAttribute() instead."),new ln(t,e)},t.Uint8ClampedBufferAttribute=ln,t.Uniform=Zc,t.UniformsLib=ui,t.UniformsUtils=Zn,t.UnsignedByteType=x,t.UnsignedInt248Type=S,t.UnsignedIntType=w,t.UnsignedShort4444Type=1017,t.UnsignedShort5551Type=1018,t.UnsignedShort565Type=1019,t.UnsignedShortType=_,t.VSMShadowMap=3,t.Vector2=vt,t.Vector3=Lt,t.Vector4=St,t.VectorKeyframeTrack=el,t.Vertex=function(t,e,n){return console.warn("THREE.Vertex has been removed. Use THREE.Vector3 instead."),new Lt(t,e,n)},t.VertexColors=2,t.VideoTexture=Aa,t.WebGL1Renderer=bs,t.WebGLCubeRenderTarget=ni,t.WebGLMultisampleRenderTarget=Et,t.WebGLRenderTarget=Tt,t.WebGLRenderTargetCube=function(t,e,n){return console.warn("THREE.WebGLRenderTargetCube( width, height, options ) is now WebGLCubeRenderTarget( size, options )."),new ni(t,n)},t.WebGLRenderer=ws,t.WebGLUtils=ms,t.WireframeGeometry=Co,t.WireframeHelper=function(t,e){return console.warn("THREE.WireframeHelper has been removed. Use THREE.WireframeGeometry instead."),new ya(new Co(t.geometry),new ca({color:void 0!==e?e:16777215}))},t.WrapAroundEnding=W,t.XHRLoader=function(t){return console.warn("THREE.XHRLoader has been renamed to THREE.FileLoader."),new cl(t)},t.ZeroCurvatureEnding=k,t.ZeroFactor=200,t.ZeroSlopeEnding=V,t.ZeroStencilOp=0,t.sRGBEncoding=Y,Object.defineProperty(t,"__esModule",{value:!0})}));

;
window.GAME_JOKER={"url":"media/joker-345935149286b9a9.json","preview":"data:image/webp;base64,UklGRtQNAABXRUJQVlA4WAoAAAAwAAAAjwAA3QAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIcgMAAAEnIBBI4WYXERGG7Nq24jh6gALAbQWAywRAVxEAgpt/UoLH8PD0F9H/CaAf/KNEtYULAPQGLO5RyXtW4MU5NI203PLCLJhaVuAcsi6Ol1U40N8BC7aSFHha0rWNzPOCLDr3ob8+Kh1GUO44tmEEpU0pQRfPkOAHT0miwohFVAb3kwRn8N/lOPS+S3Hof5fhygC8S3hg7Eut9lEw/KVWchlTP9UqLmP6p1riiRWjWiBjUT0tY9WoJjms6yflhaCnBKzsZ9iyFPSEjLWPcQ6Lx3HXajDDynJQgyzW94OCAAzKEvQQC4nHkCDCD8kioAdYyDwGBCF+QBaCPgupuitto4g5eizE+p4gBz1ZkOZZCD55SVLkFUnQHAvRnhNkgXMJ09s4GEXYuQ3PwC7sdyG2nDS07LdBfVvCt0E3rm0UcWYbx7fDfzuwnfxtiNvw2zi/Hcd2yq+X+Xbo7eRtBHGqZgEgvgR5qrsbWRnxZhrhpoRU9W5svmknL+DuJamaq+Ahj3LFy/HUTBWh8f/rpbfgib2PC0DZBuI29LUJT0lG7IpE1wbyTs5tGKK8gQIoMRhRvji1WMzj9ABsAACRneMnmMXOayEn5eB8AFAU5hxp3MnJAI4tOACa0hwzwfddm/CUNxAAQJU5+hoXuzzmqrJEus1eJC+BiRwg5rKFjPgeyqS3NS7E0z13EADjyiQ3Q/G0xQ4c8PkQpBkW5vmZJ9lVNFGZRPvI64AbX69XYfnHg9IE02FvXlE7sQwRuQkHw7UMDVJEZJcJN8UJnEj3zPLPV2GcLFWJNOisXKyTiMi+fTxeADwjQJEDcI46Kq6v+la6KAOG5fqocA4GXYg9CVCT8qAE9NjiaVIa5ADFISKymkccU3ODaED3HMN6e6NJhaFrNGp+/hK0ENMo4o5G/uKuDZnGxTBLpQGJcSwVGKoRpEVqOsa5lGv5lmV4YcSIS4URuQVpl4zUOhlJxjUitOJSqXUwnDDDsDLcCGpBhuJkEbYRaURcihonK4k6WK5xrlVqhkUyck3xcs2IIH6qqbVSJXa4ml4rV84OkuNVz//KuVa5HdQbJODuB/mlQiUOgl4pV6B6Us0v5FCnQVDLWMyKapU0Dccq17DQ8qvklupJ8yxE6x3RJSkqjoVow3HbsE9JXnPISTL0l/N4Sor/OAWi445+pFZQOCBsCAAA0DQAnQEqkADeAD55PJdKJKM/oaCYDAPwDwlnGJdeQA0erbCE+0W3DRXAoInr91inJ6Lwgfw2+qJu3sYw4vdJy43TLACVigTJ4dcXe2zb8B6gtaeNb//vCwvcxwS9Hh1LpzRAsdp+76/oEDrDrFwTi4YbwGHKaRNL2z07zsJDpEnlykoS74tHi9+tNxUZUcLhNg53aVmKJ+UNkFSMm7L2sFjYP6bqhC93IMK1OT1A/qHBZDeXBhlqYqafXfi1g2NvlzZgYUVYZ6QJdLH7yiQOJAaLy/+oyzudDChYJLv8bU/IYAieStua70dZ/3uxI/4ABgtxdGrMXvz9T3mlhjJkHE+Y1qp+Z+MB8u4Nqjke4KXUJ0lywrVRkWPRIxWNXLPue4HgbGH4JzDS/uANyDa+40wzAhdUWYpnRcjizQZItW0iEYaF3YU0G/bKBLj7JjlDFAitT7C3iUxCsVmuovt2WVI9M3TGqtqhMzccpJAQ/K1XwQAyfTGtlSVTwvJEwELq+q/2f5qWh8mv1T+rcVErJABF2NXuwrg0bbOpf8J+tDuwIFPYGlfkxGQzw8SZTgAA/vytEDpWD4KlB6SBvhDjnDmLA+wV7H28D1lT3X4IQXKItW92nlLXyFp112GYgGMkBXafhn7n+HJ3l11++i1RdIshqsmco4PtJ0M1ZkuBVTF5SOR8m28lJg8PnsJodaEeiqlixM/jtxzxS1lvTOv3oXS4GosHb0OwX1wgIUokxtB5f5hJk0vL2ubj+GgpAuiFYK6//skd9/fqjTueXV8bLmbbrDYnsXEgOpRH2PQqeIbA4tKXW/ZaTtqGW+bZEEXlu5BJ7b3xNRO9leN9ZvvgcfY1wCZtfVCkIsJdl7T+cZf64jySZpiDt50DFbNDd+zhiRT/U54F4IXxg23XlQMv8UUUuPIFrf5HvlHqDWQIipegizPz7OfzFZFaMny8LZ/ucAj4kAz5K892v6N+89JsP9XS68RTjeffvHVSfF6nUt/jMY8luZrLdDHa45PqQ0B459bXHqL4zPSNbELZ/liMhVux8kCjYwaXnqelABqniGjDiiqvuQpIaOk8hszP5hQtOMzItMdu9DJ1OK36NIZ29VgG5duNOIUP5LrCMLeE0wmJlnpF6OPW7mqYqzrxdY6Ciwvp9CK/JNqIGyIQa1PLbGAs/lEMc2PMVNm5BaQDfSpMq6TvUfYPMW6ZXGVInnDCa4M1jhhYGwiMhrcN2vfLiOOyEnWT3AH1+Gq6U69orP8Zpmuz3brQ9KIPAFfsrZjGKdwKR1oRGvDKfAHHVRxqM9baI8EX7O/DVBqs4Y66tBVbRPG732EcLOcm6lNIT4zJ7nXNs4InnKs1VklsRszkGzhsBPp1LgrjW0lHHbbIuWDAF4E0vtRbc5Av1DMubwFRUZ5M00AtHcEJk93hiZ0XlgYy+hsx6CDcN8I+fTlaQ1G90FZNwUgRtFI4WZAdQFDAFNWUS9CCCuuLsiAGOHz9KVYRJgizh9nXqEOzqhghu66QaS0yZgcwjuP894EVNvQ65HpcaqB1YxeanKL3wOkXEYrmuOdfX8Y2nomyTXq8aKNyqfUQgBUtRErS3W+4jds4MnLfF1VSJiJeaOZ/YpwtTXk7F2Mtk7mIX3u0Rp0cQYtKqj5/PFzhOSzKHpv3CCckeghvYn765BUT4X1UYJ1S8NQ7kPl2jeDOtQv+B9dUnrkeaqLfsBDBtoKejMYl72U3OvCzjcU2a351R/17F10+PBXsiQfRssE+ZxXefrLZlBu7pySamjbH8nzrX2pooSDCKicDwpeOCpzp+uAqAgKrF+ghqpa2/Ji3aIQLQqGiK/PpK9OHKMtJoIHOOssj19DF3RtHoKtzfF1BFyhioOEeUphpXaDQmOC2PFtGo0fKhaiT19FMzjKqHAyHH2QsAk4ZCusTDsPT/HO8eTgvufUJaMedi3IHyH1yVMVEbbAP/KblwdQ99aIWamlLF/DQ+0Jy2Bp1bpYiYESrr9uT+AWJ30p2q0wG0lJ715gW7aATwVYK7WwRIiyrAOaiBk7j4RdnndC/Jo34q+2uqzk183iv96+GmeHl7QuxihhzDymU/UK6+KRnDTKrqBHrWYScqm83zRGyNAszRPobxtv+bEr7p/fpYbHkWw1pwP4o9QAftv2ISyE4RYfEK2UAfDlLrPDOg2hENn8exU2dfoueiTQb+c9taFha0LbFmPZX4HOEsuAij95v3NfiGbpq1GYzdVcLGsvRZBL3U90AGw9SN9GupcX2kSqvHTcCWudppoRPoDnkM7KtuQHh8+1VwSp4o1sdgTWD6SlRMKXzFwP/4jrH77+SoXBEbD3Kb7VvksP3f/RMpQVn7PeddE9zFIn40Yi+not4wUkiuMO8+LAFQ7Mf8WH/4JD/6HsT7NHUwlcopGJrrHRyGjQT/sZv6CvjvCRjSNPAZgUZX39o/8PP/4JD/6H17SioYl93JKAV+EdRLkP6z3isGc7i/F2pTiIe6LczEoxa2h2bEmlLVGWWM6w6N7Hv6Bb1XqD5JysH+vbPfRp4sT//CjVqScqOHL6PIuRatDWs1X0KYiC4nxXIAD39wKFspRYYgCeM92nGNxR43kulA+XplNcW+CYVDN1G6ZGQQYEN2JHHPVdYN//9KiLZ+m7//7JLhgPx1q/xGcJzcvdU+ZSULA1Q1o2kPZsEZb01sku53//vXPYlWJPzKjRQPy/oXO0pVpMJvybac98ZefBByJN2Djsz+oldaH+ql1ciBxz9WcjFsvBVE5F0UjOXB2oiepjXzKnyU3a8VvNCf/wfE5scbX3ErIBPYMeohfmdEO4EBxSa9hMrfePGq0q/bGaCUid5C9mp81Q4npw0c0hBErA4JezxgssAAAA="};
window.GAME_SFX={"sampleRate":32000,"clips":{"yam1":[0,6400],"yam2":[6848,6720],"yam3":[14016,6720],"stepL":[21184,4800],"stepR":[26432,4480],"jump":[31360,11520],"slide":[43328,13760],"turn":[57536,9280],"dodge":[67264,7360],"gem":[75072,19520],"exchange":[95040,16960],"grow":[112448,24640],"ready":[137536,13760],"stomp":[151744,14080],"shield":[166272,14400],"hit":[181120,11520],"wetEnter":[193088,21760],"wetFall":[215296,24960],"sip":[240704,15040],"bento":[256192,13440],"revive":[270080,23680],"dinerBell":[294208,19840],"plate":[314496,8960],"plate2":[323904,8640],"plate3":[332992,8960],"wrong":[342400,13120],"mealDone":[355968,20480],"pilot":[376896,15360],"start":[392704,17280],"over":[410432,22080],"goldLaunch":[432960,35200],"goldLand":[468608,20480],"berryLaunch":[489536,15680],"berryPass":[505664,10880]},"url":"media/sounds-ad78ebb99fdf2405.wav"};
window.GAME_THEME={"loopStart":0.1,"loopEnd":78.7885260770975,"url":"media/theme-babb83b28f7dd0d9.mp3"};
;
// Two mirrored pairs of sweeps return to the centre at the end of each packet.
// Their lengths vary, but the shared unit curve gives every packet the same
// forward displacement. This keeps sampling even a very distant restaurant O(1).
function createRunRoute(seed=Math.floor(Math.random()*0x7fffffff),launchDistance=0){
  function randomAt(index){
    let n=(seed+Math.imul(index,0x9e3779b1))>>>0;
    n=Math.imul(n^(n>>>16),0x21f0aaad);
    n=Math.imul(n^(n>>>15),0x735a2d97);
    return ((n^(n>>>15))>>>0)/4294967296;
  }
  const straight=8+randomAt(1)*10, span=140+randomAt(2)*36;
  const amplitude=.64+.32*randomAt(3);
  const waveA=.048+.021*randomAt(4),waveB=.102+.031*randomAt(5);
  const steps=128,xs=[0],zs=[0],angles=[];
  function heading(t){
    const edge=Math.max(0,Math.min(1,(t-.045)/.36,(.955-t)/.36));
    return amplitude*edge*edge*(3-2*edge);
  }
  for(let i=0;i<=steps;i++){
    angles.push(heading(i/steps));
    if(i===steps)break;
    const angle=heading((i+.5)/steps);
    xs.push(xs[i]-Math.sin(angle)/steps);
    zs.push(zs[i]-Math.cos(angle)/steps);
  }
  const orders=[[1,-1,2,-2],[1,2,-1,-2],[2,-1,-2,1],[-1,2,1,-2],[-2,-1,2,1],[2,-2,-1,1]];
  const nearby=new Map();
  function packet(index){
    if(nearby.has(index))return nearby.get(index);
    const key=11+index*3;
    const half=span/2, short=half*(.30+.17*randomAt(key)),long=half-short;
    const order=orders[Math.floor(randomAt(key+1)*orders.length)];
    const flip=randomAt(key+2)<.5?-1:1;
    const curves=[];
    let at=0,x=0;
    for(const token of order){
      const length=Math.abs(token)===1?long:short,sign=Math.sign(token)*flip;
      curves.push({at,x,length,sign});
      x+=sign*length*xs[steps];
      at+=length;
    }
    if(nearby.size>=20)nearby.delete(nearby.keys().next().value);
    nearby.set(index,curves);
    return curves;
  }
  function sample(distance){
    const progress=distance-launchDistance;
    // Keep the high-speed launch corridor level, with the first normal curve
    // starting beyond touchdown. The landing is continuous in position and yaw.
    const y=launchDistance&&progress<0?0:.23*Math.sin(progress*waveA)+.14*Math.sin(progress*waveB);
    const ahead=progress-straight;
    if(ahead<=0)return {x:0,y,z:-distance,heading:0};
    const index=Math.floor(ahead/span),within=ahead-index*span;
    const curves=packet(index);
    const curve=curves.find(c=>within<c.at+c.length)||curves[3];
    const u=Math.max(0,Math.min(steps,(within-curve.at)*steps/curve.length));
    const i=Math.min(steps-1,Math.floor(u)),t=u-i;
    const mix=values=>values[i]+(values[i+1]-values[i])*t;
    return {x:curve.x+curve.sign*curve.length*mix(xs),y,
      z:-launchDistance-straight+(index*span+curve.at)*zs[steps]+curve.length*mix(zs),
      heading:curve.sign*mix(angles)};
  }
  function nextBend(minimum){
    const first=Math.max(0,Math.floor((minimum-launchDistance-straight)/span));
    for(let index=first;;index++){
      const start=launchDistance+straight+index*span;
      for(const curve of packet(index)){
        for(const fraction of [.225,.775]){
          const centre=start+curve.at+fraction*curve.length;
          if(centre>=minimum-1e-8)return centre;
        }
      }
    }
  }
  return {seed,sample,nextBend};
}

// Browser adaptation of CrawfisSoftware's CC0 endless distance/life tracker.
function createRunTrack(random = Math.random) {
  const variety = ['turn','cliff','poodle','duck','slide','jump','turn'];
  const supplySpacing = {drink:[495,615],bento:[930,1050]};
  const pace = {
    startSpeed:6, topSpeed:15.5, maximumAt:2200,
    entryTravel:5, lookahead:90, minimumSupplyGap:175
  };
  let distance, lives, maxLives, events, cursor, sequence, diner, reserveFrom, reserveTo, clearAfterExit, bag, opening;
  let route, firstEvent, wetSections, visits, nextWetVisit, nextGapSide, supplyDue, lastSupply, berryDue, practice;
  function between(min,max){return min+random()*(max-min);}
  function difficulty(s) {
    const t=Math.max(0,Math.min(1,s/pace.maximumAt));
    return t*t*(3-2*t);
  }
  function scaled(start,end,s) {
    return start+(end-start)*difficulty(s);
  }
  function speedAt(s){return scaled(pace.startSpeed,pace.topSpeed,s);}
  function minEventSeconds(s){return scaled(7.5,2.72,s);}
  function maxEventSeconds(s){return scaled(9.5,3.4,s);}
  function dinerClearance(s){return scaled(7.25,4,s);}
  // Convert a breathing interval to distance using the same speed curve as the runner.
  function afterSeconds(s,seconds) {
    if(s+Math.min(0,seconds)*pace.topSpeed>=pace.maximumAt)return s+seconds*pace.topSpeed;
    const steps=Math.ceil(Math.abs(seconds)),dt=seconds/steps;
    // Integrate ds/dt in both directions to place a diner buffer or upcoming event.
    for(let i=0;i<steps;i++){
      const a=speedAt(s),b=speedAt(s+dt*a/2),c=speedAt(s+dt*b/2),d=speedAt(s+dt*c);
      s+=dt*(a+2*b+2*c+d)/6;
    }
    return s;
  }
  function reserveRestaurant(s) {
    diner=s;
    reserveFrom=s==null?Infinity:afterSeconds(s,-dinerClearance(s));
    reserveTo=s==null?-Infinity:afterSeconds(s+pace.entryTravel,dinerClearance(s));
  }
  function shuffled(items) {
    const list=items.slice();
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  function nextKind() {
    if (opening.length) return opening.shift();
    if (!bag.length) {
      bag = shuffled(variety);
      if (events.length && bag.at(-1)===events.at(-1).kind) {
        const other=bag.findIndex(kind=>kind!==bag.at(-1));
        [bag[other],bag[bag.length-1]]=[bag[bag.length-1],bag[other]];
      }
    }
    return bag.pop();
  }
  function wetSection(start,duration,count) {
    const end=afterSeconds(start,duration),gaps=[];
    const side=nextGapSide;
    const lanes=count===3?[side,...shuffled([0,-side])]:[side,0,-side,random()<.5?0:side];
    const times=count===3?[2.75,5.53,7.53]:[2.75,5.35,7.42,duration-.94];
    const hazards=times.map((t,i)=>({s:afterSeconds(start,t),kind:'wet',lane:lanes[i],passed:false}));
    if(random()<.5){
      // Carve one continuous half-channel independently of the manhole pattern.
      // Keep enough full-width water for both the warning arrows and the exit.
      const span=end-start,lo=start+Math.max(10,span*.14),hi=end-Math.max(12,span*.11);
      const length=between(.28*span,Math.min(.69*span,hi-lo-1.5));
      const from=between(lo,hi-length),to=from+length;
      const remaining=hazards.filter(h=>h.s<from-8.8||h.s>to+8.8);
      if(!remaining.length){
        remaining.push({s:to+9,kind:'wet',lane:side,passed:false});
      }
      nextGapSide=-side;
      return {start,end,hazards:remaining,gaps:[{start:from,end:to,side}]};
    }
    for(let i=0;i<count-1;i+=2){
      // The preceding cover and the missing half require the same dodge. The
      // next cover gets its own full-width approach, even at the slowest pace.
      const from=afterSeconds(hazards[i].s,between(.43,.58));
      const next=hazards[i+1].s;
      const until=Math.min(next-8.8,afterSeconds(next,-.85));
      const span=until-from;
      gaps.push({start:from+span*between(0,.12),end:until-span*between(0,.25),side:lanes[i]});
      nextGapSide=-lanes[i];
    }
    return {start,end,hazards,gaps};
  }
  function scheduleWet(earliest,latest,duration,count,nextDiner) {
    const approach=afterSeconds(nextDiner,-dinerClearance(nextDiner));
    latest=Math.min(latest,afterSeconds(approach-6,-duration));
    if(latest<earliest)return false;
    wetSections.push(wetSection(between(earliest,latest),duration,count));
    return true;
  }
  function safePosition(kind,minimum) {
    let s=Math.max(minimum,clearAfterExit);
    // Recheck the other reserved area after moving a turn to a legal bend.
    // Ribs and water end before the incoming tangent of the next marked junction.
    const snap=kind==='turn'?route.nextBend:value=>value;
    s=snap(s);
    for(const wet of wetSections){
      if(s>reserveFrom && s<reserveTo)s=snap(reserveTo);
      const before=afterSeconds(wet.start,-2.8),after=afterSeconds(wet.end,2.8);
      if(s>Math.min(before,wet.start-(kind==='turn'?18:0)) &&
          s<Math.max(after,wet.end+(kind==='turn'?34:0))){
        s=snap(Math.max(after,wet.end+(kind==='turn'?34:0)));
      }
    }
    if(s>reserveFrom && s<reserveTo)s=snap(reserveTo);
    return s;
  }
  function fill() {
    while(cursor < distance+pace.lookahead) {
      const afterBerry=events.at(-1)?.kind==='strawberry';
      const lo=Math.max(minEventSeconds(cursor),afterBerry?4.2:0),hi=Math.max(lo,maxEventSeconds(cursor));
      const minimum=sequence===0?firstEvent:afterSeconds(cursor,between(lo,hi));
      // Pickups replace an ordinary event only after both distance cooldowns expire.
      const supply=supplyDue.drink<=supplyDue.bento?'drink':'bento';
      const candidate=safePosition(supply,minimum);
      const due=candidate>=supplyDue[supply] && candidate-lastSupply>=pace.minimumSupplyGap;
      const berry=!due&&candidate>=berryDue;
      const kind=due?supply:berry?'strawberry':nextKind();
      const s=due?candidate:safePosition(kind,berry?Math.max(minimum,afterSeconds(cursor,4.4)):minimum);
      if(due){
        lastSupply=s;
        supplyDue[kind]=s+between(...supplySpacing[kind]);
      }
      const ev={s,kind,passed:false};
      if(berry){ev.side=random()<.5?-1:1;berryDue=s+between(315,445);}
      events.push(ev);cursor=s;sequence++;
    }
  }
  function setRestaurant(s) {
    reserveRestaurant(s);
    // Future actors may already be pooled and bound to an event. Replace only entries
    // that must move so the renderer rebuilds those actors at their new distances.
    let previous=null;
    for(let i=0;i<events.length;i++){
      const event=events[i];
      if(!event.passed && event.s>distance){
        const minimum=previous==null?event.s:Math.max(event.s,afterSeconds(previous,minEventSeconds(previous)));
        const target=safePosition(event.kind,minimum);
        if(target>event.s+1e-7){
          events[i]={s:target,kind:event.kind,passed:false};
          if(event.kind==='strawberry'){events[i].side=event.side;berryDue+=target-event.s;}
          if(event.kind in supplySpacing){
            supplyDue[event.kind]+=target-event.s;
            lastSupply=Math.max(lastSupply,target);
          }
        }
      }
      previous=events[i].s;
    }
    if(previous!=null)cursor=previous;
  }
  function advanceRestaurant() {
    clearAfterExit=afterSeconds(distance,dinerClearance(distance));
    const lo=scaled(42,34,distance),hi=scaled(54,43,distance);
    const next=afterSeconds(distance,lo+random()*(hi-lo));
    if(++visits>=nextWetVisit){
      const first=visits===1;
      if(scheduleWet(afterSeconds(distance,12),afterSeconds(distance,19),
          first?8.5:between(10.5,11.5),first?3:4,next))nextWetVisit=visits+2;
    }
    setRestaurant(next);
    return diner;
  }
  function reset(capacity=3,launchDistance=0,training=null) {
    distance=0;
    route=training?.route||createRunRoute(Math.floor(random()*0x7fffffff),launchDistance);
    if(training){
      practice=true;lives=maxLives=capacity;events=training.events.slice();wetSections=training.water.slice();
      clearAfterExit=0;reserveRestaurant(training.restaurant);
      return;
    }
    startEndless(capacity,launchDistance);
  }
  function startEndless(capacity,launchDistance) {
    practice=false;
    firstEvent=launchDistance+between(30,42);
    const firstDiner=launchDistance+between(235,295);
    opening=shuffled(['poodle','duck','slide','jump']);
    opening.splice(1,0,...shuffled(['turn','cliff']));
    maxLives=Number.isFinite(capacity)?Math.min(6,Math.max(3,Math.floor(capacity))):3;
    lives=maxLives;events=[];cursor=launchDistance;sequence=0;bag=[];visits=0;
    wetSections=[];
    nextGapSide=random()<.5?-1:1;
    // The wet passage becomes visible from 48m away. Reserve twenty seconds of
    // ordinary scenery even when an early passage fits before the first diner.
    const firstWet=afterSeconds(launchDistance,20)+48;
    nextWetVisit=scheduleWet(firstWet,firstWet+48,8.5,3,firstDiner)?2:1;
    lastSupply=-Infinity;
    supplyDue={drink:launchDistance+between(215,390),bento:launchDistance+between(405,760)};
    berryDue=launchDistance+between(63,81);
    clearAfterExit=0;reserveRestaurant(firstDiner);fill();
  }
  function advance(delta) {
    distance+=delta;
    if(!practice)fill();
    while(events.length && events[0].s<distance-12)events.shift();
    while(wetSections.length&&wetSections[0].end<distance-25)wetSections.shift();
  }
  reset();
  return {
    reset,advance,startEndless,
    get route(){return route;},
    speedAt,setRestaurant,advanceRestaurant,
    get restaurantDistance(){return diner;},
    isPlayableEvent(event){return practice||event.s>=clearAfterExit && (event.s<=reserveFrom||event.s>=reserveTo);},
    miss(){lives=Math.max(0,lives-1);return lives;},
    heal(count=1){lives=Math.min(maxLives,lives+count);return lives;},
    revive(){lives=Math.max(1,lives);return lives;},
    get distance(){return distance;},get lives(){return lives;},get maxLives(){return maxLives;},
    get wetSections(){return wetSections;},get events(){return events;}
  };
}

/*
 * Original procedural mesh and joint animation for the runner, cucumber and obstacles.
 * Visual reference for the runner's suit silhouette, helmet and rear breathing tubes:
 * ANT-MAN FIGURE SUPER HIGH RES by Masterclip, https://www.thingiverse.com/thing:1489114
 * Reference license: Creative Commons Attribution 3.0, https://creativecommons.org/licenses/by/3.0/
 * The source sculpture, its triangles and its rendered images are not bundled or sampled.
 */
(function (scope) {
  'use strict';
  scope.createRunnerActors = function createRunnerActors(T) {
    const tau = Math.PI * 2, deg = Math.PI / 180;
    const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const mix = (a,b,f) => a + (b-a)*f;
    const vec = (x,y,z) => new T.Vector3(x,y,z);
    const group = (parent, name, x=0,y=0,z=0) => {
      const n = new T.Group(); n.name = name; n.position.set(x,y,z);
      if (parent) parent.add(n);
      return n;
    };
    const reference = {
      title:'ANT-MAN FIGURE SUPER HIGH RES', creator:'Masterclip',
      url:'https://www.thingiverse.com/thing:1489114',
      license:'CC BY 3.0', licenseURL:'https://creativecommons.org/licenses/by/3.0/',
      use:'Visual reference for independently constructed articulated geometry.'
    };
    // Batch fixed panels and fittings by joint and surface finish. A hand, for example,
    // animates as one joint without giving every knuckle its own WebGL draw call.
    const finish = (name, roughness, metalness, extras={}) =>
      new T.MeshStandardMaterial(Object.assign({name, color:0xffffff, roughness, metalness, vertexColors:true},extras));
    const cloth=finish('Ballistic weave',.78,.04), lacquer=finish('Satin armor',.35,.28);
    const alloy=finish('Brushed silver',.31,.56), glass=finish('Ruby optics',.20,.32,{emissive:0x540414,emissiveIntensity:.50});
    const skin=finish('Ridged cucumber skin',.39,.08), tissue=finish('Moist muscle',.33,.035);
    const colors = new Map(), batches = new Map();
    const rgb = value => {
      if (typeof value !== 'number') return value;
      if (!colors.has(value)) colors.set(value,new T.Color(value).convertSRGBToLinear());
      return colors.get(value);
    };
    const sphere = new T.SphereGeometry(1,18,12), smallSphere = new T.SphereGeometry(1,10,7);
    const cylinder = new T.CylinderGeometry(1,1,1,18);
    const tmp = new T.Object3D(), normalMatrix = new T.Matrix3(), vp = vec(0,0,0), vn = vec(0,0,0);
    function piece(parent, geometry, color, material, pos=[0,0,0], scale=[1,1,1], rot=[0,0,0]) {
      let groups=batches.get(parent);
      if (!groups) { groups=new Map(); batches.set(parent,groups); }
      let batch=groups.get(material);
      if (!batch) { batch={p:[],n:[],c:[],i:[]}; groups.set(material,batch); }
      tmp.position.fromArray(pos); tmp.scale.fromArray(scale); tmp.rotation.set(...rot); tmp.updateMatrix();
      normalMatrix.getNormalMatrix(tmp.matrix);
      const p=geometry.attributes.position, n=geometry.attributes.normal, tint=geometry.attributes.color;
      const base=batch.p.length/3, col=rgb(color);
      for (let i=0; i<p.count; i++) {
        vp.fromBufferAttribute(p,i).applyMatrix4(tmp.matrix);
        vn.fromBufferAttribute(n,i).applyMatrix3(normalMatrix).normalize();
        batch.p.push(vp.x,vp.y,vp.z); batch.n.push(vn.x,vn.y,vn.z);
        if (tint) batch.c.push(col.r*tint.getX(i),col.g*tint.getY(i),col.b*tint.getZ(i));
        else batch.c.push(col.r,col.g,col.b);
      }
      const idx=geometry.index;
      if (idx) for(let i=0;i<idx.count;i++) batch.i.push(base+idx.getX(i));
      else for(let i=0;i<p.count;i++) batch.i.push(base+i);
    }
    function flush() {
      for(const [joint,groups] of batches) for(const [material,b] of groups) {
        const geom=new T.BufferGeometry();
        geom.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
        geom.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
        geom.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
        geom.setIndex(b.i); geom.computeBoundingSphere();
        const m=new T.Mesh(geom,material); m.name=joint.name+' / '+material.name;
        m.castShadow=true; m.receiveShadow=true; joint.add(m);
      }
      batches.clear();
    }
    function ell(p,c,m,x,y,z,rx,ry,rz,rot=[0,0,0],small=false) {
      piece(p,small?smallSphere:sphere,c,m,[x,y,z],[rx,ry,rz],rot);
    }
    function disc(p,c,m,x,y,z,rx,height,rz,rot=[0,0,0]) {
      piece(p,cylinder,c,m,[x,y,z],[rx,height,rz],rot);
    }
    function pipe(p,c,m,points,radius,radial=8) {
      const v=points.map(q=>vec(...q));
      const curve=v.length === 2 ? new T.LineCurve3(v[0],v[1]) : new T.CatmullRomCurve3(v);
      piece(p,new T.TubeGeometry(curve,Math.max(3,(v.length-1)*5),radius,radial,false),c,m);
    }
    function raw(verts,idx,cols) {
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(verts,3)); g.setIndex(idx);
      if (cols) g.setAttribute('color',new T.Float32BufferAttribute(cols,3));
      g.computeVertexNormals(); return g;
    }
    // Horizontal profile rows: height, half-width, front depth, back depth, centre Z.
    function surface(rows, y, angle, offset=0) {
      let hi=1;
      while(hi<rows.length-1 && y>rows[hi][0]) hi++;
      const a=rows[hi-1],b=rows[hi],t=clamp((y-a[0])/(b[0]-a[0]),0,1);
      const cos=Math.cos(angle), sin=Math.sin(angle), da=cos>=0 ? a[2]:a[3], db=cos>=0 ? b[2]:b[3];
      return [(mix(a[1],b[1],t)+offset)*sin, y, mix(a[4]||0,b[4]||0,t)-(mix(da,db,t)+offset)*cos];
    }
    function shell(p,rows,c,m,segs=28) {
      const vertices=[],idx=[];
      for(const r of rows) for(let k=0;k<segs;k++) vertices.push(...surface(rows,r[0],tau*k/segs));
      for(let j=0;j<rows.length-1;j++) for(let k=0;k<segs;k++) {
        const a=j*segs+k,b=j*segs+(k+1)%segs;
        idx.push(a,a+segs,b, b,a+segs,b+segs);
      }
      for(let k=1;k<segs-1;k++) {
        const top=(rows.length-1)*segs;
        idx.push(0,k,k+1,top,top+k+1,top+k);
      }
      piece(p,raw(vertices,idx),c,m);
    }
    // Rows span an angular range and conform exactly to the underlying body profile.
    function panel(p,shape,rows,c,m,offset=.006,segs=8) {
      const vertices=[],idx=[];
      const layers=[rows[0]];
      for(let j=1; j<rows.length;j++) {
        const a=rows[j-1], b=rows[j];
        for(const [height] of shape) if(height>a[0] && height<b[0]) {
          const t=(height-a[0])/(b[0]-a[0]);
          layers.push([height,mix(a[1],b[1],t),mix(a[2],b[2],t)]);
        }
        layers.push(b);
      }
      for(const [y,left,right] of layers) for(let i=0;i<=segs;i++)
        vertices.push(...surface(shape,y,mix(left,right,i/segs)*deg,offset));
      for(let j=0;j<layers.length-1;j++) for(let i=0;i<segs;i++) {
        const a=j*(segs+1)+i,b=a+1;
        idx.push(a,a+segs+1,b,b,a+segs+1,b+segs+1);
      }
      piece(p,raw(vertices,idx),c,m);
    }
    const pairedRows=(side,rows) => side>0 ? rows : rows.map(([y,a,b])=>[y,-b,-a]);
    function seam(p,shape,points,c,m,r,offset) {
      pipe(p,c,m,points.map(([y,d])=>surface(shape,y,d*deg,offset)),r,6);
    }
    const black=0x242831, graphite=0x383e47, rubber=0x151a20, blackGlint=0x4c5159;
    const crimson=0xbc1831, garnet=0x86172a, brightRed=0xd82a3f;
    const silver=0xb9c4cc, lightSilver=0xe0e5e4, steel=0x71808b, gunmetal=0x465463;
    const runner=group(null,'Ant-Man'), suit=group(runner,'Articulated suit'), pelvis=group(suit,'Hips',0,.715,0);
    suit.scale.setScalar(1.04);
    runner.userData.visualReference=reference;
    runner.userData.forward='-Z';
    const body=group(pelvis,'Torso'), head=group(body,'Helmet',0,.505,-.014);
    const torso=[
      [-.015,.134,.102,.105],[.04,.160,.120,.117],[.125,.161,.119,.127],
      [.245,.200,.143,.136],[.34,.217,.155,.140],[.41,.217,.142,.127],[.455,.180,.112,.115],[.48,.106,.077,.092]
    ];
    shell(body,torso,black,cloth);
    ell(pelvis,graphite,cloth,0,.005,0,.175,.113,.115);
    // Twin red armored lobes on both faces leave the dark central webbing visible.
    for(const s of [-1,1]) {
      panel(body,torso,pairedRows(s,[[.12,24,39],[.18,13,59],[.29,9,69],[.37,11,73],[.414,16,68],[.447,25,57]]),crimson,lacquer);
      panel(body,torso,pairedRows(s,[[.12,33,40],[.25,54,69],[.37,64,72],[.413,61,69]]),garnet,lacquer,.009);
      panel(body,torso,pairedRows(s,[[.255,108,121],[.315,103,140],[.398,100,155],[.447,104,158],[.465,117,149]]),crimson,lacquer,.007);
      panel(body,torso,pairedRows(s,[[.046,132,143],[.115,128,145],[.219,114,137],[.32,106,133]]),garnet,lacquer,.007);
      seam(body,torso,[[.107,s*30],[.215,s*12],[.327,s*9],[.415,s*18],[.446,s*27]],steel,alloy,.0045,.011);
      seam(body,torso,[[.066,s*151],[.18,s*149],[.29,s*141],[.4,s*153]],gunmetal,alloy,.005,.010);
      for(let i=0;i<3;i++)
        seam(body,torso,[[.102+i*.043,s*30],[.115+i*.043,s*44],[.134+i*.043,s*60]],blackGlint,cloth,.0038,.012);
    }
    // Belt with mechanical clasp, cartridge pockets and rear charge pack.
    const belt=[[.012,.167,.129,.126],[.027,.173,.136,.132],[.069,.172,.134,.133],[.082,.164,.130,.130]];
    shell(body,belt,rubber,cloth);
    for(let k=0;k<14;k++) {
      const a=k*360/14;
      panel(body,belt,[[.027,a-9,a+9],[.063,a-9,a+9]],k%2?steel:gunmetal,alloy,.0035,3);
    }
    disc(body,silver,alloy,0,.048,-.144,.048,.020,.039,[Math.PI/2,0,0]);
    disc(body,garnet,lacquer,0,.048,-.158,.029,.013,.025,[Math.PI/2,0,0]);
    ell(body,rubber,cloth,0,.335,.131,.087,.145,.049);
    ell(body,steel,alloy,0,.334,.158,.066,.127,.040);
    ell(body,gunmetal,alloy,0,.329,.181,.045,.099,.026);
    ell(body,garnet,lacquer,0,.345,.200,.015,.077,.009);
    for(let i=0;i<3;i++) pipe(body,lightSilver,alloy,[[-.036,.27+i*.022,.198],[0,.265+i*.022,.208],[.036,.27+i*.022,.198]],.0045,6);
    for(const s of [-1,1]) {
      pipe(body,rubber,cloth,[[s*.040,.404,.167],[s*.080,.448,.171],[s*.125,.462,.140],[s*.130,.504,.075]],.015);
      pipe(body,steel,alloy,[[s*.043,.408,.177],[s*.079,.444,.179],[s*.109,.454,.158]],.0045);
      ell(body,lightSilver,alloy,s*.060,.431,.161,.015,.015,.014,[0,0,0],true);
    }
    disc(body,rubber,cloth,0,.477,-.006,.090,.075,.084);
    for(const y of [.459,.478,.497]) disc(body,steel,alloy,0,y,-.008,.090,.006,.084);
    const helmet=[
      [-.015,.066,.077,.060],[.014,.096,.117,.089],[.054,.118,.143,.112],[.108,.133,.149,.134],
      [.163,.142,.148,.147],[.213,.137,.139,.142],[.253,.120,.124,.132],
      [.280,.094,.097,.103],[.302,.064,.066,.071],[.314,.023,.024,.025]
    ];
    shell(head,helmet,steel,alloy,36);
    for(const s of [-1,1]) {
      panel(head,helmet,pairedRows(s,[[.129,4,62],[.177,4,71],[.230,4,72],[.276,5,79],[.301,9,80],[.311,14,76]]),silver,alloy,.004);
      panel(head,helmet,pairedRows(s,[[.102,111,168],[.153,101,170],[.225,86,168],[.279,87,166],[.306,96,160]]),silver,alloy,.004);
      seam(head,helmet,[[.166,s*68],[.218,s*72],[.267,s*78],[.294,s*87]],gunmetal,alloy,.005,.006);
      seam(head,helmet,[[.124,s*163],[.19,s*165],[.248,s*163],[.297,s*151]],garnet,lacquer,.005,.009);
      seam(head,helmet,[[.102,s*104],[.077,s*126],[.066,s*157],[.065,s*178]],black,cloth,.009,.011);
      // Slanted, convex eye lenses follow the wrap of the faceplate.
      function eye(rim) {
        const vertices=[], idx=[], N=10;
        for(let i=0;i<=N;i++) {
          const u=i/N, shape=Math.sin(Math.PI*u)**.6;
          const ang=s*mix(rim?5:9,rim?69:64,u);
          const mid=.109+.052*u+.006*Math.sin(Math.PI*u);
          const half=(rim?.007:.003)+(rim?.042:.031)*shape;
          for(const y of [mid-half,mid+half]) vertices.push(...surface(helmet,y,ang*deg,rim?.009:.013));
        }
        for(let i=0;i<N;i++) {
          const a=i*2;
          if(s>0) idx.push(a,a+1,a+2,a+2,a+1,a+3);
          else idx.push(a,a+2,a+1,a+2,a+3,a+1);
        }
        piece(head,raw(vertices,idx),rim?rubber:0xed193a,rim?cloth:glass);
      }
      eye(true); eye(false);
      seam(head,helmet,[[.119,s*11],[.151,s*22],[.176,s*42],[.168,s*61]],0xff8393,glass,.0023,.016);
      seam(head,helmet,[[.090,s*13],[.070,s*31],[.074,s*57],[.102,s*72]],lightSilver,alloy,.006,.013);
      pipe(head,gunmetal,alloy,[[s*.045,.033,-.135],[s*.087,.052,-.119],[s*.125,.081,-.084],[s*.139,.121,-.035]],.016);
      pipe(head,lightSilver,alloy,[[s*.055,.039,-.146],[s*.086,.057,-.128],[s*.119,.074,-.102]],.0045);
      disc(head,rubber,cloth,s*.140,.137,.022,.061,.029,.061,[0,0,Math.PI/2]);
      disc(head,silver,alloy,s*.151,.137,.022,.049,.023,.049,[0,0,Math.PI/2]);
      disc(head,gunmetal,alloy,s*.164,.137,.022,.033,.013,.033,[0,0,Math.PI/2]);
      disc(head,garnet,lacquer,s*.171,.137,.022,.015,.005,.015,[0,0,Math.PI/2]);
      pipe(head,rubber,cloth,[[s*.143,.149,.010],[s*.150,.188,.051],[s*.153,.230,.084],[s*.157,.278,.095]],.013);
      pipe(head,lightSilver,alloy,[[s*.150,.163,.020],[s*.155,.200,.055],[s*.160,.242,.082],[s*.161,.291,.103]],.0085);
      ell(head,crimson,lacquer,s*.161,.287,.102,.010,.012,.011,[0,0,0],true);
      pipe(head,graphite,cloth,[[s*.135,.112,.048],[s*.146,.098,.088],[s*.140,.067,.132],[s*.112,.012,.142],[s*.110,-.030,.121]],.011);
    }
    panel(head,helmet,[[.07,-8,8],[.105,-5,5],[.174,-5,5],[.229,-6,6],[.277,-5,5],[.31,-7,7]],lightSilver,alloy,.010,4);
    panel(head,helmet,[[.09,168,192],[.146,169,191],[.208,170,190],[.261,171,189],[.298,172,188]],gunmetal,alloy,.007,6);
    for(const y of [.110,.134,.158]) seam(head,helmet,[[y,163],[y+.001,179],[y,197]],lightSilver,alloy,.003,.010);
    ell(head,rubber,cloth,0,.038,-.130,.054,.052,.034);
    disc(head,steel,alloy,0,.038,-.155,.046,.021,.044,[Math.PI/2,0,0]);
    disc(head,graphite,cloth,0,.038,-.171,.034,.016,.031,[Math.PI/2,0,0]);
    for(let i=-2;i<=2;i++) {
      const x=i*.009, h=.020*(1-.10*Math.abs(i));
      pipe(head,lightSilver,alloy,[[x,.038-h,-.180],[x,.038+h,-.180]],.0028,6);
    }

    const legs=[],arms=[];
    const thigh=[[-.33,.069,.070,.072],[-.28,.084,.080,.082],[-.16,.095,.100,.092],[-.075,.105,.104,.106],[-.012,.084,.088,.089]];
    const calf=[[-.315,.051,.056,.060],[-.245,.060,.063,.074],[-.15,.079,.078,.092],[-.085,.084,.085,.086],[-.019,.069,.071,.069]];
    const upperArm=[[-.235,.052,.055,.054],[-.183,.062,.068,.065],[-.108,.071,.073,.070],[-.051,.079,.078,.080],[-.015,.063,.062,.065]];
    const forearm=[[-.210,.040,.047,.042],[-.157,.050,.052,.053],[-.084,.064,.068,.063],[-.037,.059,.062,.060],[0,.047,.047,.049]];
    for(const s of [-1,1]) {
      const hip=group(pelvis,'Hip '+s,s*.105,-.007,0);
      const knee=group(hip,'Knee '+s,0,-.324,0);
      const ankle=group(knee,'Ankle '+s,0,-.305,0);
      shell(hip,thigh,black,cloth);
      panel(hip,thigh,pairedRows(s,[[-.295,38,58],[-.251,28,82],[-.10,21,84],[-.044,31,75],[-.030,47,63]]),crimson,lacquer);
      panel(hip,thigh,pairedRows(s,[[-.252,72,88],[-.125,64,90],[-.068,67,83]]),garnet,lacquer,.009);
      panel(hip,thigh,pairedRows(s,[[-.266,130,141],[-.194,113,144],[-.091,106,133],[-.064,107,121]]),garnet,lacquer,.004);
      seam(hip,thigh,[[-.279,s*34],[-.228,s*22],[-.124,s*17],[-.060,s*27]],steel,alloy,.0035,.010);
      ell(knee,graphite,cloth,0,-.005,.002,.079,.082,.078);
      shell(knee,calf,rubber,cloth);
      panel(knee,calf,pairedRows(s,[[-.281,7,44],[-.227,-9,66],[-.123,-8,65],[-.068,0,46]]),gunmetal,alloy,.003);
      panel(knee,calf,pairedRows(s,[[-.247,48,55],[-.165,51,65],[-.095,49,62]]),garnet,lacquer,.006);
      panel(knee,calf,pairedRows(s,[[-.268,150,158],[-.196,132,167],[-.115,121,164],[-.082,134,154]]),blackGlint,lacquer,.005);
      ell(knee,blackGlint,lacquer,0,-.011,-.062,.064,.064,.032);
      ell(knee,crimson,lacquer,0,.002,-.083,.044,.034,.013);
      for(let j=0;j<3;j++)
        seam(knee,calf,[[-.048-j*.016,-45],[-.051-j*.016,-5],[-.048-j*.016,44]],steel,alloy,.003,.009);
      ell(ankle,rubber,cloth,0,-.008,0,.057,.067,.062);
      ell(ankle,rubber,cloth,0,-.041,-.043,.070,.038,.128);
      ell(ankle,graphite,lacquer,0,-.035,-.102,.066,.033,.069);
      ell(ankle,gunmetal,alloy,0,-.047,-.147,.044,.016,.024);
      const shoulder=group(body,'Shoulder '+s,s*.216,.390,.002);
      const elbow=group(shoulder,'Elbow '+s,0,-.234,0);
      const wrist=group(elbow,'Fist '+s,0,-.202,-.003);
      shell(shoulder,upperArm,black,cloth);
      ell(shoulder,graphite,cloth,0,-.028,.001,.092,.088,.088);
      ell(shoulder,crimson,lacquer,s*.012,-.016,0,.092,.068,.092,[0,0,s*.14]);
      panel(shoulder,upperArm,pairedRows(s,[[-.201,49,125],[-.119,28,147],[-.078,24,149],[-.071,51,121]]),garnet,lacquer,.005);
      ell(elbow,blackGlint,cloth,0,0,.002,.056,.058,.060);
      shell(elbow,forearm,graphite,cloth);
      panel(elbow,forearm,pairedRows(s,[[-.181,30,129],[-.149,14,149],[-.077,5,154],[-.045,25,133]]),crimson,lacquer,.005);
      panel(elbow,forearm,pairedRows(s,[[-.142,69,94],[-.073,65,100],[-.054,74,91]]),steel,alloy,.009);
      ell(wrist,rubber,cloth,0,-.043,-.003,.053,.056,.051);
      for(let i=0;i<3;i++) ell(wrist,blackGlint,lacquer,s*.029,-.033-(i%2)*.005,-.029+i*.025,.024,.024,.013,[0,0,0],true);
      ell(wrist,graphite,cloth,-s*.034,-.031,-.032,.022,.038,.027,[.18,0,-s*.28],true);
      legs.push({s,hip,knee,ankle}); arms.push({s,shoulder,elbow,wrist});
    }
    const drinkingHand=arms.find(arm=>arm.s===1);
    const flask=group(drinkingHand.wrist,'MJ potion in hand',.018,-.039,-.044);
    const brew=finish('MJ potion',.29,.10),swatches={pilot:0xffae39,shield:0x51c8ee,skip:0xb483e9,double:0x56d8b9};
    const bottleShape=[[.056,-.073],[.084,-.061],[.089,-.026],[.084,.041],[.048,.093],[.030,.103],[.030,.152]];
    piece(flask,new T.LatheGeometry(bottleShape.map(([r,y])=>new T.Vector2(r,y)),18),0xffffff,brew);
    disc(flask,0xffdfad,lacquer,0,.006,0,.089,.027,.089);
    disc(flask,0xf9deb3,alloy,0,.151,0,.041,.023,.041);
    ell(flask,0xfff6e3,alloy,.060,.051,.041,.014,.032,.008,[0,.68,0],true);
    const mouth=vec(0,0,0),up=vec(0,1,0);
    let sipStart=null;
    flask.visible=false;
    function resetSip(){sipStart=null;flask.visible=false;}
    function sip(effect,time){
      if(!Number.isFinite(time)||!swatches[effect])return;
      sipStart=time;brew.color.copy(rgb(swatches[effect]));flask.visible=true;
    }
    const cucumber=group(null,'Giant cucumber'), vine=group(cucumber,'Living cucumber');
    cucumber.userData.forward='-Z';
    let seed=16378;
    const random=()=> { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
    const cucumberHeight=3.27;
    const profile=[[0,.055],[.024,.245],[.067,.373],[.15,.429],[.31,.462],[.49,.470],[.68,.458],[.81,.420],[.90,.344],[.967,.232],[.992,.117],[1,.048]];
    function radiusAt(t) {
      let i=1; while(i<profile.length-1 && t>profile[i][0]) i++;
      const a=profile[i-1],b=profile[i]; return mix(a[1],b[1],(t-a[0])/(b[0]-a[0]));
    }
    function cucumberPoint(t,ang,extra=0) {
      const r=radiusAt(t),twist=ang+t*.42+.042*Math.sin(t*8);
      const grooves=.045*Math.cos(twist*9)+.019*Math.cos(twist*17-.5)+.010*Math.sin(t*25+ang*5);
      const x=.29*t*t-.055*Math.sin(t*4),z=.10*Math.sin(t*4)-.28*t*t;
      return [x+(r*(1+grooves)+extra)*Math.sin(ang), t*cucumberHeight,z-(r*(1+grooves)+extra)*Math.cos(ang)*.94];
    }
    const cv=[],cc=[],ci=[],ns=64,nr=66;
    const greenDark=rgb(0x245629), greenMid=rgb(0x54823c), greenYellow=rgb(0xb6be59);
    const grad=new T.Color();
    for(let j=0;j<=nr;j++) {
      const t=j/nr;
      for(let i=0;i<ns;i++) {
        const a=i/ns*tau;
        cv.push(...cucumberPoint(t,a));
        const twist=a+t*.42+.042*Math.sin(t*8);
        const striation=Math.pow((1+Math.cos(twist*9))*.5,1.85);
        const variation=.07*Math.sin(a*12+t*21)+.042*Math.sin(a*31-t*29)+.06*(random()-.5);
        const yellow=clamp((.55-t)*(.52+striation*.70)+striation*.16+variation+.08,0,1);
        grad.copy(greenDark).lerp(greenMid,clamp(.25+striation*.65+variation,0,1)).lerp(greenYellow,yellow*.70);
        cc.push(grad.r,grad.g,grad.b);
        if(j<nr) { const v=j*ns+i,n=j*ns+(i+1)%ns; ci.push(v,v+ns,n, n,v+ns,n+ns); }
      }
    }
    for(let i=1;i<ns-1;i++) ci.push(0,i,i+1,nr*ns,nr*ns+i+1,nr*ns+i);
    piece(vine,raw(cv,ci,cc),0xffffff,skin);
    // The irregular nodules rise from olive shoulders to pale pin-sized tips.
    for(let i=0;i<169;i++) {
      const t=.036+(.929/169)*(i+random()*.8);
      const a=(i*2.39996322973+random()*.64)%tau;
      const r=.014+random()**1.7*.041;
      const q=cucumberPoint(t,a,-.004),h=cucumberPoint(t,a,r*.39);
      const rot=[0,-a,0];
      ell(vine,random()>.5?0x658341:0x5c803b,skin,...q,r,r*.90,r*.63,rot,true);
      if(r>.030) ell(vine,random()>.45?0xbed072:0x93a95a,skin,...h,r*.40,r*.34,r*.31,rot,true);
    }
    const stem=cucumberPoint(1,0);
    pipe(vine,0x526f32,skin,[[stem[0],3.238,stem[2]],[stem[0]+.028,3.318,stem[2]+.03],[stem[0]+.117,3.385,stem[2]+.041],[stem[0]+.135,3.442,stem[2]+.065]],.060,10);
    pipe(vine,0x909444,skin,[[stem[0]-.035,3.251,stem[2]-.012],[stem[0]+.009,3.324,stem[2]+.008],[stem[0]+.081,3.379,stem[2]+.016],[stem[0]+.109,3.439,stem[2]+.041]],.014,7);
    flush();

    // A tapered tube around a varying centreline. Its cross sections remain normal
    // to the centreline, so the muscle follows the entire floor ridge or arch.
    function cord(p,points,radii,color,finishMaterial,squash=1) {
      const curve=new T.CatmullRomCurve3(points.map(q=>vec(...q)));
      const thick=Math.max(...radii)>.09;
      const n=Math.max(8,(points.length-1)*(thick?4:2)), sides=thick?14:6;
      const frames=curve.computeFrenetFrames(n,false),verts=[],idx=[],tones=[];
      for(let j=0;j<=n;j++) {
        const u=j/n,pt=curve.getPointAt(u),f=u*(radii.length-1),lo=Math.min(radii.length-2,Math.floor(f));
        const r=mix(radii[lo],radii[lo+1],f-lo);
        for(let k=0;k<sides;k++) {
          const a=k/sides*tau;
          vp.copy(pt).addScaledVector(frames.normals[j],r*Math.cos(a)).addScaledVector(frames.binormals[j],r*Math.sin(a)*squash);
          verts.push(vp.x,vp.y,vp.z);
          const thread=.5+.5*Math.sin(3*a+5*u+.4*Math.sin(u*23));
          const tone=.87+.15*thread+.04*Math.sin(8*a+u*12);
          tones.push(tone,tone*(.93+.07*thread),tone*(.93+.07*thread));
          if(j<n) {
            const v=j*sides+k, w=j*sides+(k+1)%sides;
            idx.push(v,w,v+sides,w,w+sides,v+sides);
          }
        }
      }
      piece(p,raw(verts,idx,tones),color,finishMaterial);
    }
    const prototypes={};
    function makeObstacle(kind) {
      if (kind!=='jump' && kind!=='slide') throw Error('Unknown obstacle type '+kind);
      if (prototypes[kind]) return prototypes[kind].clone(true);
      const obj=group(null,kind==='jump'?'Peristaltic floor fold':'Contracted membrane');
      obj.userData.kind=kind;
      if(kind==='jump') {
        const nx=48,nz=32,vertices=[],colors=[],indices=[];
        const darkFold=rgb(0x912d59),litFold=rgb(0xef87a6),pink=new T.Color();
        function foldHeight(x,z) {
          const u=clamp(x/1.88,-1,1), v=clamp(z/.43,-1,1);
          const side=Math.max(0,1-Math.pow(Math.abs(u),3))**.63, crest=Math.max(0,Math.cos(v*Math.PI/2));
          const ripple=.5+.5*Math.cos(v*Math.PI*3.7+.60*Math.sin(4*u)+u*.7);
          return .008+side*(.035+.42*crest**1.65+.105*crest*ripple+.012*Math.sin(7*u+2*v));
        }
        for(let i=0;i<=nx;i++) for(let j=0;j<=nz;j++) {
          const u=i/nx*2-1,v=j/nz*2-1, x=1.88*u,z=.43*v, y=foldHeight(x,z);
          vertices.push(x,y,z);
          const ridge=.5+.5*Math.cos(v*Math.PI*3.7+.60*Math.sin(4*u)+u*.7);
          const grain=.5+.5*Math.sin(16*u+1.1*Math.sin(v*15));
          pink.copy(darkFold).lerp(litFold,.16+.45*ridge+.21*y+.07*grain);
          colors.push(pink.r,pink.g,pink.b);
          if(i<nx&&j<nz) {
            const n=i*(nz+1)+j;
            indices.push(n,n+1,n+nz+1,n+1,n+nz+2,n+nz+1);
          }
        }
        piece(obj,raw(vertices,indices,colors),0xffffff,tissue);
        for(let j=0;j<7;j++) {
          const pts=[],rr=[];
          for(let i=0;i<=14;i++) {
            const u=i/14,x=mix(-1.82,1.82,u);
            const z=(j-3)*.103+.028*Math.sin(u*6+j)+.016*Math.sin(u*13+j);
            pts.push([x,foldHeight(x,z)+.005,z]);
            rr.push(.005+.013*Math.sin(u*Math.PI));
          }
          cord(obj,pts,rr,j%2===0?0xffd7e1:0xc65883,tissue);
        }
        for(let i=-3;i<=3;i++) {
          const x=i*.46+.032*Math.sin(i);
          const pts=[[x-.062,.34],[x,.27],[x+.019,.20],[x+.089,.14]].map(([px,z])=>[px,foldHeight(px,z)+.013,z]);
          cord(obj,pts,[.005,.010,.011,.005],0xad4975,tissue);
        }
      } else {
        // At lane centre the inner lip hangs about 1.15 m above the road.
        const profile=[
          [-1.84,.03],[-1.79,.51],[-1.68,1.05],[-1.43,1.49],[-1.07,1.49],
          [-.56,1.39],[0,1.34],[.57,1.41],[1.06,1.49],[1.43,1.49],[1.68,1.05],[1.79,.51],[1.84,.03]
        ];
        for(let j=0;j<4;j++) {
          const yOffset=[0,.20,.43,.65][j], z=[-.03,.025,.075,.12][j];
          const colors=[0xffcbdc,0xe780a2,0xc34d7e,0x9f376b];
          const pts=profile.map(([x,y],i)=>{
            const weight=Math.min(1,i/2,(profile.length-1-i)/2);
            return [x*(1+.016*j),y+yOffset*weight,z+.052*Math.cos(i*.66+j*.44)];
          });
          const rr=profile.map((_,i)=>.115+Math.min(1,i/2,(profile.length-1-i)/2)*(.058+.011*j));
          cord(obj,pts,rr,colors[j],tissue,1.08);
        }
        for(let j=0;j<2;j++) {
          const pts=profile.map(([x,y],i)=>[x*(1-.014*j),y-.057+j*.13,-.157-.014*Math.cos(i*.75)]);
          cord(obj,pts,pts.map((_,i)=>.012+(i>1&&i<11?.019:.008)),j?0xf5a6c4:0xffe2ed,tissue);
        }
        for(let j=-5;j<=5;j++) {
          const x=j*.245, h=1.32+Math.min(.15,.13*Math.abs(x));
          cord(obj,[[x,h+.18,-.09],[x-.033,h+.32,-.12],[x+.016,h+.47,-.12],[x+.050,h+.58,-.07]],[.014,.020,.022,.010],0xee99bb,tissue);
          const sway=.052*Math.sin(j*1.6);
          cord(obj,[[x,h+.015,.145],[x-.027,h+.10,.175],[x+sway,h+.23,.205],[x+.015,h+.34,.24],[x+sway*1.3,h+.49,.278],[x+.060,h+.60,.313]],
            [.008,.016,.021,.023,.020,.009],j%2?0xe985ac:0xf1adc5,tissue);
          cord(obj,[[x+sway,h+.23,.202],[x+sway+.047,h+.29,.212],[x+.124,h+.34,.229]],
            [.011,.013,.004],0xc57599,tissue);
        }
      }
      flush(); prototypes[kind]=obj; return obj.clone(true);
    }
    let companions=null;
    const pets=[],leashStart=vec(0,0,0),leashEnd=vec(0,0,0);
    function makeRaccoon(side){
      const root=group(companions,'牵绳小浣熊 '+side);
      const torso=group(root,'毛绒躯干'),snout=group(torso,'黑眼圈面罩',0,.43,-.15);
      const coat=side<0?0xb5b6bd:0xc3ab92,pale=0xfff0d9,dark=0x332d36;
      ell(torso,coat,cloth,0,.27,.05,.158,.178,.255,[-.17,0,0]);
      ell(torso,0xb3afab,cloth,0,.22,-.10,.14,.14,.15);
      ell(snout,coat,cloth,0,0,0,.181,.144,.146);
      for(const s of [-1,1]){
        ell(snout,pale,cloth,s*.125,-.04,-.018,.077,.056,.11,[0,0,-s*.40]);
        ell(snout,dark,cloth,s*.117,.100,.042,.064,.089,.035,[0,0,-s*.48]);
        ell(snout,pale,cloth,s*.117,.112,.021,.048,.063,.021,[0,0,-s*.48]);
        ell(snout,0x685d60,cloth,s*.119,.118,.005,.027,.041,.012,[0,0,-s*.48]);
        ell(snout,pale,cloth,s*.092,.022,-.098,.085,.054,.036,[0,-s*.50,s*.22]);
        ell(snout,dark,cloth,s*.090,-.003,-.118,.093,.044,.036,[0,-s*.52,s*.28]);
        ell(snout,0x17171b,lacquer,s*.071,.009,-.150,.020,.023,.014);
        ell(snout,0xffffff,alloy,s*.074,.017,-.160,.006,.008,.004);
      }
      ell(snout,pale,cloth,0,-.050,-.139,.073,.053,.065);
      ell(snout,0x242226,lacquer,0,-.037,-.198,.033,.023,.018);
      const tail=group(torso,'蓬松环纹尾巴',0,.26,.215);
      const verts=[],colors=[],idx=[],rings=20,sectors=12;
      const tailColors=[0xa6a1a0,0xa6a1a0,0x46434a,0x46434a,0xc7c4c0,0xc7c4c0,0x504c52,0x504c52,0xd7d0c4,0xd7d0c4,0x504b50];
      for(let j=0;j<=rings;j++){
        const t=j/rings,r=.033+.065*Math.sin(Math.PI*t)**.68-.031*t*t*t;
        const col=rgb(tailColors[Math.min(10,Math.floor(t*11))]);
        for(let k=0;k<sectors;k++){
          const a=tau*k/sectors;
          verts.push(side*(.18*t*t)+r*Math.cos(a),.24*t+.055*Math.sin(t*Math.PI)+r*Math.sin(a),.42*t);
          colors.push(col.r,col.g,col.b);
          if(j<rings){const v=j*sectors+k,n=j*sectors+(k+1)%sectors;idx.push(v,n,v+sectors,n,n+sectors,v+sectors);}
        }
      }
      piece(tail,raw(verts,idx,colors),0xffffff,cloth);
      const cuffs=[];
      for(const s of [-1,1])for(const front of [-1,1]){
        const paw=group(torso,'脚爪',s*.096,.182,.045+front*.147);
        ell(paw,dark,cloth,0,-.068,0,.043,.093,.047);
        ell(paw,0x383338,cloth,0,-.143,-.028,.043,.034,.067);
        cuffs.push({paw,phase:s*front});
      }
      const harness=side<0?0xf2a03e:0x56d7bc;
      for(const s of [-1,1])
        pipe(torso,harness,lacquer,[[0,.43,-.02],[s*.096,.404,-.028],[s*.149,.323,-.037],[s*.147,.25,-.087],[s*.092,.219,-.117]],.024,6);
      ell(torso,0xffe3ac,alloy,0,.444,-.018,.025,.023,.028);
      const tether=new T.BufferGeometry(),segments=10,sides=5;
      const points=new T.BufferAttribute(new Float32Array((segments+1)*sides*3),3).setUsage(T.DynamicDrawUsage);
      const indices=[],tints=[];
      for(let j=0;j<=segments;j++)for(let k=0;k<sides;k++){
        const shade=rgb((k+j)%6<2?harness:side<0?0xffe5ab:0xc8fff2);
        tints.push(shade.r,shade.g,shade.b);
        if(j===segments)continue;
        const v=j*sides+k,n=j*sides+(k+1)%sides;indices.push(v,n,v+sides,n,n+sides,v+sides);
      }
      tether.setAttribute('position',points);
      tether.setAttribute('color',new T.Float32BufferAttribute(tints,3));tether.setIndex(indices);
      const rope=new T.Mesh(tether,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
      rope.name='编织牵绳';rope.frustumCulled=false;companions.add(rope);
      return {side,root,torso,snout,tail,cuffs,points,segments,sides,wrist:arms.find(a=>a.s===side).wrist};
    }
    function setRaccoons(owned){
      if(owned&&!companions){
        companions=group(runner,'双倍浣熊搭档');
        pets.push(makeRaccoon(-1),makeRaccoon(1));flush();
      }
      if(companions){companions.userData.equipped=!!owned;companions.visible=!!owned;}
    }
    function animateRaccoons(time,wet,giant){
      companions.visible=companions.userData.equipped;
      if(!companions.visible)return;
      const size=1/Math.max(1,runner.scale.x);
      for(const pet of pets){
        const {side,root,torso,snout,tail,wrist,cuffs,points,segments,sides}=pet;
        const beat=time*(wet?6.8:giant?10:12.4)+side*1.03;
        const bob=(wet?.012:.043)*Math.abs(Math.sin(beat));
        root.scale.setScalar(size*(wet?1.31:1.52));
        root.position.set(side*((wet?.51:.60)*size+.13),wet?.025:0,(.49+side*.12+.05*Math.cos(beat))*size);
        root.rotation.y=side*(.62+.08*Math.sin(time*3+side));
        torso.position.y=bob;
        torso.rotation.x=(wet?.045:.105)*Math.sin(beat);
        snout.rotation.y=side*(1.27+.28*Math.sin(time*1.9+side));
        snout.rotation.x=-.24-.06*Math.cos(beat);
        tail.rotation.y=side*(.09+.19*Math.sin(time*4+side));
        tail.rotation.x=-.19+.13*Math.cos(beat);
        for(const {paw,phase} of cuffs)paw.rotation.x=(wet?1.04:.91)*phase*Math.sin(beat);
        leashStart.set(0,-.04,0);leashEnd.set(0,.444,-.018);
        runner.worldToLocal(wrist.localToWorld(leashStart));
        runner.worldToLocal(torso.localToWorld(leashEnd));
        const dx=leashEnd.x-leashStart.x,dy=leashEnd.y-leashStart.y,dz=leashEnd.z-leashStart.z;
        // Sag between fist and harness. The end rings follow the moving joints exactly.
        for(let j=0;j<=segments;j++){
          const t=j/segments,arc=Math.sin(Math.PI*t);
          const x=leashStart.x+t*dx,y=leashStart.y+t*dy-.08*size*arc,z=leashStart.z+t*dz;
          for(let k=0;k<sides;k++){
            const a=k*tau/sides;
            points.setXYZ(j*sides+k,x,y+.019*size*Math.cos(a),z+.019*size*Math.sin(a));
          }
        }
        points.needsUpdate=true;
      }
    }
    function placeRunningFoot({s,hip,knee,ankle},t,hipHeight){
      const angle=t*tau;
      const forward=.335*Math.cos(angle+.36);
      const swing=Math.sin(Math.PI*clamp((t-.36)/.61,0,1));
      const toeOff=Math.sin(Math.PI*clamp((t-.16)/.66,0,1));
      const pitch=.13*Math.cos(angle)-.85*toeOff*toeOff;
      const sin=Math.sin(pitch),cos=Math.cos(pitch);
      // Roll the shoe from heel to toe on the floor, then lift it for recovery.
      const floor=Math.max(.062*cos-.151*sin,.078*cos-.049*sin,.056*cos+.052*sin);
      const ankleHeight=floor+.011+.27*swing*swing;
      const drop=hipHeight+hip.position.y-ankleHeight;
      const thigh=-knee.position.y,shin=-ankle.position.y;
      const bend=Math.acos(clamp((forward*forward+drop*drop-thigh*thigh-shin*shin)/(2*thigh*shin),-1,1));
      const reach=Math.atan2(forward,drop)+Math.atan2(shin*Math.sin(bend),thigh+shin*Math.cos(bend));
      hip.rotation.set(reach,0,-s*.06);
      knee.rotation.set(-bend,0,0);
      ankle.rotation.set(pitch-reach+bend,0,s*.06);
    }
    let lastTime=0, stride=0;
    function tick(time,mode='run',phase=0,speed=7,impact=0,impactSide=1,giant=false) {
      time=Number.isFinite(time)?time:0;
      const dt=clamp(time-lastTime,0,.10); lastTime=time;
      const velocity=Number.isFinite(speed)?Math.abs(speed):7;
      // A boot reaches the floor at phase .97, just before its next support phase.
      const lastHeel=Math.floor(stride/Math.PI+.06);
      stride+=dt*(giant?5.2+Math.min(velocity,17)*.19:10.4+Math.min(velocity,17)*.38);
      const p=clamp(Number.isFinite(phase)?phase:0,0,1);
      const run=mode==='run'?1:0, idle=mode==='idle'?1:0;
      const jump=mode==='jump' ? .55+.45*Math.sin(Math.PI*p):0;
      const slide=mode==='slide'?1:0,wet=mode==='wet';
      const step=Math.sin(stride), double=Math.cos(stride*2), breathe=Math.sin(time*2.7);
      pelvis.position.set(run*.012*step,.715+run*(.012-.017*double)+idle*.005*breathe-slide*.458,run*.008*double);
      pelvis.rotation.set(.025*run,-.063*step*run,.031*step*run+slide*.09);
      body.rotation.set(-.105*run-.19*jump+.65*slide+.011*breathe*idle,.122*step*run+slide*.11,-.049*step*run-.13*slide);
      head.rotation.set(.073*run+.11*jump-.54*slide+.01*breathe,.024*Math.sin(time*1.4)*idle-.064*step*run,-.015*step*run+.08*slide);
      for(const leg of legs) {
        const {s,hip,knee,ankle}=leg, f=step*s;
        const isLeft=s<0;
        hip.rotation.set(run*(.12+.75*f)+jump*(isLeft?1.08:.48)+slide*(isLeft?1.40:1.91),0,s*(-.04-.11*slide));
        const swing=Math.max(0,s*Math.cos(stride));
        knee.rotation.set(-.055-run*(.10+1.02*swing)-jump*(isLeft?1.42:.95)-slide*(isLeft?.09:1.40),0,0);
        ankle.rotation.set(.04+run*(.12-.20*f)+jump*.23-slide*(isLeft?.98:.33),0,s*.015);
      }
      for(const arm of arms) {
        const {s,shoulder,elbow,wrist}=arm, f=step*s;
        shoulder.rotation.set(-.08-run*(.14+.60*f)+jump*(s<0?-.54:.43)+slide*(s<0?-.44:.40),
          -.11*s,s*(.12+.045*run+.21*jump+.30*slide));
        elbow.rotation.set(.27+.50*run+.24*run*Math.max(0,-f)+jump*(s<0?.83:.68)+slide*(s<0?.26:.49),-.07*s,0);
        wrist.rotation.set(.08+.12*run*f,.055*s,0);
      }
      if(run&&!giant){
        const cycle=(stride/tau)%1, drive=Math.cos(tau*(cycle+.14));
        // Keep each boot on a narrow fore-aft track as the opposite knee rises.
        pelvis.position.set(.003*drive,.605-.003*double,0);
        pelvis.rotation.set(0,-.015*drive,.008*drive);
        body.rotation.set(-.285+.008*double,.14*drive,-.028*drive);
        head.rotation.set(.22,-.07*drive,.014*drive);
        for(const leg of legs)placeRunningFoot(leg,(cycle+(leg.s<0?.5:0))%1,pelvis.position.y);
        for(const {s,shoulder,elbow,wrist} of arms){
          const swing=-s*drive;
          shoulder.rotation.set(-.32+.98*swing,-s*(.10+.07*swing),s*(.16+.035*swing));
          elbow.rotation.set(1.35+.34*swing,-s*.15,0);
          wrist.rotation.set(.10-.15*swing,.12*s,0);
        }
      }else if(mode==='ride'){
        const seated=1-p;
        pelvis.position.set(0,.61-.15*seated,0);
        pelvis.rotation.set(0,0,0);body.rotation.set(-.22*seated,0,0);head.rotation.x=.12*seated;
        for(const {s,hip,knee,ankle} of legs){
          hip.rotation.set(.88*seated,0,s*.59*seated);
          knee.rotation.x=-1.42*seated;ankle.rotation.x=.33*seated;
        }
        for(const {s,shoulder,elbow} of arms){
          shoulder.rotation.set(.64*seated,-s*.18,s*(.22+.19*seated));
          elbow.rotation.x=.51+.27*seated;
        }
      }else if(wet){
        // Lying on his back, boots downstream, with both hands skimming the water.
        pelvis.position.set(0,.235+.008*Math.sin(time*7),0);
        pelvis.rotation.set(1.47,.015*Math.sin(time*4),.035*Math.sin(time*3));
        body.rotation.set(-.12,0,0);
        head.rotation.set(-.35,.05*Math.sin(time*3),0);
        for(const {s,hip,knee,ankle} of legs){
          hip.rotation.set(.21+.09*s,0,.20*s);
          knee.rotation.set(-.34-.10*s,0,0);
          ankle.rotation.set(.16,0,0);
        }
        for(const {s,shoulder,elbow,wrist} of arms){
          shoulder.rotation.set(.18,-s*.1,s*.92);
          elbow.rotation.set(.21,0,-s*.08);
          wrist.rotation.set(.09,0,-s*.22);
        }
      }
      if(sipStart!==null){
        const t=time-sipStart;
        if(t<0||t>=1.22)resetSip();
        else{
          const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
          const lift=smooth((t+.10)/.41)*(1-smooth((t-.83)/.39));
          const tip=smooth((t-.12)/.33)*(1-smooth((t-.84)/.26));
          const {shoulder,elbow,wrist}=drinkingHand;
          shoulder.rotation.x=mix(shoulder.rotation.x,.84,lift);
          shoulder.rotation.y=mix(shoulder.rotation.y,.06,lift);
          shoulder.rotation.z=mix(shoulder.rotation.z,.38,lift);
          elbow.rotation.x=mix(elbow.rotation.x,2.14,lift);
          wrist.rotation.z=-.14*lift;head.rotation.x-=.11*tip;
          // Aim the lip toward the helmet intake in wrist coordinates, even while turning or jumping.
          mouth.set(.089,.044,-.154);
          head.updateWorldMatrix(true,false);wrist.updateWorldMatrix(true,false);
          head.localToWorld(mouth);wrist.worldToLocal(mouth);mouth.sub(flask.position).normalize();
          mouth.lerp(up,1-tip).normalize();flask.quaternion.setFromUnitVectors(up,mouth);
          flask.scale.setScalar(.84+.16*lift);
        }
      }
      if(impact>0){
        body.rotation.x+=.56*impact;
        body.rotation.z+=.18*impactSide*impact;
        head.rotation.x+=.23*impact;
        for(const {s,shoulder,elbow} of arms){
          shoulder.rotation.z+=s*impact*.98;
          shoulder.rotation.x+=impact*(s===impactSide?.94:.45);
          elbow.rotation.x+=impact*.30;
        }
        for(const {s,hip,knee} of legs){
          hip.rotation.x+=impact*(s===impactSide?.64:-.36);
          knee.rotation.x-=impact*.55;
        }
      }
      if (run && (giant || impact>0)) {
        let sole=Infinity;
        for (const {hip,knee,ankle} of legs) {
          for (const [footY,footZ] of [[-.062,-.151],[-.078,-.049],[-.056,.052]]) {
            vp.set(0,footY,footZ);
            for(const joint of [ankle,knee,hip]) vp.applyQuaternion(joint.quaternion).add(joint.position);
            vp.applyQuaternion(pelvis.quaternion);
            sole=Math.min(sole,vp.y);
          }
        }
        pelvis.position.y=-sole+.004+(giant?.018*Math.max(0,-double):0);
      }
      if(companions)animateRaccoons(time,wet,giant);
      // World translation and yaw stay on the roots under the game's ownership.
      vine.rotation.set(-.030+.029*Math.sin(time*2.1),.045*Math.sin(time*1.2),.052*Math.sin(time*2.6));
      vine.position.y=.011*(1+Math.sin(time*5.2));
      const heel=Math.floor(stride/Math.PI+.06);
      if(run&&!giant&&heel!==lastHeel)return heel%2?'stepL':'stepR';
    }
    tick(0,'idle',0,0);
    function mouthPosition(target){return head.localToWorld(target.set(.089,.044,-.154));}
    return {runner,cucumber,tick,makeObstacle,sip,resetSip,setRaccoons,mouthPosition};
  };
})(typeof window!=='undefined' ? window : globalThis);

(function (root) {
  'use strict';

  function createRunWorld(THREE, scene) {
    const PI = Math.PI, TAU = Math.PI * 2;
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const mix = (a, b, t) => a + (b - a) * t;
    function hash(n) {
      let h = Math.imul(n | 0, 374761393);
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    }
    function smooth(t) { t = clamp(t); return t * t * (3 - 2 * t); }

    const rootGroup = new THREE.Group();
    rootGroup.name = 'Gut passage and diner';
    scene.add(rootGroup);

    let route=createRunRoute(), routeSeed=route.seed;
    function baseSample(distance) { return route.sample(distance); }
    // A marked junction replaces a short stretch with a straight approach,
    // a circular elbow and a straight exit. Carry the exit's rigid transform
    // into subsequent curves so neither the floor nor the camera snaps back.
    const turns=[];
    let carried={x:0,z:0,yaw:0,c:1,n:0};
    const turnAngle=1.24,turnRadius=5.4,arcLength=turnRadius*turnAngle;
    function turnStart(center){return center-1.8;}
    function turnExit(center){return turnStart(center)+arcLength;}
    function transform(p,t) {
      return {x:t.x+p.x*t.c+p.z*t.n,y:p.y,z:t.z-p.x*t.n+p.z*t.c,heading:p.heading+t.yaw};
    }
    function turnPoint(c,distance,y) {
      const d=distance-c.entry, straightApproach=turnStart(c.center)-c.entry;
      const along=Math.max(0,d-straightApproach);
      const a=Math.min(along/turnRadius,turnAngle),tail=Math.max(0,along-arcLength);
      const straight=Math.min(d,straightApproach)+turnRadius*Math.sin(a)+tail*Math.cos(a);
      const side=-c.sign*(turnRadius*(1-Math.cos(a))+tail*Math.sin(a));
      return {x:c.start.x+c.c*side-c.n*straight,y,z:c.start.z-c.n*side-c.c*straight,heading:c.start.heading+c.sign*a};
    }
    function sample(s) {
      const p=baseSample(s);
      for(let i=turns.length-1;i>=0;i--){
        const corner=turns[i];
        if(s>=corner.end)return transform(p,corner.after);
        if(s>=corner.entry)return turnPoint(corner,s,p.y);
      }
      return transform(p,carried);
    }
    function setTurns(centers,viewer) {
      while(turns.length&&turns[0].end<viewer-50){
        const gone=turns.shift();carried=gone.after;
        rootGroup.remove(gone.wall);gone.wall.geometry.dispose();
      }
      let firstChange=Infinity;
      // A newly chosen restaurant may reschedule still-distant events.
      // Drop downstream transforms derived from any superseded future elbow.
      const replaced=turns.findIndex(c=>c.entry>viewer && !centers.includes(c.center));
      if(replaced>=0){
        firstChange=turns[replaced].entry;
        for(const c of turns.splice(replaced)){rootGroup.remove(c.wall);c.wall.geometry.dispose();}
      }
      for(const s of centers){
        if(s<viewer-12||turns.some(c=>c.center===s))continue;
        // The chase camera trails the runner by nearly seven metres. Keep it
        // on the approach tangent even at the first warning, 18–20m upstream.
        // Consecutive marked turns may share a straight, never an elbow.
        const previous=turns[turns.length-1];
        const entry=Math.max(s-33,previous?previous.end:-Infinity),end=s+17,start=sample(entry);
        const sign=baseSample(s+3.5).heading>baseSample(s-3.5).heading?1:-1;
        const c={center:s,entry,end,start,sign,c:Math.cos(start.heading),n:Math.sin(start.heading)};
        const baseline=baseSample(end),finish=turnPoint(c,end,baseline.y);
        const yaw=finish.heading-baseline.heading,co=Math.cos(yaw),si=Math.sin(yaw);
        c.after={x:finish.x-baseline.x*co-baseline.z*si,z:finish.z+baseline.x*si-baseline.z*co,yaw,c:co,n:si};
        c.wall=buildTurnWall(c);
        turns.push(c);firstChange=Math.min(firstChange,entry);
      }
      if(firstChange===Infinity)return;
      for(const [idx,g] of Array.from(chunks))if((idx+1)*CHUNK>=firstChange){
        dropChunk(g);chunks.delete(idx);addChunk(idx);
      }
      if(restaurant && restaurantS>=firstChange){
        const f=sample(restaurantS);
        restaurant.position.set(f.x,f.y,f.z);restaurant.rotation.y=f.heading;
      }
    }
    function frame(s) {
      const f = sample(s);
      f.c = Math.cos(f.heading); f.n = Math.sin(f.heading);
      return f;
    }
    function point(f, lateral, height, forward = 0) {
      return [f.x + lateral * f.c - forward * f.n, f.y + height,
              f.z - lateral * f.n - forward * f.c];
    }

    function color(hex) {
      const c = new THREE.Color(hex).convertSRGBToLinear();
      return [c.r, c.g, c.b];
    }
    function blend(a, b, x) {
      const t = clamp(x);
      return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
    }
    function intensity(c, q) { return [c[0] * q, c[1] * q, c[2] * q]; }
    const colors = {};
    const paint = {
      pit: 0x21112f, grape: 0x511f69, fold: 0x923eb1, crest: 0xbd68ce, shine: 0xeec6f7,
      road: 0x6349ae, roadLit: 0xab94ef, roadRim: 0x583d87, cut: 0x3b235e,
      pad: 0x693c91, padLit: 0xa474c6, lampDark: 0x6d4898, lamp: 0xcea9f4,
      lampCore: 0xf4e8ff, laneEdge: 0xd2b9fa
    };
    for (const k in paint) colors[k] = color(paint[k]);

    // The three kinds of lining grow into one another on both banks. Their placement
    // only depends on the run seed and distance, including after a chunk is rebuilt.
    const chamberNames=['葡萄环褶','靛紫绒毛','绛紫绸壁'];
    let openingChamber=Math.floor(hash(routeSeed^0x4618)*3);
    let recentBlock=-1, recentChambers=null;
    const indigo={
      shade:color(0x251940),wall:color(0x55467e),ridge:color(0x9388d9),glint:color(0xcdc9ff),
      stalk:color(0x6a60a6),stalkTip:color(0xc9c0f5),road:color(0x817bc5),edge:color(0xd8caff)
    };
    const plum={
      shade:color(0x4b2649),wall:color(0x75466e),sheen:color(0xbd80a3),glint:color(0xe1b1c8),
      bank:color(0x945b86),road:color(0xa782b3),edge:color(0xf1d5ee)
    };
    function chambersIn(block) {
      if(recentBlock===block)return recentChambers;
      const key=routeSeed+block*137,blockStart=198*block;
      const anchor=i=>i===0?openingChamber:Math.floor(hash(routeSeed+i*137+401)*3);
      const a=anchor(block),next=anchor(block+1);
      const c=a===next?(a+1+Math.floor(hash(key+97)*2))%3:3-a-next;
      const first=45+43*hash(key+211);
      const low=Math.max(45,198-first-88),high=Math.min(88,198-first-45);
      const second=mix(low,high,hash(key+307));
      recentBlock=block;
      recentChambers={types:[a,3-a-c,c,next],bounds:[blockStart,blockStart+first,blockStart+first+second,blockStart+198]};
      return recentChambers;
    }
    function lining(distance) {
      const s=Math.max(0,distance), {types,bounds}=chambersIn(Math.floor(s/198));
      const n=s<bounds[1]?0:s<bounds[2]?1:2, a=types[n],b=types[n+1];
      const start=bounds[n],end=bounds[n+1],transition=smooth((s-end+14)/14);
      return {a,b,start,end,transition,fringe:(a===1?1-transition:0)+(b===1?transition:0),
        silk:(a===2?1-transition:0)+(b===2?transition:0)};
    }
    function terrainAt(s) {
      const t=lining(s);
      return {name:chamberNames[t.a],nextName:chamberNames[t.b],start:t.start,end:t.end,transition:t.transition};
    }

    class Batch {
      constructor() { this.p = []; this.c = []; this.uv = []; this.i = []; }
      vertex(p, c, u = 0, v = 0) {
        const id = this.p.length / 3;
        this.p.push(p[0], p[1], p[2]); this.c.push(c[0], c[1], c[2]);
        this.uv.push(u, v);
        return id;
      }
      quad(a,b,c,d) { this.i.push(a,b,d,b,c,d); }
      grid(rows, cols, make) {
        const start = this.p.length / 3;
        for (let j = 0; j <= rows; j++) {
          for (let i = 0; i <= cols; i++) {
            make(j, i);
            if (j && i) {
              const n = start + j * (cols + 1) + i;
              this.quad(n - cols - 2, n - cols - 1, n, n - 1);
            }
          }
        }
      }
      mesh(mat) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
        g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
        g.setIndex(this.i); g.computeBoundingSphere();
        return new THREE.Mesh(g, mat);
      }
    }

    const material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    function buildTurnWall(corner) {
      // The wall closes the incoming tangent. Its free edge clears the
      // outside of the drivable elbow, including the player's dodge motion.
      const batch=new Batch(),w=8.6,edge=-2.56,zBack=-.82;
      const jam=color(0x66224e),rose=color(0xb64676),lip=color(0xe388b6);
      const ink=color(0x3a193b),cream=color(0xffe69b);
      function crown(x){return 4.13+2.33*smooth((x-edge)/5.4)+.20*Math.sin(.89*x)+.075*Math.cos(2.65*x);}
      function fold(x,y){return y*4.75+.29*x+.41*Math.sin(.90*x+.65*y);}
      function face(x,y){return .055*Math.cos(x*1.52)+.125*Math.cos(fold(x,y))+.028*Math.sin(x*3.75-y*.9);}
      batch.grid(46,32,(row,col)=>{
        const x=edge+w*col/32,y=-.45+(crown(x)+.45)*row/46,z=face(x,y);
        const ridge=.5+.5*Math.sin(fold(x,y)+.90);
        let tint=blend(jam,rose,.17+.51*ridge+.13*Math.cos(x*1.2+y*.7)+.05*Math.cos(x*2.6-y*1.8));
        tint=blend(tint,lip,.34*ridge**8);
        batch.vertex([x,y,z],tint);
      });
      for(const x of [edge,edge+w])batch.grid(14,2,(r,k)=>{
        const y=-.45+(crown(x)+.45)*r/14;
        batch.vertex([x,y,mix(face(x,y),zBack,k/2)],blend(jam,rose,.5*(1-k/2)));
      });
      batch.grid(3,26,(r,col)=>{
        const x=edge+w*col/26,y=crown(x);
        batch.vertex([x,y+.12*Math.sin(r/3*PI),mix(face(x,y),zBack,r/3)],blend(rose,lip,1-r/3));
      });
      // Branching strands bind the front fold into the roof of the tunnel.
      // Their surface depth follows the ribs, right down to each fork.
      function strand(x,y,dx,dy,radius){
        batch.grid(12,1,(j,i)=>{
          const t=j/12,half=radius*(.25+.75*(1-t));
          const px=x+dx*t+.075*Math.sin(t*PI*2)+half*(2*i-1),py=y+dy*t;
          batch.vertex([px,py,face(px,py)+.017],blend(jam,lip,.39+.13*i));
        });
      }
      for(let i=0;i<9;i++){
        const x=edge+.3+i*.92, y=2.36+.15*Math.sin(i), dx=.23*Math.sin(i*2.84), dy=crown(x)-y-.20;
        strand(x,y,dx,dy,.019);
        strand(x+dx*.5,y+dy*.5,.34*(i%2?1:-1),dy*.28,.012);
      }
      function panel(x0,y0,x1,y1,z,col){
        const a=batch.vertex([x0,y0,z],col),b=batch.vertex([x1,y0,z],col),
          c=batch.vertex([x1,y1,z],col),d=batch.vertex([x0,y1,z],col);
        batch.quad(a,b,c,d);
      }
      // Inset amber chevrons form a horizontal line across the blocked face;
      // viewed edge-on from the exit, the wall has a painted top and return.
      panel(edge+.04,1.29,edge+w-.06,2.28,.23,ink);
      for(let i=0;i<8;i++){
        const x=edge+.23+i*1.04,y=1.78;
        const pts=[[.12,0],[.52,.35],[.83,.35],[.45,0],[.83,-.35],[.52,-.35]];
        const p=pts.map(([dx,dy])=>batch.vertex([x+dx,y+dy,.234],cream));
        batch.quad(p[0],p[1],p[2],p[3]);batch.quad(p[0],p[3],p[4],p[5]);
      }
      const wall=batch.mesh(material);
      const origin=turnPoint(corner,turnStart(corner.center),baseSample(corner.center).y);
      wall.position.set(origin.x-corner.n*8,origin.y,origin.z-corner.c*8);
      wall.rotation.y=corner.start.heading;wall.scale.x=corner.sign;
      wall.name='封路肠壁';rootGroup.add(wall);
      return wall;
    }
    function finishTexture(cv) {
      const t = new THREE.CanvasTexture(cv);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
      return t;
    }
    function wallTexture() {
      const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
      const ctx=cv.getContext('2d');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,512);
      ctx.lineCap='round';ctx.lineJoin='round';
      // Three uninterrupted, open-ended strokes follow the length of the passage.
      for(let j=0;j<3;j++){
        const center=(j+.45)*1024/3, phase=j*2.1;
        ctx.beginPath();
        for(let y=0;y<=512;y+=4){
          const t=TAU*y/512, x=center+19*Math.sin(t+phase)+6*Math.sin(2*t-phase);
          if(y===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.strokeStyle='rgba(121,92,155,.14)';ctx.lineWidth=2.0;ctx.stroke();
      }
      return finishTexture(cv);
    }
    function surfaceTexture() {
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,256,512);
      // Keep the centre of the lane quiet; allow only a few long lengthwise fibers.
      for (let i=0;i<6;i++) {
        const x=(i+.45)*256/6;
        ctx.beginPath();
        for(let y=0;y<=512;y+=8) {
          const xx=x+1.7*Math.sin(TAU*y/512+i);
          if(y===0)ctx.moveTo(xx,y);else ctx.lineTo(xx,y);
        }
        ctx.lineWidth=.8;ctx.strokeStyle='rgba(128,103,162,.065)';ctx.stroke();
      }
      return finishTexture(cv);
    }
    const roadTexture = surfaceTexture(), skinTexture = wallTexture();
    const wallMaterial=new THREE.MeshBasicMaterial({
      vertexColors:true,side:THREE.DoubleSide,map:skinTexture
    });
    const roadMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true, side: THREE.DoubleSide, map: roadTexture, polygonOffset: true,
      polygonOffsetFactor: -1, polygonOffsetUnits: -1
    });
    const CHUNK = 12, chunks = new Map();
    let cliffs=[],wetSectionsSeen=[],sideGaps=[];
    const cliffHalf=1.6;
    function brokenEdge(x) { return .11*Math.sin(x*4.2)+.08*Math.cos(x*7.8)-.07*Math.cos(x*2); }
    const skinRows = 40, angular = 66;

    function shell(s, a, zone) {
      const si = Math.sin(a), co = Math.cos(a);
      const axial = s * 0.93 + .92*Math.sin(s*.103) + .40*Math.sin(s*.23 + a*2);
      const u = axial + .91*Math.sin(a*2.0+s*.073) + .72*Math.cos(a*3.0-s*.085);
      const fold = Math.pow(.5+.5*Math.cos(u), 2.2);
      const lip = Math.pow(.5+.5*Math.cos(u-.51), 8.2);
      const body = .5+.5*Math.sin(a*3.0 + s*.15);
      const vestibule = 1.23 * (1 - smooth((s + 1) / 10)) * smooth((s + 38) / 15);
      const inlet = .80 * Math.exp(-((s-8.8)*(s-8.8))/3.6);
      const radial = .50+.36*body+.17*Math.sin(a + s*.07);
      const r = (6.0 + vestibule - inlet + .27*Math.sin(a*4+s*.105) - radial*fold);
      const ry = (4.82 + vestibule*.52 - inlet*.50 + .22*Math.cos(a*3-s*.087) - .72*radial*fold);
      let x = r * co + .16*Math.sin(s*.114);
      let y = 2.83 + ry * si + .16*Math.sin(s*.084+a*3);
      const lightSide = .57+.29*Math.sin(a+.48) - .12*Math.cos(a*2.0-.3);
      const mottling = .045*Math.cos(a*12+1.7*Math.sin(s*.25)) + .025*Math.sin(s*2.65+a*6);
      let col = blend(colors.pit, colors.grape, .20+.37*lightSide+.20*body);
      col = blend(col, colors.fold, clamp(.05+.84*fold*(.6+.40*lightSide)+mottling));
      col = blend(col, colors.crest, lip * (.28+.34*lightSide) * (.7+.30*body));
      // Thin reflected streaks skim selected fold crests, like painted highlights.
      const glint = Math.pow(.5+.5*Math.cos(u-.80), 22)*Math.pow(.5+.5*Math.cos(a*4+s*.19),5);
      col = blend(col, colors.shine, glint * (.12+.15*lightSide));
      if(zone.fringe>0) {
        // Long, swept flutes replace the transverse folds inside the villus chamber.
        const wave=a*11+.76*Math.sin(s*.15)+.25*Math.cos(a*3-s*.31);
        const cord=(.5+.5*Math.cos(wave))**2.3;
        const sparkle=(.5+.5*Math.cos(wave-.6))**10;
        const depth=.33+radial*fold*.6-.85*cord;
        x+=zone.fringe*co*depth;y+=zone.fringe*si*(depth+.36);
        let ink=blend(indigo.shade,indigo.wall,.28+.49*lightSide+.11*body);
        ink=blend(ink,indigo.ridge,.15+.58*cord);
        ink=blend(ink,indigo.glint,.36*sparkle*(.56+.44*lightSide));
        col=blend(col,ink,zone.fringe);
      }
      if(zone.silk>0) {
        // Two wide satin bands sweep along the tunnel on an open helix.
        const twist=2*a+s*.090+.36*Math.sin(s*.059);
        const drape=Math.sin(twist), swept=.5+.5*Math.cos(twist-.45);
        const radius=6.72+vestibule-inlet+.38*drape;
        const ceiling=5.53+.52*vestibule-.48*inlet+.37*drape;
        x=mix(x,radius*co+.12*Math.sin(s*.09),zone.silk);
        y=mix(y,2.91+ceiling*si,zone.silk);
        let ink=blend(plum.shade,plum.wall,.35+.48*lightSide);
        ink=blend(ink,plum.sheen,.11+.68*swept*swept);
        ink=blend(ink,plum.glint,.32*(.5+.5*Math.cos(twist-.89))**9);
        col=blend(col,ink,zone.silk);
      }
      return {x,y,col};
    }
    function heightAt(q) {
      const a = Math.abs(q);
      return .014 * (1 - Math.min(1, q*q/(2.3*2.3))) + .065 * smooth((a-1.92)/.38);
    }
    function egg(batch, f, x, y, fw, rx, ry, rz, lo, hi, lean = 0) {
      const around = 9, rows = 6;
      batch.grid(rows,around,(j,i)=>{
        const a = i / around * TAU, lat = -PI/2 + PI*j/rows;
        const c = Math.cos(lat), h = Math.sin(lat), side = c*Math.cos(a), depth = c*Math.sin(a);
        const light = clamp(.53+.36*h-.24*side-.15*depth);
        batch.vertex(point(f,x+rx*side+lean*(h+1)*.5,y+ry*h,fw+rz*depth),blend(lo,hi,light));
      });
    }
    function tissueFloor(s, x) {
      const a = Math.abs(x);
      const wave = Math.sin(1.08*s + .8*x + .70*Math.sin(s*.19))*.48 + .5;
      const bank=-.22 + .08*wave + .12*smooth((a-2.37)/.90) + .26*smooth((a-3.0)/1.45)*wave;
      const shoulder=smooth((a-2.55)/1.25);
      const silk=-.20+shoulder*(.19+.24*(.5+.5*Math.cos(.09*s+1.55*a)));
      return mix(bank,silk,lining(s).silk);
    }
    function villus(batch,f,x,y,height,width,side,phase) {
      // The longer finger-shaped villi stand on the bank and twist away from the lane.
      batch.grid(8,8,(j,i)=>{
        const t=j/8,a=i*TAU/8, lobe=(.23+.77*Math.sin(Math.PI*(.10+.90*t))**.61)*(1-.22*t);
        const lean=side*height*(.20*t*t+.04*Math.sin(phase+t*3.4)*t);
        const sway=.19*height*Math.sin(1.8*t+phase)*t*t;
        const rim=.36+.34*t+.23*Math.cos(a+.58),tone=blend(indigo.stalk,indigo.stalkTip,rim);
        batch.vertex(point(f,x+lean+width*lobe*Math.cos(a),y+height*t,
          sway+width*.85*lobe*Math.sin(a)),tone);
      });
    }
    function roadColor(s,x) {
      const a = Math.abs(x);
      const lit = .62 - .25 * Math.pow(a/2.30, 2) + .066*Math.sin(s*.27+x*.85)
                 + .068*Math.cos(2.7*x+.60*Math.sin(s*.18));
      let c = blend(colors.road,colors.roadLit,lit);
      c = blend(c,colors.roadRim,.44*smooth((a-1.75)/.33));
      const zone=lining(s), edge=smooth((a-1.34)/.81);
      if(zone.fringe>0){
        const grain=(.5+.5*Math.cos(x*6+.44*Math.sin(s*.32)))**4;
        c=blend(c,intensity(indigo.road,.78+.18*grain-.21*edge),zone.fringe*.85);
      }
      if(zone.silk>0){
        const streak=.5+.5*Math.cos(x*1.5+.20*Math.sin(s*.16));
        c=blend(c,intensity(plum.road,.85+.11*streak-.19*edge),zone.silk*.90);
      }
      const edgeColor=blend(blend(colors.laneEdge,indigo.edge,zone.fringe),plum.edge,zone.silk);
      c = blend(c,edgeColor,.84*Math.exp(-Math.pow((a-2.21)/.06,2)));
      return c;
    }
    function addChunk(index) {
      const from=index*CHUNK, skin=new Batch(), wall=new Batch(), road=new Batch();
      const to=from+CHUNK;
      const nearby=cliffs.filter(s=>s+6>=from && s-6<=to);
      const gaps=sideGaps.filter(g=>g.end>=from-2&&g.start<=to+2);
      const cutAt=(s,side,margin)=>gaps.some(g=>g.side===side&&s>=g.start-margin&&s<=g.end+margin);
      const frames=Array.from({length:skinRows+1},(_,j)=>frame(from+CHUNK*j/skinRows));
      const liningRows=frames.map((_,j)=>lining(from+CHUNK*j/skinRows));
      wall.grid(skinRows,angular,(j,i)=>{
        const s=from+CHUNK*j/skinRows;
        const p=shell(s,i/angular*TAU,liningRows[j]);
        for(const center of nearby) {
          const depth=smooth((6-Math.abs(s-center))/3.3)*smooth((1-p.y)/2.6);
          if(depth){p.y-=5.2*depth;p.col=intensity(p.col,1-.84*depth);}
        }
        for(const gap of gaps){
          const edge=Math.min(s-gap.start,gap.end-s);
          const depth=smooth((edge+1.5)/1.5)*smooth((1-p.y)/2.4)*smooth((p.x*gap.side+1.1)/1.1);
          if(depth){p.y-=5.8*depth;p.col=intensity(p.col,1-.8*depth);}
        }
        wall.vertex(point(frames[j],p.x,p.y),p.col,i/angular,s/15.7);
      });
      if (index === 0) {
        // Two rounded folds form the opening valve. The lower arc disappears
        // into the verge, leaving the entire playable width and camera line free.
        for(let ring=0;ring<2;ring++) {
          const base=ring ? 7.95 : 6.35;
          skin.grid(14,88,(j,i)=>{
            const a=TAU*i/88, q=TAU*j/14;
            const ripple=.15*Math.cos(5*a+.52*ring)+.09*Math.sin(3*a-.6);
            const r=(ring?.36:.44) * (1+.17*Math.cos(4*a+.64));
            const depth=base+.24*Math.cos(3*a+.63*ring)+r*Math.sin(q);
            const f=frame(depth), dx=4.63+.16*ring+ripple+r*Math.cos(q);
            const dy=4.29+.11*ring+ripple+r*Math.cos(q);
            const sheen=.5+.5*Math.cos(a-.65);
            const lit=clamp(.45+.35*Math.cos(q-2.55)+.10*Math.sin(a)+.06*sheen);
            let c=blend(colors.grape,colors.crest,.12+lit*.83);
            c=blend(c,colors.shine,.22*Math.pow(Math.max(0,Math.cos(q-3.55)),8)*sheen);
            skin.vertex(point(f,dx*Math.cos(a),2.13+dy*Math.sin(a)),c);
          });
        }
      }
      // Cut both the road and its underlying verge so a jump spans real open space.
      const bounds=[from,to];
      for(const s of nearby)bounds.push(s-cliffHalf,s+cliffHalf);
      for(const g of gaps)bounds.push(g.start,g.end);
      const cuts=bounds.filter(s=>s>=from&&s<=to).sort((a,b)=>a-b);
      function rowS(a,b,t,x) {
        const s=mix(a,b,t);
        for(const center of nearby){
          const lipDistance=Math.abs(Math.abs(s-center)-cliffHalf);
          if(lipDistance<.8)return s+brokenEdge(x)*(1-smooth(lipDistance/.8));
        }
        return s;
      }
      const vergeSamples=[-5.8,-5.10,-4.65,-4.26,-3.91,-3.50,-3.15,-2.87,-2.64,-2.42,-2.30,0,
                         2.30,2.42,2.64,2.87,3.15,3.50,3.91,4.26,4.65,5.10,5.8];
      const cross=[-2.30,-2.26,-2.21,-2.16,-2.06,-1.88,-1.48,-1.0,-.55,0,.55,1.0,1.48,1.88,2.06,2.16,2.21,2.26,2.30];
      for(let i=1;i<cuts.length;i++){
        const start=cuts[i-1],end=cuts[i],mid=(start+end)*.5;
        if(end<=start||nearby.some(s=>Math.abs(mid-s)<cliffHalf))continue;
        const gap=gaps.find(g=>mid>=g.start&&mid<g.end);
        const verge=gap?vergeSamples.filter(x=>x*gap.side<=0):vergeSamples;
        const surface=gap?cross.filter(x=>x*gap.side<=0):cross;
        const vergeRows=Math.max(1,Math.ceil((end-start)*2)),roadRows=Math.max(1,Math.ceil((end-start)*20/CHUNK));
        skin.grid(vergeRows,verge.length-1,(j,i)=>{
          const x=verge[i],s=rowS(start,end,j/vergeRows,x), f=frame(s);
          const a=Math.abs(x), v=.5+.5*Math.sin(1.08*s+.8*x+.70*Math.sin(s*.19));
          const shadow = smooth((a-2.26)/.5);
          let col = blend(colors.cut,colors.pad,shadow*(.36+.53*v));
          col=blend(col,colors.padLit,.23*v*v*smooth((a-2.8)/.8));
          const zone=lining(s);
          col=blend(col,blend(indigo.shade,indigo.stalk,.19+.30*v),zone.fringe);
          const sweep=.5+.5*Math.cos(.09*s+1.55*a);
          col=blend(col,blend(plum.shade,plum.bank,.30+.50*sweep),zone.silk);
          skin.vertex(point(f,x,tissueFloor(s,x)),col);
        });
        road.grid(roadRows,surface.length-1,(j,i)=>{
          const x=surface[i],s=rowS(start,end,j/roadRows,x);
          road.vertex(point(frame(s),x,heightAt(x)-.014),roadColor(s,x),x*.20,s*.105);
        });
        if(gap){
          // Keep the exposed cut face attached to the safe half even across chunk boundaries.
          skin.grid(roadRows,3,(j,k)=>{
            const f=frame(mix(start,end,j/roadRows));
            const x=[0,0,0,5.8*gap.side][k],y=[.005,-.36,-5.2,-5.2][k];
            skin.vertex(point(f,x,y),[colors.roadRim,colors.cut,colors.pit,colors.pit][k]);
          });
          for(const lip of [gap.start,gap.end]){
            if(lip!==start&&lip!==end)continue;
            const f=frame(lip);
            skin.grid(1,10,(j,k)=>{
              const x=gap.side*5.8*k/10;
              const y=Math.abs(x)<=2.3?heightAt(x)-.014:tissueFloor(lip,x);
              skin.vertex(point(f,x,j?-5.2:y),j?colors.pit:colors.roadRim);
            });
          }
        }
      }
      for(const center of nearby)for(const sign of [-1,1]){
        const edge=center+sign*cliffHalf;
        if(edge<from||edge>=to)continue;
        const xs=[-5.8,-4.4,-3.5,-2.65,...cross,2.65,3.5,4.4,5.8];
        const levels=[0,.10,.29,.84,1.65,3.6,6.0];
        skin.grid(levels.length-1,xs.length-1,(j,i)=>{
          const x=xs[i],f=frame(edge+brokenEdge(x)-sign*(j?.06*Math.sin(x*5+j):0));
          const fascia=j===0?colors.laneEdge:j===1?colors.crest:j===2?colors.cut:colors.pit;
          const rim=Math.abs(x)<=2.30?heightAt(x)-.014:tissueFloor(edge,x);
          skin.vertex(point(f,x,rim-levels[j]),intensity(fascia,.75+.25*Math.cos(x*4+j)));
        });
      }
      // Broad rounded papillae sit beyond the luminous road seam. Their sizes,
      // colors, and leaning angles vary on both sides of the passage.
      for (let slot=0;slot<28;slot++) {
        const n = index*70+slot, sign=slot%2?1:-1;
        const s=from+(Math.floor(slot/2)+.2+.6*hash(n*95+6))*CHUNK/14;
        if(cutAt(s,sign,.55)||nearby.some(center=>Math.abs(s-center)<cliffHalf+.22))continue;
        const lateral=3.47+hash(n*79+5)*1.17;
        const f=frame(s), h=.22+.58*Math.pow(hash(n*27+4),1.8);
        const rad=.12+.22*hash(n*426+7), x=sign*lateral;
        const floor=tissueFloor(s,x);
        const z=lining(s), dice=hash(n*691+137), phase=TAU*hash(n*47+13);
        // The satin chamber has continuous low shoulders. On the other banks
        // silhouettes stand singly, with a clear gap on either side.
        if(dice<z.silk || Math.floor(slot/2)%2===1)continue;
        if(dice<z.silk+z.fringe){
          villus(skin,f,x,floor-.025,.76+1.48*hash(n*439+13),rad*.85,sign,phase);
          continue;
        }
        const top=blend(colors.pad,colors.padLit,.35+.63*hash(n*41));
        egg(skin,f,x,floor+h*.53,0,rad*1.1,h*.85,rad*(1.3+.61*hash(n+913)),
            blend(colors.cut,colors.pad,hash(n+441)*.23),top,sign*rad*.74);
      }
      // Lavender light organs separate the running surface from the darker verge.
      for (const ofs of [2.25,8.25]) for (const sign of [-1,1]) {
        const s=from+ofs, f=frame(s), x=sign*2.66;
        if(cutAt(s,sign,.45)||nearby.some(center=>Math.abs(s-center)<cliffHalf+.45))continue;
        egg(skin,f,x,-.076,0,.235,.18,.44,colors.cut,colors.lampDark);
        const z=lining(s);
        const glow=blend(blend(colors.lamp,indigo.edge,z.fringe),plum.edge,z.silk);
        egg(skin,f,x,.084,0,.115,.076,.255,glow,colors.lampCore);
      }
      const group=new THREE.Group();
      group.add(wall.mesh(wallMaterial),skin.mesh(material),road.mesh(roadMaterial));
      rootGroup.add(group); chunks.set(index,group);
    }

    // All restaurant components use the same tangent frame as the playable
    // route. Both portals and the middle of the diner are physically open.
    let restaurant=null, restaurantS=null;
    const dinerMats=[];
    function fill(hex) {
      const m = new THREE.MeshBasicMaterial({color:new THREE.Color(hex).convertSRGBToLinear()});
      dinerMats.push(m); return m;
    }
    const diner = {
      wine:fill(0x662437), enamel:fill(0xb63c40), brick:fill(0x893a43), burgundy:fill(0x73343c),
      ink:fill(0x412a38), gold:fill(0xf3af65), ivory:fill(0xffe7b5), glass:fill(0x3b555a),
      glassLit:fill(0x76979a), tile:fill(0xe4c4a0), turquoise:fill(0x6ac5b5)
    };
    function makeSign() {
      const cv=document.createElement('canvas');cv.width=768;cv.height=160;
      const ctx=cv.getContext('2d');
      ctx.fillStyle='#712637';ctx.fillRect(0,0,768,160);
      ctx.fillStyle='#9d3939';ctx.fillRect(7,7,754,146);
      ctx.strokeStyle='#f4bc77';ctx.lineWidth=4;ctx.strokeRect(12,12,744,136);
      for(let i=0;i<4;i++) {
        for(const x of [56,712]) {
          const w= i===1||i===2 ? 37:22;
          ctx.fillStyle='#fac88a';ctx.fillRect(x-w/2,47+18*i,w,3);
        }
      }
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#ffeab7';ctx.font='900 88px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
      ctx.fillText('六七餐厅',384,83);
      const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;
      return t;
    }
    const signTexture=makeSign();
    const signMat=new THREE.MeshBasicMaterial({map:signTexture,side:THREE.DoubleSide});
    dinerMats.push(signMat);
    function box(g,x,y,z,w,h,d,mat) {
      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      m.position.set(x,y,z);g.add(m);return m;
    }
    function setRestaurant(distance) {
      if (distance===restaurantS) return;
      if(restaurant) {
        rootGroup.remove(restaurant);
        restaurant.traverse(o=>{ if (o.geometry) o.geometry.dispose(); });
        restaurant=null;
      }
      restaurantS=distance;
      if(distance==null) return;
      const g=new THREE.Group(), f=sample(distance);
      g.name='六七餐厅';
      g.position.set(f.x,f.y,f.z);g.rotation.y=f.heading;
      const front=0, W=4.87, opening=2.78, wing=W-opening;
      for(const side of [-1,1]) {
        const cx=side*(W-wing*.5);
        box(g,cx,1.80,front,wing,3.60,.34,diner.brick);
        box(g,cx,.55,.20,wing-.10,.90,.10,diner.enamel);
        box(g,cx,2.07,.20,wing-.24,1.52,.10,diner.ivory);
        box(g,cx,2.07,.265,wing-.38,1.37,.05,diner.glass);
        box(g,cx,2.09,.32,.055,1.36,.035,diner.gold);
        box(g,cx,1.84,.32,wing-.37,.055,.035,diner.gold);
        box(g,cx-.27*side,2.39,.304,.52,.075,.024,diner.glassLit);
        box(g,side*(opening+.09),1.8,.23,.16,3.61,.2,diner.gold);
        box(g,side*(W-.07),1.8,.23,.12,3.62,.16,diner.ivory);
        box(g,side*(W-.12),1.72,-2.15,.26,3.44,4.1,diner.burgundy);
        box(g,side*(W-.31),2.94,-2.20,.12,.06,3.80,diner.turquoise);
        box(g,side*3.60,.38,-2.3,.90,.43,2.7,diner.enamel);
        box(g,side*4.11,.85,-2.30,.20,.95,2.7,diner.wine);
        box(g,side*3.63,1.10,-2.26,1.04,.10,.70,diner.ivory);
      }
      box(g,0,3.83,-1.97,W*2,.35,4.25,diner.wine);
      box(g,0,3.61,.14,W*2,.19,.54,diner.gold);
      box(g,0,4.73,-.10,8.00,1.37,.45,diner.ink);
      box(g,0,4.75,.16,7.84,1.30,.20,diner.ivory);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.72,1.18),signMat);
      sign.position.set(0,4.75,.272);g.add(sign);
      const strips=23;
      for(let k=0;k<strips;k++) {
        const w=W*2/strips;
        const awn=box(g,-W+w*(k+.5),3.83,.43,w+.006,.15,.78,k%2?diner.ivory:diner.enamel);
        awn.rotation.x=.20;
        box(g,-W+w*(k+.5),3.65,.80,w+.006,.23,.09,k%2?diner.ivory:diner.enamel);
      }
      for(let i=0;i<13;i++) box(g,(i-6)*.68,4.03,.56,.075,.075,.055,diner.ivory);
      const baked=new Batch();
      for(const m of g.children.slice()) {
        if(m===sign) continue;
        m.updateMatrix();
        const pos=m.geometry.getAttribute('position'),norm=m.geometry.getAttribute('normal');
        const start=baked.p.length/3, p=new THREE.Vector3(), n=new THREE.Vector3();
        const ink=m.material.color;
        for(let v=0;v<pos.count;v++){
          p.fromBufferAttribute(pos,v).applyMatrix4(m.matrix);
          n.fromBufferAttribute(norm,v).applyQuaternion(m.quaternion);
          const face=.65+.33*Math.max(0,-.39*n.x+.75*n.y+.56*n.z);
          baked.vertex([p.x,p.y,p.z],[ink.r*face,ink.g*face,ink.b*face]);
        }
        for(const v of m.geometry.index.array)baked.i.push(start+v);
        g.remove(m);m.geometry.dispose();
      }
      g.add(baked.mesh(material));
      rootGroup.add(g);restaurant=g;
    }
    function dropChunk(g) {
      rootGroup.remove(g);
      for (const mesh of g.children) mesh.geometry.dispose();
    }
    function update(s,wetSections) {
      if(wetSections&&(wetSections.length!==wetSectionsSeen.length||wetSections.some((v,i)=>v!==wetSectionsSeen[i]))){
        const next=wetSections.flatMap(section=>section.gaps||[]);
        const changed=sideGaps.filter(g=>!next.includes(g)).concat(next.filter(g=>!sideGaps.includes(g)));
        sideGaps=next;wetSectionsSeen=wetSections.slice();
        for(const [idx,g] of chunks)if(changed.some(gap=>gap.end+2>=idx*CHUNK&&gap.start-2<=(idx+1)*CHUNK)){
          dropChunk(g);chunks.delete(idx);
        }
      }
      const k=Math.floor(s/CHUNK), lo=k-2, hi=k+7;
      for(const [n,g] of chunks) if(n<lo||n>hi){ dropChunk(g); chunks.delete(n); }
      for(let n=lo;n<=hi;n++) if(!chunks.has(n)) addChunk(n);
    }
    function setCliffs(next) {
      if(next.length===cliffs.length && next.every((s,i)=>s===cliffs[i]))return;
      const changed=cliffs.filter(s=>!next.includes(s)).concat(next.filter(s=>!cliffs.includes(s)));
      cliffs=next.slice().sort((a,b)=>a-b);
      for(const [idx,g] of Array.from(chunks))if(changed.some(s=>s+6>=idx*CHUNK&&s-6<=(idx+1)*CHUNK)){
        dropChunk(g);chunks.delete(idx);addChunk(idx);
      }
    }
    function reset(nextRoute) {
      setRestaurant(null);
      cliffs=[];wetSectionsSeen=[];sideGaps=[];
      for(const c of turns){rootGroup.remove(c.wall);c.wall.geometry.dispose();}
      turns.length=0;carried={x:0,z:0,yaw:0,c:1,n:0};
      route=nextRoute||createRunRoute();
      if(routeSeed!==route.seed){
        const selected=Math.floor(hash(route.seed^0x4618)*3);
        openingChamber=selected!==openingChamber?selected:(selected+1+Math.floor(hash(route.seed+113)*2))%3;
      }
      routeSeed=route.seed;recentBlock=-1;recentChambers=null;
      for (const g of chunks.values()) dropChunk(g);
      chunks.clear();
      update(0);
    }
    function dispose() {
      setRestaurant(null);
      for(const c of turns){rootGroup.remove(c.wall);c.wall.geometry.dispose();}
      turns.length=0;
      for (const g of chunks.values()) dropChunk(g);
      chunks.clear(); scene.remove(rootGroup); material.dispose(); roadMaterial.dispose();
      roadTexture.dispose(); skinTexture.dispose(); wallMaterial.dispose();
      signTexture.dispose(); dinerMats.forEach(m=>m.dispose());
    }
    update(0);
    return {sample,terrainAt,turnStart,turnExit,update,reset,setRestaurant,setCliffs,setTurns,dispose,get restaurantDistance(){return restaurantS;}};
  }
  root.createRunWorld=createRunWorld;
})(typeof window !== 'undefined' ? window : globalThis);

// Pickups are positioned in the actual road's tangent frame, including on curves.
// Both the mesh trail and collection use the same distances and jump heights.
function createCoursePlay(T,scene,world) {
  'use strict';
  const PI=Math.PI, TAU=2*PI, spacing=3.8, capacity=32;
  const gemsPerMeter=.0035/3.05;
  const root=new T.Group();root.name='紫薯引路';scene.add(root);
  const dummy=new T.Object3D();
  const unlit=(options)=>new T.MeshBasicMaterial(options);
  const rgb=hex=>new T.Color(hex).convertSRGBToLinear();
  const hash=n=>{let h=Math.imul(n|0,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967296;};
  function instance(geometry,material,n=capacity){
    const mesh=new T.InstancedMesh(geometry,material,n);
    mesh.count=0;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(mesh);return mesh;
  }

  // A tapered, crooked tuber with a cut end: dark skin, a cream peel and
  // concentric purple flesh. Bake the fine veins so distant copies cost one draw.
  function potatoGeometry(){
    const pos=[],cols=[],idx=[],sides=27;
    const high=rgb(0xc163ab),base=rgb(0x963c82),low=rgb(0x592c64);
    const flesh=rgb(0xb76ad9),fiber=rgb(0xf0b5ed),peel=rgb(0xffcb99);
    function ring(x,r,cy,cz,paint){
      const first=pos.length/3;
      for(let i=0;i<sides;i++){
        const a=TAU*i/sides;
        const wrinkle=1+.052*Math.sin(3*a+.2)+.022*Math.cos(5*a-4*x);
        pos.push(x,cy+r*wrinkle*Math.cos(a),cz+r*.87*wrinkle*Math.sin(a));
        const c=paint(a,i);cols.push(c.r,c.g,c.b);
        if(first){const b=first+i,n=first+(i+1)%sides;idx.push(b-sides,b,n,b-sides,n,n-sides);}
      }
    }
    const profile=[[-.56,.009,.11,-.06],[-.44,.065,.068,-.055],[-.34,.136,.009,-.035],[-.21,.20,-.028,-.018],[-.06,.224,-.034,-.008],[.09,.215,-.024,0],[.23,.202,.007,.004],[.30,.18,.029,.008]];
    for(let j=0;j<profile.length;j++){
      const [x,r,cy,cz]=profile[j];
      ring(x,r,cy,cz,(a,i)=>{
        const lit=.54*Math.cos(a)+.30*Math.sin(a)+.12*Math.sin(a*3+x*11)+.055*Math.cos(i*15+j*4);
        return lit>0?base.clone().lerp(high,Math.min(1,lit)):base.clone().lerp(low,-lit);
      });
    }
    for(const [j,r] of [1,.93,.86,.78,.67,.60,.49,.37,.27,.17,.07,.001].entries()){
      ring(.302+.004*(1-r),.18*r,.029,.008,a=>{
        if(j<=1)return peel;
        const veins=.5+.5*Math.sin(r*23+Math.sin(2*a+.6)*.95+1.2*Math.cos(a+4*r));
        return flesh.clone().lerp(fiber,.15+.67*veins**3);
      });
    }
    // Tiny root scars ride the curved skin surface rather than forming an
    // outline around it. They remain readable on the nearest few tubers.
    const scar=rgb(0xe69ea9);
    function skinPoint(x,a){
      const k=profile.findIndex(row=>row[0]>=x);
      const A=profile[k-1],B=profile[k],t=(x-A[0])/(B[0]-A[0]);
      const radius=(A[1]+t*(B[1]-A[1]))*(1+.052*Math.sin(3*a+.2)+.022*Math.cos(5*a-4*x))+.002;
      return [x,A[2]+t*(B[2]-A[2])+radius*Math.cos(a),A[3]+t*(B[3]-A[3])+radius*.87*Math.sin(a)];
    }
    for(const [x,a] of [[-.17,.67],[.105,1.12],[-.095,2.00],[-.29,1.59],[.14,-.68],[-.22,3.9]]){
      const start=pos.length/3;
      for(const [dx,angle] of [[-.025,-.052],[.022,.033],[.01,.098],[-.015,.045]]){
        pos.push(...skinPoint(x+dx,a+angle));cols.push(scar.r,scar.g,scar.b);
      }
      idx.push(start,start+1,start+2,start,start+2,start+3);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const potatoes=instance(potatoGeometry(),unlit({vertexColors:true,side:T.DoubleSide}));
  const shadow=instance(new T.CircleGeometry(.28,16),unlit({color:rgb(0x36204f),transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  // The green gemstone has an emerald crown, bright girdle, and a rotating gold halo.
  function jewelGeometry(){
    const p=[],c=[],cut=[[-.33,.03],[-.025,.235],[.035,.244],[.22,.136],[.25,.01]];
    const shades=[0x1d9764,0x2fbd78,0x6ef2a4,0xc6ffd0,0x4acf84,0x39aa72];
    for(let j=0;j<cut.length-1;j++)for(let i=0;i<8;i++){
      const a=TAU*i/8,b=TAU*(i+1)/8;
      const point=(j,a)=>[Math.sin(a)*cut[j][1],cut[j][0],Math.cos(a)*cut[j][1]];
      const v=[point(j,a),point(j,b),point(j+1,b),point(j+1,a)];
      for(const k of [0,1,2,0,2,3]){
        p.push(...v[k]);const col=rgb(shades[(i+j*3)%6]);c.push(col.r,col.g,col.b);
      }
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g;
  }
  const gems=instance(jewelGeometry(),unlit({vertexColors:true,side:T.DoubleSide}));
  const halo=instance(new T.TorusGeometry(.34,.016,6,28),unlit({color:rgb(0xd0ffa9)}));
  const sparkle=instance(new T.OctahedronGeometry(1),unlit({color:rgb(0xffe0a5)}),30);

  function guideTexture(type){
    const cv=document.createElement('canvas');cv.width=160;cv.height=160;
    const c=cv.getContext('2d');c.lineCap='round';c.lineJoin='round';
    c.beginPath();c.moveTo(80,8);c.lineTo(151,80);c.lineTo(80,152);c.lineTo(9,80);c.closePath();
    c.fillStyle='#35202e';c.fill();c.strokeStyle='#f5cb85';c.lineWidth=8;c.stroke();
    c.fillStyle='#fff0b1';c.strokeStyle='#fff0b1';c.lineWidth=12;
    if(type==='cliff'){
      c.beginPath();c.moveTo(38,92);c.bezierCurveTo(65,52,90,44,119,77);c.stroke();
      c.beginPath();c.moveTo(103,78);c.lineTo(121,81);c.lineTo(122,62);c.stroke();
      c.fillRect(32,103,32,9);c.fillRect(91,103,31,9);
    }else{
      c.beginPath();c.moveTo(99,113);c.lineTo(99,86);c.quadraticCurveTo(99,66,81,66);c.lineTo(52,66);c.stroke();
      c.beginPath();c.moveTo(65,48);c.lineTo(46,66);c.lineTo(66,83);c.stroke();
    }
    const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;return t;
  }
  const signs={};
  for(const type of ['turn','cliff']){
    signs[type]=instance(new T.PlaneGeometry(.91,.91),unlit({map:guideTexture(type),transparent:true,alphaTest:.1,side:T.DoubleSide}),10);
  }
  const posts=instance(new T.CylinderGeometry(.029,.038,.88,6),unlit({color:rgb(0xdbb485)}),12);
  const pulses=[];
  let seed=0,clock=0,tokens=[];
  const removed=new Set();
  function turnDirection(ev){return world.sample(ev.s+3.5).heading>world.sample(ev.s-3.5).heading?'left':'right';}
  function pose(o,f,lateral,rise){
    o.position.set(f.x+lateral*Math.cos(f.heading),f.y+rise,f.z-lateral*Math.sin(f.heading));
    o.rotation.set(0,f.heading,0);o.scale.set(1,1,1);
  }
  function add(mesh,object){
    if(mesh.count>=mesh.instanceMatrix.count)return;
    object.updateMatrix();mesh.setMatrixAt(mesh.count++,object.matrix);
  }
  function reset(){
    seed=(Math.random()*0x7fffffff)|0;tokens=[];
    pulses.length=0;removed.clear();world.setCliffs([]);
    for(const m of [potatoes,gems,halo,shadow,posts,signs.turn,signs.cliff,sparkle])m.count=0;
  }
  // Small bunches alternate with open road. The mask depends only on slot and run seed
  // so distant groups stay put when the preview window advances or a player revives.
  function inBunch(slot){
    const block=Math.floor(slot/11),offset=slot%11;
    const start=Math.floor(hash(seed+block*139+71)*3);
    const length=3+Math.floor(hash(seed+block*277+92)*4);
    return offset>=start&&offset<start+length;
  }
  function drawPickup(at,side,lift,isGem,phase,wet,drawShadow){
    const f=world.sample(at),y=(wet?.52:.73)+lift+.07*Math.sin(clock*3+phase*.81);
    pose(dummy,f,side,y);
    tokens.push({s:at,side,lift,wet,isGem,x:dummy.position.x,y:dummy.position.y,z:dummy.position.z});
    if(isGem){
      dummy.rotateY(clock*2.1);dummy.scale.setScalar(1.48);add(gems,dummy);
      dummy.rotateX(.9);dummy.rotateY(.47*clock);add(halo,dummy);
    }else{
      dummy.rotateY(-.95+.42*Math.sin(clock*1.8+phase));dummy.rotateZ(.34+.09*Math.sin(clock*2+phase));
      add(potatoes,dummy);
    }
    if(drawShadow){
      pose(dummy,f,side,wet?.088:.029);dummy.rotateX(-PI*.5);dummy.scale.set(1,.59,1);add(shadow,dummy);
    }
  }
  function update(s,events,time,wetSections=[],practicePickups=null){
    clock=time;
    world.setTurns(events.filter(ev=>ev.kind==='turn').map(ev=>ev.s),s);
    world.setCliffs(events.filter(ev=>ev.kind==='cliff').map(ev=>ev.s));
    for(const m of [potatoes,gems,halo,shadow,posts,signs.turn,signs.cliff,sparkle])m.count=0;
    tokens=[];
    const first=Math.max(0,Math.floor((s-1.4-5)/spacing)),last=Math.ceil((s+58-5)/spacing);
    for(const at of removed)if(at<s-1.4)removed.delete(at);
    for(const ev of events){
      if(!(ev.kind==='turn'||ev.kind==='cliff')||ev.s>s+40)continue;
      const isTurn=ev.kind==='turn';
      if(s>(isTurn?world.turnExit(ev.s)+6:ev.s+4))continue;
      const f=world.sample(isTurn?world.turnStart(ev.s)-.7:ev.s-2.8),right=isTurn&&turnDirection(ev)==='right';
      const side=right?1:-1;
      pose(dummy,f,1.93*side,.46);add(posts,dummy);
      pose(dummy,f,1.93*side,1.27);
      if(ev.kind==='turn')dummy.scale.set(right?-1.28:1.28,1.28,1);
      add(signs[ev.kind],dummy);
    }
    if(practicePickups)for(const pickup of practicePickups){
      if(pickup.s<s-1.1||pickup.s>s+58||removed.has(pickup.s))continue;
      drawPickup(pickup.s,0,0,!!pickup.gem,pickup.s,false,true);
    }
    for(let i=first;!practicePickups&&i<=last;i++){
      const at=5+spacing*i;
      if(at<s-1.1||removed.has(at))continue;
      if(wetSections.some(section=>at>=section.start&&at<=section.end))continue;
      if(world.restaurantDistance!=null&&Math.abs(at-world.restaurantDistance)<5)continue;
      const ev=events.find(e=>Math.abs(e.s-at)<8.3);
      const delta=ev?at-ev.s:0;
      // Give the visible actors, drink throw, and bento pickup their own silhouette.
      if(ev && ['drink','poodle','duck','bento'].includes(ev.kind) && Math.abs(delta)<2.8)continue;
      const isGem=hash((i+1)*1777+seed)<gemsPerMeter*spacing;
      const guide=ev&&['turn','cliff','jump','poodle','duck','bento'].includes(ev.kind);
      if(!isGem&&!guide&&!inBunch(i))continue;
      let lift=0,side=0;
      if(ev){
        if((ev.kind==='cliff'||ev.kind==='jump'||ev.kind==='bento')&&Math.abs(delta)<3.7)lift=1.02*(1-(delta/3.7)**2);
        if(ev.kind==='turn')side=(turnDirection(ev)==='left'?-1:1)*.57*Math.cos(delta/8.3*PI*.5);
        if(ev.kind==='poodle'||ev.kind==='duck')side=(ev.kind==='poodle'?-1:1)*.66*Math.cos(delta/8.3*PI*.5);
      }
      drawPickup(at,side,lift,isGem,i,false,!ev||ev.kind!=='cliff'||Math.abs(delta)>2);
    }
    for(const section of wetSections){
      for(const gap of section.gaps||[]){
        const from=gap.start-2.5,to=gap.end-.2;
        if(to<s-1.1||from>s+58)continue;
        const count=Math.min(6,Math.max(3,1+Math.round((to-from)/spacing)));
        for(let k=0;k<count;k++){
          const at=from+(to-from)*k/(count-1);
          if(at<s-1.1||at>s+58||removed.has(at))continue;
          drawPickup(at,-gap.side*1.25,0,false,Math.round(at/spacing),true,true);
        }
      }
    }
    for(let i=pulses.length-1;i>=0;i--){
      const pulse=pulses[i],age=time-pulse.t;
      if(age>.38){pulses.splice(i,1);continue;}
      for(let j=0;j<5;j++){
        const a=j*TAU/5+pulse.x;
        dummy.position.set(pulse.x+Math.cos(a)*age*.92,pulse.y+age*1.2,pulse.z+Math.sin(a)*age*.92);
        const size=.047*(1-age/.38);dummy.rotation.set(0,0,a);dummy.scale.set(size,size*1.7,size);add(sparkle,dummy);
      }
    }
    for(const m of [potatoes,gems,halo,shadow,posts,signs.turn,signs.cliff,sparkle])if(m.count)m.instanceMatrix.needsUpdate=true;
  }
  function collect(s,jumpHeight=0,giant=false,lateral=0,wetActive=false){
    let potatoes=0,gems=0;
    for(const token of tokens){
      if(removed.has(token.s)||Math.abs(s-token.s)>(giant?1.3:.53))continue;
      if(token.wet&&(!wetActive||Math.abs(lateral-token.side)>(giant?.87:.48)))continue;
      if(!giant&&Math.abs(jumpHeight-token.lift)>.78)continue;
      removed.add(token.s);pulses.push({x:token.x,y:token.y,z:token.z,t:clock});
      if(token.isGem)gems++;else potatoes++;
    }
    return {potatoes,gems};
  }
  reset();
  return {reset,update,collect,turnDirection};
}

// Flooded stretches sit on the runner's existing distance / heading coordinate system.
function createWetPassage(T, scene, world) {
  'use strict';
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const laneWidth=1.43,limit=1.82,gapTolerance=.12,safeLane=1.25;
  const root=new T.Group();
  root.name='湿滑通道';scene.add(root);
  const solid=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  const palette=new Map();
  function color(hex){
    if(!palette.has(hex))palette.set(hex,new T.Color(hex).convertSRGBToLinear());
    return palette.get(hex);
  }
  function batch() {
    const pos=[],rgb=[],uvs=[],indices=[];
    function face(a,b,c,d,hex,uv){
      const index=pos.length/3,col=color(hex);
      for(const pt of [a,b,c,d]){pos.push(...pt);rgb.push(col.r,col.g,col.b);}
      if(uv)uvs.push(...uv);
      indices.push(index,index+1,index+2,index,index+2,index+3);
    }
    function geometry(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      if(uvs.length)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
      g.setIndex(indices);g.computeBoundingSphere();return g;
    }
    return {face,geometry};
  }
  function flowTexture(){
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=512;
    const c=canvas.getContext('2d'),base=c.createLinearGradient(0,0,256,0);
    [[0,'#5bbbc6'],[.04,'#2e7996'],[.18,'#387c98'],[.44,'#3e97a9'],[.66,'#57a9b6'],[.91,'#3b849f'],[1,'#7bcbd2']].forEach(([t,col])=>base.addColorStop(t,col));
    c.fillStyle=base;c.fillRect(0,0,256,512);
    let seed=44017;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    c.lineCap='round';
    // Long streaks read as moving water from a shallow chase camera. Drawing
    // each one across the tile seam avoids a periodic cross-road joint.
    for(let i=0;i<180;i++){
      const x=rand()*256,y=rand()*512,len=9+rand()**2*70,width=.5+rand()*1.5,arc=rand()*14-7;
      c.strokeStyle=i%5?'rgba(189,244,236,'+(.08+rand()*.28)+')':'rgba(31,71,103,.25)';
      c.lineWidth=width;
      for(const offset of [-512,0,512]){
        c.beginPath();c.moveTo(x,y+offset);
        c.bezierCurveTo(x-arc,y+offset+.35*len,x+arc,y+offset+.7*len,x+arc*.4,y+offset+len);c.stroke();
      }
    }
    const texture=new T.CanvasTexture(canvas);
    texture.wrapT=T.RepeatWrapping;texture.encoding=T.sRGBEncoding;return texture;
  }
  const flow=flowTexture(),water=new T.MeshBasicMaterial({map:flow,side:T.DoubleSide});
  // All covers share one low-draw-call mesh: rubber bumper, striped face,
  // inspection plate, two amber beacons and an exposed circular drain outlet.
  function makeCover(){
    const b=batch(),face=b.face;
    function box(x,y,z,w,h,d,front,top,side){
      const l=x-w/2,r=x+w/2,v=y-h/2,u=y+h/2,p=z+d/2,q=z-d/2;
      face([l,v,p],[r,v,p],[r,u,p],[l,u,p],front);
      face([r,v,q],[l,v,q],[l,u,q],[r,u,q],side);
      face([l,u,p],[r,u,p],[r,u,q],[l,u,q],top);
      face([l,v,q],[l,v,p],[l,u,p],[l,u,q],side);
      face([r,v,p],[r,v,q],[r,u,q],[r,u,p],side);
    }
    box(0,.14,0,1.24,.20,.87,0x263951,0x72929c,0x37495c);
    box(0,.39,0,1.10,.42,.63,0xa74f32,0xfbb25e,0xbf663c);
    box(0,.51,.32,1.03,.15,.024,0x322b3c,0xb17758,0x322b3c);
    for(let j=0;j<5;j++){
      const x=-.505+j*.20,z=.334;
      face([x,.44,z],[x+.10,.44,z],[x+.19,.58,z],[x+.09,.58,z],0xffcf72);
    }
    box(0,.65,-.03,.67,.14,.37,0x385064,0x8fadb2,0x4f6c79);
    const radius=.26,cz=.18,cy=.77,n=16;
    for(let j=0;j<n;j++){
      const a=j*Math.PI*2/n,h=(j+1)*Math.PI*2/n;
      const pt=(angle,r,z)=>[Math.cos(angle)*r,cy+Math.sin(angle)*r,z];
      face(pt(a,radius,-.18),pt(h,radius,-.18),pt(h,radius,cz),pt(a,radius,cz),j<n/2?0x829da0:0x4e666c);
      face(pt(a,.16,cz),pt(h,.16,cz),pt(h,radius,cz),pt(a,radius,cz),j<n/2?0xffc876:0xd98a53);
      face(pt(a,.16,cz),pt(h,.16,cz),[0,cy,cz],[0,cy,cz],0x23384a);
    }
    for(const side of [-1,1]){
      box(side*.44,.65,0,.14,.12,.12,0xed814a,0xffe191,0xb95c43);
      box(side*.44,.70,.066,.09,.034,.008,0xffeab0,0xffeab0,0xffeab0);
    }
    return b.geometry();
  }
  const coverGeometry=makeCover(),covers=[];
  let currentModel=null,signature=[],current=null,lateral=0,target=0,originX=null,originSide=0;
  let left=false,right=false,autoHazard=null,autoSide=0,nextHazard=null,nextGap=null;
  let pendingFall=null,lastDistance=null;
  function activeGaps(section){
    return (section.gaps||[]).filter(g=>(g.side===-1||g.side===1)&&Number.isFinite(g.start)&&Number.isFinite(g.end)
      &&g.start<g.end&&g.end>section.start&&g.start<section.end);
  }
  function point(frame,x,y){
    return [frame.x+x*Math.cos(frame.heading),frame.y+y,frame.z-x*Math.sin(frame.heading)];
  }
  function build(section){
    const floor=batch(),trim=batch(),gaps=activeGaps(section);
    const cross=[-2.19,-1.99,-1.78,0,1.78,1.99,2.19],ys=[.17,.083,.061,.054,.061,.083,.17];
    const ribbon=(one,two,x1,y1,x2,y2,hex)=>trim.face(point(one,x1,y1),point(one,x2,y2),point(two,x2,y2),point(two,x1,y1),hex);
    const cuts=[...new Set([section.start,section.end,...gaps.flatMap(g=>[
      Math.max(section.start,g.start),Math.min(section.end,g.end)])])].sort((a,b)=>a-b);
    const spans=[];
    for(let j=1;j<cuts.length;j++){
      const start=cuts[j-1],end=cuts[j],mid=(start+end)*.5;
      const missing=gaps.find(g=>mid>=g.start&&mid<g.end)?.side||0;
      spans.push({start,end,missing});
      const steps=Math.ceil((end-start)/.7);
      let a=world.sample(start);
      for(let i=0;i<steps;i++){
        const s=start+i*(end-start)/steps,t=start+(i+1)*(end-start)/steps,b=world.sample(t);
        for(let k=0;k<cross.length-1;k++){
          const x=cross[k],u=cross[k+1],v=ys[k],w=ys[k+1];
          if(missing*(x+u)>0)continue;
          const lo=(x+2.19)/4.38,hi=(u+2.19)/4.38;
          floor.face(point(a,x,v),point(a,u,w),point(b,u,w),point(b,x,v),0xffffff,[lo,s/7,hi,s/7,hi,t/7,lo,t/7]);
        }
        for(const side of [-1,1]){
          if(side===missing)continue;
          ribbon(a,b,side*2.13,.14,side*2.33,.32,0x344b63);
          ribbon(a,b,side*2.33,.32,side*2.44,.30,0x759da8);
          ribbon(a,b,side*2.22,.226,side*2.25,.249,0xa8e2d8);
        }
        if(missing){
          // A thin, wet surface above the underlying deep cliff face.
          ribbon(a,b,-missing*.076,.059,0,.062,0xffcb71);
          ribbon(a,b,0,.062,missing*.004,-.045,0x3f5467);
        }
        a=b;
      }
    }
    // Transverse wet lips stop at the centreline. Signs are painted on intact
    // water and point laterally toward the continuous, playable half.
    for(const gap of gaps) {
      const side=gap.side, safe=-side;
      for(const edge of [gap.start,gap.end]){
        if(edge<section.start||edge>section.end)continue;
        const f=world.sample(edge);
        for(let j=3;j<cross.length-1;j++){
          const x=side*cross[j],u=side*cross[j+1],h=ys[j],v=ys[j+1];
          trim.face(point(f,x,h),point(f,u,v),point(f,u,-.055),point(f,x,-.055),0x536c74);
          trim.face(point(f,x,h+.001),point(f,u,v+.001),point(f,u,v-.027),point(f,x,h-.027),0xffc871);
        }
      }
      function arrow(station){
        if(station-1<section.start||station+1>section.end)return;
        if(gaps.some(g=>g.side===safe&&g.start<station+1&&g.end>station-1))return;
        function chevron(scale,tint,height){
          const pt=(x,s)=>point(world.sample(station+s*scale),safe*(.94+x*scale),height);
          const a=pt(-.32,-.65),b=pt(-.04,-.65),c=pt(.42,0),d=pt(.10,0),e=pt(-.04,.65),f=pt(-.32,.65);
          trim.face(a,b,c,d,tint);trim.face(d,c,e,f,tint);
        }
        chevron(1.22,0x304458,.086);
        chevron(.94,0xffd28a,.092);
      }
      arrow(gap.start-8.5);arrow(gap.start-4);
    }
    // Open service ribs run outside the player's silhouette. Mint segments
    // reflect on the gutter and distinguish the wet map from the purple tube.
    const arch=(s,gate)=>{
      if(gaps.some(g=>s+.12>g.start&&s-.12<g.end))return;
      const f1=world.sample(s-.12),f2=world.sample(s+.12),radius=3.05;
      const outer=(i,r)=>[Math.cos(i*Math.PI/16)*r,.30+Math.sin(i*Math.PI/16)*4.72*r/radius];
      for(let j=0;j<16;j++){
        const [x,y]=outer(j,radius),[u,v]=outer(j+1,radius);
        const [X,Y]=outer(j,radius+.15),[U,V]=outer(j+1,radius+.15);
        trim.face(point(f1,x,y),point(f1,u,v),point(f1,U,V),point(f1,X,Y),gate&&j%3===0?0xf3c780:0x578a98);
        ribbon(f1,f2,x,y,u,v,j%4===1?0xd0f7e7:0x405d75);
        trim.face(point(f2,x,y),point(f2,u,v),point(f2,U,V),point(f2,X,Y),0x406075);
      }
    };
    arch(section.start,true);arch(section.end,true);
    for(let s=section.start+12;s<section.end-5;s+=12)arch(s,false);
    // Drainage grates at each entrance and a narrow line of bubbles below
    // each lip communicate the surface transition even before the runner lies down.
    for(const edge of [section.start+.35,section.end-.9])for(const span of spans){
      const lo=Math.max(edge,span.start),hi=Math.min(edge+.53,span.end);
      if(hi<=lo)continue;
      const f1=world.sample(lo),f2=world.sample(hi);
      for(let j=0;j<23;j++){
        const x=-2.07+j*.18,h=.079+.12*Math.max(0,(Math.abs(x)-1.75)/.4);
        if((x+.0365)*span.missing>0)continue;
        ribbon(f1,f2,x,h,x+.073,h,0x779daa);
      }
    }
    root.add(new T.Mesh(floor.geometry(),water),new T.Mesh(trim.geometry(),solid));
    for(const h of section.hazards){
      const mesh=new T.Mesh(coverGeometry,solid),f=world.sample(h.s);
      mesh.position.set(...point(f,h.lane*laneWidth,.07));mesh.rotation.y=f.heading;
      root.add(mesh);covers.push({h,mesh});
    }
  }
  function clearModel(){
    for(const m of root.children.slice()){root.remove(m);if(m.geometry!==coverGeometry)m.geometry.dispose();}
    currentModel=null;signature=[];covers.length=0;
  }
  function draw(s,sections,time){
    const section=sections.find(w=>s>=w.start-48&&s<w.end+12)||null;
    if(!section){if(currentModel)clearModel();return;}
    const start=world.sample(section.start),end=world.sample(section.end);
    const stamp=[start.x,start.z,start.heading,end.x,end.z,end.heading,...(section.gaps||[]).flatMap(g=>[g.start,g.end,g.side])];
    if(currentModel!==section||stamp.length!==signature.length||stamp.some((v,i)=>Math.abs(v-signature[i])>.003)){
      clearModel();currentModel=section;signature=stamp;build(section);
    }
    for(const {h,mesh} of covers)mesh.visible=!h.crushed;
    flow.offset.y=(time*.32)%1;
  }
  function release(){originX=null;left=false;right=false;target=lateral;}
  function reset(){
    clearModel();current=null;nextHazard=nextGap=autoHazard=pendingFall=null;
    lastDistance=null;lateral=target=originSide=0;release();
  }
  function recoverGap(){
    if(!pendingFall)return false;
    lateral=pendingFall.safeSide*safeLane;originSide=lateral;
    pendingFall=null;autoHazard=null;release();return true;
  }
  function press(x){if(pendingFall)return;originX=x;originSide=lateral;target=lateral;}
  function drag(x,width){
    if(originX===null||!(width>0))return;
    target=clamp(originSide+(x-originX)*7/width,-limit,limit);
  }
  function key(direction,held){if(pendingFall&&held)return;if(direction<0)left=held;else if(direction>0)right=held;}
  function step(dt,s,sections,pilot=false,onAssist){
    const previousS=Math.min(lastDistance??s,s),previousX=lateral;lastDistance=s;
    const occupied=sections.find(w=>s>=w.start&&s<w.end)||null;
    // Retain the outgoing lip for the tick that crosses the section boundary.
    const section=occupied||(s>previousS&&sections.find(w=>w.start<s&&w.end>previousS))||null;
    if(current&&current!==occupied){release();autoHazard=null;}
    current=occupied;
    if(pendingFall)return null;
    if(!section){
      nextHazard=nextGap=null;lateral*=Math.exp(-12*dt);
      return null;
    }
    const gaps=activeGaps(section);
    nextGap=null;
    for(const g of gaps)if(s<g.end&&(!nextGap||g.start<nextGap.start))nextGap=g;
    nextHazard=section.hazards.find(h=>!h.passed)||null;
    const axis=Number(right)-Number(left);
    const approaching=nextGap&&nextGap.start-s<=12;
    const navigateGap=approaching&&(!nextHazard||nextHazard.s>=nextGap.start||s>=nextGap.start);
    const pilotTarget=navigateGap?nextGap:nextHazard;
    if(axis&&!(pilot&&pilotTarget)){target=clamp(lateral+axis*5.2*dt,-limit,limit);lateral=target;}
    if(pilot&&pilotTarget){
      if(autoHazard!==pilotTarget){
        autoHazard=pilotTarget;
        autoSide=navigateGap?-nextGap.side*safeLane:
          Math.abs(lateral-nextHazard.lane*laneWidth)>.91?lateral:nextHazard.lane===0?(lateral<0?-laneWidth:laneWidth):0;
        if(Math.abs(autoSide-lateral)>.1)onAssist?.(autoSide<lateral?'left':'right');
      }
      lateral+=(autoSide-lateral)*(1-Math.exp(-9*dt));
    }else{
      autoHazard=null;
      if(!axis){
        // Releasing gives control back to the channel current.
        const held=originX!==null;
        lateral+=((held?target:0)-lateral)*(1-Math.exp(-(held?17:2.6)*dt));
      }
    }
    // Check the actual swept interval. Even a very short lip between two fixed
    // simulation samples is a hole, and lateral movement can enter a long hole midway.
    for(const g of gaps){
      if(s<g.start||previousS>=g.end)continue;
      const lo=Math.max(previousS,g.start,section.start),hi=Math.min(s,g.end,section.end);
      if(hi<lo)continue;
      const xAt=d=>s===previousS?lateral:previousX+(lateral-previousX)*(d-previousS)/(s-previousS);
      const penetration=Math.max(g.side*xAt(lo),g.side*xAt(hi));
      if(penetration<=gapTolerance)continue;
      if(pilot){
        // A newly activated pilot can catch a slide exactly at the first lip.
        if(s<g.end)lateral=-g.side*Math.max(.16,-g.side*lateral);
        continue;
      }
      lateral=g.side*penetration;release();
      pendingFall={kind:'wetGap',side:g.side,safeSide:-g.side,lane:g.side,
        start:g.start,end:g.end,s,fallLateral:lateral};
      return pendingFall;
    }
    if(!occupied){nextGap=nextHazard=null;lateral*=Math.exp(-12*dt);return null;}
    if(!nextHazard||s<nextHazard.s-.11)return null;
    const crossed=nextHazard;crossed.passed=true;
    nextHazard=section.hazards.find(h=>!h.passed)||null;
    return Math.abs(lateral-crossed.lane*laneWidth)<.79?crossed:null;
  }
  return {reset,draw,step,press,drag,release,key,recoverGap,
    get active(){return current!==null;},get lateral(){return lateral;},get nextHazard(){return nextHazard;},
    get nextGap(){return nextGap;},get falling(){return pendingFall!==null;}};
}

/* Fat MJ's travelling kitchen. Event positions come from the same route queue as the cliffs. */
const MJ_EVENTS = Object.freeze({
  drink:{action:null,reward:'potion',hint:'MJ 送来一瓶饮料'},
  poodle:{action:'left',miss:'life',hint:'← 左滑躲开 MJ 和贵宾犬'},
  duck:{action:'right',miss:'energy',hint:'右滑躲开 MJ 和安全帽鸭 →'},
  bento:{action:'jump',reward:'life',miss:'life',hint:'↑ 跳过餐车，接住 67 盒饭'}
});

function createMJEvents(T,scene,world) {
  const TAU=Math.PI*2;
  const clamp=t=>Math.max(0,Math.min(1,t));
  function ease(t){t=clamp(t);return t*t*(3-2*t);}
  const ball=new T.SphereGeometry(1,18,14),headSphere=new T.SphereGeometry(1,48,32);
  const block=new T.BoxGeometry(1,1,1),matCache=new Map();
  function paint(hex){
    if(!matCache.has(hex))matCache.set(hex,new T.MeshStandardMaterial({color:new T.Color(hex).convertSRGBToLinear(),roughness:.66}));
    return matCache.get(hex);
  }
  function group(parent,name,x=0,y=0,z=0){
    const g=new T.Group();g.name=name;g.position.set(x,y,z);if(parent)parent.add(g);return g;
  }
  function part(p,geo,mat,x,y,z,w=1,h=1,d=1){
    const o=new T.Mesh(geo,typeof mat==='number'?paint(mat):mat);o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o;
  }
  const ell=(p,c,x,y,z,w,h,d)=>part(p,ball,c,x,y,z,w,h,d);
  const box=(p,c,x,y,z,w,h,d)=>part(p,block,c,x,y,z,w,h,d);
  const cylGeo=new T.CylinderGeometry(1,1,1,18);
  const cyl=(p,c,x,y,z,r,h,d=r)=>part(p,cylGeo,c,x,y,z,r,h,d);
  function rod(p,c,a,b,r){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),axis=end.clone().sub(start);
    const middle=start.addScaledVector(axis,.5),o=cyl(p,c,middle.x,middle.y,middle.z,r,axis.length());
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());return o;
  }
  function canvasMap(w,h,draw){
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);
    const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=2;
    return new T.MeshStandardMaterial({map:tex,roughness:.69});
  }
  function web(ctx,cx,cy,width,height,spokes=16){
    ctx.strokeStyle='#4c252e'; ctx.lineWidth=2.4;
    for(let i=0;i<spokes;i++){
      const a=i*TAU/spokes;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+width*1.7*Math.cos(a),cy+height*1.7*Math.sin(a));ctx.stroke();
    }
    for(let k=1;k<=7;k++){
      ctx.beginPath();
      for(let j=0;j<spokes;j++){
        const a=TAU*j/spokes,b=TAU*(j+1)/spokes,m=(a+b)/2,rx=k*width/5.3,ry=k*height/5.3;
        if(!j)ctx.moveTo(cx+rx*Math.cos(a),cy+ry*Math.sin(a));
        ctx.quadraticCurveTo(cx+rx*.89*Math.cos(m),cy+ry*.89*Math.sin(m),cx+rx*Math.cos(b),cy+ry*Math.sin(b));
      }
      ctx.closePath();ctx.stroke();
    }
  }
  function eye(ctx,side){
    ctx.save();ctx.translate(256,242);ctx.scale(side,1);
    function lens(){
      ctx.beginPath();ctx.moveTo(8,5);
      ctx.bezierCurveTo(42,1,82,-30,117,-58);
      ctx.bezierCurveTo(110,-18,111,44,73,58);
      ctx.bezierCurveTo(42,70,16,39,8,5);ctx.closePath();
    }
    ctx.shadowColor='#702728';ctx.shadowBlur=6;ctx.shadowOffsetY=4;ctx.fillStyle='#111926';lens();ctx.fill();
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.translate(12,3);ctx.scale(.79,.79);
    const glass=ctx.createLinearGradient(0,-52,95,62);glass.addColorStop(0,'#fcfff5');glass.addColorStop(.49,'#fffdf4');glass.addColorStop(1,'#94b2c2');
    ctx.fillStyle=glass;lens();ctx.fill();ctx.restore();
  }
  const mask=canvasMap(1024,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#eb4148');g.addColorStop(.53,'#dc343d');g.addColorStop(1,'#9b2331');c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const x of [-256,256,768,1280]){c.save();c.beginPath();c.rect(x-256,0,512,h);c.clip();web(c,x,242,237,210);c.restore();}
    eye(c,-1);eye(c,1);
  });
  const suit=canvasMap(1024,512,(c,w,h)=>{
    c.fillStyle='#254f82';c.fillRect(0,0,w,h);
    for(const x of [-256,256,768,1280]){
      c.save();c.beginPath();c.moveTo(x-245,-10);
      c.bezierCurveTo(x-226,65,x-120,120,x-118,225);c.bezierCurveTo(x-106,293,x-100,336,x-75,377);
      c.lineTo(x+75,377);c.bezierCurveTo(x+100,336,x+106,293,x+118,225);
      c.bezierCurveTo(x+120,120,x+226,65,x+245,-10);c.closePath();c.clip();c.fillStyle='#d33a43';c.fillRect(x-256,0,512,512);
      web(c,x,197,218,185);c.restore();
    }
    c.fillStyle='#ad2e3c';c.fillRect(0,354,w,31);c.fillStyle='#582d42';c.fillRect(0,381,w,4);
    for(const x of [256,768]){
      c.fillStyle='#192330';c.beginPath();c.ellipse(x,202,11,24,0,0,TAU);c.fill();
      c.beginPath();c.ellipse(x,175,9,9,0,0,TAU);c.fill();c.strokeStyle='#192330';c.lineWidth=5;c.lineJoin='round';
      for(const side of [-1,1])for(let i=0;i<4;i++){
        const sign=i<2?-1:1;
        c.beginPath();c.moveTo(x+side*6,182+i*6);c.lineTo(x+side*(29+4*i),180+i*8);
        c.lineTo(x+side*(44+i*1.5),181+i*8+sign*(18+4*i));c.lineTo(x+side*(54+i*1.3),181+i*8+sign*(33+4*i));c.stroke();
      }
    }
  });
  const red=0xd9444d,deepRed=0xa93243,blue=0x2b5784,ink=0x243549,chrome=0xbccdd0,cream=0xffdfaa,teal=0x3d9595,brass=0xe7ae58;
  const torsoGeo=new T.SphereGeometry(1,40,28);
  const pos=torsoGeo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),width=1-.36*y;
    pos.setXYZ(i,pos.getX(i)*width,y,pos.getZ(i)*width-.10*y);
  }
  torsoGeo.computeVertexNormals();
  function spider(){
    const root=group(null,'MJ'),body=group(root,'Torso',0,0,0);
    ell(body,blue,0,.72,-.05,.60,.36,.45);
    part(body,torsoGeo,suit,0,1.13,.031,.72,.78,.57);
    const neck=group(body,'Mask',0,1.95,.06);part(neck,headSphere,mask,0,.052,.018,.316,.376,.326);
    for(const side of [-1,1]){
      const arm=group(body,'Arm'+side,side*.54,1.54,0);
      const upper=ell(arm,red,side*.074,-.045,0,.222,.25,.214);upper.rotation.z=side*.20;
      ell(arm,blue,side*.104,-.245,.004,.177,.23,.183);
      const fore=group(arm,'Fore'+side,side*.117,-.408,0);
      ell(fore,deepRed,0,-.15,.019,.149,.23,.146);ell(fore,red,0,-.358,.046,.135,.145,.132);
      ell(fore,deepRed,-side*.087,-.303,.11,.063,.078,.069);
      const hip=group(root,'Hip'+side,side*.278,.71,-.046);
      ell(hip,blue,0,-.171,0,.225,.31,.231);
      const shin=group(hip,'Shin'+side,0,-.347,0);
      ell(shin,red,0,-.119,.026,.153,.204,.161);ell(shin,deepRed,0,-.275,.104,.162,.098,.229);
    }
    return root;
  }
  function dog(){
    const root=group(null,'Apricot poodle'),body=group(root,'DogBody',0,.03,0);
    const coat=0xf0d4ab,shade=0xc7a37e,tips=0xffe8c6;
    ell(body,coat,0,.42,-.01,.179,.205,.34);ell(body,tips,0,.50,.17,.211,.234,.225);
    const face=group(body,'DogHead',0,.74,.192);
    ell(face,coat,0,0,0,.172,.172,.16);
    ell(face,tips,0,-.04,.133,.101,.085,.134);ell(face,ink,0,-.014,.243,.044,.033,.035);
    for(const side of [-1,1]){
      ell(face,0x29252a,side*.082,.035,.134,.028,.034,.025);
      ell(face,0xfff5e3,side*.082-.007,.045,.155,.008,.009,.005);
      ell(face,shade,side*.134,-.03,.006,.074,.151,.084);
      for(let i=0;i<4;i++)ell(face,coat,side*(.132+.016*Math.sin(i)),.034-i*.051,.038*(i%2),.064,.068,.063);
    }
    for(let i=0;i<9;i++)ell(face,i%3?coat:tips,.117*Math.cos(i*2.4),.126+.041*(i%3),.089*Math.sin(i*2.4),.076,.076,.076);
    ell(body,0xb94950,0,.613,.176,.144,.033,.135);
    for(const side of [-1,1])for(const fore of [-1,1]){
      const leg=group(body,'PoodleLeg'+side+':'+fore,side*.105,.37,fore*.198);
      ell(leg,shade,0,-.142,.004,.037,.155,.041);ell(leg,coat,0,-.249,.008,.079,.073,.083);ell(leg,tips,0,-.303,.032,.050,.039,.073);
    }
    const tail=group(body,'PoodleTail',0,.50,-.27);rod(tail,shade,[0,0,0],[0,.21,-.14],.032);ell(tail,tips,0,.217,-.146,.104,.098,.098);
    return root;
  }
  function duck(){
    const root=group(null,'Helmet duck'),body=group(root,'DuckBody',0,0,0);
    ell(body,0xffdc7d,0,.31,-.045,.218,.206,.28);ell(body,0xffe499,0,.59,.103,.192,.188,.173);
    for(const s of [-1,1]){
      const wing=group(body,'Wing'+s,s*.185,.36,-.033);
      ell(wing,0xf5c45c,0,0,0,.064,.135,.18).rotation.x=-.32;
      ell(body,ink,s*.093,.61,.242,.025,.038,.022);
      ell(body,0xfff7e4,s*.093-.005,.621,.259,.008,.009,.005);
      const leg=group(root,'DuckFoot'+s,s*.094,.155,0);cyl(leg,0xcf7136,0,-.045,0,.031,.098);
      ell(leg,0xe6923b,0,-.10,.042,.077,.032,.123);
    }
    ell(body,0xf19b39,0,.527,.268,.128,.042,.118);
    ell(body,0xb06730,0,.512,.295,.098,.011,.095);
    ell(body,0xf8b84b,0,.50,.269,.11,.029,.105);
    ell(body,0xf6b32c,0,.733,.098,.226,.152,.207);ell(body,0xffc740,0,.69,.13,.255,.031,.25);
    box(body,0xeb9825,0,.818,.10,.046,.101,.251);box(body,0xffe873,0,.86,.097,.042,.03,.199);
    return root;
  }
  const graphicCache=new Map();
  function sign(p,text,bg,fg,x,y,z,w,h){
    const key=text+bg;
    if(!graphicCache.has(key))graphicCache.set(key,canvasMap(384,144,c=>{
      c.fillStyle=bg;c.fillRect(0,0,384,144);
      c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(8,8,368,128);
      c.font='900 83px "Microsoft YaHei",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=fg;c.fillText(text,192,75,345);
    }));
    return part(p,new T.PlaneGeometry(w,h),graphicCache.get(key),x,y,z);
  }
  const potionColors=[0x56d8b9,0xe48bea,0xffae39,0x51c8ee,0xf77c80,0xb483e9];
  const potionEffects=['pilot','shield','skip','double'];
  const potionSwatch={pilot:2,shield:3,skip:5,double:0};
  const glassShape=new T.LatheGeometry([[.06,0],[.105,.022],[.111,.075],[.102,.161],[.053,.20],[.042,.211],[.042,.264],[.054,.266],[.055,.291],[.034,.294]].map(p=>new T.Vector2(...p)),18);
  const potionTemplates=new Map();
  function bottle(index){
    if(potionTemplates.has(index))return potionTemplates.get(index).clone(true);
    const root=group(null,'Potion bottle');
    part(root,glassShape,potionColors[index%6],0,0,0);
    cyl(root,0xffe4b8,0,.286,0,.048,.028);
    cyl(root,0xb78053,0,.313,0,.037,.037);cyl(root,0xf8e3a8,0,.104,0,.111,.055);
    ell(root,0xffefdc,-.050,.156,.077,.012,.042,.009).rotation.z=-.18;
    box(root,0x47536c,0,.104,.112,.045,.025,.006).rotation.z=.77;
    mergeRigid(root);potionTemplates.set(index,root);return root.clone(true);
  }
  const lunchTex=canvasMap(256,128,c=>{
    c.fillStyle='#b1444b';c.fillRect(0,0,256,128);c.fillStyle='#ffe1aa';c.fillRect(0,8,256,3);c.fillRect(0,117,256,3);
    c.font='italic 900 90px system-ui,sans-serif';c.textAlign='center';c.fillText('67',128,97);
  });
  function bento(p,x,y,z,scale){
    const b=group(p,'67 Lunchbox',x,y,z);b.scale.setScalar(scale);
    box(b,0x692e35,0,.044,0,.555,.094,.368);box(b,0xc95454,0,.090,0,.59,.047,.39);
    box(b,cream,0,.117,0,.568,.025,.368);
    box(b,0xa73b40,-.055,.137,0,.014,.038,.34);
    for(let i=0;i<8;i++)ell(b,0xffefd1,-.155+.035*Math.sin(i*2.1),.145+Math.sin(i)*.009,-.10+(i%4)*.064,.063,.032,.051);
    for(let i=0;i<4;i++){
      ell(b,[0xc27251,0x7ba970,0xf4ad4d,0x914f3f][i],.04+.112*(i%2),.15,-.083+Math.floor(i/2)*.138,.058,.052,.063);
    }
    part(b,new T.PlaneGeometry(.42,.094),lunchTex,0,.055,.199);
    return b;
  }
  function cart(type){
    const p=group(null,'MJ rolling cart');
    const isDrink=type==='drink',coat=isDrink?teal:0xcd5e48;
    const wheels=[];
    for(const x of [-.48,.48])for(const z of [-.25,.25]){
      const wheel=group(p,'Wheel'+wheels.length,x,.145,z);wheels.push(wheel);
      cyl(wheel,ink,0,0,0,.137,.066).rotation.z=Math.PI/2;
      cyl(wheel,chrome,Math.sign(x)*.039,0,0,.078,.013).rotation.z=Math.PI/2;
      box(wheel,ink,Math.sign(x)*.048,0,0,.009,.108,.016).rotation.x=.52;
    }
    box(p,ink,0,.29,0,1.20,.09,.71);box(p,coat,0,.57,0,1.14,.51,.64);
    box(p,cream,0,.40,.327,1.13,.035,.022);box(p,chrome,0,.82,0,1.29,.070,.79);
    box(p,cream,0,.867,0,1.25,.035,.755);
    sign(p,isDrink?'67 饮品':'67 盒饭',isDrink?'#286761':'#8c383f','#ffdfae',0,.594,.332,.83,.234);
    for(const s of [-1,1]){
      rod(p,chrome,[s*.43,.61,-.28],[s*.43,.95,-.63],.025);
      cyl(p,cream,s*.474,.584,.335,.029,.018).rotation.x=Math.PI/2;
    }
    rod(p,deepRed,[-.47,.95,-.63],[.47,.95,-.63],.037);
    if(isDrink){
      for(let row=0;row<2;row++)for(let i=0;i<5;i++){
        const o=bottle((row*3+i)%6);o.position.set((i-2)*.215,.885,-.124+row*.266);o.scale.setScalar(.91+((row*3+i)%3)*.12);p.add(o);
      }
      rod(p,brass,[-.56,.92,.333],[.56,.92,.333],.018);
    }else{
      for(const x of [-.32,.29])for(let i=0;i<2;i++)bento(p,x,.89+.074*i,.05,1.01);
    }
    return p;
  }
  // Batch only rigid parts sharing a joint. Textured signs remain separate, rotating wheels and
  // limbs retain their pivots. Cloned event rigs then share the indexed geometry of these meshes.
  const vertexPaint=new T.MeshStandardMaterial({vertexColors:true,roughness:.66});
  function mergeRigid(parent){
    const pos=[],normal=[],tints=[],idx=[],point=new T.Vector3(),direction=new T.Vector3(),nm=new T.Matrix3();
    for(const child of [...parent.children]){
      if(child.isGroup){mergeRigid(child);continue;}
      if(!child.isMesh||child.material.map||child.material===vertexPaint)continue;
      child.updateMatrix();nm.getNormalMatrix(child.matrix);
      const geo=child.geometry,tint=child.material.color,base=pos.length/3;
      for(let i=0;i<geo.attributes.position.count;i++){
        point.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(child.matrix);
        direction.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(nm).normalize();
        pos.push(point.x,point.y,point.z);normal.push(direction.x,direction.y,direction.z);tints.push(tint.r,tint.g,tint.b);
      }
      const count=geo.index?geo.index.count:geo.attributes.position.count;
      for(let i=0;i<count;i++)idx.push(base+(geo.index?geo.index.getX(i):i));
      parent.remove(child);
    }
    if(!idx.length)return;
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
    g.setAttribute('color',new T.Float32BufferAttribute(tints,3));g.setIndex(idx);g.computeBoundingSphere();parent.add(new T.Mesh(g,vertexPaint));
  }
  const factory={spider,dog,duck,drink:()=>cart('drink'),bento:()=>cart('bento')},master={};
  function cloneModel(key){
    if(!master[key]){master[key]=factory[key]();mergeRigid(master[key]);}
    return master[key].clone(true);
  }
  function rigSpider(){
    const root=cloneModel('spider'),torso=root.getObjectByName('Torso'),head=root.getObjectByName('Mask');
    const limbs=[-1,1].map(s=>({s,arm:root.getObjectByName('Arm'+s),elbow:root.getObjectByName('Fore'+s),
      hip:root.getObjectByName('Hip'+s),knee:root.getObjectByName('Shin'+s)}));
    function animate(time,type,throwing=0){
      const run=type==='chase',push=type==='drink'||type==='bento',wave=type==='shop';
      const phase=time*(run?8.6:push?4.5:2.2),beat=Math.sin(phase);
      torso.position.y=run?.043*Math.abs(beat):.014*Math.sin(phase*.6);
      torso.rotation.set(run?.12:push?.07:0,run?.085*beat:0,.032*beat);
      head.rotation.set(-.08-.04*Math.cos(phase),wave?-.12+.17*Math.sin(time*1.15):run?-.31:-.16,.026*beat);
      for(const {s,arm,elbow,hip,knee} of limbs){
        const stride=Math.sin(phase+(s<0?Math.PI:0)),swing=run?.67:push?.33:.08;
        hip.rotation.set(-swing*stride,0,-s*.095);
        knee.rotation.x=.08+Math.max(0,stride)*(run?.87:.29);
        arm.rotation.set(run?.58*stride:push?-.41:-.12,s*.05,s*(run?.19:push?.21:.17));
        elbow.rotation.x=run?-.69-.18*stride:push?-.96:-.38;
        if(s===-1 && (throwing>0||wave)){
          const reach=wave?.60+.07*Math.sin(time*2.5):throwing;
          arm.rotation.x-=reach*1.68;arm.rotation.z-=reach*.41;
          elbow.rotation.x-=reach*.32;
        }
      }
    }
    return {root,animate};
  }
  function rigPet(kind){
    const isDog=kind==='poodle',root=cloneModel(isDog?'dog':'duck'),parts=[];
    for(const s of [-1,1]){
      if(isDog)for(const f of [-1,1])parts.push({p:root.getObjectByName('PoodleLeg'+s+':'+f),phase:s*f});
      else parts.push({p:root.getObjectByName('DuckFoot'+s),phase:s});
    }
    const body=root.getObjectByName(isDog?'DogBody':'DuckBody');
    const tail=isDog?root.getObjectByName('PoodleTail'):null;
    const wings=isDog?[]:[root.getObjectByName('Wing-1'),root.getObjectByName('Wing1')];
    return {root,animate(t){
      const step=Math.sin(t*(isDog?12:10));
      for(const {p,phase} of parts)p.rotation.x=phase*step*(isDog?1.03:.72);
      body.position.y=.035+.061*Math.abs(step);body.rotation.z=.08*step;
      if(tail)tail.rotation.z=.37*Math.sin(t*11);
      wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.55+.32*step));
    }};
  }
  function indicator(p){
    const ring=new T.Mesh(new T.TorusGeometry(.36,.027,7,36),new T.MeshBasicMaterial({color:0xffcd61}));
    p.add(ring);ring.rotation.x=Math.PI/2;return ring;
  }
  function makeIncident(kind){
    const anchor=group(null,kind),mj=rigSpider();anchor.add(mj.root);
    let pet=null,cartModel=null,free=null,ring=null;
    if(kind==='poodle'||kind==='duck'){pet=rigPet(kind);anchor.add(pet.root);pet.root.scale.setScalar(1.36);}
    else{
      cartModel=cloneModel(kind);anchor.add(cartModel);
      if(kind==='drink'){
        free=group(anchor,'Thrown drink');free.scale.setScalar(1.47);
        for(const effect of potionEffects){const o=bottle(potionSwatch[effect]);o.name=effect;free.add(o);}
      }
      else{free=bento(anchor,0,1.66,0,1.50);ring=indicator(anchor);}
    }
    const wheels=cartModel?[0,1,2,3].map(i=>cartModel.getObjectByName('Wheel'+i)):[];
    function frame(delta,t,ev){
      if(pet){
        const dir=kind==='poodle'?1:-1;
        const cross=dir*Math.max(-2.48,Math.min(3.4,-delta*.224));
        mj.root.position.set(cross,0,-.16);mj.root.rotation.y=dir*1.00;mj.animate(t,'chase');
        pet.root.position.set(cross+dir*.98,0,.23);pet.root.rotation.y=dir*1.22;pet.animate(t);
      }else if(kind==='drink'){
        const progress=clamp((6.2-delta)/6.0),release=ease((9.0-delta)/2.7)*(1-ease((2.0-delta)/2.2));
        const approach=.08*(9-Math.max(-3,Math.min(19,delta)));
        cartModel.position.set(1.36,0,.12+approach);cartModel.rotation.y=-.43;
        mj.root.position.set(1.81,0,-.96+approach);mj.root.rotation.y=-.51;mj.animate(t,'drink',release);
        free.visible=delta<=6.2&&delta>.2;
        free.children.forEach(o=>o.visible=o.name===ev.potion);
        free.position.set(1.20*(1-progress),1.62+.94*Math.sin(Math.PI*progress),-.18+.75*progress);
        free.rotation.set(.38+TAU*progress,0,.34-.58*progress);
      }else{
        cartModel.position.set(0,0,.18);mj.root.position.set(-.72,0,-.73);mj.root.rotation.y=.32;mj.animate(t,'bento');
        free.position.set(0,1.66+.10*Math.sin(t*3),.31);free.rotation.y=.27*Math.sin(t*1.7);
        ring.position.set(0,free.position.y-.067,.31);ring.scale.setScalar(1.03+.07*Math.sin(t*3));ring.visible=free.visible=!ev.passed&&delta>-.1;
      }
      for(const w of wheels)w.rotation.x=t*(kind==='drink'?5:.4);
      const crush=ev.crushed?ease((1-delta)/2.6):0;
      anchor.scale.set(1+.22*crush,1-.94*crush,1+.15*crush);
    }
    return {anchor,frame};
  }
  const visible=new Map(),pool={drink:[],bento:[],poodle:[],duck:[]};
  function release(ev,item){scene.remove(item.anchor);pool[ev.kind].push(item);visible.delete(ev);}
  function reset(){for(const [ev,item] of visible)release(ev,item);}
  function update(events,distance,time){
    for(const [ev,item] of visible){
      if(!events.includes(ev)||ev.s-distance< -7||ev.s-distance>48)release(ev,item);
    }
    for(const ev of events){
      const delta=ev.s-distance;if(!(ev.kind in MJ_EVENTS)||delta< -7||delta>48)continue;
      let item=visible.get(ev);
      if(!item){
        if(ev.kind==='drink'&&!ev.potion)ev.potion=potionEffects[Math.floor(Math.random()*potionEffects.length)];
        item=pool[ev.kind].pop()||makeIncident(ev.kind);
        const p=world.sample(ev.s);item.anchor.position.set(p.x,p.y,p.z);item.anchor.rotation.y=p.heading;
        visible.set(ev,item);scene.add(item.anchor);
      }
      item.frame(delta,time,ev);
    }
  }
  let shop;
  function openKitchen(){
    const space=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.05,28);
    space.background=new T.Color(0x523a4d).convertSRGBToLinear();
    const decor=group(space,'Market stall');
    box(decor,0x467172,0,1.3,-1.47,8,4.4,.12);
    for(let j=-10;j<=10;j++)box(decor,0x527f7b,j*.32,1.36,-1.395,.018,3.8,.022);
    box(decor,0x6a3b3a,0,.89,-1.30,6,.13,.16);box(decor,cream,0,.97,-1.28,6,.027,.19);
    for(let i=-5;i<=5;i++){
      const x=i*.356;
      if(Math.abs(i)>1){
        const jar=bottle((i+6)%6);jar.scale.setScalar(1.47);jar.position.set(x,.990,-1.17);decor.add(jar);
      }
    }
    for(let i=-9;i<=9;i++){
      const strip=i%2?cream:0xc9534a;
      box(decor,strip,i*.34,2.82,-.65,.34,.08,1.21).rotation.x=-.07;
      box(decor,strip,i*.34,2.71,-.08,.34,.13,.08);
      ell(decor,strip,i*.34,2.64,-.08,.169,.075,.040);
    }
    for(const s of [-1,1]){
      box(decor,brass,s*1.57,1.73,-.98,.036,1.92,.035);
      box(decor,0x432f36,s*1.28,2.38,-1.04,.016,.30,.016);
      ell(decor,0xeab55a,s*1.28,2.22,-1.04,.16,.079,.13);ell(decor,0xffe5a7,s*1.28,2.172,-1.04,.107,.033,.091);
    }
    const mj=rigSpider();mj.root.position.set(-.12,0,-.31);mj.root.rotation.y=.10;space.add(mj.root);
    const counter=cloneModel('drink');counter.position.set(.44,-.026,.54);counter.rotation.y=-.08;space.add(counter);
    const lunchCart=cloneModel('bento');lunchCart.position.set(-.87,-.03,.47);lunchCart.rotation.y=.085;space.add(lunchCart);
    mergeRigid(decor);
    space.add(new T.HemisphereLight(0xffefd8,0xad8ba8,.91));
    const key=new T.DirectionalLight(0xffe0bf,1.16);key.position.set(-2,5,4);space.add(key);
    const rim=new T.DirectionalLight(0x99d7e5,.54);rim.position.set(3,2,-2);space.add(rim);
    return {space,camera,mj};
  }
  function renderShop(renderer,aspect,time){
    if(!shop)shop=openKitchen();
    const {space,camera,mj}=shop;
    const visibleHeight=aspect>.53?.35:.34;
    const h=1000,w=h*aspect,panelH=h*visibleHeight;
    camera.position.set(.12,1.53,3.30+Math.max(0,.49/aspect-1)*1.75);
    camera.lookAt(-.02,1.59,0);
    camera.setViewOffset(w,panelH,0,0,w,h);
    mj.animate(time,'shop');renderer.render(space,camera);
  }
  return {reset,update,renderShop};
}

// One reusable flying pâtisserie. The baked shell, berries, cream, seeds and
// calyxes are batched independently so adding detail does not multiply draw calls.
function createStrawberryTart(T,scene){
  const root=new T.Group();
  root.name='飞来的草莓塔';root.visible=false;scene.add(root);
  const plate=new T.Group();root.add(plate);
  const tau=Math.PI*2;
  function material(hex,roughness=.64){
    return new T.MeshStandardMaterial({color:new T.Color(hex).convertSRGBToLinear(),roughness});
  }
  function fluted(points,flutes,depth,color){
    const geometry=new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),96);
    const pts=geometry.attributes.position;
    for(let i=0;i<pts.count;i++){
      const x=pts.getX(i),z=pts.getZ(i);
      const f=1+depth*Math.cos(flutes*Math.atan2(z,x));
      pts.setXYZ(i,x*f,pts.getY(i),z*f);
    }
    geometry.computeVertexNormals();plate.add(new T.Mesh(geometry,material(color)));
  }
  fluted([[.02,-.035],[.60,-.035],[.72,-.008],[.75,.032],[.69,.056],[.02,.057]],1,0,0xffdb8f);
  fluted([[.08,.05],[.52,.05],[.61,.09],[.70,.25],[.69,.29],[.61,.30],[.10,.26]],24,.036,0xc67c3d);
  fluted([[.05,.22],[.62,.24],[.69,.28],[.70,.318],[.65,.345],[.05,.33]],24,.030,0xf6b660);
  fluted([[.07,.27],[.61,.29],[.65,.32],[.61,.38],[.34,.46],[.17,.67],[.04,.81]],18,.025,0xffe9ce);
  const sphere=new T.SphereGeometry(1,14,10);
  const fruit=new T.LatheGeometry([[.013,0],[.067,.039],[.127,.13],[.169,.239],[.166,.305],[.123,.348],[.049,.356],[.01,.35]].map(([x,y])=>new T.Vector2(x,y)),22);
  const leaf=new T.BufferGeometry();
  leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.027,.018,-.046,0,.01,-.13,.027,.018,-.046],3));
  leaf.setIndex([0,2,1,0,3,2]);leaf.computeVertexNormals();
  const matrix=new T.Object3D(),basis=new T.Object3D(),transform=new T.Matrix4();
  const parts={fruit:[],seeds:[],leaves:[],cream:[]};
  function instance(kind,x,y,z,rx,ry,rz,sx,sy,sz,parent){
    matrix.position.set(x,y,z);matrix.rotation.set(rx,ry,rz);matrix.scale.set(sx,sy,sz);
    matrix.updateMatrix();
    parts[kind].push(parent?transform.multiplyMatrices(parent,matrix.matrix).clone():matrix.matrix.clone());
  }
  function strawberry(x,y,z,scale,turn,tilt){
    basis.position.set(x,y,z);basis.rotation.set(0,turn,tilt,'YXZ');
    basis.scale.setScalar(scale);basis.updateMatrix();
    const at=basis.matrix;
    instance('fruit',0,0,0,0,0,0,1,1,1,at);
    for(const [row,r,h] of [[0,.088,.07],[1,.134,.145],[2,.165,.23],[3,.164,.292]]){
      for(let k=0;k<8;k++){
        const a=tau*(k+row*.5)/8;
        instance('seeds',r*Math.cos(a),h,r*Math.sin(a),0,-a,0,.0075,.015,.0075,at);
      }
    }
    for(let k=0;k<6;k++)instance('leaves',0,.35,0,-.16,tau*k/6,0,1,1,1.18,at);
  }
  for(let k=0;k<8;k++){
    const a=tau*k/8;
    strawberry(.49*Math.cos(a),.255,.49*Math.sin(a),1.18,-a,-.20);
    const b=a+.34;
    instance('cream',.515*Math.cos(b),.415,.515*Math.sin(b),0,b,.12,.105,.107,.097);
  }
  for(let k=0;k<5;k++){
    const a=.4+tau*k/5;
    strawberry(.273*Math.cos(a),.54,.273*Math.sin(a),1.22,-a,-.24);
  }
  strawberry(.02,.79,0,1.35,.55,-.20);
  for(const [kind,geometry,color,roughness] of [
    ['fruit',fruit,0xf03045,.32],['leaves',leaf,0x327747,.58],['seeds',sphere,0xffdb84,.65],['cream',sphere,0xfff2da,.66]
  ]){
    const mat=material(color,roughness);
    if(kind==='leaves')mat.side=T.DoubleSide;
    const mesh=new T.InstancedMesh(geometry,mat,parts[kind].length);
    parts[kind].forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;
    plate.add(mesh);
  }
  const wake=new T.Group();root.add(wake);
  const streakMaterial=new T.MeshBasicMaterial({color:0xffcdb3,transparent:true,opacity:.70,depthWrite:false});
  for(const [length,y] of [[.42,.14],[.64,.37],[.32,.61]]){
    const streak=new T.Mesh(sphere,streakMaterial);
    streak.position.set(.61+length,y,-.15);streak.scale.set(length,.018,.018);wake.add(streak);
  }
  const centre=new T.Vector3(),biteOffset=new T.Vector3();
  function bite(mouth){biteOffset.copy(root.position).sub(mouth);}
  function frame(ev,seconds,camera,road,scale,mouth,biteAge,reducedMotion){
    root.visible=!!ev&&!ev.splattered&&seconds>=-.40&&seconds<=2.1;
    if(!root.visible)return;
    if(ev.eaten){
      wake.visible=false;
      const t=Math.max(0,Math.min(1,biteAge/.24)),remain=1-t*t*(3-2*t);
      root.visible=t<1;root.scale.setScalar(remain);
      root.position.copy(mouth).addScaledVector(biteOffset,remain);
      return;
    }
    root.scale.setScalar(1);
    // Use the same camera frame as the runner. A bend cannot swap the source
    // side on screen, and turning the camera does not make the cake teleport.
    centre.set(road.x,road.y+.66*scale,road.z).applyMatrix4(camera.matrixWorldInverse);
    const t=Math.max(0,Math.min(1,seconds/2.1)),depart=Math.max(0,-seconds/.40);
    const extra=7*t+3*t*t-4.0*depart;
    const depth=Math.max(1,-centre.z+extra);
    const halfHeight=depth*Math.tan(camera.fov*Math.PI/360);
    // At t=1 even the inward edge of the cake is past the camera frustum.
    // Interpolate in frame-width units so all phone sizes get the full sweep.
    const halfWidth=halfHeight*camera.aspect;
    const shoulder=centre.x+ev.side*.48;
    const outside=ev.side*(halfWidth+.95);
    const x=shoulder*(1-t)+outside*t+ev.side*1.8*depart;
    const y=centre.y*(1-t)+halfHeight*.12*t+.70*Math.sin(Math.PI*t)-1.4*depart;
    root.position.set(x,y,-depth).applyMatrix4(camera.matrixWorld);
    const tumble=reducedMotion?.80:3.1;
    plate.rotation.set(.24-.11*t,-ev.side*(1-t)*tumble,-ev.side*(.19+.13*Math.sin(Math.PI*t)),'YXZ');
    wake.visible=!reducedMotion&&seconds>.05;
    if(wake.visible){
      wake.quaternion.copy(camera.quaternion);wake.scale.x=ev.side;
      streakMaterial.opacity=.60*Math.min(1,seconds/.60);
    }
  }
  return {root,frame,bite};
}

// The practice shop uses the regular catalog and its purchase controls. This
// controller only manages presentation and the transition back to the game.
function createPracticeShopPanel(panel,selectShelf){
  const title=panel.querySelector('#shop-title');
  const back=panel.querySelector('#shop-close');
  const walletLabel=panel.querySelector('.shop-wallet span');
  const kitLabel=panel.querySelector('.shop-kit span');
  const feedback=panel.querySelector('#shop-feedback');
  const sheet=panel.querySelector('.shop-sheet');
  const copy={
    title:title.textContent,wallet:walletLabel.textContent,kit:kitLabel.textContent
  };
  let finishPractice=null,tryEquipment=null,previousShelf='bento';
  const actions=document.createElement('div');
  actions.className='practice-shop-actions';
  const trialButton=document.createElement('button');
  trialButton.type='button';trialButton.id='practice-shop-trial';trialButton.textContent='试跑永久装备';
  const finish=document.createElement('button');
  finish.type='button';finish.id='practice-shop-done';finish.textContent='返回商店';
  actions.append(trialButton,finish);
  finish.onclick=()=>complete(false);trialButton.onclick=()=>complete(true);
  function complete(trial=false){
    const done=trial?tryEquipment:finishPractice;
    if(!done)return;
    close();done();
  }
  function shortcut(event){
    if(panel.hidden||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.code==='Escape'||event.code==='KeyP'){
      event.preventDefault();event.stopImmediatePropagation();
      if(!event.repeat)complete();
    }
  }
  function open(done,trial){
    if(typeof done!=='function')return;
    if(finishPractice)close();
    previousShelf=panel.querySelector('[data-shelf][aria-pressed="true"]')?.dataset.shelf||'bento';
    finishPractice=done;tryEquipment=typeof trial==='function'?trial:null;
    trialButton.hidden=!tryEquipment;
    panel.classList.add('practice-shop');
    back.hidden=true;title.textContent='MJ 商店练习';walletLabel.textContent='练习紫薯';kitLabel.textContent='试购补给';
    sheet.append(actions);
    selectShelf('special');feedback.textContent='';
    const tab=panel.querySelector('[data-shelf="special"]');
    tab.focus({preventScroll:true});
    document.addEventListener('keydown',shortcut,true);
  }
  function close(){
    if(!finishPractice)return;
    finishPractice=null;tryEquipment=null;
    document.removeEventListener('keydown',shortcut,true);
    panel.classList.remove('practice-shop');
    back.hidden=false;title.textContent=copy.title;walletLabel.textContent=copy.wallet;kitLabel.textContent=copy.kit;
    actions.remove();selectShelf(previousShelf);feedback.textContent='';
  }
  return {open,close};
}

// Purchases and balances are saved together; run pickups and free revives have separate lifetimes.
function createMJShop({onOpen,onClose,onExchange,onWalletChange}) {
  const $=selector=>document.querySelector(selector);
  const key='mj67.shop.v4';
  const trainingPrice=6767, maxLevel=6;
  const capacityByLevel=[64,58,53,48,43,37,32];
  const healthAt=level=>3+Math.floor(level/2);
  const training=[
    {id:'health',name:'血量上限',symbol:'♥'},
    {id:'charge',name:'大招蓄能',symbol:'ϟ'}
  ];
  const goods=[
    {id:'energyHalf',shelf:'bento',name:'紫薯蓄能饭',price:67,desc:'开跑时增加半条能量。',color:'#bc75ce'},
    {id:'energyFull',shelf:'bento',name:'满能双拼饭',price:78,desc:'开跑时充满变大能量。',color:'#f0b448'},
    {id:'doubleShield',shelf:'bento',name:'双盾厚切饭',price:91,desc:'开跑时获得两层护盾。',color:'#e17b58'},
    {id:'shield',shelf:'drink',name:'蓝莓护盾汽水',price:67,desc:'开跑时获得一层护盾。',color:'#44b9c9'},
    {id:'pilot',shelf:'drink',name:'代打特调',price:78,desc:'开跑后由代打自动应对路障 12 秒。',color:'#eb8f47'},
    {id:'skip',shelf:'drink',name:'穿店葡萄饮',price:91,desc:'直接穿过下一家六七餐厅。',color:'#b175d2'},
    {id:'log',shelf:'special',name:'滚木辣条',price:114514,desc:'永久拥有。每局免费复活三次，每次复活有 3 秒无敌。',color:'#b4473d'},
    {id:'raccoons',shelf:'special',name:'牵绳小浣熊',price:114514,desc:'两只浣熊牵绳同行，拾取紫薯 2 倍，喝双倍药水后共 4 倍。每次巨大化结束，随机送一份盒饭或药水，立即生效。',color:'#967d71'},
    {id:'goldenPython',shelf:'special',name:'黄金巨蟒',price:114514,desc:'永久拥有。每局开跑时，骑上黄金巨蟒向前飞跃 670 米。',color:'#e7a82f'}
  ];
  const byId=new Map(goods.map(item=>[item.id,item]));
  const consumables=goods.filter(item=>item.shelf!=='special');
  const number=n=>Number.isSafeInteger(n)&&n>0?n:0;
  function normalize(value){
    const data=value&&typeof value==='object'?value:{};
    const gems=Math.min(Number.MAX_SAFE_INTEGER,number(data.gems)+number(data.diamonds));
    const next={version:4,balance:number(data.balance),gems,
      goldenPython:data.goldenPython===true,permanent:data.permanent===true,
      raccoons:data.raccoons===true,health:Math.min(maxLevel,number(data.health)),charge:Math.min(maxLevel,number(data.charge)),pending:[]};
    if(data.version===2||data.version===3||data.version===4){
      const reserved=Array.isArray(data.pending)?data.pending:[data.pending];
      next.pending=consumables.filter(item=>reserved.includes(item.id)).map(item=>item.id);
      return next;
    }
    // Pre-loadout stock becomes one serving of every owned recipe. Refund extra copies once.
    for(const item of consumables){
      const count=number(data.stock?.[item.id]);
      if(count){
        next.pending.push(item.id);
        next.balance=Math.min(Number.MAX_SAFE_INTEGER,next.balance+(count-1)*item.price);
      }
    }
    return next;
  }
  let data=normalize(null),storageOK=true,practiceSave=null;
  function refresh(){
    if(practiceSave||!storageOK)return;
    try {
      const saved=localStorage.getItem(key);
      if(saved!==null){
        const previous=JSON.parse(saved);
        data=normalize(previous);
        if(previous?.diamonds!==undefined)save();
        return;
      }
      data=normalize(JSON.parse(localStorage.getItem('mj67.shop.v3')??localStorage.getItem('mj67.shop.v2')??localStorage.getItem('mj67.shop.v1')??'null'));
      save();
    }
    catch(e){if(e instanceof SyntaxError)data=normalize(null);else storageOK=false;}
  }
  function save(){
    if(!practiceSave&&storageOK)try{localStorage.setItem(key,JSON.stringify(data));}catch{storageOK=false;}
  }
  refresh();
  const panel=$('#shop'),items=$('#shop-items'),feedback=$('#shop-feedback'),sheet=$('.shop-scroller');
  const counter=$('#run-potatoes'),gauge=$('#energy-gauge'),fill=gauge.firstElementChild;
  const gaugeText=$('#energy-value'),runEffects=$('#run-effects');
  const reviveBadge=$('#revive-badge'),reviveCount=$('#revive-count');
  let shelf='bento',runPotatoes=0,freeRevives=0,percent=-1,runMultiplier=1;
  let gemReviveCost=1;
  const practicePanel=createPracticeShopPanel(panel,selectShelf);
  function startPractice(){
    if(practiceSave)return;
    refresh();
    practiceSave={data,shelf,runPotatoes,freeRevives,runMultiplier,gemReviveCost};
    data=normalize({version:4,balance:450000,gems:1});
    shelf='bento';
  }
  function openPracticeShop(done,trial){
    if(!practiceSave)return;
    data.gems=Math.max(data.gems,3);
    refreshShop();
    practicePanel.open(done,trial);
  }
  function startEquippedPracticeRun(){
    if(!practiceSave)return;
    data.permanent=data.raccoons=data.goldenPython=true;
    data.pending=['shield','skip'];
  }
  function endPractice(){
    if(!practiceSave)return;
    practicePanel.close();
    ({data,shelf,runPotatoes,freeRevives,runMultiplier,gemReviveCost}=practiceSave);
    practiceSave=null;
    // Another tab may have updated the player's wallet during the tutorial.
    refresh();
    counter.textContent=String(runPotatoes);
    reviveBadge.hidden=!data.permanent;
    setText(reviveCount,String(freeRevives));
    percent=-1;
  }
  const format=value=>value.toLocaleString('zh-CN');
  function setText(node,text){if(node.textContent!==text)node.textContent=text;}
  function owns(id){return id==='log'?data.permanent:(id==='raccoons'||id==='goldenPython')&&data[id];}
  function updateTraining(row){
    const id=row.dataset.training,level=data[id],full=level===maxLevel;
    const current=id==='health'?healthAt(level)+' 滴血':capacityByLevel[level]+' 个紫薯蓄满';
    setText(row.querySelector('.upgrade-current'),current);
    setText(row.querySelector('.upgrade-level'),level+' / '+maxLevel+' 级');
    const remaining=2-level%2;
    const note=full?'已达最高等级':id==='health'?'再升 '+remaining+' 级增加一滴血':'下一级收集 '+capacityByLevel[level+1]+' 个紫薯蓄满';
    setText(row.querySelector('p'),note);
    const meter=row.querySelector('[role="progressbar"]');
    meter.setAttribute('aria-valuenow',String(level));
    Array.from(meter.children).forEach((segment,i)=>segment.classList.toggle('filled',i<level));
    const button=row.querySelector('.shop-buy');
    button.disabled=full;
    setText(button,full?'已满级':format(trainingPrice)+' 紫薯');
  }
  function refreshShop(){
    $('#shop-money').textContent=format(data.balance);
    $('#shop-gems').textContent=format(data.gems);
    $('#shop-exchange').disabled=data.gems<1||data.balance>Number.MAX_SAFE_INTEGER-91;
    $('#shop-purchase').textContent=data.pending.map(id=>byId.get(id).name).join('、')||'每种限购一份';
    for(const row of items.children) {
      if(row.dataset.training){updateTraining(row);continue;}
      const id=row.dataset.item,owned=owns(id);
      const buy=row.querySelector('.shop-buy');
      const reserved=data.pending.includes(id);
      buy.disabled=owned||reserved;
      const pendingLabel=practiceSave?'已试购':'下局已备';
      setText(buy,owned?'已拥有':reserved?pendingLabel:format(byId.get(id).price)+' 紫薯');
    }
  }
  function selectShelf(value){
    shelf=value;
    for(const tab of panel.querySelectorAll('[data-shelf]'))tab.setAttribute('aria-pressed',String(tab.dataset.shelf===shelf));
    items.replaceChildren();
    items.hidden=shelf==='exchange';
    $('#exchange-offer').hidden=shelf!=='exchange';
    $('#shop-try').hidden=shelf!=='special'||Boolean(practiceSave);
    if(shelf==='training'){
      for(const item of training){
        const row=document.createElement('article');
        row.className='shop-upgrade';row.dataset.training=item.id;
        row.innerHTML='<div class="upgrade-heading"><span class="upgrade-symbol" aria-hidden="true"></span><h3></h3><span class="upgrade-level"></span></div>'+
          '<div class="upgrade-progress" role="progressbar" aria-valuemin="0" aria-valuemax="6"></div>'+
          '<div class="upgrade-bottom"><div><strong class="upgrade-current"></strong><p></p></div><button type="button" class="shop-buy"></button></div>';
        row.querySelector('h3').textContent=item.name;
        row.querySelector('.upgrade-symbol').textContent=item.symbol;
        const meter=row.querySelector('.upgrade-progress');
        meter.setAttribute('aria-label',item.name+'升级进度');
        for(let n=0;n<maxLevel;n++)meter.append(document.createElement('i'));
        const button=row.querySelector('button');
        button.setAttribute('aria-label','花费 '+trainingPrice+' 紫薯升级'+item.name);
        button.onclick=()=>upgrade(item);
        items.append(row);
      }
    }
    for(const item of goods.filter(i=>i.shelf===shelf)){
      const row=document.createElement('article');row.className='shop-product';row.dataset.item=item.id;
      const picture=drawItem(item);picture.setAttribute('aria-hidden','true');row.append(picture);
      const info=document.createElement('div');info.className='shop-product-info';
      const name=document.createElement('h3'),description=document.createElement('p');
      name.textContent=item.name;description.textContent=item.desc;
      info.append(name,description);row.append(info);
      const actions=document.createElement('div');actions.className='shop-product-actions';
      const buy=document.createElement('button');buy.type='button';buy.className='shop-buy';
      buy.setAttribute('aria-label','用'+item.price+'个紫薯购买'+item.name);buy.onclick=()=>purchase(item);actions.append(buy);
      row.append(actions);items.append(row);
    }
    refreshShop();sheet.scrollTop=0;feedback.textContent='';
  }
  function canSpend(price){
    if(data.balance>=price)return true;
    feedback.textContent='还差 '+format(price-data.balance)+' 个紫薯';
    refreshShop();return false;
  }
  function upgrade(item){
    refresh();
    if(data[item.id]>=maxLevel){refreshShop();return;}
    if(!canSpend(trainingPrice))return;
    data.balance-=trainingPrice;
    data[item.id]++;
    save();refreshShop();
    feedback.textContent=item.name+'已升至 '+data[item.id]+' 级。';
  }
  function exchange(){
    refresh();
    if(data.gems<1||data.balance>Number.MAX_SAFE_INTEGER-91){refreshShop();return;}
    data.gems--;
    data.balance+=91;
    save();refreshShop();feedback.textContent='已用 1 颗时间宝石换得 91 个紫薯。';
    onExchange?.();
  }
  function purchase(item){
    refresh();
    if(data.pending.includes(item.id)||owns(item.id)){refreshShop();return;}
    if(!canSpend(item.price))return;
    data.balance-=item.price;
    if(item.shelf!=='special')data.pending.push(item.id);
    if(item.id==='log')data.permanent=true;
    if(item.id==='raccoons')data.raccoons=true;
    if(item.id==='goldenPython')data.goldenPython=true;
    feedback.textContent=practiceSave?'已试购'+item.name+'。':'已购买，下局开跑时生效。';
    save();refreshShop();
  }
  function startRun(){
    gemReviveCost=1;
    refresh();runPotatoes=0;counter.textContent='0';freeRevives=data.permanent?3:0;
    reviveBadge.hidden=!data.permanent;
    if(data.permanent){
      if(!reviveBadge.querySelector('canvas')){
        const icon=drawItem(byId.get('log'));icon.setAttribute('aria-hidden','true');reviveBadge.prepend(icon);
      }
      setText(reviveCount,String(freeRevives));
    }
    runMultiplier=data.raccoons?2:1;
    const pack=data.pending;
    if(pack.length){data.pending=[];save();}
    return pack;
  }
  function collectPotatoes(amount=1,temporaryDouble=false){
    if(!number(amount))return;
    refresh();
    const payout=amount*runMultiplier*(temporaryDouble?2:1);
    data.balance=Math.min(Number.MAX_SAFE_INTEGER,data.balance+payout);
    runPotatoes=Math.min(Number.MAX_SAFE_INTEGER,runPotatoes+payout);
    counter.textContent=String(runPotatoes);save();
  }
  function collectGem(){refresh();data.gems=Math.min(data.gems+1,Number.MAX_SAFE_INTEGER);save();}
  function useRevive(type){
    if(type==='free'&&freeRevives>0){
      freeRevives--;setText(reviveCount,String(freeRevives));return true;
    }
    if(type==='gem'){
      refresh();
      if(data.gems<gemReviveCost)return false;
      data.gems-=gemReviveCost;
      save();gemReviveCost++;
      return true;
    }
    return false;
  }
  function updateHud(energy,maximum,effectLabel=''){
    const fraction=maximum>0?Math.max(0,Math.min(1,energy/maximum)):0;
    const next=fraction===1?100:Math.floor(fraction*100);
    if(next!==percent){
      percent=next;gauge.setAttribute('aria-valuenow',String(next));
      fill.style.transform='scaleX('+fraction+')';
      gaugeText.textContent=next===100?'双击变大':next+'%';
      gauge.parentElement.classList.toggle('charged',next===100);
    }
    setText(runEffects,effectLabel);runEffects.hidden=!effectLabel;
  }
  for(const button of panel.querySelectorAll('[data-shelf]'))button.onclick=()=>selectShelf(button.dataset.shelf);
  $('#shop-open').onclick=onOpen;
  $('#shop-close').onclick=onClose;
  $('#shop-exchange').onclick=exchange;
  window.addEventListener('storage',e=>{
    if(e.key!==key&&e.key!==null)return;
    refresh();
    if(!panel.hidden)refreshShop();
    onWalletChange?.();
  });
  function setOpen(open){
    if(open===!panel.hidden)return;
    if(!open)practicePanel.close();
    panel.hidden=!open;
    if(open){refresh();selectShelf(shelf);$('#shop-close').focus({preventScroll:true});}
  }
  return {startRun,startPractice,openPracticeShop,startEquippedPracticeRun,endPractice,collectPotatoes,collectGem,useRevive,updateHud,setOpen,
    get maxLives(){return healthAt(data.health)},get energyCapacity(){return capacityByLevel[data.charge]},
    get hasRaccoons(){return data.raccoons},get runHasRaccoons(){return runMultiplier===2},get runMultiplier(){return runMultiplier},
    get runPotatoes(){return runPotatoes},get freeRevives(){return freeRevives},
    get balance(){return data.balance},get gems(){return data.gems},get gemReviveCost(){return gemReviveCost},
    get hasLog(){return data.permanent},get hasGoldenPython(){return data.goldenPython}};

  // Tiny counter-menu illustrations use transparent canvas so the cream ticket shows through.
  function drawItem(item){
    const canvas=document.createElement('canvas');canvas.width=158;canvas.height=142;
    const c=canvas.getContext('2d');c.scale(2,2);
    c.lineJoin='round';c.lineCap='round';
    const ink='#392a34';
    function shape(points,fill,stroke=ink,width=1.6){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
      c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
    }
    function ellipse(x,y,rx,ry,fill,angle=0,stroke=null){
      c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fillStyle=fill;c.fill();
      if(stroke){c.strokeStyle=stroke;c.lineWidth=1.25;c.stroke();}
    }
    function line(points,color,width){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
    ellipse(40,60,29,5,'#cebda5');
    if(item.shelf==='bento'){
      shape([[6,28],[48,17],[74,32],[73,48],[34,60],[7,44]],'#9d473e');
      shape([[6,28],[47,17],[74,32],[34,46]],'#f2c99a');
      shape([[11,29],[46,20],[68,32],[34,42]],'#724438',null);
      for(let i=0;i<14;i++)ellipse(23+(i%5)*5+(i%2)*2,28+Math.floor(i/5)*3,4.5,3,'#f9e5bb',-.21);
      for(let i=0;i<4;i++){
        const x=43+i*4.1,y=26+i*1.25;
        ellipse(x,y,5.1,3.6,'#65403b',-.35);ellipse(x-.4,y-.7,4.2,2.9,item.color,-.35);
        line([[x-1.6,y],[x+1.2,y-1]],'#fff1bc',.9);
      }
      for(let i=0;i<6;i++)ellipse(39+i*2.4,36-i*.55,2.4,1.8,i%2?'#5f8c53':'#89a85c',-.5);
      line([[9,32],[33,46],[70,35]],'#ee9e78',1.3);
      shape([[23,47],[25,47],[25,51],[23,50]],'#ffcc92',null);
    }else if(item.shelf==='drink'){
      c.translate(39,35);c.rotate(.11);c.translate(-39,-35);
      shape([[34,12],[44,12],[44,23],[53,29],[55,51],[52,59],[47,62],[31,62],[26,58],[25,51],[27,29],[34,23]],'#cbe0d5');
      shape([[28,34],[34,32],[42,34],[51,32],[53,51],[51,57],[47,59],[32,59],[28,55]],item.color,null);
      shape([[34,9],[45,9],[45,15],[33,15]],'#ad7846');
      line([[35,10.5],[43,10.5]],'#f0bc78',1.3);
      shape([[31,39],[48,38],[49,49],[32,51]],'#fff3cf','#694d43',.8);
      c.fillStyle=ink;c.font='bold italic 10px Arial';c.textAlign='center';c.fillText('67',40,47.2);
      line([[29,35],[28.7,42]],'#fffbea',2);line([[36,17],[36,21]],'#fffbea',1.6);
      ellipse(48,54,1.5,1.5,'#f8e4bb');
    }else if(item.id==='goldenPython'){
      // The heavy lower coils taper into an upturned neck and wedge-shaped head.
      const scales=c.createLinearGradient(10,21,61,64);
      scales.addColorStop(0,'#fff1a0');scales.addColorStop(.32,'#efba46');
      scales.addColorStop(.72,'#bc741e');scales.addColorStop(1,'#fae18b');
      const coil=()=>{c.beginPath();c.moveTo(7,57);c.bezierCurveTo(15,66,42,61,58,55);
        c.bezierCurveTo(75,46,54,38,35,40);c.bezierCurveTo(7,41,11,53,36,52);
        c.bezierCurveTo(58,52,46,42,44,32);c.bezierCurveTo(41,24,46,19,53,19);};
      coil();c.lineWidth=11;c.strokeStyle=ink;c.stroke();
      coil();c.lineWidth=8.4;c.strokeStyle=scales;c.stroke();
      for(const [x,y] of [[22,59],[33,58],[49,55],[55,43],[37,40],[21,43],[31,51],[45,47],[45,33]]){
        shape([[x-2.4,y],[x,y-1.5],[x+2.4,y],[x,y+1.5]],'#a46e32',null);
      }
      shape([[47,17],[51,13],[59,12],[68,16],[69,20],[62,24],[52,23],[48,22]],'#f2c65e');
      ellipse(59,16.6,2.1,1.55,'#402c36');ellipse(59.5,16.1,.55,.55,'#fffdd7');
      line([[63,20],[68,19.5]],'#835431',.9);
      line([[68,21],[72,22],[75,20.5]],'#b5524d',.85);
      line([[72,22],[75,23]],'#b5524d',.85);
    }else if(item.id==='raccoons'){
      const fur='#998a7d',dark='#3e373d',cream='#f3dfbb',leash='#b95242';
      // A striped tail, white brows and dark eye mask distinguish each little partner.
      function raccoon(x,y,scale,facing){
        c.save();c.translate(x,y);c.scale(facing*scale,scale);
        ellipse(-11,6,10,5,dark,-.55,ink);
        for(const k of [-1,0,1])line([[-12+k*4.2,4-k*1.9],[-10+k*4.2,8-k*1.9]],'#cfb99d',2.9);
        ellipse(0,7,8.1,9.7,fur,.04,ink);
        ellipse(-4.8,14.5,3.7,2.1,dark);ellipse(4.4,14.8,3.9,2,dark);
        shape([[-11,-6],[-11,-17],[-2,-11]],fur,ink,1.5);
        shape([[2,-11],[11,-16],[11,-5]],fur,ink,1.5);
        shape([[-9,-8],[-9,-14],[-5,-10]],dark,null);shape([[5,-10],[9,-13],[9,-8]],dark,null);
        ellipse(0,-4.5,12,9.2,fur,0,ink);
        for(const side of [-1,1]){
          ellipse(side*5.4,-4.4,6.2,3.7,dark,-side*.36);
          line([[side*2.6,-8.5],[side*5.5,-9.6],[side*8.8,-8.5]],cream,1.65);
          ellipse(side*4.1,-4.3,.85,1.1,'#fff0d8');
        }
        ellipse(.2,-.7,4.6,3.2,cream);ellipse(.25,-2.1,2.1,1.45,ink);
        line([[-5,4.2],[0,5.9],[5.2,4.1]],leash,2.2);ellipse(0,6.4,1.1,1.5,'#f6c45c');
        c.restore();
      }
      raccoon(54,36,.95,-1);
      raccoon(26,40,1.12,1);
      function cord(color,width){
        c.beginPath();c.moveTo(26,47);c.bezierCurveTo(32,57,40,48,40,40);
        c.bezierCurveTo(40,45,48,55,54,42);c.strokeStyle=color;c.lineWidth=width;c.stroke();
        c.beginPath();c.moveTo(40,40);c.bezierCurveTo(41,32,38,24,44,16);
        c.bezierCurveTo(52,6,54,17,48,19);c.bezierCurveTo(43,21,40,20,43,16);c.stroke();
      }
      cord('#594137',2.9);cord('#e59d60',1.35);
    }else{
      for(const [x,y] of [[9,38],[14,49],[20,55]]){
        const dx=48,dy=-20;
        shape([[x-3,y-3],[x+dx-2,y+dy-5],[x+dx+5,y+dy],[x+4,y+4]],'#a94230');
        for(let i=0;i<4;i++)line([[x+4+i*9,y-2-i*3.7],[x+9+i*9,y-4-i*3.7]],'#ef9956',1.4);
        ellipse(x+dx+2,y+dy-2,4,3.5,'#dd8955',-.4,ink);
      }
      shape([[32,31],[39,28],[48,48],[41,52]],'#f8cc67');
      line([[37,31],[43,45]],'#ae3c32',2);
    }
    return canvas;
  }
}

function createPowerEffects(T, scene) {
  const aura = new T.Group();
  scene.add(aura);
  const shell = new T.Mesh(new T.SphereGeometry(1, 24, 16),
    new T.MeshBasicMaterial({color:0x68dfff,transparent:true,opacity:.105,depthWrite:false}));
  aura.add(shell);
  const outline = new T.Mesh(new T.TorusGeometry(1, .016, 6, 64),
    new T.MeshBasicMaterial({color:0x9eecff,transparent:true,opacity:.78,depthWrite:false}));
  aura.add(outline);
  const pulse = new T.Mesh(new T.RingGeometry(.84, 1, 48),new T.MeshBasicMaterial({
    color:0xffd47a,side:T.DoubleSide,transparent:true,depthWrite:false
  }));
  pulse.rotation.x=-Math.PI/2;
  scene.add(pulse);
  // Segmented amber rails sit at shoe height, keeping the view of the next obstacle clear.
  const navigation=new T.Group();
  navigation.name='代打导航';scene.add(navigation);
  const rails=[],indices=[];
  for(let sector=0;sector<4;sector++){
    for(let i=0;i<=15;i++){
      const angle=sector*Math.PI/2+.18+i*.073;
      const offset=rails.length/3;
      for(const r of [.87,1])rails.push(Math.cos(angle)*r,0,Math.sin(angle)*r);
      if(i<15)indices.push(offset,offset+1,offset+2,offset+2,offset+1,offset+3);
    }
  }
  const guidance=new T.BufferGeometry();
  guidance.setAttribute('position',new T.Float32BufferAttribute(rails,3));guidance.setIndex(indices);
  const railMaterial=new T.MeshBasicMaterial({color:0xffab32,transparent:true,side:T.DoubleSide,depthWrite:false});
  const brackets=new T.Mesh(guidance,railMaterial);
  const echo=new T.Mesh(guidance,new T.MeshBasicMaterial({color:0xffe7a4,transparent:true,side:T.DoubleSide,depthWrite:false}));
  navigation.add(brackets,echo);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let pilotPulse=0;
  function pilotCommand(){pilotPulse=1;}
  function drawPilot(dt,clock,runner,pilot,ground){
    navigation.visible=pilot>0;
    if(!navigation.visible){pilotPulse=0;return;}
    pilotPulse=Math.max(0,pilotPulse-dt*1.6);
    navigation.position.copy(ground);navigation.position.y+=.14;
    navigation.rotation.y=runner.rotation.y;
    const size=runner.scale.x;
    navigation.scale.set(.83*size,1,1.08*size);
    brackets.rotation.y=reduced.matches?0:clock*.85;
    railMaterial.opacity=reduced.matches?.85:.78+.17*Math.sin(clock*5);
    echo.visible=pilotPulse>0;
    if(echo.visible){
      echo.scale.setScalar(reduced.matches?1.14:1.05+(1-pilotPulse)*.68);
      echo.rotation.y=brackets.rotation.y;echo.material.opacity=.85*pilotPulse;
    }
  }
  const count=16, particles=[], fragment=new T.IcosahedronGeometry(1,0);
  const debris=new T.InstancedMesh(fragment,new T.MeshBasicMaterial({color:0xffc07a}),count);
  const dummy=new T.Object3D();
  debris.frustumCulled=false;
  scene.add(debris);
  let elapsed=1, violent=false, footstep=0,collision=false;
  function reset(){
    aura.visible=false;pulse.visible=false;debris.visible=false;
    navigation.visible=false;pilotPulse=0;
    elapsed=1;footstep=0;
  }
  function stomp(position, impact=false){
    elapsed=0;violent=impact;collision=false;
    pulse.rotation.set(-Math.PI/2,0,0);
    pulse.material.color.setHex(0xffd47a);debris.material.color.setHex(0xffc07a);
    pulse.position.copy(position);pulse.position.y+=.065;
    pulse.visible=true;debris.visible=impact;
    if(!impact)return;
    particles.length=0;
    for(let i=0;i<count;i++){
      const angle=2*Math.PI*i/count, speed=1.7+Math.random()*2.6;
      particles.push({x:Math.cos(angle)*speed,z:Math.sin(angle)*speed,y:1.5+Math.random()*2.3,r:.06+Math.random()*.10});
    }
  }
  function collide(position,heading,shielded){
    stomp(position,true);
    collision=true;
    pulse.position.y+=.86;pulse.rotation.set(0,heading,0);
    const tint=shielded?0x8beeff:0xff9f68;
    pulse.material.color.setHex(tint);debris.material.color.setHex(tint);
  }
  function tick(dt,clock,runner,giant,shield,invincible,ground,pilot=0){
    drawPilot(dt,clock,runner,pilot,ground);
    aura.visible=shield>0||invincible>0;
    if(aura.visible){
      const scale=runner.scale.x;
      aura.position.copy(runner.position);aura.position.y+=.83*scale;
      aura.scale.set(.73*scale,1.03*scale,.73*scale);
      outline.rotation.set(.55*Math.cos(clock*2),clock*2.7,.4);
      outline.material.color.setHex(invincible>0?0x9dff9b:0x91edff);
      shell.material.color.copy(outline.material.color);
      shell.material.opacity=.09+.035*Math.sin(clock*8);
    }
    if(giant>0){
      footstep-=dt;
      if(footstep<=0&&(!violent||elapsed>.43)){stomp(ground);footstep=.36;}
    }else footstep=0;
    elapsed+=dt;
    const duration=violent?.60:.36, t=elapsed/duration;
    if(t>=1){pulse.visible=false;debris.visible=false;return;}
    pulse.scale.setScalar(.28+(collision?1.02:violent?2.8:1.5)*t);
    pulse.material.opacity=(1-t)*.82;
    if(!debris.visible)return;
    for(const [i,p] of particles.entries()){
      dummy.position.copy(pulse.position);
      dummy.position.x+=p.x*elapsed;dummy.position.z+=p.z*elapsed;
      dummy.position.y+=Math.max(0,p.y*elapsed-4*elapsed*elapsed);
      dummy.rotation.set(i+t*4,i*.42+t*5,0);
      dummy.scale.setScalar(p.r*(1-t));
      if(collision)dummy.scale.y*=2.3;
      dummy.updateMatrix();
      debris.setMatrixAt(i,dummy.matrix);
    }
    debris.instanceMatrix.needsUpdate=true;
  }
  reset();
  return {reset,stomp,collide,tick,pilotCommand};
}

/* Standalone visual set. All signage and food illustrations
   are painted locally, so entering the restaurant never requires a network fetch. */
(function () {
  'use strict';
  const ink = '#332523';
  const TAU = Math.PI * 2;
  function canvas(w, h) {
    const element = document.createElement('canvas');
    element.width = w;
    element.height = h;
    return element;
  }
  function ellipse(c, x, y, rx, ry, fill, stroke, width = 2) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(); }
  }
  function shape(c, commands, fill, stroke = ink, width = 3) {
    const path = new Path2D(commands);
    if (fill) { c.fillStyle = fill; c.fill(path); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(path); }
  }
  function gradient(c, x0, y0, x1, y1, ...stops) {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    return g;
  }
  function plate(c) {
    ellipse(c, 160, 189, 122, 26, 'rgba(39,25,28,.22)');
    shape(c, 'M23 151 C24 181 74 207 157 211 C225 212 292 190 298 155 L293 149 Z',
      gradient(c, 0, 151, 0, 211, '#c0efdf', '#64a5a4', '#347976'), ink, 4);
    ellipse(c, 160, 150, 138, 47, gradient(c, 0, 116, 0, 195, '#fff8cf', '#fff6df', '#9bd2c7'), ink, 4);
    ellipse(c, 160, 150, 116, 34, '#d8e3c8', '#418682', 2.4);
    shape(c, 'M35 155 Q49 177 90 182 M198 192 Q251 187 275 172', null, '#fff8d9', 3.1);
  }
  function glint(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    shape(c,'M0 -8 Q1 -2 6 0 Q1 1 0 7 Q-1 2 -6 0 Q-1 -1 0 -8Z','#ffefd4',null);
    c.restore();
  }
  function sauce(c) {
    shape(c, 'M50 151 Q45 139 64 131 Q62 120 84 120 Q97 107 120 112 Q143 99 168 111 Q192 100 209 114 Q237 109 242 124 Q266 122 269 137 Q288 146 269 158 C246 176 201 181 162 180 Q87 181 55 163 Q43 159 50 151Z',
      gradient(c, 0, 99, 0, 181, '#68443c', '#3d2627', '#211a20'), '#2e1c20', 3.2);
    shape(c, 'M70 144 Q86 126 105 130 M94 162 Q123 171 155 164 M174 121 Q191 115 206 123 M215 148 Q243 148 249 138', null, '#a36e56', 3.6);
    shape(c, 'M77 139 Q83 134 91 133 M119 166 Q130 166 136 164 M223 146 Q230 145 234 143', null, '#e0a989', 2.3);
  }
  function chocolate(c) {
    sauce(c);
    shape(c,'M73 142 C62 135 69 125 94 122 C74 116 86 104 114 101 C108 95 117 86 141 84 C129 76 143 67 163 67 C173 67 170 57 163 54 C185 51 198 66 188 76 C216 79 223 91 209 96 C237 99 247 110 230 118 C259 125 257 139 241 147 Q222 156 193 155 Q150 167 114 155 Q85 156 73 142Z',
      gradient(c, 129, 54, 175, 161, '#946349', '#503132', '#231b23', '#362125'), '#2b1c22', 3.8);
    for (const p of ['M151 78 Q164 86 185 77','M116 99 Q144 111 172 102 Q198 106 212 95','M93 120 Q115 132 148 126 Q181 132 207 120','M77 139 Q99 151 133 143 M165 145 Q194 150 223 138']) shape(c,p,null,'#281b21',3.4);
    for (const p of ['M150 73 Q156 70 166 71','M124 93 Q138 95 147 92','M99 112 Q111 112 124 113','M88 134 Q98 138 108 137']) shape(c,p,null,'#bd876a',3.5);
    glint(c, 195, 86, .6);
  }
  function fry(c,x,y,height,angle) {
    c.save();c.translate(x,y);c.rotate(angle);
    shape(c,'M-6 0 L-7 -'+height+' L2 -'+(height+4)+' L8 -'+(height-1)+' L7 2 Z',
      gradient(c,-7,0,8,0,'#e2a13a','#ffd77a','#e89f30'),'#824b24',2.2);
    shape(c,'M-4 -'+(height-3)+' L1 -'+(height-5)+' L5 -'+(height-1),null,'#ffe8a3',1.6);
    shape(c,'M4 -'+(height-5)+' L3 -6',null,'#cb842b',1.3);c.restore();
  }
  function fries(c) {
    ellipse(c,160,155,94,23,'#ae613a',null);
    [[92,153,69,-.62],[108,144,77,-.41],[130,143,83,-.17],[151,146,72,.08],[172,145,85,.33],[195,144,73,.45],[212,151,65,.77],[111,156,74,-.80],[138,156,87,-.49],[171,153,77,.44],[194,158,78,.69],[177,161,58,-.86],[158,162,59,.85],[137,163,71,-.73]].forEach(a=>fry(c,...a));
    shape(c,'M74 128 Q80 116 95 121 Q100 110 113 116 Q130 105 146 113 Q163 105 180 111 Q202 104 214 118 Q232 119 243 128 Q249 137 241 143 Q233 148 225 141 L218 139 Q217 154 209 156 Q204 156 204 150 L203 141 Q196 137 190 142 L186 155 Q181 165 176 157 L175 145 Q164 141 151 145 Q142 144 139 150 L136 160 Q126 168 126 157 L127 147 Q117 150 111 141 Q105 137 99 143 Q91 154 89 143 L88 138 Q74 140 74 128Z',
      gradient(c,0,105,0,167,'#775043','#452c2d','#251b1e'),'#2f2020',3);
    shape(c,'M87 125 Q95 120 102 123 M119 120 Q133 113 143 118 M157 119 Q170 114 179 117 M196 117 Q204 116 207 120',null,'#ce9975',2.3);
    [[109,150],[121,141],[167,139],[183,127],[216,134],[152,128],[145,152]].forEach(([x,y])=>{ellipse(c,x,y,2.6,1.6,'#7fa664',null);});
  }
  function melonRing(c,x,y,s,rot) {
    c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s*.71);
    c.beginPath();
    const teeth=12;
    for(let k=0;k<teeth*2;k++){const a=k*Math.PI/teeth,r=k%2?23:29;const xx=Math.cos(a)*r, yy=Math.sin(a)*r;if(!k)c.moveTo(xx,yy);else c.lineTo(xx,yy);}
    c.closePath();c.fillStyle='#679443';c.strokeStyle='#42532d';c.lineWidth=3;c.fill();c.stroke();
    ellipse(c,0,0,20,18,'#c4d66a','#8da146',2);ellipse(c,0,0,11,10,'#655139','#516934',2);
    ellipse(c,-16,-10,4.5,2,'#e3e58c',null);c.restore();
  }
  function greens(c) {
    ellipse(c,161,154,100,23,'#aa8756','#795335',2);
    [[90,134,1,-.3],[130,126,1.14,.12],[174,124,1.04,-.25],[214,136,.99,.29],[104,153,.83,.1],[143,151,1.17,-.2],[185,151,1.18,.38],[224,150,.73,-.26]].forEach(a=>melonRing(c,...a));
    shape(c,'M99 132 Q122 109 139 112 Q123 114 114 134 Q107 139 99 132Z','#bf5441','#793d2f',2);
    shape(c,'M159 136 Q170 122 190 129 Q178 129 168 142Z','#d66045','#793d2f',1.8);
    shape(c,'M113 158 Q131 146 147 155 L139 159 Q126 157 119 164Z','#e1714b','#793d2f',1.6);
    [[137,140],[168,155],[210,143],[88,153],[190,132]].forEach(([x,y])=>ellipse(c,x,y,3,1.6,'#e2cc8d','#96764e',1));
  }
  function pudding(c) {
    sauce(c);
    shape(c,'M91 144 L108 90 Q111 81 127 79 Q152 73 182 77 Q202 78 210 87 L231 143 Q232 153 219 157 Q163 175 104 157 Q89 152 91 144Z',
      gradient(c,95,70,228,154,'#e4b564','#d59947','#ab693a'),'#5d3b2b',3.4);
    shape(c,'M109 99 Q101 89 110 84 Q119 73 149 72 Q188 68 207 80 Q219 87 215 97 Q209 103 205 104 L204 119 Q203 126 198 125 Q192 125 193 116 L192 108 Q184 104 178 109 L175 126 Q172 136 168 127 L166 110 Q157 106 149 112 Q144 120 140 118 Q136 117 138 107 Q127 104 120 110 Q115 113 113 103Z',
      gradient(c,125,70,158,134,'#6d463b','#3c2629','#281d24'),'#362224',3.3);
    shape(c,'M117 87 Q131 79 155 79 M177 80 Q189 79 199 86',null,'#c89a75',3);
    shape(c,'M115 122 L111 145 M208 128 L212 142',null,'#f4c771',3.4);
    ellipse(c,161,73,9.7,8,'#b14442','#632c32',2.3);shape(c,'M159 69 Q163 54 176 50',null,'#55754c',2.8);
    ellipse(c,158,70,2.7,1.8,'#f7b6a1',null);
  }
  function corn(c) {
    ellipse(c,159,154,96,15,'#be9659',null);
    c.save();c.translate(161,131);c.rotate(-.28);
    shape(c,'M-84 10 Q-101 3 -102 -13 Q-88 -8 -70 -9 Q-90 -19 -91 -34 Q-69 -29 -52 -13 Q-63 -27 -62 -37 Q-47 -26 -42 -9 L-46 12Z','#79a350','#405d38',3.5);
    shape(c,'M-66 -18 Q-76 -5 -68 11 Q-63 23 -40 25 L50 22 Q80 20 92 9 Q100 -5 82 -17 Q66 -27 36 -28 L-37 -30 Q-58 -30 -66 -18Z',gradient(c,-8,-28,-7,23,'#ffde67','#fac64d','#da8b27'),'#775029',3.1);
    for(let row=0;row<4;row++){
      for(let col=0;col<12;col++) {
        const x=-59+col*12.4+(row%2)*4, y=-20+row*11.0;
        const end=Math.abs(x-6)/95;
        if(end>.84&&(row===0||row===3))continue;
        c.save();c.translate(x,y*(1-end*.39));
        shape(c,'M-4 -3 Q-1 -6 4 -3 Q7 0 4 4 Q-1 6 -4 3 Q-6 0 -4 -3Z',row<2?'#ffe178':'#efb343','#c48634',1.15);
        c.restore();
      }
    }
    shape(c,'M31 -23 Q43 -30 63 -25 Q90 -19 94 -3 Q94 9 83 15 Q71 23 55 19 Q48 16 47 8 Q43 6 43 13 Q41 20 36 18 Q31 17 32 9 L33 -1 Q35 -5 30 -6 Q22 -12 31 -23Z',gradient(c,50,-20,68,20,'#68443b','#37282b','#241a22'),'#302123',3);
    shape(c,'M40 -19 Q50 -22 60 -20 M69 -16 Q77 -13 80 -10',null,'#c39472',2.5);
    shape(c,'M-93 -19 Q-75 -15 -68 -5',null,'#c7d982',2);
    c.restore();
  }
  function egg(c) {
    ellipse(c,161,156,100,18,'#b9965b',null);
    shape(c,'M58 141 Q49 129 62 120 Q69 114 83 114 Q86 104 101 104 Q111 95 126 98 Q142 86 161 94 Q175 90 189 101 Q203 98 215 108 Q239 106 242 124 Q265 126 265 142 Q262 155 247 157 Q235 174 218 167 Q202 175 185 169 Q170 179 152 171 Q127 181 112 171 Q89 173 83 162 Q61 166 58 152 Q51 146 58 141Z',
      gradient(c,110,92,174,174,'#fffcdf','#fff0b9','#eab16a'),'#8e5a31',3.8);
    shape(c,'M62 137 Q72 123 88 123 M101 158 Q112 166 121 163 M208 157 Q223 151 235 154',null,'#f1d79a',2.8);
    ellipse(c,154,129,35,28,gradient(c,143,101,164,155,'#ffe65a','#ffbb18','#e37b24'),'#c88027',3.0);
    ellipse(c,145,117,10,5,'#fff0a4',null);
    shape(c,'M66 149 Q82 141 95 143 Q111 138 121 134 Q126 133 129 136 Q131 140 125 143 Q111 149 112 153 Q121 155 148 149 Q171 142 179 145 Q184 149 174 154 Q196 152 216 140 Q228 132 241 132 Q248 132 248 137 Q247 140 239 139 Q228 141 212 152 Q188 168 161 165 Q151 161 164 155 Q136 162 113 162 Q95 162 100 153 Q102 151 104 149 Q83 153 72 156 Q66 157 65 153Z',
      gradient(c,100,134,124,167,'#6e493c','#392329'),'#392525',2.4);
    shape(c,'M77 149 Q86 146 94 147 M182 160 Q195 158 202 153',null,'#bb8868',2);
    [[78,132],[99,121],[208,119],[220,123],[180,158],[147,165]].forEach(([x,y])=>ellipse(c,x,y,1.6,1.1,'#8e693d',null));
  }
  function foodImages() {
    return [['黑巧克力酱',chocolate],['淋酱薯条',fries],['凉拌苦瓜圈',greens],['黑酱布丁',pudding],['黑酱玉米',corn],['巧克力煎蛋',egg]].map(([name,draw])=>{
      const image=canvas(480,330),c=image.getContext('2d');c.scale(1.5,1.5);
      c.lineJoin='round';c.lineCap='round';plate(c);draw(c);
      return {name,url:image.toDataURL('image/png')};
    });
  }

  function createDiner(THREE,jokerGroup) {
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(44,1,.03,40);
    scene.background=new THREE.Color(0xf2c58c);
    const group=new THREE.Group();scene.add(group);
    const matte=(hex,extra={})=>{
      const color=new THREE.Color(hex);
      if(!THREE.ColorManagement || !THREE.ColorManagement.enabled)color.convertSRGBToLinear();
      return new THREE.MeshStandardMaterial({color,roughness:.83,...extra});
    };
    const colors={
      cream:matte(0xffe6ae), custard:matte(0xf3c277), wood:matte(0x934b33),
      teal:matte(0x217d79), mint:matte(0x9aceaa), aqua:matte(0x66b3a5),
      cherry:matte(0xa7323b), bright:matte(0xdf474b), dark:matte(0x34343f),
      metal:matte(0xb4beba,{metalness:.38,roughness:.3}), gold:matte(0xf9ae48),
      glass:matte(0x4b8e91,{metalness:.20,roughness:.25}),
      glow:new THREE.MeshBasicMaterial({color:0xffdda3})
    };
    function mesh(parent,geo,mat,x,y,z) {
      const obj=new THREE.Mesh(geo,mat);obj.position.set(x,y,z);parent.add(obj);return obj;
    }
    const cube=new THREE.BoxGeometry(1,1,1), pipeGeometry=new THREE.CylinderGeometry(1,1,1,20);
    function box(x,y,z,w,h,d,mat,p=group) {
      const obj=mesh(p,cube,mat,x,y,z);obj.scale.set(w,h,d);return obj;
    }
    function cyl(x,y,z,r,h,mat,p=group) {
      const obj=mesh(p,pipeGeometry,mat,x,y,z);obj.scale.set(r,h,r);return obj;
    }
    function texture(source) {
      const t=new THREE.CanvasTexture(source);
      if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;
      if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;
      return t;
    }
    function plane(x,y,z,w,h,material,p=group) {
      return mesh(p,new THREE.PlaneGeometry(w,h),material,x,y,z);
    }
    function painted(x,y,z,w,h,art,p=group) {
      return plane(x,y,z,w,h,new THREE.MeshBasicMaterial({map:texture(art),transparent:true,depthWrite:false,side:THREE.DoubleSide}),p);
    }
    function checkerFloor() {
      const img=canvas(192,192),c=img.getContext('2d');
      c.fillStyle='#f4cf9d';c.fillRect(0,0,192,192);
      for (const [x,y] of [[0,0],[96,96]]) {
        c.fillStyle='#568480';c.fillRect(x,y,96,96);c.fillStyle='rgba(255,255,255,.13)';c.fillRect(x+2,y+2,90,1);
      }
      for(let i=0;i<2;i++){c.fillStyle='rgba(65,45,41,.27)';c.fillRect(i*96,0,1.5,192);c.fillRect(0,i*96,192,1.5);}
      const tex=texture(img);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(9,9);
      const floor=mesh(group,new THREE.PlaneGeometry(13,13),matte(0xffffff,{map:tex}),0,0,1.1);
      floor.rotation.x=-Math.PI/2;
    }
    checkerFloor();
    const paper=canvas(224,224),wc=paper.getContext('2d');
    wc.fillStyle='#ecc992';wc.fillRect(0,0,224,224);
    for(const [px,py] of [[33,46],[151,153]]) {
      wc.save();wc.translate(px,py);wc.rotate(-.16);
      shape(wc,'M0 -14 Q1 -2 13 0 Q2 1 0 14 Q-1 2 -13 0 Q-2 -2 0 -14Z','#e3b77d',null);
      wc.restore();
    }
    wc.strokeStyle='#efcf9d';wc.lineWidth=2;
    for(const j of [-224,-112,0,112,224]){wc.beginPath();wc.moveTo(j-50,224);wc.lineTo(j+112,0);wc.stroke();}
    function wallpaperFor(x,y,w,h) {
      const t=texture(paper);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/1.09,h/1.09);
      t.offset.set((x-w*.5)/1.09,(y-h*.5)/1.09);
      return matte(0xffffff,{map:t});
    }
    const stripArt=canvas(128,128),st=stripArt.getContext('2d');
    st.fillStyle='#f2dbab';st.fillRect(0,0,128,128);st.fillStyle='#4e4844';st.fillRect(0,0,64,64);st.fillRect(64,64,64,64);
    // The glowing passage is real space behind the hinged door.
    function panel(x,width) {
      box(x,2.08,-3.48,width,4.16,.16,wallpaperFor(x,2.08,width,4.16));
      box(x,.48,-3.37,width,.96,.075,colors.teal);
      box(x,.96,-3.31,width,.095,.11,colors.wood);
      box(x,1.028,-3.306,width,.047,.12,colors.gold);
      box(x,1.088,-3.32,width,.043,.06,colors.aqua);
      const checks=texture(stripArt);checks.wrapS=THREE.RepeatWrapping;checks.repeat.x=width/.18;
      plane(x,1.173,-3.381,width,.18,matte(0xffffff,{map:checks}));
      for(let left=x-width/2+.23;left<x+width/2;left+=.43)box(left,.48,-3.32,.014,.91,.045,colors.aqua);
    }
    const doorLeft=-.82,doorWidth=1.27,doorRight=doorLeft+doorWidth;
    panel((-5.75+doorLeft)/2,doorLeft+5.75);panel((5.75+doorRight)/2,5.75-doorRight);
    box((doorLeft+doorRight)/2,3.24,-3.48,doorWidth,1.78,.16,wallpaperFor((doorLeft+doorRight)/2,3.24,doorWidth,1.78));
    box(0,4.13,.80,11.5,.13,9.1,colors.custard);
    for(const s of [-1,1]){
      box(s*5.78,2,.65,.14,4.1,8.4,colors.cream);
      box(s*5.69,.48,.65,.09,.97,8.4,colors.teal);
      box(s*5.65,.99,.65,.10,.07,8.4,colors.gold);
    }
    const passage=canvas(160,256),pc=passage.getContext('2d');
    pc.fillStyle=gradient(pc,0,0,0,256,'#3d777d','#fac789','#f1a45c');pc.fillRect(0,0,160,256);
    pc.fillStyle='#ba8869';pc.fillRect(9,112,15,48);pc.fillStyle='#8f8a81';pc.fillRect(24,96,28,64);pc.fillRect(117,103,24,57);
    pc.fillStyle='#7c7165';pc.fillRect(0,159,160,5);pc.fillStyle='#ffe09e';pc.beginPath();pc.moveTo(61,256);pc.lineTo(82,162);pc.lineTo(90,162);pc.lineTo(119,256);pc.fill();
    painted(-.20,1.10,-4.45,2.35,2.65,passage);
    box(doorLeft-.048,1.17,-3.27,.095,2.35,.20,colors.wood);box(doorRight+.048,1.17,-3.27,.095,2.35,.20,colors.wood);
    box((doorLeft+doorRight)/2,2.365,-3.27,doorWidth+.19,.12,.20,colors.wood);
    const hinge=new THREE.Group();hinge.position.set(doorLeft,.015,-3.29);group.add(hinge);
    box(doorWidth/2,1.14,0,doorWidth,2.27,.085,colors.cherry,hinge);
    box(doorWidth/2,.43,.053,1.03,.60,.026,colors.bright,hinge);
    box(doorWidth/2,1.55,.056,.91,.74,.035,colors.cream,hinge);
    box(doorWidth/2,1.55,.083,.81,.64,.035,colors.glass,hinge);
    const sheen=box(doorWidth/2-.13,1.55,.111,.045,.58,.005,colors.aqua,hinge);sheen.rotation.z=-.28;
    box(doorWidth-.19,.99,.114,.19,.055,.10,colors.gold,hinge);
    const banner=canvas(1024,256),bc=banner.getContext('2d');bc.lineJoin='round';bc.lineCap='round';
    shape(bc,'M19 145 L95 75 L240 72 L282 21 L782 21 L817 64 L972 64 L1005 93 L927 150 L801 157 L770 228 L260 228 L220 169 L68 183Z','#315d5a','#40382f',11);
    shape(bc,'M93 128 L243 101 L274 47 L765 47 L800 90 L930 83 L897 115 L771 128 L746 202 L280 202 L243 140Z','#bc3942','#ffcb73',8);
    bc.save();bc.transform(1,0,-.11,1,0,0);bc.font='900 136px Arial Black, Arial, sans-serif';bc.textAlign='center';bc.textBaseline='middle';
    bc.strokeStyle='#643134';bc.lineWidth=11;bc.strokeText('67 DINER',527,134);bc.fillStyle='#fff1ba';bc.fillText('67 DINER',527,127);bc.restore();
    const dinerSign=painted(-.16,2.84,-3.25,3.12,.78,banner);
    function poster(title,burger) {
      const art=canvas(300,400),c=art.getContext('2d');c.fillStyle=burger?'#f0c66e':'#a4cbbc';c.fillRect(0,0,300,400);
      c.lineWidth=7;c.strokeStyle=burger?'#af4a37':'#3f6f67';c.strokeRect(13,13,274,374);
      c.textAlign='center';c.fillStyle=ink;c.font='900 46px Arial Black, sans-serif';c.fillText(title,150,88);
      c.lineWidth=3;c.strokeStyle=ink;c.beginPath();c.moveTo(42,104);c.lineTo(258,104);c.stroke();c.lineCap='round';c.lineJoin='round';
      if (burger) {
        shape(c,'M57 213 Q67 132 153 132 Q233 132 247 214Z','#d58342',ink,6);
        for(const [x,y] of [[98,174],[128,151],[170,173],[197,159],[216,186]])ellipse(c,x,y,5,2.6,'#fff0b4',null);
        shape(c,'M55 223 Q81 201 109 220 Q130 206 150 224 Q172 210 197 222 Q220 210 245 224L240 234L59 237Z','#6f904a',ink,5);
        shape(c,'M59 234 L241 234 L230 251 L63 249Z','#763e32',ink,5);
        shape(c,'M61 253 L239 253 Q237 280 210 284 L89 284 Q65 280 61 253Z','#d48b49',ink,5);
      } else {
        ellipse(c,148,271,92,17,'#eee5c2','#496863',4);
        shape(c,'M71 176 L211 176 L203 246 Q191 270 147 268 Q89 267 81 244Z','#e65b47',ink,5);
        shape(c,'M209 183 Q252 172 245 206 Q241 227 206 226 M210 195 Q231 190 231 201 Q230 212 208 214',null,ink,8);
        ellipse(c,141,178,68,13,'#674132',ink,4);
        shape(c,'M113 158 Q128 145 117 133 M150 154 Q170 137 155 122 M182 157 Q193 145 184 134',null,'#fff4ca',5);
      }
      c.fillStyle=ink;c.fillRect(77,321,146,4);c.fillRect(100,337,100,3);
      return art;
    }
    function wallArt(x,y,w,h,art) {
      box(x,y,-3.295,w+.075,h+.075,.06,colors.wood);return painted(x,y,-3.253,w,h,art);
    }
    wallArt(-2.34,1.94,.93,1.24,poster('BURGERS',true));
    wallArt(2.78,1.97,.90,1.20,poster('COFFEE',false));
    function wallWindow(x) {
      box(x,2.02,-3.31,1.62,1.24,.08,colors.wood);
      box(x,2.02,-3.25,1.49,1.1,.05,colors.glass);
      box(x,2.02,-3.20,.038,1.10,.05,colors.cream);box(x,2.02,-3.20,1.48,.038,.04,colors.cream);
      for(let i=0;i<7;i++)box(x-.68+i*.227,2.66,-3.18,.23,.22,.24,i%2?colors.cream:colors.cherry);
    }
    wallWindow(-4.42);wallWindow(4.57);
    function condiment(x,y,z,p=group) {
      box(x,y+.08,z,.13,.15,.08,colors.metal,p);
      box(x,y+.135,z,.105,.092,.043,colors.cream,p);
      for(const [dx,mat] of [[-.13,colors.bright],[.13,colors.gold]]) {
        cyl(x+dx,y+.066,z, .033,.132,mat,p);cyl(x+dx,y+.15,z,.016,.055,colors.cream,p);
      }
    }
    function booth(x,z) {
      for(const dz of [-.69,.69]){
        box(x,.23,z+dz,1.62,.42,.49,colors.wood);box(x,.475,z+dz,1.65,.14,.54,colors.bright);
        const outer=z+dz+Math.sign(dz)*.23;
        box(x,.72,outer,1.67,.54,.16,colors.cherry);
        for(let i=-3;i<=3;i++)box(x+i*.198,.73,outer-Math.sign(dz)*.085,.012,.48,.014,colors.bright);
        box(x,1.009,outer,1.67,.03,.17,colors.cream);
      }
      cyl(x,.39,z,.088,.78,colors.metal);box(x,.055,z,.64,.095,.45,colors.dark);
      box(x,.81,z,1.57,.075,.78,colors.wood);box(x,.852,z,1.59,.035,.80,colors.cream);
      condiment(x+.3,.87,z+.05);
    }
    booth(3.15,-1.66);booth(3.15,.91);booth(-3.32,.80);
    box(-3.63,.49,-1.87,3.76,.95,.86,colors.teal);box(-3.63,1.0,-1.87,3.90,.12,.99,colors.wood);
    box(-3.63,1.079,-1.87,3.98,.055,1.03,colors.cream);
    for(let i=0;i<3;i++){
      const x=-4.72+i*1.04;cyl(x,.055,-.83,.22,.075,colors.dark);cyl(x,.38,-.83,.061,.64,colors.metal);cyl(x,.731,-.83,.24,.095,colors.cream);cyl(x,.785,-.83,.244,.12,colors.cherry);
    }
    condiment(-2.5,1.11,-1.9);
    // Moving the far edge of a real horizontal counter to the same projected
    // height keeps the clickable plate centers on laminate in both orientations.
    const counter=new THREE.Group(); group.add(counter);
    box(0,1.052,0,4.54,.095,3.00,colors.cherry,counter);
    box(0,1.109,0,4.57,.035,3.02,colors.metal,counter);
    box(0,1.136,0,4.57,.024,3.02,colors.wood,counter);
    const laminate=canvas(896,544),lc=laminate.getContext('2d');
    lc.fillStyle=gradient(lc,0,0,0,544,'#f1c98d','#eebd7c','#e2aa67');lc.fillRect(0,0,896,544);
    let seed=67;
    function randomChip(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
    for(let j=0;j<440;j++){
      const x=randomChip()*896,y=randomChip()*544,sz=1.2+randomChip()*4.7;
      lc.fillStyle=j%3===0?'rgba(146,85,54,.13)':'rgba(255,245,196,.39)';
      lc.beginPath();lc.moveTo(x,y);lc.lineTo(x+sz*1.9,y-sz*.36);lc.lineTo(x+sz*.6,y+sz*.35);lc.fill();
    }
    lc.fillStyle='#ad684b';lc.fillRect(0,0,896,14);lc.fillStyle='#fae1ac';lc.fillRect(0,14,896,15);
    for(let j=0;j<40;j+=2){lc.fillStyle='#c98759';lc.fillRect(j*23,14,23,15);}
    lc.fillStyle='#cd925e';lc.fillRect(0,34,896,3);
    const surface=plane(0,1.150,0,4.57,3.02,new THREE.MeshBasicMaterial({map:texture(laminate)}),counter);
    surface.rotation.x=-Math.PI/2;
    const tableSet=new THREE.Group();counter.add(tableSet);condiment(0,1.151,-1.39,tableSet);
    for(const x of [-3.8,2.8]) {
      cyl(x,3.66,-1.4,.014,.78,colors.dark);
      mesh(group,new THREE.ConeGeometry(.36,.205,28,1,true),colors.cherry,x,3.20,-1.4);
      cyl(x,3.105,-1.4,.308,.012,colors.glow);
    }
    scene.add(new THREE.HemisphereLight(0xffecd3,0x9ea5a1,.62));
    const key=new THREE.DirectionalLight(0xffdfad,.64);key.position.set(-3.3,5.6,4.5);scene.add(key);
    const rim=new THREE.DirectionalLight(0x9fdadb,.40);rim.position.set(3.1,3.3,-4.5);scene.add(rim);
    const stageLight=new THREE.PointLight(0xffbe75,.22,5.5);stageLight.position.set(.9,2.12,-1.40);scene.add(stageLight);
    const host=new THREE.Group();host.position.set(.68,-.165,-2.50);host.scale.setScalar(1.17);group.add(host);
    if(jokerGroup)host.add(jokerGroup);
    const shadowArt=canvas(128,128),sc=shadowArt.getContext('2d'),rad=sc.createRadialGradient(64,64,0,64,64,63);
    rad.addColorStop(0,'rgba(47,34,37,.55)');rad.addColorStop(.58,'rgba(47,34,37,.30)');rad.addColorStop(1,'rgba(47,34,37,0)');
    sc.fillStyle=rad;sc.fillRect(0,0,128,128);
    const hostShadow=painted(.68,.010,-2.55,1.62,1.20,shadowArt);hostShadow.rotation.x=-Math.PI/2;
    function update(time,aspect,progress) {
      const a=Math.min(1,Math.max(0,Number(progress)||0)),open=a*a*(3-2*a);
      hinge.rotation.y=open*1.36;
      host.rotation.y=-.13+open*.90+.018*Math.sin(time*1.45);
      camera.aspect=Math.max(.25,aspect||1);
      const narrow=Math.min(1,Math.max(0,(1-camera.aspect)/.52));
      dinerSign.position.y=2.84-.095*narrow;dinerSign.scale.setScalar(1-.042*narrow);
      host.position.x=.68-.18*narrow+(.40-.25*narrow)*open;hostShadow.position.x=host.position.x;
      camera.fov=41.5+narrow*9.5;camera.position.set(.12,1.56,2.65+narrow*.34);
      camera.lookAt(.03+.11*narrow,1.38,-2.72);camera.updateProjectionMatrix();
      const halfFov=camera.fov*Math.PI/360;
      const pitch=Math.atan2(camera.position.y-1.38,camera.position.z+2.72);
      const distanceToEdge=(camera.position.y-1.150)/Math.tan(pitch+Math.atan(.26*Math.tan(halfFov)));
      const rearZ=camera.position.z-distanceToEdge;
      counter.position.z=rearZ+1.51;
      counter.scale.x=Math.max(1,(distanceToEdge*Math.tan(halfFov)*camera.aspect*2.12)/4.57);
      tableSet.position.x=-.85*distanceToEdge*Math.tan(halfFov)*camera.aspect/counter.scale.x;
      tableSet.scale.x=1/counter.scale.x;
    }
    update(0,1,0);
    return {scene,camera,update,foodImages:foodImages()};
  }
  globalThis.createDiner=createDiner;
})();

// One active restaurant ticket. A deadline makes the countdown independent of frame rate.
function createDinerOrder(foods, {onPick, onWrong, onComplete, onTimeout}) {
  const menu = document.querySelector('#meal-menu');
  const plates = document.querySelector('#plates');
  const status = document.querySelector('#food-status');
  const clock = document.querySelector('#meal-clock');
  const timer = document.querySelector('#meal-timer');
  let dishes = [], fullTable = [], next = 0;
  let limit = 0, balance = 0, deadline = null, shown = -1;

  function shuffled(values) {
    const a = Array.from(values);
    for (let i=a.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function updateClock(ms) {
    const tenth = Math.ceil(Math.max(0,ms)/100);
    if (tenth===shown) return;
    shown=tenth;
    clock.textContent=(tenth/10).toFixed(1);
    timer.style.setProperty('--time-left', Math.max(0,Math.min(100,ms/limit*100))+'%');
    timer.classList.toggle('urgent',tenth<=30);
  }
  function checkTime() {
    if (deadline===null) return false;
    balance=Math.max(0,deadline-performance.now());
    updateClock(balance);
    if (balance>0) return true;
    deadline=null;
    onTimeout();
    return false;
  }
  function markNext() {
    Array.from(menu.children).forEach((item,i)=>{
      item.classList.toggle('done',i<next);
      if (i===next) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    if (next<dishes.length) status.textContent='第 '+(next+1)+' 道 · '+dishes[next].name;
  }
  function pick(button,food,keyboard) {
    if (!button.isConnected || !checkTime()) return;
    if (food!==dishes[next]) {
      onWrong();
      return;
    }
    const adjacent=button.nextElementSibling||button.previousElementSibling;
    button.remove();
    next++;
    markNext();
    onPick(next);
    if (next===dishes.length) {
      deadline=null;
      onComplete();
    } else if (keyboard) adjacent?.focus({preventScroll:true});
  }
  function bindPlate(button,food){
    let press=null,handledTouch=false;
    const withinTap=e=>Math.hypot(e.clientX-press.x,e.clientY-press.y)<=12;
    button.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      handledTouch=false;
      if(e.pointerType==='touch'||e.pointerType==='pen')
        press={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    button.addEventListener('pointermove',e=>{
      if(press?.id===e.pointerId&&!withinTap(e)){press=null;handledTouch=true;}
    });
    button.addEventListener('pointercancel',()=>{press=null;handledTouch=true;});
    button.addEventListener('pointerup',e=>{
      if(press?.id!==e.pointerId)return;
      const tapped=withinTap(e)&&button.contains(document.elementFromPoint(e.clientX,e.clientY));
      press=null;handledTouch=true;
      if(tapped)pick(button,food,false);
    });
    button.addEventListener('click',e=>{
      // Keyboard and assistive activations have detail zero. A physical tap
      // has already been handled even if the browser also synthesizes a click.
      if(e.detail===0||!handledTouch)pick(button,food,e.detail===0);
    });
  }
  function resetProgress() {
    next=0;
    for(const [i,button] of fullTable.entries()){
      if(button.parentNode!==plates)plates.insertBefore(button,plates.children[i]||null);
    }
    markNext();
  }
  function start(mealsFinished) {
    dishes=shuffled(foods).slice(0,4+(mealsFinished%3));
    limit=(4+2*dishes.length)*1000;
    const slots=shuffled([[18,68],[49,67],[80,68],[23,86],[53,86],[81,86]]);
    shown=-1;
    menu.replaceChildren();plates.replaceChildren();
    for (const [i,food] of dishes.entries()) {
      const item=document.createElement('li'), number=document.createElement('span'), image=new Image(), name=document.createElement('span');
      item.className='meal-item';item.dataset.dish=food.name;
      number.className='meal-number';number.textContent=String(i+1);
      image.src=food.url;image.alt='';
      name.className='meal-name';name.textContent=food.name;
      item.append(number,image,name);menu.append(item);
    }
    fullTable=shuffled(dishes).map((food,i)=>{
      const x=slots[i][0]+(Math.random()-.5)*5;
      const y=slots[i][1]+(Math.random()-.5)*3;
      const b=document.createElement('button'), img=new Image();
      b.type='button';b.className='plate';b.dataset.dish=food.name;b.title=food.name;
      b.setAttribute('aria-label','吃掉'+food.name);img.src=food.url;img.alt='';
      b.style.left=x+'%';b.style.top=y+'%';b.append(img);
      bindPlate(b,food);
      return b;
    });
    resetProgress();
    balance=limit;updateClock(balance);deadline=performance.now()+balance;
  }
  function clear() {
    deadline=null;balance=0;dishes=[];fullTable=[];next=0;
    menu.replaceChildren();plates.replaceChildren();
  }
  return {
    start, resetProgress, clear, tick:checkTime,
    lock(){deadline=null;},
    pause(){if(!checkTime())return false;deadline=null;return true;},
    resume(){deadline=performance.now()+balance;}
  };
}

/* First-person restaurant ending. Both shots are rendered by the game's existing WebGL renderer. */
(function () {
  'use strict';
  window.createDinerDefeat = function createDinerDefeat(T, diner) {
    const cutTime = 2.20, impactTime = 1.98, duration = 5.4;
    const clamp = n => Math.max(0, Math.min(1, n));
    function ease(n) { n = clamp(n); return n*n*(3-2*n); }
    const v = (x,y,z) => new T.Vector3(x,y,z);
    const color = n => new T.Color(n).convertSRGBToLinear();
    const paints = new Map();
    function material(hex) {
      if (!paints.has(hex)) paints.set(hex, new T.MeshStandardMaterial({color:color(hex),roughness:.74}));
      return paints.get(hex);
    }
    const cube = new T.BoxGeometry(1,1,1), ball = new T.SphereGeometry(1,20,14);
    const boulder = new T.DodecahedronGeometry(1,0), shard = new T.IcosahedronGeometry(1,0);
    function group(parent,name,x=0,y=0,z=0) {
      const g = new T.Group(); g.name=name; g.position.set(x,y,z); parent.add(g); return g;
    }
    function part(parent,geo,paint,x,y,z,w=1,h=1,d=1) {
      const o = new T.Mesh(geo, typeof paint==='number' ? material(paint) : paint);
      o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;
    }
    const ell = (p,c,x,y,z,w,h,d) => part(p,ball,c,x,y,z,w,h,d);
    const box = (p,c,x,y,z,w,h,d) => part(p,cube,c,x,y,z,w,h,d);
    function shape(points,depth) {
      const s=new T.Shape();s.moveTo(...points[0]);
      for(const point of points.slice(1))s.lineTo(...point);s.closePath();
      return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:4});
    }
    function tube(points,radius,steps=18) {
      const path=new T.CatmullRomCurve3(points.map(p=>v(...p)));
      return new T.TubeGeometry(path,steps,radius,8,false);
    }
    // An articulated joint or a rigid prop can send all its colored pieces in one draw call.
    const batchedPaint=new T.MeshStandardMaterial({vertexColors:true,roughness:.74});
    function batchRigidParts(parent) {
      const position=[],normal=[],colors=[],indices=[];
      const point=new T.Vector3(),direction=new T.Vector3(),normalMatrix=new T.Matrix3();
      for(const child of [...parent.children]){
        if(child.isGroup){batchRigidParts(child);continue;}
        if(!child.isMesh || !child.material.isMeshStandardMaterial || child.material.map)continue;
        child.updateMatrix();normalMatrix.getNormalMatrix(child.matrix);
        const g=child.geometry,base=position.length/3,tint=child.material.color;
        for(let i=0;i<g.attributes.position.count;i++){
          point.fromBufferAttribute(g.attributes.position,i).applyMatrix4(child.matrix);
          direction.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normalMatrix).normalize();
          position.push(point.x,point.y,point.z);normal.push(direction.x,direction.y,direction.z);
          colors.push(tint.r,tint.g,tint.b);
        }
        const count=g.index?g.index.count:g.attributes.position.count;
        for(let i=0;i<count;i++)indices.push(base+(g.index?g.index.getX(i):i));
        parent.remove(child);
      }
      if(!indices.length)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(position,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);
      parent.add(new T.Mesh(g,batchedPaint));
    }
    const guests=group(diner.scene,'Restaurant pursuers');
    guests.visible=false;
    const rock=group(guests,'讲解石');
    const granite=[0x5d6d79,0x778792,0x93a1a6,0xa8b0ae,0x56636a], fissure=0x273a46;
    function stone(p,x,y,z,w,h,d,tone,angle=0) {
      const m=part(p,boulder,granite[tone],x,y,z,w,h,d);
      m.rotation.set(.12,angle,.08*Math.sin(angle*7)); return m;
    }
    stone(rock,0,.93,-.03,.45,.47,.27,0,.23);
    stone(rock,0,.62,0,.32,.22,.23,4,1.1);
    for(const side of [-1,1]) {
      stone(rock,.19*side,.42,0,.17,.27,.16,1,.31*side);
      stone(rock,.22*side,.18,.02,.15,.19,.15,2,-.45);
      stone(rock,.22*side,.085,.072,.19,.11,.24,0,.32);
      stone(rock,side*.165,1.02,.17,.24,.185,.13,2,side*.32);
    }
    stone(rock,.01,.84,.215,.17,.11,.065,1,.36);
    const head=group(rock,'Stone head',0,1.43,.025);
    stone(head,0,0,0,.29,.305,.23,1,.15);
    stone(head,0,-.12,.07,.24,.17,.18,2,-.3);
    stone(head,0,-.182,.125,.19,.071,.13,1,.45);
    for(const s of [-1,1]) {
      ell(head,fissure,s*.102,.021,.198,.085,.052,.031);
      const eye=ell(head,0xf7c469,s*.104,.019,.225,.052,.023,.014);
      eye.rotation.z=s*.13;
      ell(head,0x482f27,s*.104,.021,.24,.010,.016,.006);
      const brow=stone(head,s*.111,.081,.19,.14,.062,.082,3,s*.36);
      brow.rotation.z=s*.23;
      stone(head,s*.202,-.061,.139,.085,.094,.077,0,s*.42);
    }
    part(head,shard,granite[2],0,-.02,.235,.067,.087,.055).rotation.z=-.13;
    box(head,fissure,0,-.118,.242,.178,.013,.012).rotation.z=.015;
    const arms=[];
    for(const side of [-1,1]) {
      const arm=group(rock,'Stone arm',side*.39,1.155,0);arms.push(arm);
      stone(arm,side*.012,.005,0,.23,.21,.22,2,.32*side);
      stone(arm,side*.05,-.19,.005,.155,.22,.15,0,.64);
      stone(arm,side*.08,-.36,.045,.168,.20,.15,2,-.38);
      stone(arm,side*.095,-.535,.096,.164,.158,.167,1,.73);
      for(let k=0;k<3;k++) stone(arm,side*(.012+k*.071),-.572,.192,.052,.064,.048,3,.27*k);
      stone(arm,-side*.008,-.492,.168,.062,.10,.082,0,.45);
    }

    const pup=group(guests,'汪警卫');
    const navy=0x183857,blue=0x376d9b,gold=0xffbc4f,tan=0xc58448,cream=0xf1c99a,black=0x252b35;
    const body=group(pup,'Uniform jacket',0,.38,0);
    ell(body,blue,0,0,0,.235,.27,.33);
    ell(body,navy,0,-.008,-.20,.231,.234,.16);
    ell(body,0x729db7,0,.11,.126,.206,.16,.19);
    const collarGeo=shape([[-.115,.02],[.105,.02],[.06,-.116],[-.032,-.082]],.018);
    for(const s of [-1,1]){
      const c=part(body,collarGeo,0xb0cdd6,s*.091,.13,.267,.81,.85,1);c.rotation.z=s*.14;
    }
    part(body,shape([[0,.029],[.031,-.005],[.020,-.04],[.037,-.104],[0,-.15],[-.032,-.11],[-.014,-.035],[-.023,-.005]],.014),navy,0,.134,.29);
    const badgeGeo=shape([[-.085,.062],[-.034,.073],[0,.102],[.034,.073],[.085,.062],[.073,-.027],[.036,-.077],[0,-.10],[-.036,-.077],[-.073,-.027]],.012);
    function badge(p,x,y,z,size) {
      part(p,badgeGeo,gold,x,y,z,size,size,size);
      ell(p,navy,x,y+.012*size,z+.017*size,.019*size,.028*size,.007*size);
      for(const s of [-1,1])ell(p,navy,x+s*.031*size,y+.018*size,z+.017*size,.013*size,.018*size,.006*size);
      ell(p,navy,x,y-.024*size,z+.018*size,.041*size,.025*size,.007*size);
    }
    badge(body,.121,-.003,.264,.68);
    const paws=[];
    for(const side of [-1,1])for(const front of [-1,1]){
      const leg=group(pup,'Paw',side*.136,.30,front*.17);
      ell(leg,front>0?blue:tan,0,-.041,0,.083,.105,.091);
      ell(leg,tan,0,-.128,.016,.062,.107,.067);
      ell(leg,cream,0,-.222,.057,.079,.057,.104);
      paws.push({leg,side,front});
    }
    const tail=group(pup,'Tail',0,.36,-.287);tail.rotation.x=-.64;
    ell(tail,tan,0,.094,-.102,.052,.14,.061).rotation.x=-.45;
    ell(tail,black,0,.191,-.149,.034,.059,.042);
    const face=group(pup,'Shepherd head',0,.669,.14);
    ell(face,tan,0,0,0,.236,.222,.193);
    const earGeo=shape([[-.110,-.07],[-.084,.07],[-.028,.214],[.018,.234],[.095,.028],[.098,-.060]],.055);
    const innerEar=shape([[-.064,-.029],[-.043,.035],[-.009,.153],[.047,.013],[.061,-.035]],.008);
    for(const s of [-1,1]){
      const ear=group(face,'Pointed ear',s*.165,.139,-.042);ear.rotation.z=-s*.35;
      part(ear,earGeo,0x654937,0,0,-.036);part(ear,innerEar,0xbb856d,0,.006,.022);
      const patch=ell(face,0x80563b,s*.107,.035,.143,.097,.087,.059);patch.rotation.z=-s*.16;
      ell(face,0xffecda,s*.105,.038,.183,.053,.055,.036);
      ell(face,black,s*.103,.041,.209,.033,.042,.017);
      ell(face,0xfff4da,s*.105-.011,.059,.224,.009,.010,.005);
      ell(face,0x9d6945,s*.117,.119,.141,.049,.018,.026).rotation.z=-s*.13;
    }
    ell(face,0x563b36,0,-.098,.184,.093,.057,.055);
    ell(face,0xdc8580,0,-.127,.218,.039,.035,.016);
    for(const s of [-1,1]) {
      ell(face,cream,s*.064,-.053,.192,.093,.068,.082);
      for(let k=0;k<3;k++)ell(face,0x996d50,s*(.050+k*.022),-.067+.01*(k%2),.262-.007*k,.006,.006,.004);
    }
    ell(face,black,0,-.024,.269,.061,.040,.040);
    ell(face,0x839299,-.018,-.011,.302,.016,.007,.005);
    const cap=group(face,'Police cap',0,.20,0);cap.rotation.z=-.085;
    ell(cap,navy,0,-.003,.109,.207,.030,.166);
    ell(cap,black,0,-.014,.172,.173,.018,.114);
    ell(cap,navy,0,.021,-.006,.198,.054,.174);
    ell(cap,blue,0,.068,-.011,.215,.075,.180);
    const band=part(cap,new T.CylinderGeometry(1,1,1,32),navy,0,.012,0,.192,.037,.163);
    band.rotation.x=.055;
    part(cap,tube([[-.134,.017,.122],[-.075,.009,.158],[0,.007,.166],[.075,.009,.159],[.134,.017,.122]],.008),gold,0,0,0);
    badge(cap,0,.085,.155,.50);
    batchRigidParts(guests);

    // The exterior uses the same crimson enamel, cream awning and sign lettering as the entrance on the track.
    const outside=new T.Scene();outside.background=color(0x493d5c);
    const camera=new T.PerspectiveCamera(48,1,.035,45);
    const wall=group(outside,'六七餐厅正门');
    const red=0xaf4049,wine=0x713242,ivory=0xffe3ab,mint=0x79b9b0,metal=0xa6ada6,glass=0x35535e;
    box(wall,wine,0,1.48,-.17,8.6,3.20,.36);
    for(const s of [-1,1]){
      box(wall,red,s*2.45,.49,.065,3.10,.90,.08);
      for(let j=0;j<4;j++)box(wall,wine,s*2.48,.19+j*.164,.111,3.04,.016,.02);
      box(wall,ivory,s*2.49,1.65,.073,2.99,1.29,.095);
      box(wall,glass,s*2.49,1.65,.129,2.88,1.16,.035);
      for(let j=0;j<2;j++)box(wall,0xe5b580,s*(1.75+j*1.42),1.65,.15,.030,1.16,.032);
      box(wall,metal,s*2.49,1.51,.154,2.88,.035,.03);
      for(let j=0;j<2;j++)box(wall,0x52737b,s*(1.41+j*.10),1.78,.153,.042,.73,.006).rotation.z=-.31;
    }
    box(wall,ivory,0,1.24,.077,1.66,2.48,.18);
    box(wall,0x3c323f,0,1.156,.175,1.50,2.31,.029);
    const door=group(wall,'Closed diner door',0,0,.199);
    box(door,red,0,1.216,0,1.395,2.224,.087);
    box(door,wine,0,.59,.054,1.13,.66,.033);
    box(door,0xb74e53,0,.596,.077,1.04,.55,.017);
    box(door,metal,0,.178,.059,1.373,.122,.030);
    box(door,ivory,0,1.627,.060,1.068,.850,.037);
    box(door,glass,0,1.627,.084,.984,.772,.021);
    box(door,0x557880,-.254,1.641,.101,.097,.60,.008).rotation.z=-.34;
    box(door,0x557880,-.174,1.67,.100,.028,.59,.008).rotation.z=-.34;
    box(door,0x5c4546,.467,.974,.072,.119,.286,.031);
    box(door,gold,.419,.999,.111,.209,.042,.091);
    box(wall,metal,0,.024,.223,1.71,.035,.153);
    // Marquee and small closed placard are painted at native resolution and stay crisp during the dolly.
    function sign(parent,text,x,y,z,width,height,background,foreground) {
      const cv=document.createElement('canvas');cv.width=768;cv.height=172;
      const c=cv.getContext('2d');c.fillStyle=background;c.fillRect(0,0,768,172);
      c.strokeStyle=foreground;c.lineWidth=4;c.strokeRect(9,9,750,154);
      c.font='900 104px "Microsoft YaHei",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=foreground;c.fillText(text,384,88,706);
      const map=new T.CanvasTexture(cv);map.encoding=T.sRGBEncoding;
      return part(parent,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}),x,y,z);
    }
    box(wall,ivory,0,2.99,.061,3.17,.73,.131);
    sign(wall,'六七餐厅',0,2.993,.131,3.10,.651,'#963743','#ffdea1');
    sign(door,'打 烊',.138,1.548,.114,.54,.177,'#e9d6aa','#75434a').rotation.z=-.095;
    part(door,tube([[-.115,1.654,.109],[.122,1.776,.109],[.373,1.626,.109]],.004),gold,0,0,0);
    for(let j=-10;j<=10;j++){
      const awning=box(wall,j%2===0?ivory:red,j*.345,2.547,.315,.346,.103,.71);
      awning.rotation.x=.14;box(wall,j%2===0?ivory:red,j*.345,2.450,.659,.346,.166,.067);
    }
    box(wall,metal,0,2.40,.674,7.28,.029,.040);
    batchRigidParts(wall);
    const pavement=group(outside,'Sidewalk');
    box(pavement,0x616771,0,-.084,3.8,14,.16,13);
    for(let k=0;k<10;k++)box(pavement,0x4c535e,0,-.002,.33+k*.689,13,.006,.016);
    for(let k=-6;k<=6;k++)box(pavement,0x4c535e,k*.81,-.001,3.86,.014,.004,9);
    batchRigidParts(pavement);
    outside.add(new T.HemisphereLight(0xffebcd,0xb1a2af,.83));
    const key=new T.DirectionalLight(0xffdcc4,.83);key.position.set(-3.4,5.8,4.1);outside.add(key);
    const rim=new T.DirectionalLight(0x8dd5e1,.37);rim.position.set(4.2,2.2,.8);outside.add(rim);

    // Animate a continuous sheet from its fixed origin at the narrow threshold.
    const milk=group(outside,'Milk spreading across pavement',0,.018,.253);
    const milkPaint=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.28,metalness:.025});
    const core=color(0xf4eddb),edgeTint=color(0xbcb9ae),foamTint=color(0xfffcf1),tint=new T.Color();
    const cols=32,rows=30,positions=new Float32Array((cols+1)*(rows+1)*3),indices=[];
    const shades=new Float32Array(positions.length);
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const a=row*(cols+1)+col,b=a+cols+1;indices.push(a,b,a+1,a+1,b,b+1);
    }
    const sheet=new T.BufferGeometry();sheet.setAttribute('position',new T.BufferAttribute(positions,3));sheet.setIndex(indices);
    sheet.setAttribute('color',new T.BufferAttribute(shades,3));
    sheet.setAttribute('normal',new T.BufferAttribute(new Float32Array(positions.length),3));
    const film=part(milk,sheet,milkPaint,0,0,0);film.frustumCulled=false;
    function flood(time) {
      const extent=ease(time/2.9);
      const width=.43+extent*1.18, length=.03+extent*3.15;
      for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){
        const q=r/rows,u=c/cols*2-1,i=(r*(cols+1)+c)*3;
        const side=.51+width*(q*.62+Math.sin(Math.PI*q)*.31);
        const wiggle=q*(.035*Math.sin(11*q+time*2)+.025*Math.cos(18*q-.3));
        positions[i]=u*side+wiggle+Math.abs(u)*.037*Math.sin(12*q+u*6+time);
        positions[i+1]=.015+.032*(1-u*u)*(1-q)+.009*Math.cos(q*20-time*3.4+u)*Math.sin(Math.PI*q);
        const edge=1-.34*Math.pow(Math.abs(u),2.25)+.035*Math.sin(9*u+1.36)+.036*Math.cos(15*u-.55);
        positions[i+2]=q*length*edge;
        const rim=Math.pow(Math.max(Math.abs(u),q),9);
        const ripple=Math.pow(Math.max(0,Math.cos(28*u+9*q+2*Math.sin(q*6-time*1.8))),6);
        tint.copy(core).lerp(edgeTint,rim*.82+.11*ripple);
        tint.lerp(foamTint,.34*Math.pow(Math.max(0,Math.cos(28*u+9*q+2*Math.sin(q*6-time*1.8)+.48)),9));
        shades[i]=tint.r;shades[i+1]=tint.g;shades[i+2]=tint.b;
      }
      sheet.attributes.position.needsUpdate=true;sheet.attributes.color.needsUpdate=true;sheet.computeVertexNormals();
    }
    const sausageGeo=tube([[-.22,.011,-.03],[-.12,.031,.009],[0,.045,.037],[.13,.024,.015],[.22,0,-.022]],.060);
    const scoreGeo=tube([[-.026,.021,-.038],[0,.037,0],[.027,.025,.038]],.006,6);
    const skins=[0xc2663f,0xb65035,0xd87846];
    const sausageGroups=[],foam=[];
    for(let i=0;i<19;i++){
      const item=group(outside,'Sausage');
      const paint=skins[i%skins.length];part(item,sausageGeo,paint,0,0,0);
      for(const s of [-1,1]){
        ell(item,paint,s*.22,s<0?.011:0,-.025,.055,.057,.055);
        ell(item,0x9d5137,s*.267,.003,-.032,.024,.026,.025);
      }
      for(let j=-1;j<=1;j++)part(item,scoreGeo,0xe59a6c,j*.085,.059-Math.abs(j)*.006,.027);
      batchRigidParts(item);
      sausageGroups.push(item);
      const bubble=ell(outside,0xfff9e9,0,0,0,1,1,1);foam.push(bubble);
    }
    function exterior(t,aspect){
      const flow=Math.max(0,t-.12),spread=ease(flow/2.9);
      flood(flow);milk.visible=t>.12;
      for(let i=0;i<sausageGroups.length;i++){
        const item=sausageGroups[i],emitted=flow-(.17+i*.078);
        item.visible=emitted>0;
        const p=ease(emitted/(1.30+(i%4)*.14));
        const rank=(i*11%19)/18,side=(i*7%19)/9-1;
        const destZ=.73+rank*2.07,drift=side*(.596+rank*.70);
        item.position.set(side*.40+(drift-side*.40)*p,.096+.04*Math.sin(p*Math.PI)+.009*Math.cos(i+t*3),.215+destZ*p);
        item.rotation.set(.09*Math.cos(i+t*1.7),i*2.64+.67*p, .12*Math.sin(i+t*2));
        item.scale.setScalar(.57+(i%5)*.056);
        const f=foam[i],u=clamp((flow-i*.043)/2.24),fv=(i*3%19)/18;
        f.visible=flow>i*.043;f.position.set(Math.sin(i*2.19)*(.28+u*.93),.041,.263+u*(.48+2.40*fv));
        f.scale.set(.025+(i%3)*.016,.009+.009*Math.sin(Math.PI*u),.033+.041*u);
      }
      door.rotation.z=.007*Math.sin(32*t)*Math.exp(-t*3);
      const zoom=ease(t/2.7);
      camera.fov=48;camera.aspect=aspect;
      const setback=Math.max(0,.53/aspect-1)*3.3;
      camera.position.set(.59-.27*zoom,1.63+.88*zoom,4.76+.77*zoom+setback);
      camera.lookAt(.035,1.60-.62*zoom,.29+.53*spread);camera.updateProjectionMatrix();
    }
    function interior(t,aspect,renderer){
      // Hold both silhouettes long enough to read the uniform and stone face, then accelerate through the lens.
      const anticipation=ease((t-.56)/.42),p=clamp((t-.98)/1.09),rush=p*p;
      const bob=.018*Math.sin(8*t),lift=Math.sin(Math.PI*p)*.32;
      rock.scale.setScalar(.88);rock.position.set(-.388+.23*rush,.61-.105*anticipation+lift+.34*rush,-1.74+3.68*rush);
      rock.rotation.set(-.065+.19*rush,.16-.09*rush,-.052-.12*rush);
      head.rotation.set(-.10+.10*anticipation,-.065,.022*Math.sin(3*t));
      for(let i=0;i<2;i++) {
        const side=i===0?-1:1;
        arms[i].rotation.set(-.20+.35*anticipation-(i===1?2.31:1.83)*ease(p*1.3),side*.09,side*(.11+.20*Math.sin(Math.PI*p)));
      }
      const dogP=clamp((t-.85)/1.18),dogRush=dogP*dogP;
      pup.scale.setScalar(1.16);
      pup.position.set(.48-.34*dogRush,.77-.12*anticipation+.57*Math.sin(Math.PI*dogP)+.51*dogRush+bob,-1.45+3.61*dogRush);
      pup.rotation.set(-.045+.17*dogRush,-.22+.24*dogRush,.09*Math.sin(Math.PI*dogP));
      tail.rotation.z=.24*Math.sin(11*t);
      face.rotation.set(-.18+.07*p,.09,.065*Math.cos(5*t));
      for(const {leg,front,side} of paws)leg.rotation.x=-.04+.19*side*Math.sin(t*13)-dogP*(front>0?1.57:-.79);
      diner.update(t,aspect,0);
      camera.aspect=aspect;camera.fov=51;
      const setback=Math.max(0,.47/aspect-1)*2.4;
      const shake=ease((t-1.8)/.17)*(1-ease((t-2.03)/.17));
      camera.position.set(.012+.023*Math.sin(t*51)*shake,1.63-.09*rush+.053*Math.sin(t*34)*shake,2.50+.12*rush+setback);
      camera.lookAt(0,1.52+.14*rush,-1.62);camera.updateProjectionMatrix();
      guests.visible=true;
      try{renderer.render(diner.scene,camera);}finally{guests.visible=false;}
    }
    return {
      duration,cutTime,impactTime,
      render(renderer,elapsedSeconds,aspect){
        if(elapsedSeconds<cutTime)interior(elapsedSeconds,aspect,renderer);
        else{exterior(elapsedSeconds-cutTime,aspect);renderer.render(outside,camera);}
      }
    };
  };
})();

function embeddedAudioBytes(base64){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(base64);
  const raw=atob(base64),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}

async function fetchGameAudio(url){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  try{
    const response=await fetch(url,{signal:controller.signal});
    if(!response.ok)throw new Error('Audio response '+response.status);
    return await response.arrayBuffer();
  }finally{clearTimeout(timeout);}
}

// Clip offsets in the manifest address mono PCM16 samples at the WAV's original rate.
function pcmFromGameWav(bytes,rate){
  const view=new DataView(bytes);
  if(view.byteLength<12||view.getUint32(0)!==0x52494646||view.getUint32(8)!==0x57415645)
    throw new Error('Invalid WAV header');
  let formatOK=false,data=null;
  for(let pos=12;pos+8<=view.byteLength;){
    const tag=view.getUint32(pos),size=view.getUint32(pos+4,true),start=pos+8;
    if(size>view.byteLength-start)throw new Error('Incomplete WAV chunk');
    if(tag===0x666d7420&&size>=16){
      formatOK=view.getUint16(start,true)===1&&view.getUint16(start+2,true)===1&&
        view.getUint32(start+4,true)===rate&&view.getUint16(start+12,true)===2&&view.getUint16(start+14,true)===16;
    }
    if(tag===0x64617461)data=new DataView(bytes,start,size);
    pos=start+size+(size%2);
  }
  if(!formatOK||!data)throw new Error('Unexpected WAV format');
  return data;
}

// The music is requested only after a visible scene needs a nonzero volume.
function createThemePlayer(context,output,theme){
  const bus=context.createGain();bus.gain.value=0;bus.connect(output);
  let buffer=null,source=null,loading=false,level=0,startedAt=0;
  let offset=theme.loopStart,retryTimer=0,failures=0;
  function pause(){
    if(!source)return;
    const span=source.loopEnd-source.loopStart;
    offset=source.loopStart+((offset-source.loopStart+context.currentTime-startedAt)%span);
    source.stop();source.disconnect();source=null;
  }
  function sync(){
    if(!level||context.state!=='running'){
      clearTimeout(retryTimer);retryTimer=0;failures=0;pause();return;
    }
    if(!buffer){
      if(loading||retryTimer||failures>=4)return;
      loading=true;
      load();
      return;
    }
    const now=context.currentTime;
    if(!source){
      const end=Math.min(buffer.duration,theme.loopEnd);
      if(end<=theme.loopStart)return;
      if(offset<theme.loopStart||offset>=end)offset=theme.loopStart;
      source=context.createBufferSource();source.buffer=buffer;source.loop=true;
      source.loopStart=theme.loopStart;source.loopEnd=end;source.connect(bus);
      bus.gain.cancelScheduledValues(now);bus.gain.setValueAtTime(0,now);
      startedAt=now;source.start(0,offset);
    }
    bus.gain.setTargetAtTime(level,now,.025);
  }
  async function load(){
    try{
      const bytes=theme.url?await fetchGameAudio(theme.url):embeddedAudioBytes(theme.mp3).buffer;
      buffer=await new Promise((resolve,reject)=>{
        context.decodeAudioData(bytes,resolve,reject)?.then(resolve,reject);
      });
      loading=false;failures=0;sync();
    }catch{
      loading=false;
      if(theme.url&&level&&context.state==='running'&&++failures<4){
        retryTimer=setTimeout(()=>{retryTimer=0;sync();},1500*2**(failures-1));
      }
    }
  }
  function setLevel(value,reset=false){
    if(reset){pause();offset=theme.loopStart;}
    level=value;sync();
  }
  return {setLevel,sync};
}

function createGameSound(bank,theme){
  const important=new Set(['start','over','revive','gem','grow','ready','shield','hit','wetFall','mealDone','wrong','goldLaunch','goldLand','exchange']);
  const quiet=new Set(['yam','dodge','plate','stomp']);
  const cooldowns={yam:75,step:130,dodge:170,stomp:125,hit:210,shield:150,wrong:140,plate:65};
  const active=new Map(),waiting=new Map(),last=new Map();
  let context=null,buffer=null,gain=null,footsteps=null,generation=0;
  let loading=false,retryAfter=0,failures=0;
  const sides=new Map();
  let music=null,musicLevel=0;
  const running=()=>context&&(context.state==='running'||context.state==null);
  function lowest(pool,priority){
    let victim=null,lowestPriority=Infinity;
    for(const [key,cue] of pool){
      if(cue.priority<lowestPriority){victim=key;lowestPriority=cue.priority;}
    }
    return lowestPriority<=priority?victim:null;
  }
  function retire(source){
    active.delete(source);source.onended=null;
    try{source.stop();}catch{}
    source.disconnect();
  }
  function voice(cue){
    const [start,count]=bank.clips[cue.name];
    if(start+count>buffer.length)return false;
    if(active.size>=7){
      const source=lowest(active,cue.priority);
      if(!source)return false;
      retire(source);
    }
    const source=context.createBufferSource();
    source.buffer=buffer;source.playbackRate.value=cue.rate;
    source.connect(sides.get(cue.side)||(cue.group==='step'?footsteps:gain));
    source.onended=()=>{active.delete(source);source.disconnect();};
    try{
      active.set(source,cue);
      source.start(0,start/bank.sampleRate,count/bank.sampleRate);
      return true;
    }catch{retire(source);return false;}
  }
  function stateChanged(){
    music?.sync();
    if(!running()){
      for(const source of active.keys())retire(source);
      return;
    }
    if(!buffer)return;
    const now=performance.now();
    for(const cue of waiting.values())if(now<=cue.expires)voice(cue);
    waiting.clear();
  }
  function decodeSamples(view){
    const frames=view.byteLength/2;
    if(!Number.isInteger(frames)||frames<1)throw new Error('Invalid PCM16 samples');
    const decoded=context.createBuffer(1,frames,bank.sampleRate),channel=decoded.getChannelData(0);
    for(let i=0;i<frames;i++)channel[i]=view.getInt16(2*i,true)/32768;
    return decoded;
  }
  async function loadBank(){
    if(loading||performance.now()<retryAfter)return;
    loading=true;
    try{
      if(bank.url){
        const bytes=await fetchGameAudio(bank.url);
        buffer=decodeSamples(pcmFromGameWav(bytes,bank.sampleRate));
      }else{
        buffer=decodeSamples(new DataView(embeddedAudioBytes(bank.pcm).buffer));
      }
      failures=0;stateChanged();
    }catch{
      waiting.clear();
      retryAfter=performance.now()+Math.min(30000,1500*2**Math.min(failures++,5));
    }finally{loading=false;}
  }
  function unlock(){
    try{
      if(!context){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio)return false;
        context=new Audio();
        context.onstatechange=stateChanged;
      }
      if(!running()){
        // Safari may resume asynchronously. Call inside the trusted gesture,
        // before converting samples. An interrupted context can retry on the next gesture.
        const request=generation;
        context.resume?.()?.then(()=>{
          if(request===generation&&running())stateChanged();
        },()=>{});
      }
      if(!gain){
        gain=context.createGain();gain.gain.value=.85;
        if(context.createStereoPanner){
          for(const side of [-1,1]){
            const pan=context.createStereoPanner();pan.pan.value=side*.68;
            pan.connect(gain);sides.set(side,pan);
          }
        }
        footsteps=context.createGain();footsteps.gain.value=.33;footsteps.connect(gain);
        const limiter=context.createDynamicsCompressor();
        limiter.threshold.value=-5;limiter.knee.value=4;limiter.ratio.value=8;
        limiter.attack.value=.003;limiter.release.value=.12;
        gain.connect(limiter);limiter.connect(context.destination);
        if(theme){music=createThemePlayer(context,gain,theme);music.setLevel(musicLevel);}
      }
      if(running()&&waiting.size)stateChanged();
      return true;
    }catch{return false;}
  }
  function play(name,rate=1,side=0){
    if(!gain||context.state==='closed'||!bank?.clips||!Object.prototype.hasOwnProperty.call(bank.clips,name))return false;
    const clip=bank.clips[name];
    if(!Array.isArray(clip)||!Number.isInteger(clip[0])||!Number.isInteger(clip[1])||
       clip[0]<0||clip[1]<1)return false;
    const group=/^yam[123]$/.test(name)?'yam':/^step[LR]$/.test(name)?'step':/^plate[23]?$/.test(name)?'plate':name;
    const now=performance.now();
    const previous=last.get(group);
    if(previous!=null&&now-previous<(cooldowns[group]||0))return false;
    const priority=group==='step'?-1:important.has(group)?2:quiet.has(group)?0:1;
    const cue={name,group,side,rate:Number.isFinite(rate)?Math.min(2,Math.max(.5,rate)):1,priority,expires:now+(priority===2?450:180)};
    if(!buffer){
      if(now<retryAfter)return false;
      loadBank();
    }
    if(buffer&&running()){
      if(!voice(cue))return false;
    }else{
      for(const [key,other] of waiting)if(now>other.expires)waiting.delete(key);
      if(!waiting.has(group)&&waiting.size>=3){
        const displaced=lowest(waiting,priority);
        if(displaced==null)return false;
        waiting.delete(displaced);
      }
      waiting.set(group,cue);
    }
    last.set(group,now);
    return true;
  }
  function stop(){
    generation++;waiting.clear();last.clear();
    for(const source of active.keys())retire(source);
  }
  function setMusic(level,reset=false){
    musicLevel=level;music?.setLevel(level,reset);
  }
  return {unlock,play,stop,setMusic};
}

// The rider sits at z=0. Head and tail can undulate without shifting his seat.
function createGoldenPython(T,scene){
  const root=new T.Group();
  root.name='黄金巨蟒';root.visible=false;scene.add(root);
  const rings=62,sides=20,seat=.56;
  const row=sides+1;
  const positions=new T.Float32BufferAttribute(new Float32Array((rings+1)*row*3),3);
  positions.setUsage(T.DynamicDrawUsage);
  const uv=[],indices=[],tau=Math.PI*2;
  const tint=hex=>new T.Color(hex).convertSRGBToLinear();
  const paint=document.createElement('canvas');paint.width=256;paint.height=128;
  const ctx=paint.getContext('2d');
  const gold=ctx.createLinearGradient(0,0,0,128);
  for(const [level,color] of [[0,'#ffe6a5'],[.19,'#ffe1a0'],[.29,'#ffbe39'],[.49,'#e9a12c'],[.72,'#ffbe39'],[.82,'#ffe1a0'],[1,'#ffe6a5']])gold.addColorStop(level,color);
  ctx.fillStyle=gold;ctx.fillRect(0,0,256,128);
  function diamond(x,y,w,h,color){
    ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.24,y-h);ctx.lineTo(x+w*.18,y-h*.94);
    ctx.lineTo(x+w,y);ctx.lineTo(x+w*.18,y+h*.95);ctx.lineTo(x-w*.21,y+h);ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  diamond(127,64,96,29,'#5b321b');diamond(126,64,55,14,'#d07a28');
  for(const x of [0,256])for(const y of [31,98])diamond(x,y,53,8,'#885021');
  const pattern=new T.CanvasTexture(paint);
  pattern.wrapS=T.RepeatWrapping;pattern.encoding=T.sRGBEncoding;
  for(let i=0;i<=rings;i++)for(let j=0;j<=sides;j++){
    uv.push(i/rings*6.15,j/sides);
    if(i<rings&&j<sides){
      const a=i*row+j,b=a+1;
      indices.push(a,a+row,b,b,a+row,b+row);
    }
  }
  const skin=new T.BufferGeometry();
  skin.setIndex(indices);skin.setAttribute('position',positions);skin.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const body=new T.Mesh(skin,new T.MeshStandardMaterial({map:pattern,roughness:.54,metalness:.10}));
  body.frustumCulled=false;root.add(body);
  const head=new T.Group();root.add(head);head.scale.set(1.36,1.38,1.35);
  const sphere=new T.SphereGeometry(1,18,12);
  function oval(parent,col,x,y,z,w,h,d){
    const mesh=new T.Mesh(sphere,new T.MeshStandardMaterial({color:tint(col),roughness:.37,metalness:.09}));
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh;
  }
  oval(head,0xffdea0,0,-.10,-.28,.36,.105,.49);
  oval(head,0x784224,0,-.037,-.31,.37,.065,.49);
  oval(head,0xf6b83e,0,.044,-.22,.425,.212,.49);
  oval(head,0xffcd54,0,.029,-.55,.32,.135,.30);
  for(const side of [-1,1]){
    const cheek=oval(head,0x704824,side*.359,.056,-.11,.048,.065,.205);
    cheek.rotation.y=side*.25;
    oval(head,0xffdb73,side*.354,.128,-.285,.089,.105,.128);
    oval(head,0x231827,side*.425,.131,-.30,.037,.087,.035);
    oval(head,0xfffae4,side*.45,.17,-.312,.019,.022,.018);
    oval(head,0x774e25,side*.178,.132,-.733,.032,.017,.047);
  }
  const tongue=new T.Group();head.add(tongue);tongue.position.set(0,-.047,-.765);
  const tongueColor=0xe24755;
  oval(tongue,tongueColor,0,0,-.16,.035,.020,.22);
  for(const side of [-1,1]){
    const fork=oval(tongue,tongueColor,.063*side,.022,-.39,.025,.017,.15);
    fork.rotation.y=-side*.56;fork.rotation.x=.29;
  }
  const streakGeometry=new T.BufferGeometry(),windLines=9;
  const streaks=new T.Float32BufferAttribute(new Float32Array(windLines*9),3);
  streakGeometry.setAttribute('position',streaks);
  const wind=new T.Mesh(streakGeometry,new T.MeshBasicMaterial({color:0xffeabd,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}));
  wind.frustumCulled=false;root.add(wind);
  const shadeCanvas=document.createElement('canvas');shadeCanvas.width=shadeCanvas.height=64;
  const sh=shadeCanvas.getContext('2d'),fade=sh.createRadialGradient(32,32,0,32,32,32);
  fade.addColorStop(0,'rgba(43,18,50,.62)');fade.addColorStop(.42,'rgba(43,18,50,.44)');fade.addColorStop(1,'rgba(43,18,50,0)');
  sh.fillStyle=fade;sh.fillRect(0,0,64,64);
  const shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(shadeCanvas),transparent:true,opacity:.47,depthWrite:false
  }),7);
  shadows.frustumCulled=false;root.add(shadows);
  const shadowStamp=new T.Object3D();shadowStamp.rotation.x=-Math.PI/2;
  const spine=(t,phase)=> {
    const motion=Math.min(1,Math.abs(t-seat)*4);
    return .98*motion*Math.sin(11.8*t-phase)*(.91-.54*t*t)+.94*t*t*t;
  };
  const elevation=(t,phase)=>-.01+.99*Math.max(0,(t-.73)/.27)**2+.13*(t-seat)*Math.sin(7.9*t-phase);
  function update(time,scale,height,reducedMotion){
    const phase=time*3.2;
    for(let i=0;i<=rings;i++){
      const t=i/rings,neck=Math.max(0,(t-.73)/.27);
      const x=spine(t,phase)-.94*seat**3,y=elevation(t,phase);
      const z=(seat-t)*5.85;
      const thickness=.025+.48*Math.sin(Math.PI*t*.82)**.63*(1-.32*neck);
      // Cross sections stay round even where the tail curves across the screen.
      const dx=(spine(t+.002,phase)-spine(t-.002,phase))/.004;
      const dy=(elevation(t+.002,phase)-elevation(t-.002,phase))/.004;
      const across=Math.hypot(5.85,dx),length=Math.hypot(across,dy);
      const rx=5.85/across,rz=dx/across,ux=-rz*dy/length,uy=across/length,uz=rx*dy/length;
      for(let j=0;j<=sides;j++){
        const a=tau*j/sides-Math.PI*.5;
        const radius=thickness*Math.cos(a),vertical=.80*thickness*Math.sin(a);
        positions.setXYZ(i*row+j,x+rx*radius+ux*vertical,y+uy*vertical,z+rz*radius+uz*vertical);
      }
      if(i===rings){
        head.position.set(x,y,z);
        // The raised head turns slightly across the travel line, exposing its eye.
        head.rotation.set(-.19,-.96-.24*Math.sin(phase),-.12*Math.cos(phase));
      }
    }
    positions.needsUpdate=true;skin.computeVertexNormals();
    tongue.scale.z=.48+.67*Math.max(0,Math.sin(time*9.6))**2;
    wind.visible=!reducedMotion;
    for(let i=0;i<windLines;i++){
      const p=(time*1.6+i*.618)%1,side=i%2?1:-1;
      const x=side*(1.2+.52*Math.sin(2.37*i)+.35*p),y=-.35+(i*.42%1);
      const z=-3.7+6.6*p,w=.017*Math.sin(p*Math.PI);
      streaks.setXYZ(3*i,x,y,z);streaks.setXYZ(3*i+1,x+w,y+w,z+.14);
      streaks.setXYZ(3*i+2,x+side*.08,y-.03,z+.90);
    }
    streaks.needsUpdate=true;
    for(let i=0;i<shadows.count;i++){
      const t=(i+.5)/shadows.count;
      shadowStamp.position.set(spine(t,phase)-.94*seat**3,-height/Math.max(.001,scale)+.04,(seat-t)*5.85);
      shadowStamp.scale.set(1.42+.51*Math.sin(Math.PI*t),2.4,1);
      shadowStamp.updateMatrix();shadows.setMatrixAt(i,shadowStamp.matrix);
    }
    shadows.instanceMatrix.needsUpdate=true;
    root.scale.setScalar(scale);
  }
  return {root,update};
}

// The road is laid out once. Inputs, movement, collision, and rewards use the endless runner systems.
function createRunnerTutorial(equipment=false,goldenAtExit=false){
  const end=equipment?910:452;
  const prefix=createRunRoute(67,equipment?670:0);
  const next=createRunRoute(Math.floor(Math.random()*0x7fffffff),goldenAtExit?670:0);
  const seam=prefix.sample(end),c=Math.cos(seam.heading),sn=Math.sin(seam.heading);
  const slope=(prefix.sample(end+.1).y-prefix.sample(end-.1).y-next.sample(.1).y+next.sample(-.1).y)/.2;
  const route={seed:prefix.seed,sample(s){
    if(s<=end)return prefix.sample(s);
    const d=s-end,p=next.sample(d);
    return {x:seam.x+c*p.x+sn*p.z,z:seam.z-sn*p.x+c*p.z,
      y:seam.y+p.y+slope*d*Math.exp(-d/4),heading:seam.heading+p.heading};
  },nextBend(minimum){
    if(minimum<end){const s=prefix.nextBend(minimum);if(s<end)return s;}
    return end+next.nextBend(Math.max(0,minimum-end));
  }};
  function event(kind,s,extra){return {kind,s,passed:false,...extra};}
  const events=equipment?[
    event('drink',692,{potion:'double'}),event('jump',718),event('bento',748),
    event('strawberry',809,{side:1}),event('jump',835),event('slide',857),event('cliff',882)
  ]:[
    event('jump',28),event('slide',52),event('turn',prefix.nextBend(77)),event('cliff',106),
    event('poodle',131),event('turn',prefix.nextBend(149)),event('strawberry',178,{side:-1}),
    event('strawberry',205,{side:1}),event('bento',231),event('duck',256),
    event('strawberry',353,{side:-1}),event('drink',379,{potion:'pilot'}),event('jump',402)
  ];
  const water=equipment?[]:[{start:280,end:324,gaps:[{start:291,end:302,side:-1}],
    hazards:[{s:315,kind:'wet',lane:0,passed:false}]}];
  const yams=equipment?[679,683,698,702,706,731,735,759,763,782,786,790,794,798,802,849,869]:
    [8,12,16,36,40,62,66,70,88,92,116,120,139,159,163,187,191,216,220,243,247,266,270,274,327,331,335,339,343,365,369,389,393,411,438,442];
  const pickups=yams.map(s=>({s}));pickups.push({s:equipment?776:224,gem:true});
  return {equipment,end,route,events,water,pickups,restaurant:equipment?770:425};
}

(function(){
  'use strict';
  const $=selector=>document.querySelector(selector);
  const doc=document, host=$('#mount'), T=window.THREE;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  let state='loading',returnState='menu', renderer, scene, camera, world, actors, diner, coverScene, coverCamera, coverActors;
  let age=0, clock=0, distanceNextDiner=0, diningCount=0, order;
  let defeatFilm, mealLossReason, joker;
  const openingVideo=$('#opening-video');
  let openingEnabled=read('mj67.openingEnabled','1')!=='0';
  let musicEnabled=read('mj67.musicEnabled','1')!=='0';
  let playbackAttempt=0,openingWatchdog;
  let shop,course,mj,powers,wet,tart,gesture=null;
  const tutorialKey='mj67.tutorial.v1';
  let practicedThisSession=false;
  let training=null,requestPractice=false;
  const recoilDuration=.72, doubleDuration=15;
  const supplies={
    energyHalf:'紫薯蓄能饭',energyFull:'满能双拼饭',doubleShield:'双盾厚切饭',
    shield:'蓝莓护盾汽水',pilot:'代打特调',skip:'穿店葡萄饮',double:'紫薯双倍药水'
  };
  const bonusPool=Object.keys(supplies);
  let maxEnergy=64,doubleTimer=0;
  let chaseSide=-1,chaseFrom=-1,chaseTarget=-1,chaseMove=1,wetFraming=0;
  let energy=0,giant=0,shield=0,pilot=0,skip=0,invincible=0,bodyScale=1;
  const pilotCue=$('#pilot-cue');
  const berryWarning=$('#berry-warning'),berryLookahead=2.62;
  let pilotCueTime=0;
  let dodge=0,dodgeSign=0,stumble=0,impactSide=1,missedKind='',lastTap=null;
  let turnPose=null,gapFall=null;
  const flightDistance=670,flightDuration=3.6;
  let goldenPython,flightOrigin=0,scoreOrigin=0;
  const gapFallDuration=.78;
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const healthEffects=new Map();
  const ground=new T.Vector3(),tartMouth=new T.Vector3();
  let mode='run',actionAge=0,jumpHeight=0,speed=0, hitGlow=0, nextHint='', hintLife=0;
  const sounds=createGameSound(window.GAME_SFX,window.GAME_THEME);
  const yamNotes=['yam1','yam2','yam3'];
  let yamNote=0,muted=false,best=0,prevTime=null,accumulator=0,dinerProgress=0;
  const fixedStep=1/60, track=createRunTrack(), obstacles=new Map(), meshPool={jump:[],slide:[]};
  const directions=new T.Vector3(),look=new T.Vector3(),projection=new T.Vector3(),screenRight=new T.Vector3();
  const stage=$('#game');
  let stageWidth=1,stageHeight=1;
  const desktop=()=>!matchMedia('(pointer:coarse)').matches;
  function read(key,fallback){try{return localStorage.getItem(key)??fallback}catch{return fallback}}
  function write(key,v){try{localStorage.setItem(key,String(v))}catch{}}
  best=Math.max(0,Number(read('mj67.personalBest','0'))||0);muted=read('mj67.muted','0')==='1';
  function soundIcon(){
    $('#sound').setAttribute('aria-label',muted?'开启声音':'关闭声音');
    $('#sound').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>'+(muted?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>')+'</svg>';
  }
  function unlock(){if(!muted)sounds.unlock();}
  function syncMusic(reset=false){
    let level=0;
    if(!muted&&musicEnabled&&!doc.hidden){
      if(['flight','intro','run'].includes(state))level=.33;
      else if(['enter','dine','exit'].includes(state))level=.16;
    }
    sounds.setMusic(level,reset);
  }
  function playFx(name,rate=1,side=0){
    if(!muted&&!doc.hidden&&state!=='paused'&&state!=='opening')sounds.play(name,rate,side);
  }
  function setState(next){
    if(next==='menu'||next==='opening'||next==='paused')sounds.stop();
    if(state==='opening'&&next!=='opening'){
      playbackAttempt++;clearTimeout(openingWatchdog);
      openingVideo.pause();
    }
    if(next!=='run'){
      berryWarning.hidden=true;
      wet?.release();wet?.key(-1,false);wet?.key(1,false);
      gesture=null;lastTap=null;
    }
    state=next;age=0;doc.body.dataset.state=state;
    $('#tutorial-skip').hidden=!training||!['intro','run','flight','enter','dine','exit'].includes(state);
    syncMusic(next==='menu'||next==='opening');
    $('#settings-open').hidden=state!=='menu';$('#opening-skip').hidden=state!=='opening';
    openingVideo.hidden=state!=='opening'&&!(state==='paused'&&returnState==='opening');
    pilotCue.hidden=pilot===0||pilotCueTime<=0||!['intro','run'].includes(state);
    shop?.setOpen(state==='shop');
    $('#menu').hidden=state!=='menu';$('#hud').hidden=!['intro','flight','run','enter','exit','crash','over'].includes(state);
    updateTerrainControls();
    const tableVisible=state==='dine'||state==='meal-impact';
    $('#diner-ui').hidden=!tableVisible;$('#diner-ui').inert=state==='meal-impact';$('#clown-greeting').hidden=!tableVisible;
    $('#modal').hidden=!['help','settings','paused','over'].includes(state);
    $('#pause').hidden=!['opening','run','intro','flight','dine','enter','exit','defeat','crash','meal-impact'].includes(state);
    if(state!=='defeat')$('#defeat-description').textContent='';
    if(!['run','intro','flight','exit','enter'].includes(state))$('#prompt').hidden=true;
    if(state==='flight')$('#prompt').hidden=false;
    $('#home-best').textContent=String(best);host.setAttribute('aria-hidden','true');
  }
  function updateTerrainControls(){
    const sliding=state==='run'&&wet?.active;
    stage.dataset.terrain=sliding?'wet':'road';
    $('#wet-control').hidden=!sliding;
    $('#touch-actions').hidden=state!=='run'||sliding||desktop();
  }
  function toast(message,seconds){
    nextHint=message;hintLife=seconds;$('#prompt').textContent=message;$('#prompt').hidden=!message;
  }
  function updateHud(){
    const meters=Math.floor(track.distance),el=$('#distance');if(el.textContent!==String(meters))el.textContent=String(meters);
    const label='还有'+track.lives+'滴血，上限'+track.maxLives+'滴';
    for(const meter of [$('#lives'),$('#meal-lives')]){
      if(meter.getAttribute('aria-label')===label)continue;
      while(meter.children.length<track.maxLives)meter.append(doc.createElement('i'));
      while(meter.children.length>track.maxLives)meter.lastElementChild.remove();
      meter.setAttribute('aria-label',label);
      Array.from(meter.children).forEach((c,i)=>c.classList.toggle('spent',i>=track.lives));
    }
    const effects=[];
    if(giant>0)effects.push('巨大 '+Math.ceil(giant)+'秒');
    if(invincible>0)effects.push('无敌 '+Math.ceil(invincible)+'秒');
    if(pilot>0)effects.push('代打 '+Math.ceil(pilot)+'秒');
    if(shield>0)effects.push('护盾×'+shield);
    if(skip>0)effects.push('免进店×'+skip);
    if(doubleTimer>0)effects.push('紫薯×'+(shop.runMultiplier*2)+' '+Math.ceil(doubleTimer)+'秒');
    else if(shop.runMultiplier>1)effects.push('紫薯×2');
    shop.updateHud(energy,maxEnergy,effects.join(' · '));
  }
  function flashHealth(inDiner){
    const meter=$(inDiner?'#meal-lives':'#lives');
    const pip=meter.children[track.lives];
    function play(element,frames,duration){
      healthEffects.get(element)?.cancel();
      const animation=element.animate(frames,{duration,easing:'ease-out'});
      healthEffects.set(element,animation);
    }
    const frames=reducedMotion.matches?[{filter:'brightness(1.8)'},{filter:'none'}]:
      [0,-7,6,-4,3,-1,0].map((x,i)=>({transform:'translateX('+x+'px) scale('+(i===1?(inDiner?1.44:1.24):1)+')',filter:i===1?'drop-shadow(0 0 4px #ff4a52)':'none'}));
    play(meter,frames,540);
    if(pip)play(pip,[{backgroundColor:'#fff8dc'},{offset:.25,backgroundColor:'#ff405d',boxShadow:'0 0 7px 3px #fe466b'},{backgroundColor:getComputedStyle(pip).backgroundColor}],620);
    if(inDiner){
      play($('.order-ticket'),[{outline:'0px solid transparent'},{offset:.16,outline:'4px solid #e03d50'},{outline:'0px solid transparent'}],560);
    }
    play($('#damage-edge'),[{opacity:0},{opacity:reducedMotion.matches?.42:.88,offset:.15},{opacity:0}],430);
  }
  function buttons(list){
    const row=$('#modal-actions');row.replaceChildren();
    for(const [title,style,cb,attrs] of list){
      const b=doc.createElement('button');b.className=style;b.textContent=title;b.onclick=cb;
      if(attrs)Object.assign(b,attrs);
      row.appendChild(b);
    }
    row.querySelector('button:enabled')?.focus({preventScroll:true});
  }
  function dialog(kicker,title,copy,actions){
    $('#modal-kicker').hidden=!kicker;$('#modal-kicker').textContent=kicker;$('#modal-title').textContent=title;$('#modal-copy').hidden=!copy;$('#modal-copy').innerHTML=copy;buttons(actions);
  }
  function closeSettings(){menu();$('#settings-open').focus({preventScroll:true});}
  function updateOfflineSetting(){
    if(state!=='settings')return;
    const row=$('#offline-setting');
    if(!row)return;
    const status=window.runnerOfflineState??(location.protocol==='file:'?'ready':null);
    const text=status==='ready'?'可以断网游玩':status==='saving'?'正在保存…':status==='unavailable'?'暂不能离线游玩':'';
    row.hidden=!text;
    if(row.lastElementChild.textContent!==text)row.lastElementChild.textContent=text;
  }
  function showSettings(){
    if(state!=='menu')return;
    setState('settings');
    dialog('','设置','<label class="opening-setting" for="opening-enabled"><span>播放开场动画</span><input type="checkbox" id="opening-enabled" role="switch"></label><label class="opening-setting" for="music-enabled"><span>跑酷主题曲</span><input type="checkbox" id="music-enabled" role="switch"></label><div class="opening-setting" id="offline-setting" role="status" hidden><span>离线跑道</span><span></span></div>',[['返回标题','primary',closeSettings]]);
    updateOfflineSetting();
    const toggle=$('#opening-enabled');
    toggle.checked=openingEnabled;
    toggle.onchange=()=>{openingEnabled=toggle.checked;write('mj67.openingEnabled',openingEnabled?'1':'0');};
    const musicToggle=$('#music-enabled');
    musicToggle.checked=musicEnabled;
    musicToggle.onchange=()=>{musicEnabled=musicToggle.checked;write('mj67.musicEnabled',musicEnabled?'1':'0');syncMusic();};
    toggle.focus({preventScroll:true});
  }
  function showHelp(){
    if(state!=='menu')return;
    setState('help');
    dialog('','操作说明',$('#help-content').innerHTML,[['开始狂奔','primary',start],['返回标题','secondary',menu]]);
    $('#help-energy-goal').textContent=String(shop.energyCapacity);
    const title=$('#modal-title');
    title.tabIndex=-1;
    title.focus({preventScroll:true});
    $('.dialog').scrollTop=0;
  }
  let savedAge=0, savedFocus=null;
  function pause(){
    if(!['opening','flight','run','dine','defeat','crash','meal-impact','intro','enter','exit'].includes(state))return;
    if(state==='dine'&&!order.pause())return;
    returnState=state;savedAge=age;savedFocus=doc.activeElement;
    for(const a of healthEffects.values())if(a.playState==='running')a.pause();
    setState('paused');
    dialog('','暂停','',[['继续','primary',resume],['回到标题','secondary',menu]]);
  }
  function resume(){if(state!=='paused')return;unlock();setState(returnState);if(state==='dine')order.resume();age=savedAge;prevTime=null;accumulator=0;for(const a of healthEffects.values())if(a.playState==='paused')a.play();if(nextHint&&hintLife>0&&state==='run')toast(nextHint,hintLife);if(state==='opening'){playOpening();$('#opening-skip').focus({preventScroll:true});}if(savedFocus?.classList.contains('plate'))savedFocus.focus({preventScroll:true});}
  function clearHealthEffects(){for(const a of healthEffects.values())a.cancel();healthEffects.clear();}
  function menu(){if(training)leaveTutorial(false);requestPractice=false;order.clear();clearHealthEffects();const initial=state==='loading';setState('menu');hitGlow=0;$('#flash').style.opacity=0;toast('',0);if(!initial)$('#start').focus({preventScroll:true});}
  function cleanupObstacles(){if(tart)tart.root.visible=false;for(const [event,model] of obstacles){scene.remove(model);meshPool[event.kind].push(model);}obstacles.clear();}
  async function playOpening(){
    const attempt=++playbackAttempt;
    let lastTime=openingVideo.currentTime;
    function checkProgress(){
      if(attempt!==playbackAttempt||state!=='opening')return;
      const time=openingVideo.currentTime;
      if(time<=lastTime+.03){finishOpening();return;}
      lastTime=time;
      openingWatchdog=setTimeout(checkProgress,6000);
    }
    clearTimeout(openingWatchdog);
    openingWatchdog=setTimeout(checkProgress,6000);
    openingVideo.muted=muted;
    try{
      await openingVideo.play();
    }catch(error){
      if(attempt!==playbackAttempt||state!=='opening')return;
      if(error.name==='NotAllowedError'&&!openingVideo.muted){
        openingVideo.muted=true;
        try{await openingVideo.play();return;}catch{}
      }
      if(attempt===playbackAttempt)finishOpening();
    }
  }
  function start(){
    if(!['menu','help','over'].includes(state))return;
    requestPractice=!practicedThisSession&&read(tutorialKey,'')!=='done';
    unlock();
    if(!openingEnabled||openingVideo.error){launchRequestedRun();return;}
    clearHealthEffects();$('#flash').style.opacity=0;
    setState('opening');
    if(!openingVideo.hasAttribute('src'))openingVideo.src=openingVideo.dataset.src;
    openingVideo.currentTime=0;
    $('#opening-skip').focus({preventScroll:true});
    playOpening();
  }
  function finishOpening(){
    if(state!=='opening')return;
    launchRequestedRun();
    renderer.render(scene,camera);
  }
  function launchRequestedRun(){
    if(requestPractice){
      requestPractice=false;
      training=createRunnerTutorial(false,shop.hasGoldenPython);
      shop.startPractice();
      practicedThisSession=true;write(tutorialKey,'done');
    }
    beginRun();
  }
  function clearPractice(){
    training=null;$('#tutorial-skip').hidden=true;delete stage.dataset.lesson;
    shop.endPractice();
  }
  function equipmentShop(){
    if(state!=='shop'||training)return;
    unlock();shop.startPractice();training=createRunnerTutorial(true);
    shop.openPracticeShop(()=>leaveTutorial(true),()=>{
      shop.startEquippedPracticeRun();beginRun();
    });
  }
  function leaveTutorial(run){
    if(!training)return;
    const equipment=training.equipment;
    clearPractice();
    if(!run)return;
    if(equipment){
      order.clear();shop.setOpen(false);setState('shop');return;
    }
    beginRun();
  }
  function startFlight(){
    flightOrigin=track.distance;
    goldenPython??=createGoldenPython(T,scene);
    goldenPython.root.visible=true;actors.cucumber.visible=false;pilotCue.hidden=true;
    setState('flight');toast('黄金巨蟒 · 飞跃 670 米',flightDuration);
    playFx('goldLaunch');frameFlight(0);
  }
  function completeCourse(){
    if(training.equipment){leaveTutorial(true);return;}
    clearPractice();
    scoreOrigin=track.distance;
    const pack=shop.startRun(),launch=shop.hasGoldenPython;
    track.startEndless(shop.maxLives,scoreOrigin+(launch?flightDistance:0));
    maxEnergy=shop.energyCapacity;energy=giant=pilot=shield=skip=doubleTimer=invincible=0;
    pilotCueTime=0;pilotCue.hidden=true;diningCount=0;
    actors.setRaccoons(shop.runHasRaccoons);
    distanceNextDiner=track.restaurantDistance;world.setRestaurant(distanceNextDiner);
    for(const effect of pack)applySupply(effect);
    if(launch)startFlight();
    updateHud();
  }
  function beginRun(){
    joker.request();
    sounds.stop();sounds.setMusic(0,true);yamNote=0;
    const pack=shop.startRun();
    scoreOrigin=flightOrigin=0;
    maxEnergy=training?8:shop.energyCapacity;
    const launch=shop.hasGoldenPython;
    track.reset(shop.maxLives,launch?flightDistance:0,training);world.reset(track.route);course.reset();wet.reset();mj.reset();powers.reset();cleanupObstacles();order.clear();distanceNextDiner=track.restaurantDistance;diningCount=0;dinerProgress=0;
    clearHealthEffects();
    energy=giant=shield=pilot=skip=invincible=doubleTimer=dodge=dodgeSign=stumble=0;
    chaseSide=chaseFrom=chaseTarget=-1;chaseMove=1;wetFraming=0;
    bodyScale=1;lastTap=null;turnPose=null;gapFall=null;pilotCueTime=0;actors.runner.scale.setScalar(1);actors.resetSip();actors.setRaccoons(shop.runHasRaccoons);
    world.setRestaurant(distanceNextDiner);mode='run';actionAge=0;jumpHeight=0;hitGlow=0;speed=track.speedAt(0);accumulator=0;prevTime=null;
    if(goldenPython)goldenPython.root.visible=false;
    actors.cucumber.visible=true;
    if(training)stage.dataset.lesson=training.equipment?'equipment':'course';
    setState(launch?'flight':'intro');
    for(const effect of pack)applySupply(effect);
    if(launch)startFlight();
    else{
      playFx('start');
      const arrival=pack.length>1?'本局补给已生效 · '+pack.length+' 份':supplies[pack[0]];
      toast(arrival||'跳入“霸”道！',1.15);
      syncCourse();trackCamera(true);
    }
    updateHud();
    doc.activeElement?.blur();
  }
  function recordScore(){
    const meters=Math.floor(track.distance-scoreOrigin);if(!training&&meters>best){best=meters;write('mj67.personalBest',best)}
    return meters;
  }
  function finish(restaurantReason){
    const meters=recordScore();
    setState('over');playFx('over');
    if(restaurantReason)$('#hud').hidden=true;

    const options=[];
    if(shop.freeRevives>0)options.push(['辣条复活 · 余 '+shop.freeRevives+' 次','primary',()=>revive('free',restaurantReason)]);
    const affordable=shop.gems>=shop.gemReviveCost;
    options.push(['时间宝石复活 · 需 '+shop.gemReviveCost+' 颗','primary',()=>revive('gem',restaurantReason),{id:'gem-revive',disabled:!affordable}]);
    if(training)options.push(['返回商店','secondary',()=>leaveTutorial(true)]);
    else options.push(['再跑一次',shop.freeRevives||affordable?'secondary':'primary',start,{id:'retry-run'}],['回到标题','secondary',menu]);
    const title=restaurantReason?'你输了':'追逐结束';
    const wallet='<div class="revive-wallet" role="status"><span><i class="exchange-gem" aria-hidden="true"></i>持有时间宝石</span><strong id="revive-wallet-gems">'+shop.gems.toLocaleString('zh-CN')+' 颗</strong></div>';
    const summary=training?'':'<p>本局 <strong>'+meters+' 米</strong> · <strong>'+shop.runPotatoes+' 个紫薯</strong> · 吃完 '+diningCount+' 顿。<br>个人最佳 '+best+' 米。</p>';
    dialog(training?'':restaurantReason||'血量耗尽',title,summary+wallet,options);
  }
  function refreshReviveWallet(){
    if(state!=='over')return;
    const button=$('#gem-revive'),wallet=$('#revive-wallet-gems');
    if(!button||!wallet)return;
    wallet.textContent=shop.gems.toLocaleString('zh-CN')+' 颗';
    button.disabled=shop.gems<shop.gemReviveCost;
    if($('#retry-run'))$('#retry-run').className=button.disabled&&!shop.freeRevives?'primary':'secondary';
  }
  function nextRestaurant(){
    if(training){distanceNextDiner=Infinity;return;}
    distanceNextDiner=track.advanceRestaurant();world.setRestaurant(distanceNextDiner);
  }
  function revive(kind,restaurantReason){
    if(state!=='over')return;
    if(!shop.useRevive(kind)){refreshReviveWallet();return;}
    track.revive();
    if(restaurantReason)nextRestaurant();
    mode='run';actionAge=jumpHeight=hitGlow=stumble=dodge=0;
    if(gapFall)wet.recoverGap();
    lastTap=null;turnPose=null;gapFall=null;invincible=3;prevTime=null;accumulator=0;
    order.clear();setState('run');toast('复活 · 3秒无敌',1.3);
    playFx('revive');syncCourse();trackCamera(true);updateHud();
    doc.activeElement?.blur();
  }
  function applySupply(effect){
    switch(effect){
      case 'energyHalf':energy=Math.min(maxEnergy,energy+maxEnergy/2);break;
      case 'energyFull':energy=maxEnergy;break;
      case 'doubleShield':shield+=2;break;
      case 'shield':shield++;break;
      case 'pilot':pilot+=12;signalPilot('start','代打接管');break;
      case 'skip':skip++;break;
      case 'double':doubleTimer=doubleDuration;break;
    }
  }
  function useSupply(effect,skillReward=false){
    if(!supplies[effect])return;
    applySupply(effect);
    toast((skillReward?'小浣熊送来 · ':'')+supplies[effect],skillReward?1.8:1.35);
    if(effect!=='pilot')playFx(['energyHalf','energyFull','doubleShield'].includes(effect)?'bento':'sip');
  }
  function grow(){
    if(state!=='run'||energy<maxEnergy||giant>0)return;
    energy=0;giant=7;stumble=0;powers.stomp(ground,true);
    toast('巨大化！',.85);playFx('grow');updateHud();
  }
  function act(kind){
    if(state!=='run'||wet.active)return;
    if(kind==='left'||kind==='right'){
      const event=upcoming();
      if(recordTurn(event,kind))return;
      if(recordTartDodge(event,kind))return;
      if(dodge<=0)playFx('dodge');
      dodge=.76;dodgeSign=kind==='left'?-1:1;
      if(event&&event.s-track.distance<=speed*1.65)event.swipe=kind;
      return;
    }
    if(mode!=='run'||(kind!=='jump'&&kind!=='slide'))return;
    mode=kind;actionAge=0;
    playFx(kind);
  }
  function duration(){return mode==='jump'?.94:.95}
  function updateAction(dt){
    if(mode==='run'){jumpHeight=0;return}
    actionAge+=dt;const p=actionAge/duration();
    if(p>=1){mode='run';actionAge=0;jumpHeight=0;return}
    jumpHeight=mode==='jump'?1.24*4*p*(1-p):0;
  }
  function pose(object,s,lateral=0,rise=0){
    const p=world.sample(s);object.position.set(p.x+Math.cos(p.heading)*lateral,p.y+rise,p.z-Math.sin(p.heading)*lateral);
    object.rotation.y=p.heading;return p;
  }
  function allowed(event){return track.isPlayableEvent(event);}
  function syncCourse(){
    world.update(track.distance,track.wetSections);
    const events=track.events.filter(allowed);
    course.update(track.distance,events,clock,track.wetSections,training?.pickups);
    wet.draw(track.distance,track.wetSections,clock);
    mj.update(events,track.distance,clock);
    const live=new Set(events.filter(e=>e.kind==='jump'||e.kind==='slide'));
    for(const [ev,o] of obstacles)if(!live.has(ev)){scene.remove(o);meshPool[ev.kind].push(o);obstacles.delete(ev);}
    for(const ev of live)if(!obstacles.has(ev)){
      const o=meshPool[ev.kind].pop()||actors.makeObstacle(ev.kind);
      pose(o,ev.s);o.visible=true;obstacles.set(ev,o);scene.add(o);
    }
    for(const [ev,o] of obstacles)o.visible=!ev.crushed&&track.distance<ev.s+.85;
  }
  function turnDeadline(ev){return world.turnExit(ev.s)+Math.min(1.8,track.speedAt(ev.s)*.16);}
  function tartSeconds(ev){return (ev.s-track.distance)/track.speedAt(ev.s);}
  function warnTart(ev,seconds){
    if(!ev||ev.passed||seconds>berryLookahead){
      if(!berryWarning.hidden)berryWarning.hidden=true;
      return;
    }
    const side=ev.side<0?'left':'right',eat=String(giant>0&&giant>seconds);
    if(side!==berryWarning.dataset.side||eat!==berryWarning.dataset.eat){
      berryWarning.dataset.side=side;berryWarning.dataset.eat=eat;
      berryWarning.querySelector('b').textContent=side==='left'?'左侧来袭':'右侧来袭';
      berryWarning.querySelector('strong').textContent=eat==='true'?'吃塔回血':side==='left'?'向右滑 →':'← 向左滑';
    }
    if(berryWarning.hidden)berryWarning.hidden=false;
  }
  function tartLean(ev){
    if(!ev?.swipe)return 0;
    const reach=clamp((clock-ev.swipedAt)/.13,0,1);
    const side=ev.swipe==='left'?-1:1;
    const release=ev.passed?1-clamp((clock-ev.passTime)/.34,0,1):1;
    return (ev.fromLean+(side-ev.fromLean)*reach)*release;
  }
  function recordTartDodge(ev,kind){
    if(ev?.kind!=='strawberry'||tartSeconds(ev)>berryLookahead||track.distance>ev.s)return false;
    ev.fromLean=tartLean(ev);ev.swipedAt=clock;ev.swipe=kind;dodge=0;
    playFx('dodge');return true;
  }
  function recordTurn(ev,kind){
    if(ev?.kind!=='turn'||ev.s-track.distance>Math.max(34,speed*2.75))return false;
    ev.swipe=kind;
    return true;
  }
  function upcoming(){
    return track.events.find(e=>!e.passed&&allowed(e)&&
      (e.kind==='turn'?track.distance<=turnDeadline(e):e.s>=track.distance-.55));
  }
  function requiredAction(e){
    if(e.kind==='turn')return course.turnDirection(e);
    if(e.kind==='strawberry')return e.side===-1?'right':'left';
    if(MJ_EVENTS[e.kind])return MJ_EVENTS[e.kind].action;
    if(e.kind==='cliff')return 'jump';
    return e.kind;
  }
  function signalPilot(action,label){
    if(action==='start')playFx('pilot');
    pilotCue.dataset.action=action;
    pilotCue.querySelector('i').textContent={start:'✦',left:'←',right:'→',jump:'↑',slide:'↓'}[action];
    pilotCue.querySelector('b').textContent=label;
    pilotCueTime=action==='start'?1.5:1;
    pilotCue.hidden=false;
    powers.pilotCommand();
  }
  function wetAssist(action){signalPilot(action,action==='left'?'代打左移':'代打右移');}
  function assist(){
    if(!pilot||state!=='run')return;
    const e=upcoming();if(!e||e.assisted)return;
    if(e.kind==='strawberry'&&giant>0&&giant>tartSeconds(e))return;
    if(e.kind==='turn'?track.distance<world.turnStart(e.s):e.s-track.distance>speed*.50)return;
    const action=requiredAction(e);
    if(!action)return;
    e.assisted=true;
    if(action==='jump'||action==='slide')mode='run';
    act(action);
    const label=action==='left'||action==='right'?
      '代打'+(action==='left'?'左':'右')+(e.kind==='turn'?'转':'闪'):
      action==='jump'?'代打跳跃':'代打滑行';
    signalPilot(action,label);
  }
  function roadImpact(ev,action,shielded){
    missedKind=ev.kind;stumble=recoilDuration;
    impactSide=action==='left'?1:action==='right'?-1:(Math.cos(ev.s)>0?1:-1);
    hitGlow=shielded?.3:.72;actors.resetSip();
    powers.collide(ground,actors.runner.rotation.y,shielded);
  }
  function loseHeart(){
    if(training&&!training.equipment&&track.lives===1)return 1;
    return track.miss();
  }
  function hitRoad(ev,action){

    if(invincible>0)return;
    roadImpact(ev,action,shield>0);
    if(shield>0){
      shield--;toast('护盾挡下了撞击',.9);playFx('shield');updateHud();return;
    }
    if(ev.kind!=='wetGap')playFx('hit');
    if(ev.kind==='duck'){
      energy=0;toast('安全帽鸭 · 能量清空',1.1);updateHud();return;
    }
    const previous=track.lives,lives=loseHeart();updateHud();flashHealth(false);
    if(lives===previous)return;
    if(lives===0){recordScore();setState('crash');return;}
    toast(ev.kind==='wetGap'?'滑进缺口 · 血量 −1':ev.kind==='cliff'?'跌落断崖 · 血量 −1':ev.kind==='turn'?'错过转弯 · 血量 −1':'撞到了 · 血量 −1',1.05);
  }
  function checkPass(){
    for(const ev of track.events){
      if(ev.passed||!allowed(ev))continue;
      if(ev.kind==='strawberry'){
        if(track.distance<ev.s)continue;
        const action=requiredAction(ev);
        ev.passed=true;ev.passTime=clock;
        berryWarning.hidden=true;
        if(giant>0){
          ev.eaten=true;tart?.bite(actors.mouthPosition(tartMouth));
          const hurt=track.lives<track.maxLives;
          track.heal();updateHud();playFx('bento');
          toast(hurt?'吃下草莓塔 · 血量 +1':'吃下草莓塔 · 血量已满',1.35);
        }else if(ev.swipe===action)playFx('berryPass',1,ev.side);
        else{ev.splattered=true;hitRoad(ev,action);if(state==='crash')return;}
        continue;
      }
      if(ev.kind==='turn'){
        if(track.distance<world.turnStart(ev.s))continue;
        const action=requiredAction(ev);
        if(ev.swipe!==action&&track.distance<turnDeadline(ev))continue;
        ev.passed=true;
        if(ev.turnHint&&nextHint===ev.turnHint)toast('',0);
        if(ev.swipe===action){
          turnPose={start:track.distance,end:Math.max(world.turnExit(ev.s),track.distance+speed*.32),sign:action==='left'?-1:1};
          playFx('turn');
        }else{
          hitRoad(ev,action);
          if(state==='crash')return;
        }
        continue;
      }
      if(track.distance<ev.s-.55)continue;
      ev.passed=true;
      if(ev.kind==='drink'){
        const potion=ev.potion;
        useSupply(potion);actors.sip(potion,clock);
        continue;
      }
      const action=requiredAction(ev);
      const success=(ev.assisted&&pilot>0)||(action==='jump'?mode==='jump'&&jumpHeight>.36:
        action==='slide'?mode==='slide'&&actionAge<.92:ev.swipe===action);
      if(giant>0){
        ev.crushed=true;powers.stomp(ground,true);
        const model=obstacles.get(ev);if(model)model.visible=false;
        playFx('stomp');
      }
      if(ev.kind==='bento'&&(success||giant>0)){
        playFx('bento');
        const hurt=track.lives<track.maxLives;
        track.heal();toast(hurt?'67 盒饭 · 血量 +1':'接住 67 盒饭 · 血量已满',1);updateHud();continue;
      }
      if(success||giant>0)continue;
      hitRoad(ev,action);if(state==='crash')return;
    }
  }
  function coach(){
    if(wet.active)return;
    const entry=track.wetSections.find(section=>!section.announced&&section.start>=track.distance&&section.start-track.distance<speed*1.8);
    if(entry){entry.announced=true;toast('前方湿滑通道 · 按住滑动',1.4);return;}
    const e=upcoming();if(!e)return;
    if(e.kind==='strawberry'){
      if(!e.coached&&tartSeconds(e)<=berryLookahead){
        e.coached=true;playFx('berryLaunch',1,e.side);
      }
      return;
    }
    if(e.kind==='turn'){
      const distance=track.distance,entry=world.turnStart(e.s);
      const left=course.turnDirection(e)==='left';
      if(distance>=entry&&!e.atBend){
        e.atBend=true;e.turnHint=left?'← 向左滑':'向右滑 →';
        toast(e.turnHint,Math.max(.2,(turnDeadline(e)-distance)/speed));
      }else if(!e.coached&&hintLife<=0&&distance<entry&&entry-distance<=clamp(speed*2.35,18,30)){
        e.coached=true;e.turnHint=left?'← 前方左转':'前方右转 →';
        toast(e.turnHint,Math.min(1.5,(entry-distance)/speed));
      }
      return;
    }
    if(hintLife>0||e.coached)return;
    const warningDistance=speed*1.48;
    if(e.s-track.distance>warningDistance)return;
    e.coached=true;
    const hints={jump:'↑ 跳过褶皱',slide:'↓ 滑过收缩环',cliff:'↑ 跳过断崖'};
    const hint=MJ_EVENTS[e.kind]?.hint||hints[e.kind];
    toast(hint,Math.max(.2,(e.s-track.distance)/speed));
  }
  function serve(){
    joker.request();
    dinerProgress=0;
    setState('dine');order.start(diningCount);
    $('#order-title').focus({preventScroll:true});
    playFx('dinerBell');
  }
  function wrongMeal(){
    if(state!=='dine')return;
    if(invincible>0){order.resetProgress();return;}
    const lives=loseHeart();updateHud();flashHealth(true);
    playFx('wrong');
    if(!lives){recordScore();order.lock();setState('meal-impact');return;}
    order.resetProgress();
  }
  function loseMeal(reason){
    if(state!=='dine'&&state!=='meal-impact')return;
    if(state==='dine')playFx('wrong');
    if(training&&!training.equipment){order.clear();setState('exit');dinerProgress=0;return;}
    mealLossReason=reason;
    recordScore();
    setState('defeat');order.clear();prevTime=null;accumulator=0;
    defeatFilm??=createDinerDefeat(T,diner);
    $('#defeat-description').textContent=reason+'！讲解石和汪警卫扑了过来。';
  }
  function finishMeal(){
    diningCount++;setState('exit');dinerProgress=0;toast('吃完了，放行！',1.2);
    playFx('mealDone');
  }
  function moveChaser(dt){
    const s=track.distance,preview=Math.max(32,speed*4.3);
    wetFraming+=((wet.active?1:0)-wetFraming)*(1-Math.exp(-dt*7));
    const cue=track.events.find(e=>!e.passed&&e.s>=s-.55&&e.s-s<=preview&&allowed(e)&&
      (e.kind==='turn'||e.kind==='poodle'||e.kind==='duck'||e.kind==='strawberry'));
    if(cue){
      const target=requiredAction(cue)==='left'?1:-1;
      if(target!==chaseTarget){
        chaseFrom=chaseSide;chaseTarget=target;chaseMove=0;
      }
    }
    chaseMove=Math.min(1,chaseMove+dt/1.45);
    const ease=chaseMove*chaseMove*(3-2*chaseMove);
    chaseSide=chaseFrom+(chaseTarget-chaseFrom)*ease;
  }
  function trackCamera(immediate=false){
    const s=track.distance,isIntro=state==='intro',intro=isIntro?clamp(age/1.25,0,1):1;
    const berryCue=state==='run'&&track.events.find(e=>e.kind==='strawberry'&&allowed(e)&&
      tartSeconds(e)<=3.4&&tartSeconds(e)>=-1.05);
    const secondsToBerry=berryCue?tartSeconds(berryCue):Infinity;
    warnTart(berryCue,secondsToBerry);
    const berry=secondsToBerry<=2.1&&secondsToBerry>=-.4?berryCue:null;
    const lean=berryCue?.swipe?tartLean(berryCue):Math.sin(Math.PI*(1-dodge/.76))*dodgeSign;
    const progress=1-stumble/recoilDuration;
    const fall=stumble>0?Math.sin(Math.PI*progress):0;
    const recoil=stumble>0?(1-progress)*Math.min(1,progress/.12):0;
    let side=wet.lateral+1.02*lean+impactSide*fall*(missedKind==='turn'?.95:.35);
    let drop=missedKind==='cliff'?1.65*fall:0;
    if(gapFall){
      const t=clamp(gapFall.age/gapFallDuration,0,1);
      const descent=t<.55||!gapFall.recovered?Math.min(1,(t/.55)**2):((1-t)/.45)**2;
      drop=3.2*bodyScale*descent;
      side=gapFall.recovered?wet.lateral:gapFall.from+gapFall.side*.44*descent;
    }
    const p=pose(actors.runner,s,side,jumpHeight+(isIntro?Math.sin(Math.PI*intro)*1.7+(1-intro)*1.6:0)-drop);
    ground.set(actors.runner.position.x,p.y,actors.runner.position.z);
    if(turnPose&&s>=turnPose.end)turnPose=null;
    const bank=turnPose?turnPose.sign*Math.sin(Math.PI*clamp((s-turnPose.start)/(turnPose.end-turnPose.start),0,1)):0;
    actors.runner.rotation.z=-.23*lean-.29*bank+.28*impactSide*fall;
    actors.runner.scale.setScalar(bodyScale);
    const narrow=camera.aspect<.85,chaseBehind=narrow?(2.65+.22*Math.min(3,track.lives)):(3.05+.51*Math.min(3,track.lives));
    // The chaser ducks behind the runner while crossing, then rises at the other edge.
    const crossing=1-chaseSide*chaseSide;
    const clearTart=clamp((3.4-secondsToBerry)/1.05,0,1)*clamp((secondsToBerry+1.05)/.62,0,1);
    pose(actors.cucumber,s-chaseBehind-.25*crossing,chaseSide*((narrow?1.03:1.75)+wetFraming*.65)+.06*Math.sin(clock*2.4),-2.5*crossing-wetFraming*1.45-2.7*clearTart);
    const heel=actors.tick(clock,isIntro?'jump':wet.active?'wet':mode,isIntro?intro:(mode==='run'?0:actionAge/duration()),speed,recoil,impactSide,giant>0);
    if(heel&&state==='run'&&!gapFall&&stumble===0)playFx(heel);
    const camPos=world.sample(s-(isIntro?7.5:narrow?6.85:5.95)-(bodyScale-1)*1.32),far=world.sample(s+4.6),offset=narrow?.12:.50;
    const turn=track.events.find(e=>e.kind==='turn'&&allowed(e)&&e.s>=s-8&&e.s<s+36);
    const turnFraming=turn?clamp((36-(turn.s-s))/16,0,1)*clamp((turn.s-s+8)/8,0,1):0;
    const fov=61-4*turnFraming;
    if(Math.abs(fov-camera.fov)>.015){camera.fov=fov;camera.updateProjectionMatrix();}
    directions.set(camPos.x+offset*Math.cos(p.heading),camPos.y+(isIntro?3.5+(1-intro)*2.2:narrow?3.35:3.05)+.55*(bodyScale-1)-.21*turnFraming,camPos.z-offset*Math.sin(p.heading));
    if(hitGlow>.1&&!reducedMotion.matches)directions.x+=.11*Math.sin(clock*49)*hitGlow;
    camera.position.copy(directions);
    // On tight bends retain the runner in the middle of a portrait viewport.
    const dx=p.x-camPos.x,dz=p.z-camPos.z,len=Math.max(.01,Math.hypot(dx,dz)),blend=narrow?.13:.47;
    look.set((1-blend)*(p.x+dx*4/len)+blend*far.x,far.y+.94+.42*(bodyScale-1),(1-blend)*(p.z+dz*4/len)+blend*far.z);
    const pan=wet.lateral*.48*wetFraming;
    camera.position.x+=pan*Math.cos(p.heading);camera.position.z-=pan*Math.sin(p.heading);
    look.x+=pan*Math.cos(p.heading);look.z-=pan*Math.sin(p.heading);
    camera.lookAt(look);camera.updateMatrixWorld();
    if(narrow){
      projection.copy(actors.cucumber.position);projection.y+=1.15;
      projection.applyMatrix4(camera.matrixWorldInverse);
      const halfWidth=-projection.z*Math.tan(camera.fov*Math.PI/360)*camera.aspect;
      const correction=clamp(chaseSide*(1.04+.30*wetFraming)*halfWidth-projection.x,-2.6,2.6);
      screenRight.setFromMatrixColumn(camera.matrixWorld,0);
      actors.cucumber.position.addScaledVector(screenRight,correction);
    }
    if(berry&&!tart)tart=createStrawberryTart(T,scene);
    if(tart)tart.frame(berry,berry?tartSeconds(berry):0,camera,p,bodyScale,
      berry?.eaten?actors.mouthPosition(tartMouth):null,berry?.eaten?clock-berry.passTime:0,reducedMotion.matches);
  }
  function frameFlight(t){
    const p=t*t*(3-2*t);
    track.advance(Math.max(0,flightOrigin+flightDistance*p-track.distance));
    world.update(track.distance);
    const landing=Math.min(1,(1-t)/.20),takeoff=flightOrigin>0?Math.min(1,t/.14):1;
    const lift=landing*landing*(3-2*landing)*takeoff*takeoff*(3-2*takeoff);
    const airborne=Math.sin(Math.PI*t)**.8;
    const size=lift*(.72+.28*Math.min(1,t/.10));
    const height=(.22+1.22*airborne)*lift;
    const s=track.distance,side=.23*airborne*Math.sin(t*Math.PI*1.5);
    pose(goldenPython.root,s,side,height);
    goldenPython.update(age,size,height,reducedMotion.matches);
    pose(actors.runner,s,side,height+size*.34);
    actors.runner.rotation.z=-.07*airborne*Math.sin(t*Math.PI*3);
    actors.tick(clock,'ride',1-lift,0);
    const narrow=camera.aspect<.85;
    const normalBack=narrow?6.85:5.95,normalSide=narrow?.12:.50,normalY=narrow?3.35:3.05;
    const viewSide=normalSide+lift*(narrow?2.20:3.55);
    const f=world.sample(s-normalBack-lift*1.2);
    camera.position.set(f.x+viewSide*Math.cos(f.heading),f.y+normalY+height*.85,f.z-viewSide*Math.sin(f.heading));
    const aim=world.sample(s+4.5);
    camera.lookAt(aim.x-.47*lift*Math.cos(aim.heading),aim.y+.94+height*.83,aim.z+.47*lift*Math.sin(aim.heading));
    const fov=61+(reducedMotion.matches?0:4*airborne);
    if(Math.abs(fov-camera.fov)>.015){camera.fov=fov;camera.updateProjectionMatrix();}
  }
  function gameStep(dt){
    if(['paused','help','over','menu','shop','loading'].includes(state))return;
    age+=dt;clock+=dt;
    if(state==='flight'){
      const t=Math.min(1,age/flightDuration);
      frameFlight(t);updateHud();
      if(t>=1){
        goldenPython.root.visible=false;actors.cucumber.visible=true;
        setState('run');toast('',0);playFx('goldLand');
        syncCourse();trackCamera(true);
      }
      return;
    }
    if(gapFall&&(state==='run'||state==='crash')){
      gapFall.age+=dt;
      if(state==='run'&&!gapFall.recovered&&gapFall.age>=gapFallDuration*.55){
        wet.recoverGap();
        gapFall.recovered=true;
      }
      if(state==='run'&&gapFall.age>=gapFallDuration)gapFall=null;
    }
    if(state==='crash'){
      stumble=Math.max(0,recoilDuration-age);hitGlow=Math.max(0,.72-age*1.7);
      $('#flash').style.opacity=String(hitGlow*.25);
      trackCamera();powers.tick(dt,clock,actors.runner,0,0,0,ground);
      if(age>=recoilDuration)finish();
      return;
    }
    if(state==='meal-impact'){if(age>=.58)loseMeal('点菜顺序错误');return;}
    if(state==='defeat'){
      if(age>=defeatFilm.impactTime&&age-dt<defeatFilm.impactTime)playFx('stomp');
      if(age>=defeatFilm.cutTime&&age-dt<defeatFilm.cutTime){
        playFx('hit');$('#defeat-description').textContent='餐厅门已经关上，牛奶和香肠从门缝里涌出来。';
      }
      if(age>=defeatFilm.duration)finish(mealLossReason);
      return;
    }
    invincible=Math.max(0,invincible-dt);
    if(hintLife>0){hintLife-=dt;if(hintLife<=0)toast('',0);}
    hitGlow=Math.max(0,hitGlow-dt*1.9);$('#flash').style.opacity=String(hitGlow*.27);
    if(state==='exit'){
      dinerProgress=Math.min(1,age/.95);
      if(age>=1.25){
        nextRestaurant();mode='run';actionAge=0;jumpHeight=0;setState('run');syncCourse();toast('继续狂奔',.8);
      }
      return;
    }
    if(state==='dine')return;
    if(state==='intro'&&age>=1.25){setState('run');toast('',0);}
    if(state==='run'){
      assist();
      const wasGiant=giant>0;
      giant=Math.max(0,giant-dt);pilot=Math.max(0,pilot-dt);
      doubleTimer=Math.max(0,doubleTimer-dt);
      if(wasGiant&&giant===0&&shop.runHasRaccoons){
        useSupply(bonusPool[Math.floor(Math.random()*bonusPool.length)],true);
      }
    }
    if(pilotCueTime>0){
      pilotCueTime=Math.max(0,pilotCueTime-dt);
      if(pilotCueTime===0||pilot===0)pilotCue.hidden=true;
    }
    stumble=Math.max(0,stumble-dt);dodge=Math.max(0,dodge-dt);
    bodyScale+=( (giant>0?2.25:1)-bodyScale)*Math.min(1,dt*9);
    speed=track.speedAt(track.distance);
    track.advance((state==='enter'?5.2:speed*(1-.48*stumble/recoilDuration))*dt);
    const wasWet=wet.active;
    const wetHit=state==='run'&&!gapFall?wet.step(dt,track.distance,track.wetSections,pilot>0,wetAssist):null;
    if(wet.active!==wasWet){
      mode='run';actionAge=jumpHeight=dodge=0;lastTap=null;
      if(wet.active){
        playFx('wetEnter');
        if(gesture){gesture.wet=true;wet.press(gesture.lastX,stageWidth);}
      }else if(gesture){gesture.wet=true;wet.release();}
      updateTerrainControls();
    }
    if(wet.active){
      const radar=$('#wet-radar'),gap=wet.nextGap,hazard=wet.nextHazard;
      const showGap=gap&&gap.start-track.distance<=speed*2.4&&(!hazard||hazard.s>=gap.start);
      const lane=showGap?gap.side:hazard?.lane;
      const instruction=showGap?(gap.side<0?'左侧缺口 · 靠右滑':'右侧缺口 · 靠左滑'):'按住滑动';
      if($('#wet-direction').textContent!==instruction)$('#wet-direction').textContent=instruction;
      const marker=lane==null?'':String(lane);
      if(radar.dataset.lane!==marker||radar.dataset.gap!==String(Boolean(showGap))){
        radar.dataset.lane=marker;
        radar.dataset.gap=String(Boolean(showGap));
        radar.setAttribute('aria-label',showGap?instruction:lane==null?'前方畅通':'前方'+['左侧','中间','右侧'][lane+1]+'有障碍');
      }
    }
    updateAction(dt);syncCourse();moveChaser(dt);trackCamera();
    powers.tick(dt,clock,actors.runner,giant,shield,invincible,ground,pilot);
    if(wetHit){
      if(wetHit.kind==='wetGap'){
        playFx('wetFall');
        gapFall={age:0,side:wetHit.side,from:wetHit.fallLateral,recovered:false};
        gesture=null;lastTap=null;wet.release();hitRoad(wetHit,null);
      }else if(giant>0){wetHit.crushed=true;powers.stomp(ground,true);playFx('stomp');}
      else hitRoad(wetHit,null);
      if(state==='crash')return;
    }
    if((state==='run'||state==='intro')&&!gapFall){
      const found=course.collect(track.distance,jumpHeight,giant>0,wet.lateral,wet.active);
      if(found.potatoes){
        const wasFull=energy===maxEnergy;
        shop.collectPotatoes(found.potatoes,doubleTimer>0);
        energy=Math.min(maxEnergy,energy+found.potatoes);
        playFx(!wasFull&&energy===maxEnergy?'ready':yamNotes[yamNote]);
        yamNote=(yamNote+1)%yamNotes.length;
      }
      if(found.gems){shop.collectGem();toast('获得时间宝石',1.1);playFx('gem');}
    }
    updateHud();
    if(state==='enter'){if(age>=.82)serve();return;}
    if(state==='run'){checkPass();if(state!=='run')return;coach();
      if(training&&track.distance>=training.end){completeCourse();return;}
      if(track.distance>=distanceNextDiner){
        if(giant>0||skip>0){
          const enlarged=giant>0;if(!enlarged)skip--;
          nextRestaurant();
          toast(enlarged?'巨大化 · 踏过餐厅':'直通饮料 · 越过餐厅',1);
        }else{mode='run';jumpHeight=0;setState('enter');toast('六七餐厅',.7);}
      }
    }
  }
  function makeJoker(){
    const descriptor=window.GAME_JOKER,root=new T.Group();
    let preview=null,ready=false,busy=false,retryAt=0,retryTimer=0,failures=0;
    function unpack(value,Type){
      const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(value):Uint8Array.from(atob(value),c=>c.charCodeAt(0));
      return new Type(bytes.buffer);
    }
    function addSculpt(data){
      if(!data?.p||!data.c||!data.i)throw new Error('Missing sculpt data');
      const p=Float32Array.from(unpack(data.p,Int16Array),x=>x/12000);
      const rgb=unpack(data.c,Uint8Array),indices=unpack(data.i,Uint16Array);
      if(!p.length||p.length%3||rgb.length!==p.length||!indices.length||indices.length%3)
        throw new Error('Invalid sculpt data');
      const linear=Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.BufferAttribute(p,3));
      geom.setAttribute('color',new T.BufferAttribute(Float32Array.from(rgb,c=>linear[c]),3));
      geom.setIndex(new T.BufferAttribute(indices,1));geom.computeVertexNormals();
      root.add(new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.86})));
      if(preview){
        root.remove(preview);preview.material.map.dispose();preview.material.dispose();preview=null;
      }
      ready=true;
    }
    function showPreview(){
      if(!descriptor.preview||preview)return;
      const map=new T.TextureLoader().load(descriptor.preview);
      map.encoding=T.sRGBEncoding;
      preview=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}));
      preview.scale.set(1.2,1.85,1);preview.position.y=.9;root.add(preview);
    }
    const atTable=()=>state==='enter'||state==='dine';
    function retryAtTable(){
      if(!retryTimer&&atTable()){
        retryTimer=setTimeout(()=>{retryTimer=0;if(atTable())request();},Math.max(0,retryAt-performance.now()));
      }
    }
    async function load(){
      try{
        let data=descriptor;
        if(descriptor.url){
          const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
          try{
            const response=await fetch(descriptor.url,{signal:controller.signal});
            if(!response.ok)throw new Error('Sculpt unavailable');
            data=await response.json();
          }finally{clearTimeout(timer);}
        }
        // Yield even for the local copy: let the first run frame reach the screen.
        await new Promise(resolve=>window.requestIdleCallback?requestIdleCallback(resolve,{timeout:800}):setTimeout(resolve,32));
        addSculpt(data);
      }catch{
        retryAt=performance.now()+Math.min(20000,1600*2**Math.min(failures++,4));
        retryAtTable();
      }finally{busy=false;}
    }
    function request(){
      if(ready||busy||!descriptor)return;
      if(performance.now()<retryAt){retryAtTable();return;}
      busy=true;showPreview();load();
    }
    return {root,request};
  }
  function lights(space){
    space.add(new T.HemisphereLight(0xffe3c0,0x937580,1.05));
    const key=new T.DirectionalLight(0xffe6d2,1.5);key.position.set(-5,8,4);space.add(key);
    const rim=new T.DirectionalLight(0xffb171,1.25);rim.position.set(3,5,-7);space.add(rim);
  }
  function resize(){
    if(!renderer)return;
    stageWidth=Math.max(1,stage.clientWidth);stageHeight=Math.max(1,stage.clientHeight);
    renderer.setSize(stageWidth,stageHeight,false);
    camera.aspect=stageWidth/stageHeight;camera.updateProjectionMatrix();
    coverCamera.aspect=camera.aspect;coverCamera.updateProjectionMatrix();updateTerrainControls();
  }
  function cover(time){
    const narrow=stageWidth/stageHeight<.8;
    coverActors.tick(time*.23,'jump',.32,8);
    coverActors.runner.scale.setScalar(narrow?1.38:1.50);
    coverActors.runner.rotation.set(-.17,2.66,-.19);coverActors.runner.position.set(.02,-.13+.028*Math.sin(time*.85),.38);
    coverActors.cucumber.position.set(narrow?.51:.69,.26,-1.3);coverActors.cucumber.rotation.set(.10,-.25,-.22);coverActors.cucumber.scale.setScalar(.93);
    coverCamera.fov=narrow?42:35;coverCamera.position.set(.15,1.18,narrow?5.90:5.20);
    coverCamera.lookAt(-.06,1.20,0);coverCamera.updateProjectionMatrix();
    const w=stageWidth,h=stageHeight;coverCamera.setViewOffset(w,h,-w*(narrow?.14:.19),h*(narrow?.19:0),w,h);
    renderer.render(coverScene,coverCamera);
  }
  function loop(now){
    requestAnimationFrame(loop);
    const elapsed=prevTime===null?0:Math.max(0,(now-prevTime)/1000);prevTime=now;
    if(state==='opening')return;
    const dt=Math.min(.14,elapsed);
    if(state==='menu'||state==='help'||state==='settings'){cover(now*.001);return;}
    if(state==='shop'){mj.renderShop(renderer,stageWidth/stageHeight,now*.001);return;}
    if(state==='paused'||state==='over'){return;}
    if(state==='dine'&&!order.tick())return;
    accumulator+=dt;while(accumulator>=fixedStep){gameStep(fixedStep);accumulator-=fixedStep;}
    if(state==='over')return;
    if(state==='defeat'){defeatFilm.render(renderer,age,stageWidth/stageHeight);}
    else if(state==='dine'||state==='exit'||state==='meal-impact'){diner.update(clock,stageWidth/stageHeight,dinerProgress);renderer.render(diner.scene,diner.camera);}
    else renderer.render(scene,camera);
  }
  function bind(){
    window.addEventListener('runner-offline-state',updateOfflineSetting);
    $('#start').onclick=start;$('#help').onclick=showHelp;$('#pause').onclick=pause;
    $('#tutorial-open').onclick=()=>{if(state==='menu'){unlock();requestPractice=true;launchRequestedRun();}};
    $('#tutorial-skip').onclick=()=>leaveTutorial(true);
    $('#shop-try').onclick=equipmentShop;
    $('#settings-open').onclick=showSettings;$('#opening-skip').onclick=finishOpening;
    openingVideo.addEventListener('ended',()=>{if(openingVideo.ended)finishOpening();});
    openingVideo.addEventListener('error',finishOpening);
    $('#sound').onclick=()=>{muted=!muted;write('mj67.muted',muted?'1':'0');openingVideo.muted=muted;soundIcon();if(muted)sounds.stop();else{unlock();playFx('yam1');}syncMusic();};
    doc.querySelectorAll('[data-act]').forEach(b=>{
      b.addEventListener('pointerdown',e=>{
        if(e.pointerType==='touch'||e.pointerType==='pen'){e.preventDefault();act(b.dataset.act);}
      });
      b.onclick=()=>act(b.dataset.act);
    });
    doc.addEventListener('keydown',e=>{
      if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(state==='paused')resume();else if(state==='settings')closeSettings();else if(state==='help'||state==='shop')menu();else pause();return}
      if(state!=='run')return;
      if(e.code==='KeyE'){e.preventDefault();grow();return;}
      const inputs={Space:'jump',ArrowUp:'jump',KeyW:'jump',ArrowDown:'slide',KeyS:'slide',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
      const kind=inputs[e.code];
      if(kind){
        e.preventDefault();
        if(kind==='left'||kind==='right')wet.key(kind==='left'?-1:1,true);
        if(!wet.active)act(kind);
      }
    });
    doc.addEventListener('keyup',e=>{
      if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(e.code))wet.key(e.code==='ArrowLeft'||e.code==='KeyA'?-1:1,false);
    });
    host.addEventListener('pointerdown',e=>{
      if(state!=='run'||gapFall||!e.isPrimary||e.button!==0)return;
      gesture={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,travel:0,wet:wet.active};
      host.setPointerCapture?.(e.pointerId);
      if(wet.active)wet.press(e.clientX,stageWidth);
    });
    host.addEventListener('pointermove',e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      gesture.lastX=e.clientX;gesture.travel=Math.max(gesture.travel,Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y));
      if(wet.active){wet.drag(e.clientX,stageWidth);return;}
      const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
      if(!gesture.wet&&!gesture.turnSent&&Math.abs(dx)>22&&Math.abs(dx)>1.15*Math.abs(dy)){
        const event=upcoming(),dir=dx<0?'left':'right';
        gesture.turnSent=recordTurn(event,dir)||recordTartDodge(event,dir);
        if(gesture.turnSent)lastTap=null;
      }
    });
    host.addEventListener('pointerup',e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      const dy=e.clientY-gesture.y,dx=e.clientX-gesture.x,dragged=gesture.travel,onWater=gesture.wet||wet.active,turnSent=gesture.turnSent;
      gesture=null;wet.release();
      if(state!=='run'||turnSent)return;
      if(onWater&&Math.max(dragged,Math.abs(dx),Math.abs(dy))>12){lastTap=null;return;}
      if(Math.max(Math.abs(dx),Math.abs(dy))>22){
        lastTap=null;act(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'slide'));return;
      }
      const time=performance.now();
      if(lastTap&&time-lastTap.time<=340&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<45){
        lastTap=null;grow();
      }else{lastTap={x:e.clientX,y:e.clientY,time};}
    });
    function cancelDrag(){if(gesture){gesture=null;lastTap=null;wet.release();}}
    host.addEventListener('pointercancel',cancelDrag);host.addEventListener('lostpointercapture',cancelDrag);window.addEventListener('resize',resize);
    if('ResizeObserver' in window)new ResizeObserver(resize).observe(stage);
    doc.addEventListener('visibilitychange',()=>{if(doc.hidden){sounds.stop();pause();}syncMusic();prevTime=null;accumulator=0;});
    window.addEventListener('blur',()=>{if(wet.active||['dine','defeat'].includes(state))pause();});
  }
  try{
    renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
    renderer.outputEncoding=T.sRGBEncoding;renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));renderer.setClearColor(0,0);host.appendChild(renderer.domElement);
    scene=new T.Scene();scene.background=new T.Color(0x241133).convertSRGBToLinear();scene.fog=new T.Fog(new T.Color(0x33204f).convertSRGBToLinear(),24,84);
    camera=new T.PerspectiveCamera(61,1,.09,140);lights(scene);
    world=createRunWorld(T,scene);actors=createRunnerActors(T);scene.add(actors.runner,actors.cucumber);
    course=createCoursePlay(T,scene,world);wet=createWetPassage(T,scene,world);mj=createMJEvents(T,scene,world);powers=createPowerEffects(T,scene);
    shop=createMJShop({onOpen:()=>{if(state==='menu')setState('shop');},onClose:menu,
      onExchange:()=>{unlock();playFx('exchange');},onWalletChange:refreshReviveWallet});
    coverScene=new T.Scene();lights(coverScene);coverCamera=new T.PerspectiveCamera(35,1,.1,40);coverActors=createRunnerActors(T);coverScene.add(coverActors.runner,coverActors.cucumber);
    joker=makeJoker();diner=createDiner(T,joker.root);
    order=createDinerOrder(diner.foodImages,{
      onPick:n=>playFx(['plate','plate2','plate3'][(n-1)%3]),onWrong:wrongMeal,
      onComplete:finishMeal,onTimeout:()=>loseMeal('用餐超时')
    });
    $('#loading').hidden=true;bind();resize();soundIcon();menu();requestAnimationFrame(loop);
    window.dispatchEvent(new Event('runner-ready'));
  }catch(error){
    console.error(error);
    const message=renderer?'跑道未能启动，请重新加载。':'浏览器未能开启 3D 图形。请使用支持 WebGL 的浏览器，并开启图形加速。';
    window.dispatchEvent(new CustomEvent('runner-load-error',{detail:message}));
  }
})();

}catch(error){console.error(error);window.dispatchEvent(new CustomEvent('runner-load-error',{detail:'跑道未能启动，请重新加载。'}));}
})();