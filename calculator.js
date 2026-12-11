(function(){
var DEAD=new Date('2029-07-22T00:00:00Z');
function pad(n){return String(n).padStart(2,'0')}
function tick(){var s=Math.max(0,Math.floor((DEAD-new Date())/1000));
var y=Math.floor(s/31536000);s-=y*31536000;var d=Math.floor(s/86400);s-=d*86400;var h=Math.floor(s/3600);s-=h*3600;var m=Math.floor(s/60);s-=m*60;
cy.textContent=y;cd.textContent=d;ch.textContent=pad(h);cm.textContent=pad(m);cs.textContent=pad(s);}
var cy=document.getElementById('cy'),cd=document.getElementById('cd'),ch=document.getElementById('ch'),cm=document.getElementById('cm'),cs=document.getElementById('cs');
tick();setInterval(tick,1000);

var $=function(i){return document.getElementById(i)};
var MODES=[['Walk/Cycle 🚲',0],['Metro/Train 🚇',.02],['Bus 🚌',.035],['Auto 🛺',.08],['Bike 🏍️',.07],['Car 🚗',.17]];
var DIETS=[['Veg 🥗',.75],['Vegan 🌱',.55],['Eggetarian 🍳',.95],['Non-veg 🍗',1.3],['Beef/mutton heavy 🥩',1.9]];
var mode=2,diet=0;
function chips(id,arr,get,set){var box=$(id);arr.forEach(function(a,i){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.setAttribute('aria-pressed',i===get());b.onclick=function(){set(i);[].forEach.call(box.children,function(c,j){c.setAttribute('aria-pressed',j===i)})};box.appendChild(b)})}
chips('mode',MODES,function(){return mode},function(i){mode=i});
chips('diet',DIETS,function(){return diet},function(i){diet=i});
[].forEach.call(document.querySelectorAll('input[type=range]'),function(r){var o=r.nextElementSibling;r.oninput=function(){o.textContent=r.value}});
function v(i){return +$(i).value}

function calc(){
 var travel=v('km')*312*MODES[mode][1]/1000;
 var home=(v('ac')*1.5*200+v('kwh')*12)*0.8/1000+v('lpg')*43/1000;
 var food=DIETS[diet][1]+v('del')*52*0.5/1000;
 var stuff=(v('cl')*12*12+v('pk')*12*0.8)/1000;
 var fly=v('dom')*0.35+v('intl')*1.5;
 var shared=0.6;
 return [['Travel',travel,'🚦'],['Ghar',home,'🏠'],['Khaana',food,'🍛'],['Shopping',stuff,'🛍️'],['Flights',fly,'✈️'],['Shared',shared,'🏗️']];
}
var TIPS={Travel:'Metro, bus ya carpool ek hafte try karo. Car se bus pe jaana per-km emissions ~80% kam karta hai.',Ghar:'AC ko 24–26°C pe rakho aur 5-star inverter lo. Rooftop solar ya green tariff bhi option hai.',Khaana:'Haftey mein 2–3 din veg jao aur delivery ki jagah ghar ka khaana. Plastic packaging bhi bachegi.',Shopping:'Thrift, rent ya repair karo. Fast fashion ek item ke peeche ~12 kg CO₂ chhodta hai.',Flights:'Short routes ke liye train lo (Vande Bharat ✌️). Ek international trip bahut bhaari padti hai.'};
function tierOf(t){return t<1.5?['Eco Icon 🌿','Tum already planet ke bestie ho.']:t<2.5?['Low-key green 🍃','India average ke aaspaas, solid.']:t<4?['Mid, respectfully 😬','Thoda aur try karo.']:t<7?['Cooked 🔥','Bills aur planet dono garam.']:['Absolutely torched ☄️','Code red, but fixable.']}
var NAMES={};
$('go').onclick=function(){
 var d=calc(),tot=d.reduce(function(a,x){return a+x[1]},0),max=Math.max.apply(null,d.map(function(x){return x[1]}));
 var tr=tierOf(tot);$('res').style.display='block';
 $('tier').textContent=tr[0]+' '+'';$('tier').innerHTML=tr[0]+'<div style="font:400 16px DM Sans;color:var(--mut);margin-top:6px">'+tr[1]+'</div>';
 $('trees').textContent=Math.round(tot*1000/21).toLocaleString('en-IN');
 var n=0,t0=performance.now();(function a(t){var p=Math.min(1,(t-t0)/1200);$('tot').textContent=(tot*(1-Math.pow(1-p,3))).toFixed(1);if(p<1)requestAnimationFrame(a);else $('tot').textContent=tot.toFixed(1)})(t0);
 var bars=$('bars');bars.innerHTML='';
 d.forEach(function(x){var r=document.createElement('div');r.className='bar';r.innerHTML='<span>'+x[2]+' '+x[0]+'</span><div><i></i></div><b>'+x[1].toFixed(2)+'t</b>';bars.appendChild(r);setTimeout(function(){r.querySelector('i').style.width=(x[1]/max*100)+'%'},60)});
 var big=d.filter(function(x){return TIPS[x[0]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,2);
 $('tips').innerHTML=big.map(function(x){return '<p><b>'+x[2]+' '+x[0]+' sabse bada hissa:</b> '+TIPS[x[0]]+'</p>'}).join('');
 $('stier').textContent=tr[0];$('stot').textContent=tot.toFixed(1);
 $('syrs').textContent=Math.max(0,((DEAD-new Date())/31536000000)).toFixed(1);
 $('stop').innerHTML=big.map(function(x){return '<span class="pill">'+x[2]+' '+x[0]+' '+x[1].toFixed(1)+'t</span>'}).join('');
 window.__cap='Mera carbon footprint '+tot.toFixed(1)+' tonnes/saal hai ('+tr[0]+'). India avg 2.2t. Tumhara kitna? 🌍🔥 #ClimateClock #IndiaClimate';
 $('res').scrollIntoView({behavior:'smooth'});
};
$('share').onclick=function(){var c=window.__cap||'';
 if(navigator.share){navigator.share({text:c}).catch(function(){})}
 else if(navigator.clipboard){navigator.clipboard.writeText(c).then(function(){$('msg').textContent='Caption copy ho gaya. Story screenshot ke saath post karo!'},function(){$('msg').textContent=c})}
 else{$('msg').textContent=c}};
$('again').onclick=function(){$('calc').scrollIntoView({behavior:'smooth'})};
})();
