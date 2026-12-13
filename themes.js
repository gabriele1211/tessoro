/* TessOro seasonal themes — independent of card storage. */
(()=>{
'use strict';
const key='tessoro.theme.v1', choices=['auto','classic','christmas','newyear','valentine','easter','halloween','spring','summer','autumn','winter'];
const labels={classic:'Classico',christmas:'Natale',newyear:'Capodanno',valentine:'San Valentino',easter:'Pasqua',halloween:'Halloween',spring:'Primavera',summer:'Estate',autumn:'Autunno',winter:'Inverno'};
const decor=document.querySelector('.christmas-decor'), select=document.getElementById('seasonalTheme'), status=document.getElementById('seasonalStatus');
if(!decor||!select||!status)return;
const christmas=decor.innerHTML;
const header=decor.parentElement, guide=document.getElementById('openGuide'), settings=document.getElementById('settings');
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1)}
function calendar(now){const y=now.getFullYear(),m=now.getMonth()+1,d=now.getDate(),day=Date.UTC(y,m-1,d),delta=(day-easter(y))/86400000;if(m===12&&d<=26)return 'christmas';if((m===12&&d>=27)||(m===1&&d<=6))return 'newyear';if(m===2&&d>=7&&d<=14)return 'valentine';if(delta>=-10&&delta<=1)return 'easter';if(m===10&&d>=25)return 'halloween';const md=m*100+d;return md>=321&&md<=620?'spring':md>=621&&md<=922?'summer':md>=923&&md<=1220?'autumn':'winter'}
const motifs={newyear:['✦','✨','🎆','🎇'],valentine:['♡','♥','💗','💕'],easter:['🌷','🌸','🐣','🐰'],halloween:['✦','🦇','🎃','🍂'],spring:['🌸','🌷','❀','🌼'],summer:['☀','🦋','✧','☀'],autumn:['🍂','🍁','🍃','🍂'],winter:['❄','❅','❆','❄']};
const backdrop=document.createElement('div');backdrop.className='seasonal-backdrop';backdrop.hidden=true;backdrop.setAttribute('aria-hidden','true');document.querySelector('main').prepend(backdrop);
function backgroundTheme(theme){backdrop.replaceChildren();backdrop.dataset.theme=theme;backdrop.hidden=theme==='classic';if(theme==='classic')return;const symbols=theme==='christmas'?['❄','❅','❆']:motifs[theme];for(let i=0;i<26;i++){const flake=document.createElement('span');flake.textContent=symbols[i%symbols.length];flake.style.cssText='--x:'+((i*37+3)%100)+'%;--s:'+(10+i%10)+'px;--t:'+(12+i%9)+'s;--d:-'+(i*2.7%19).toFixed(1)+'s;--drift:'+((i%5-2)*12)+'px;--y:'+((i*23)%95)+'%';backdrop.append(flake)}}
let preference='auto',active='';
try{const saved=localStorage.getItem(key);if(choices.includes(saved))preference=saved}catch{}
function apply(){const theme=preference==='auto'?calendar(new Date()):preference;select.value=preference;status.textContent='Tema attivo: '+labels[theme];if(active===theme)return;active=theme;backgroundTheme(theme);decor.dataset.theme=theme;decor.hidden=theme==='classic';if(theme==='classic'){decor.replaceChildren();return}if(theme==='christmas'){decor.innerHTML=christmas;return}const symbols=motifs[theme];decor.replaceChildren();for(let i=0;i<18;i++){const span=document.createElement('span');span.className='snowflake seasonal-particle';span.textContent=symbols[i%symbols.length];span.style.cssText='--x:'+((i*37+3)%100)+'%;--s:'+(9+i%9)+'px;--t:'+(6+i%5)+'s;--d:-'+(i*1.7%9).toFixed(1)+'s;--y:'+((i*23)%85)+'%';decor.append(span)}if(['spring','summer','autumn','winter'].includes(theme))return;const emblem=document.createElement('span');emblem.className='seasonal-emblem';emblem.textContent=symbols[2];decor.append(emblem)}
select.addEventListener('change',()=>{if(!choices.includes(select.value))return;preference=select.value;try{localStorage.setItem(key,preference)}catch{}apply()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)apply()});window.addEventListener('pageshow',apply);setInterval(()=>{if(!document.hidden)apply()},60000);apply();
})();
