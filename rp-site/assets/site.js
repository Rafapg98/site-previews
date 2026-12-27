(function(){
'use strict';
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var LIVE=/(^|\.)rprenovationsandservices\.com$/.test(location.hostname);
var ENDPOINT='https://rprenovationsandservices.com/wp-admin/admin-ajax.php';
function track(n,p){if(window.gtag)window.gtag('event',n,p||{})}

/* menu */
var bar=$('.bar'),nav=$('#nav'),bg=$('.burger');
function menu(on){nav.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);d.body.style.overflow=on?'hidden':'';if(on)nav.style.setProperty('--hb',Math.round(bar.getBoundingClientRect().bottom)+'px')}
bg.addEventListener('click',function(){menu(bg.getAttribute('aria-expanded')!=='true')});
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){menu(false);$$('.nav details[open]').forEach(function(x){x.open=false})}});
d.addEventListener('click',function(e){$$('.nav details[open]').forEach(function(x){if(!x.contains(e.target))x.open=false})});
matchMedia('(min-width:1241px)').addEventListener('change',function(){menu(false)});

/* phone clicks */
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="tel:"]');if(a)track('click_to_call')});

/* sticky bar steps aside while a form is on screen */
var dock=$('.dock');
if(dock&&'IntersectionObserver' in window){var seen=new Set();var io=new IntersectionObserver(function(es){es.forEach(function(x){x.isIntersecting?seen.add(x.target):seen.delete(x.target)});dock.classList.toggle('off',seen.size>0)},{rootMargin:'0px 0px -25% 0px'});$$('form[data-lead]').forEach(function(f){io.observe(f)})}

/* before / after */
$$('.ba input').forEach(function(i){i.addEventListener('input',function(){i.parentNode.style.setProperty('--p',i.value+'%')})});

/* videos load only on tap */
$$('.vid button').forEach(function(b){b.addEventListener('click',function(){var f=d.createElement('iframe');f.src='https://www.instagram.com/reel/'+b.dataset.reel+'/embed';f.title=b.dataset.title;f.allowFullscreen=true;f.setAttribute('scrolling','no');b.replaceWith(f)})});

/* gallery filter + lightbox */
var items=$$('.gal button');
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){$$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});items.forEach(function(i){i.hidden=b.dataset.cat!=='all'&&i.dataset.cat!==b.dataset.cat})})});
if(items.length){
 var lb=d.createElement('dialog');lb.className='lb';lb.setAttribute('aria-label','Project photo');
 lb.innerHTML='<img alt=""><div><p></p><div class="ctl"><button type="button" data-s="-1" aria-label="Previous photo">&larr;</button><button type="button" data-x>Close</button><button type="button" data-s="1" aria-label="Next photo">&rarr;</button></div></div>';
 d.body.appendChild(lb);var cur=0,vis=[];
 var show=function(n){cur=(n+vis.length)%vis.length;var b=vis[cur],im=$('img',lb);im.src=b.dataset.full;im.alt=$('img',b).alt;$('p',lb).textContent=b.dataset.cap+'  ('+(cur+1)+' of '+vis.length+')'};
 items.forEach(function(b){b.addEventListener('click',function(){vis=items.filter(function(i){return !i.hidden});show(vis.indexOf(b));lb.showModal()})});
 lb.addEventListener('click',function(e){var s=e.target.dataset;if('s' in s)show(cur+ +s.s);else if('x' in s||e.target===lb)lb.close()});
 lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
}

/* estimate forms: same Elementor form (post 1005 / form e63cff9) the live contact page uses */
var pre=new URLSearchParams(location.search).get('service');
$$('form[data-lead]').forEach(function(f){
 if(pre){var o=$$('option',f).find(function(x){return x.value.trim()===pre});if(o)o.selected=true}
 var msg=$('.msg',f),btn=$('button[type=submit]',f),lbl=btn.textContent;
 var say=function(k,h){msg.className='msg '+k;msg.innerHTML=h};
 var fallback='Please call <a href="tel:+18139703974">(813) 970-3974</a> or email <a href="mailto:rafael@rprenovationsandservices.com">rafael@rprenovationsandservices.com</a>.';
 f.addEventListener('submit',function(e){
  e.preventDefault();if(btn.disabled)return;
  var data=new FormData(f);
  /* the site's form plugin accepts only digits and # - * ( ) + . = in the phone field, so drop spaces */
  data.set('form_fields[message]',String(data.get('form_fields[message]')||'').replace(/\s+/g,''));
  data.set('referrer',LIVE?location.href:'https://rprenovationsandservices.com/contact/');
  btn.disabled=true;btn.textContent='Sending…';say('','');
  var done=function(){btn.disabled=false;btn.textContent=lbl};
  if(LIVE){
   fetch('/wp-admin/admin-ajax.php',{method:'POST',body:data,credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){
    if(!j||!j.success){throw new Error()}
    track('generate_lead');f.reset();say('ok','Thank you — your request was sent. We will get back to you to schedule your free estimate.')
   }).catch(function(){say('err','Your request was not sent. '+fallback)}).then(done);
  }else{
   /* preview address: the browser lets the request out but hides the answer */
   fetch(ENDPOINT,{method:'POST',body:data,mode:'no-cors'}).then(function(){say('ok','Request sent from the preview. This address cannot confirm delivery, so check the RP inbox. '+fallback)})
   .catch(function(){say('err','Your request was not sent. '+fallback)}).then(done);
  }
 });
});
})();
