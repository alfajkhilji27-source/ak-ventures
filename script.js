document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.menu-btn'),n=document.querySelector('.navlinks');
if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open')});}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
});
