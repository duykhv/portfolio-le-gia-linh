(function(){
var $=function(s,g){return Array.prototype.slice.call((g||document).querySelectorAll(s))},tinh=matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate,em='cubic-bezier(.2,.8,.3,1)',nay='cubic-bezier(.3,1.5,.5,1)',T=tinh||scrollY>40||location.hash?0:1400;
if(!tinh){
  // mo trang: khan ren no ra, ten duoc viet dan tu trai sang phai, no tha xuong
  document.querySelector('.hero .khan>img').animate([{transform:'scale(.72)',opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:T,easing:em,fill:'backwards'});
  document.querySelector('h1').animate([{clipPath:'inset(-30% 100% -40% -10%)'},{clipPath:'inset(-30% -10% -40% -10%)'}],{duration:1700,delay:T+300,easing:'cubic-bezier(.5,.1,.4,1)',fill:'backwards'});
  $('.hero .nganh,.hero .luon,.hero .mon,.hero .nut').forEach(function(x,i){x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:700,delay:T+1000+i*110,easing:em,fill:'backwards'})});
  document.querySelector('#no').animate([{transform:'translateY(-90px) rotate(-14deg)',opacity:0},{transform:'none',opacity:1}],{duration:900,delay:T+450,easing:nay,fill:'backwards'});
  // hinh khac net tu ve khi cuon toi
  function ve(g,lau){$('path,circle,ellipse',g).forEach(function(p,i){p.setAttribute('pathLength',1);p.animate([{strokeDasharray:'1 1',strokeDashoffset:1,fillOpacity:0},{strokeDasharray:'1 1',strokeDashoffset:0,fillOpacity:0,offset:.75},{strokeDasharray:'1 1',strokeDashoffset:0,fillOpacity:1}],{duration:lau,delay:i*45,easing:'ease-in-out',fill:'backwards'}).onfinish=function(){p.removeAttribute('pathLength')}})}
  var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;var x=e.target;io.unobserve(x);x.classList.remove('an');
    if(x.classList.contains('canh'))ve(x,1500);
    else{if(x.matches('.luoi li,.cameo'))ve(x.querySelector('.ic'),1100);
    x.animate([{opacity:0,transform:x.matches('.luoi li,.cameo')?'scale(.8) rotate(-5deg)':'translateY(28px)'},{opacity:1,transform:'none'}],{duration:750,delay:n++*90,easing:em,fill:'backwards'})}})},{rootMargin:'0px 0px -6% 0px'});
  $('.canh').forEach(function(x){io.observe(x)});
  $('.luoi li,.cameo,.ren,.sanpham figure,.mau li,.nam li').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('an');io.observe(x)}});
  // canh hoa va no chi dong day khi dang thay tren man hinh
  var iot=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('thay',e.isIntersecting)})});
  $('.hero,.no').forEach(function(x){iot.observe(x)});
}
// bam vao no: hai canh no vay va tha canh hoa
$('.nutno,.ket footer .no,.chan .no').forEach(function(b){b.addEventListener('click',function(){if(tinh)return;var r=b.getBoundingClientRect(),q=b.querySelector('.tr')?b:b.parentNode;
  [['.tr',-1],['.ph',1]].forEach(function(z){q.querySelector(z[0]).animate([{transform:'none'},{transform:'rotate('+z[1]*-16+'deg) scale(1.08)'},{transform:'rotate('+z[1]*9+'deg)'},{transform:'none'}],{duration:620,easing:'ease-in-out'})});
  if($('.bay').length>36)return;
  for(var i=0;i<12;i++){var h=document.querySelector('.roi').cloneNode(true);h.setAttribute('class','bay');h.removeAttribute('style');document.body.appendChild(h);
    var x=r.left+r.width/2-10,y=r.top+r.height*.4,g=(i-5.5)*.3,d=80+Math.random()*110,a='translate('+x+'px,'+y+'px)';
    h.animate([{transform:a+' scale(.3)',opacity:1},{transform:'translate('+(x+Math.sin(g)*d)+'px,'+(y-Math.cos(g)*d*.7)+'px) rotate('+g*90+'deg) scale(1.15)',opacity:1,offset:.4,easing:'ease-in'},{transform:'translate('+(x+Math.sin(g)*d*1.6)+'px,'+(y+170)+'px) rotate('+g*260+'deg) scale(.8)',opacity:0}],{duration:1500+Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=(function(h){return function(){h.remove()}})(h)}
})});
// ---- lop hieu ung them ----
if(!tinh){
  var chuot=matchMedia('(hover:hover) and (pointer:fine)').matches,canh1=document.querySelector('.roi').innerHTML,
  TIM='<path d="M12 21C3 14 1 9 4 5C7 2 11 4 12 7C13 4 17 2 20 5C23 9 21 14 12 21Z"/>',
  noNho=document.querySelector('#no svg').outerHTML;
  function hat(kieu,x,y,s){var h=document.createElement('i');h.className='hat';h.innerHTML=kieu===2?noNho:'<svg viewBox="0 0 24 24" aria-hidden="true">'+(kieu?TIM:canh1)+'</svg>';h.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px';document.body.appendChild(h);return h}
  // vet canh hoa, tim, no nho theo chuot
  var px=0,py=0,dem=0;
  if(chuot)addEventListener('pointermove',function(e){if(Math.hypot(e.clientX-px,e.clientY-py)<64||$('.hat').length>16)return;px=e.clientX;py=e.clientY;dem++;
    var h=hat(dem%5===0?2:dem%2,px-8,py+8,dem%5===0?30:16+dem%3*4),x=Math.random()*50-25;
    h.animate([{transform:'scale(.2)',opacity:0},{transform:'translate('+x*.3+'px,8px) rotate('+x+'deg)',opacity:.95,offset:.25},{transform:'translate('+x+'px,74px) rotate('+x*5+'deg) scale(.6)',opacity:0}],{duration:1150,easing:'ease-out'}).onfinish=function(){h.remove()}},{passive:true});
  // bam bat ky dau: chum tim nho
  addEventListener('click',function(e){if(!e.clientX||e.target.closest('dialog,.nutno,.no')||$('.hat').length>24)return;for(var i=0;i<7;i++)(function(i){var h=hat(i%2,e.clientX-8,e.clientY-8,15),g=i/7*6.283;h.animate([{transform:'scale(.2)',opacity:1},{transform:'translate('+Math.cos(g)*52+'px,'+Math.sin(g)*52+'px) rotate('+g*40+'deg)',opacity:1,offset:.55},{transform:'translate('+Math.cos(g)*62+'px,'+(Math.sin(g)*62+26)+'px) scale(.3)',opacity:0}],{duration:800,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=function(){h.remove()}})(i)});
  // buom bay quanh khan ren
  var C='<path d="M1 0C6-22 26-26 27-12C28-2 14 3 1 2Z"/><path d="M1 2C14 3 20 10 15 17C10 23 2 14 1 2Z"/><path d="M5-3C10-13 19-17 22-11M5 5C10 7 13 11 11 14" fill="none" stroke-width="1"/>';
  function buom(cha,ten){var b=document.createElement('span');b.className='buom '+ten;b.setAttribute('aria-hidden','true');b.innerHTML='<svg viewBox="-30 -27 60 50"><g class="cp">'+C+'</g><g transform="scale(-1 1)"><g class="cp">'+C+'</g></g><path d="M0-6V12M0-6L-5-14M0-6L5-14" fill="none"/></svg>';cha.appendChild(b);iot.observe(b)}
  var hero=document.querySelector('.hero');buom(hero,'b1');buom(hero,'b2');buom(document.querySelector('.ds'),'b3');buom(document.querySelector('.ket'),'b4');
  // anh lap lanh tren khan ren o bia
  [[9,30],[21,10],[79,9],[92,36],[84,84],[15,80],[50,97]].forEach(function(p,i){var s=document.createElement('span');s.className='lap';s.style.cssText='left:'+p[0]+'%;top:'+p[1]+'%;animation-delay:'+(i*.7).toFixed(1)+'s';document.querySelector('.hero .khan').appendChild(s)});
  $('.canh').forEach(function(x){iot.observe(x)});
  if(chuot){
    // cac lop o bia troi nhe theo chuot, tu dung khi da toi noi
    var lop=[[$('.hero .canh'),-22],[[document.querySelector('.hero .khan')],9]],mx=0,my=0,cx=0,cy=0,chay=0;
    function troi(){cx+=(mx-cx)*.08;cy+=(my-cy)*.08;lop.forEach(function(l){l[0].forEach(function(n){n.style.translate=(cx*l[1]).toFixed(2)+'px '+(cy*l[1]*.7).toFixed(2)+'px'})});chay=Math.abs(mx-cx)+Math.abs(my-cy)>.004?requestAnimationFrame(troi):0}
    hero.addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!chay)chay=requestAnimationFrame(troi)},{passive:true});
    // khan bai tap nghieng 3D
    $('.the').forEach(function(t){t.addEventListener('pointermove',function(e){var r=t.parentNode.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(900px) rotateY('+(x*20).toFixed(1)+'deg) rotateX('+(-y*16).toFixed(1)+'deg)'},{passive:true});t.addEventListener('pointerleave',function(){t.style.transform=''})});
  }
  // khung anh treo tren no: dung dua khi hien ra va khi re chuot
  var chan=document.querySelector('.chan'),dua=0;function lac(){if(dua)return;dua=1;chan.animate([0,6,-5,3.5,-2,1,0].map(function(g){return{transform:'rotate('+g+'deg)',easing:'ease-in-out'}}),{duration:2600}).onfinish=function(){dua=0}}
  chan.addEventListener('pointerenter',lac);new IntersectionObserver(function(e,o){if(e[0].isIntersecting){lac();o.disconnect()}},{threshold:.5}).observe(chan);
  // chu viet tay hien dan, dai tieu de bai mo ra nhu keo rem, anh san pham no thanh hinh bau duc
  var iov=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var x=e.target;iov.unobserve(x);x.classList.remove('an');
    if(x.matches('header'))x.animate([{clipPath:'inset(-20px 50%)'},{clipPath:'inset(-20px -20px)'}],{duration:1000,easing:'cubic-bezier(.6,0,.2,1)',fill:'backwards'});
    else if(x.matches('.anh'))x.animate([{clipPath:'ellipse(0% 0%)'},{clipPath:'ellipse(110% 110%)'}],{duration:1100,easing:'cubic-bezier(.4,0,.3,1)',fill:'backwards'});
    else x.animate([{clipPath:'inset(-30% 100% -40% -10%)'},{clipPath:'inset(-30% -10% -40% -10%)'}],{duration:1200,delay:150,easing:'cubic-bezier(.5,.1,.4,1)',fill:'backwards'})})},{rootMargin:'0px 0px -8% 0px'});
  $('h2,.nhan,h4,.camon,.bai>header,.sanpham .anh').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('an');iov.observe(x)}});
  // cuon luot qua nhanh thi phan da troi len tren van phai hien
  var hen;addEventListener('scroll',function(){clearTimeout(hen);hen=setTimeout(function(){$('.an').forEach(function(x){if(x.getBoundingClientRect().bottom<0)x.classList.remove('an')})},200)},{passive:true});
  // no nho chay theo vach tien do
  var nt=document.createElement('i');nt.className='noti';nt.setAttribute('aria-hidden','true');nt.innerHTML=noNho;document.querySelector('.thanh').appendChild(nt);
  // loi cam on: no tu tha canh hoa mot lan
  new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){document.querySelector('.ket footer .no').dispatchEvent(new Event('click'))},700)}},{threshold:.6}).observe(document.querySelector('.ket footer'));
  // mo bao cao: hop thoai no ra tu giua
  var hop=document.getElementById('xem');new MutationObserver(function(){if(hop.open)hop.animate([{clipPath:'ellipse(12% 6%)',transform:'scale(.9)'},{clipPath:'ellipse(80% 80%)',transform:'none'}],{duration:600,easing:em})}).observe(hop,{attributes:true,attributeFilter:['open']});
  // man mo dau: thao no, keo rem ren
  if(T){var m=document.createElement('div');m.className='rem';m.setAttribute('aria-hidden','true');m.innerHTML='<b class="soc"></b><b class="soc"></b>'+noNho;document.body.appendChild(m);var R=m.children,xong=function(){m.remove()};
    R[2].animate([{transform:'scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:nay,fill:'backwards'});
    [['.tr',-1],['.ph',1]].forEach(function(z){R[2].querySelector(z[0]).animate([{transform:'none',opacity:1},{transform:'scale(1.12)',opacity:1,offset:.35},{transform:'translateX('+z[1]*26+'px) scale(.1)',opacity:0}],{duration:520,delay:620,easing:'ease-in',fill:'forwards'})});
    R[2].animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(90px) rotate(8deg)'}],{duration:420,delay:1080,easing:'ease-in',fill:'forwards'});
    R[0].animate([{transform:'none'},{transform:'translateX(-108%)'}],{duration:1000,delay:1150,easing:'cubic-bezier(.7,0,.25,1)',fill:'forwards'});R[1].animate([{transform:'none'},{transform:'translateX(108%)'}],{duration:1000,delay:1150,easing:'cubic-bezier(.7,0,.25,1)',fill:'forwards'}).onfinish=xong;
    m.addEventListener('click',xong);addEventListener('wheel',xong,{once:true,passive:true});addEventListener('keydown',xong,{once:true});setTimeout(xong,3000)}
}
var tien=document.querySelector('.tien'),nav=$('.thanh nav>a'),so=$('.so a'),bai=$('.bai'),cho=0,nghi;
function dau(){cho=0;var H=document.documentElement.scrollHeight-innerHeight,y=innerHeight*.35,i=-1,j=-1;tien.parentNode.style.setProperty('--p',H>0?Math.min(1,scrollY/H).toFixed(4):0);
  bai.forEach(function(b,k){if(b.getBoundingClientRect().top<=y)i=k});nav.forEach(function(a,k){if(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top<=y)j=k});
  nav.forEach(function(a,k){a.classList.toggle('dang',k===j)});if(j===2)i=-1;so.forEach(function(a,k){a.classList.toggle('dang',k===i);if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(dau);tien.classList.add('chay');clearTimeout(nghi);nghi=setTimeout(function(){tien.classList.remove('chay')},180)},{passive:true});addEventListener('resize',dau);dau();
var d=document.getElementById('xem'),k=d.querySelector('.khung'),ten=document.getElementById('xem-ten');
function mo(n,ds,mot){ten.textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var im=new Image();im.alt=mot?n:n+', trang '+(i+1);if(!mot){im.width=1100;im.height=1556;im.loading=i>1?'lazy':'eager'}im.src=s;k.appendChild(im)});document.documentElement.style.overflow='hidden';d.showModal();k.scrollTop=0}
$('[data-bao]').forEach(function(b){b.addEventListener('click',function(){var i=b.dataset.bao,ds=[];for(var p=1;p<=+b.dataset.trang;p++)ds.push('assets/trang/b'+i+'-'+p+'.webp');mo('Báo cáo Bài '+i,ds,false)})});
$('[data-anh]').forEach(function(b){b.addEventListener('click',function(){mo(b.querySelector('img').alt,[b.dataset.anh],true)})});
document.getElementById('dong').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('close',function(){if(d.open)return;document.documentElement.style.overflow='';k.textContent=''});
})();
