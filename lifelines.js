(function(){
var $=function(i){return document.getElementById(i)};
var IN=function(v){return Math.round(v).toLocaleString('en-IN')};
var D={
co2:{t:'CO₂ emissions',pts:[[2000,996],[2005,1217],[2010,1730],[2015,2278],[2023,3015],[2024,3154]],lab:['2000','2005','2010','2015','2023','2024'],f:function(v){return IN(v)+' Mt'},
 n:'India ke CO₂ emissions 2000 se 2024 tak lagbhag 3 guna ho gaye. Ab India duniya ke CO₂ ka ~8% emit karta hai, par per person ~2.2 t hai. Live counter 2024 ke rate (~3,154 Mt/saal, yaani ~100 t/second) par 1 Jan 2026 se chalta hai, to ye estimate hai.',
 s:'<a href="https://worldometers.info/co2-emissions/india-co2-emissions" target="_blank" rel="noopener">Worldometers (IEA/EDGAR data)</a>, <a href="https://ourworldindata.org/co2/country/india" target="_blank" rel="noopener">Our World in Data</a>. Fossil CO₂, Mt = million tonnes.'},
women:{t:'Mahilaayein workforce mein',pts:[[2017,23.3],[2018,24.5],[2019,30.0],[2020,32.5],[2021,32.8],[2022,37.0],[2023,41.7]],lab:['2017-18','2018-19','2019-20','2020-21','2021-22','2022-23','2023-24'],f:function(v){return v+'%'},
 n:'15+ saal ki mahilaayon ka labour force participation 23.3% se 41.7% hua. Dhyan rakho: badhat zyada tar rural, self-employment aur unpaid family work mein hui hai, to ye hamesha achhi naukri nahi dikhata.',
 s:'<a href="https://dge.gov.in/dge/sites/default/files/2025-05/3896_e.pdf" target="_blank" rel="noopener">PLFS (MoSPI), Ministry of Labour & Employment</a>. Usual status, age 15+.'},
water:{t:'Paani per person',pts:[[1951,5177],[1991,2209],[2001,1816],[2011,1545],[2021,1486],[2031,1367,1]],lab:['1951','1991','2001','2011','2021','2031 (proj.)'],th:[1700,'water stressed < 1,700'],f:function(v){return IN(v)+' m³'},
 n:'Ye per person saalana paani ki availability hai (kul paani ÷ population), nadi ya groundwater ka "level" nahi. 1,700 m³ se kam ho to water-stressed maana jaata hai. 2021 ka number CWC ka assessment hai aur 2031 ek projection.',
 s:'<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=1707522" target="_blank" rel="noopener">CWC via Ministry of Jal Shakti</a>, <a href="https://eparlib.nic.in/bitstream/123456789/778932/1/AU379.pdf" target="_blank" rel="noopener">Lok Sabha answer (1951, 2001, 2011)</a>, <a href="https://eparlib.nic.in/bitstream/123456789/585372/1/89513.pdf" target="_blank" rel="noopener">1991 figure</a>.'},
power:{t:'Non-fossil bijli capacity',pts:[[2014.25,32.5],[2024.99,47.1],[2025.5,50.08],[2025.99,51.93],[2026.58,54]],lab:['Mar 2014','','','','Jul 2026'],f:function(v){return v+'%'},
 n:'Installed capacity mein non-fossil (solar, wind, hydro, nuclear) ka hissa. Dhyan rakho: ye capacity hai, asli bijli generation nahi. Renewable ka generation share 17.2% (2014-15) se ~22.2% (2024-25) hi hua.',
 s:'<a href="https://rsdebate.nic.in/bitstream/123456789/758920/1/PQ_267_11022025_U938_p453_p455.pdf" target="_blank" rel="noopener">Rajya Sabha answer (2014, Dec 2024)</a>, <a href="https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2144627" target="_blank" rel="noopener">MNRE (Jun 2025)</a>, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2223720" target="_blank" rel="noopener">Ministry of Power (Dec 2025)</a>, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2296782" target="_blank" rel="noopener">PIB (Jul 2026)</a>.'}
};
function chart(d){var W=600,H=300,L=56,R=26,T=36,B=42,P=d.pts,xs=P.map(function(p){return p[0]}),x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y1=Math.max.apply(0,P.map(function(p){return p[1]}))*1.15,
sx=function(x){return L+(x-x0)/(x1-x0)*(W-L-R)},sy=function(y){return H-B-y/y1*(H-B-T)},
act=P.filter(function(p){return !p[2]}),pr=P.filter(function(p){return p[2]}),
pa=function(a){return a.map(function(p,i){return(i?'L':'M')+sx(p[0]).toFixed(1)+' '+sy(p[1]).toFixed(1)}).join('')};
var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+d.t+' graph">',i;
for(i=0;i<=4;i++){var v=y1*i/4;s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+sy(v)+'" y2="'+sy(v)+'" stroke="rgba(255,255,255,.12)"/><text class="ax" x="'+(L-8)+'" y="'+(sy(v)+4)+'" text-anchor="end">'+IN(v)+'</text>'}
if(d.th)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+sy(d.th[0])+'" y2="'+sy(d.th[0])+'" stroke="#ff6a1a" stroke-dasharray="5 5"/><text class="ax" x="'+(W-R)+'" y="'+(sy(d.th[0])-6)+'" text-anchor="end" style="fill:#ff8a4a">'+d.th[1]+'</text>';
P.forEach(function(p,i){if(d.lab[i])s+='<text class="ax" x="'+sx(p[0])+'" y="'+(H-14)+'" text-anchor="'+(i==0?'start':i==P.length-1?'end':'middle')+'">'+d.lab[i]+'</text>'});
s+='<path id="cl" d="'+pa(act)+'" pathLength="1" fill="none" stroke="#5dff8f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s ease"/>';
if(pr.length)s+='<path class="pj" d="'+pa([act[act.length-1]].concat(pr))+'" fill="none" stroke="#5dff8f" stroke-width="2.5" stroke-dasharray="6 6" style="opacity:0;transition:opacity .6s 1.4s"/>';
P.forEach(function(p){s+='<circle cx="'+sx(p[0])+'" cy="'+sy(p[1])+'" r="4" fill="#000" stroke="#5dff8f" stroke-width="2"/>'});
var a=act[0],b=act[act.length-1];
s+='<text class="vl" x="'+sx(a[0])+'" y="'+(sy(a[1])-12)+'" text-anchor="start">Pehle: '+d.f(a[1])+'</text><text class="vl" x="'+sx(b[0])+'" y="'+(sy(b[1])-12)+'" text-anchor="end">Abhi: '+d.f(b[1])+'</text></svg>';
return {s:s,a:a,b:b};}
var dlg=$('dlg');
[].forEach.call(document.querySelectorAll('.lf'),function(btn){btn.onclick=function(){var d=D[btn.dataset.k],c=chart(d);
$('dt').textContent=d.t;$('dm').textContent='Pehle '+d.f(c.a[1])+'  →  Abhi '+d.f(c.b[1]);$('dc').innerHTML=c.s;$('dn').textContent=d.n;$('ds').innerHTML='Source: '+d.s;
dlg.showModal();requestAnimationFrame(function(){requestAnimationFrame(function(){var l=$('cl');if(l)l.style.strokeDashoffset=0;var j=dlg.querySelector('.pj');if(j)j.style.opacity=1})})}});
$('dx').onclick=function(){dlg.close()};dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
var S=new Date(2026,0,1).getTime();function lv(){$('live').textContent=IN((Date.now()-S)/1000*100)}lv();setInterval(lv,250);
})();
