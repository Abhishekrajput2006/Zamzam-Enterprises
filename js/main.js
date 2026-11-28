(function(){
var WA='919939758275',$=function(s){return document.querySelector(s)};
var nav=$('#nav'),bg=$('#burger');
bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.querySelectorAll('a').forEach(function(a){a.onclick=function(){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
var f=$('#book');
function goBook(v,p,d){if(!f)return;if(v)f.vehicle.value=v;if(p)f.pickup.value=p;if(d)f.drop.value=d;
 f.scrollIntoView({behavior:'smooth'});setTimeout(function(){f.elements.namedItem('name').focus({preventScroll:true})},600)}
document.querySelectorAll('[data-car]').forEach(function(b){b.onclick=function(e){e.preventDefault();goBook(b.dataset.car)}});
document.querySelectorAll('[data-from]').forEach(function(b){b.onclick=function(e){e.preventDefault();goBook('',b.dataset.from,b.dataset.to)}});
var d=new Date();if(f){f.date.min=d.toISOString().split('T')[0];
f.onsubmit=function(e){e.preventDefault();
 var m='*New Booking Request - Zamzam Enterprises*\n\nName: '+f.elements.namedItem('name').value+'\nMobile: '+f.elements.namedItem('phone').value+'\nVehicle: '+f.vehicle.value+'\nPickup: '+f.pickup.value+'\nDrop: '+f.drop.value+'\nDate: '+f.date.value+'\nTime: '+f.time.value+(f.note.value?'\nNote: '+f.note.value:'');
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')}}
var t=$('#top');window.addEventListener('scroll',function(){t.classList.toggle('show',scrollY>500)});
t.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
$('#yr').textContent=d.getFullYear();
})();
