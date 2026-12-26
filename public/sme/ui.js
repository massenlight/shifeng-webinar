(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var reg=function(id){var r=window.__shifengLightRegister;if(!r)return false;r.open();if(id){var n=0,t=setInterval(function(){var i=document.querySelector('.reg__opt input[value="'+id+'"]');if(i){i.click();clearInterval(t);}else if(++n>30)clearInterval(t);},100);}return true;};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-register]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var d=a.closest('dialog');if(d&&d.id!=='reg-dialog')d.close();if(reg())e.preventDefault();});
  /* 站內換頁時把廣告參數與訪客代碼一起帶過去 */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-in]'),x=window.__shifengLightEntry;if(!a||!x)return;var u=new URL(a.getAttribute('href'),location.href);x.keys.forEach(function(k){var v=x.query.get(k);if(v)u.searchParams.set(k,v);});if(x.visit())u.searchParams.set('entry_visit',x.visit());a.href=u.toString();},true);
  /* 場次 */
  var fmt=function(v){return new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'numeric',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(v)).replace('（','（').replace('(','（').replace(')','）');};
  var box=document.getElementById('ses');
  fetch('https://massenlighten-platform.massenlighten-company.workers.dev/api/public/teachers/shifeng').then(function(r){return r.json();}).then(function(d){
    var s=(d.sessions||[]).filter(function(x){return new Date(x.startsAt)>Date.now()-6e5;});if(!s.length)throw 0;
    $('[data-next]').forEach(function(n){n.textContent=(n.dataset.next||'')+fmt(s[0].startsAt)+(n.dataset.after||'');});
    if(box){box.textContent='';s.slice(0,4).forEach(function(x){var b=document.createElement('button'),m=document.createElement('small');b.type='button';b.textContent=fmt(x.startsAt);m.textContent='選這場';b.appendChild(m);b.addEventListener('click',function(){reg(x.id);});box.appendChild(b);});}
  }).catch(function(){if(box)box.hidden=true;});
  /* 廣告費試算 */
  var r=document.getElementById('ad');
  if(r){var out=function(){var v=+r.value,f=function(n){return n>=10000?(n/10000).toLocaleString('zh-TW',{maximumFractionDigits:1})+' 萬':n.toLocaleString('zh-TW')+' ';};document.getElementById('ad-m').textContent=f(v)+'元';document.getElementById('ad-y').textContent=f(v*12)+'元';document.getElementById('ad-3').textContent=f(v*36)+'元';};r.addEventListener('input',out);out();}
  /* 猜哪一篇：每次進來換下一組（記在這個瀏覽器），站內換頁或按上一頁回來不換；三篇的位置每次打散 */
  var qs=$('[data-quiz]');
  if(qs.length){
    var qi=0,nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type,home=location.origin+location.pathname.replace(/index\.html$/,'');
    var stay=nav==='back_forward'||(nav!=='reload'&&document.referrer.indexOf(home)===0);
    try{var last=parseInt(localStorage.getItem('sme-quiz'),10);if(last>=0)qi=(stay?last:last+1)%qs.length;localStorage.setItem('sme-quiz',String(qi));}catch(e){}
    qs.forEach(function(s,i){
      s.hidden=i!==qi;var q=s.querySelector('.q'),bs=$('button',q),win=s.querySelector('.win');
      for(var k=bs.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=bs[k];bs[k]=bs[j];bs[j]=t;}
      bs.forEach(function(b){q.appendChild(b);b.addEventListener('click',function(){if(q.classList.contains('on'))return;q.classList.add('on');
        s.querySelector('.q__say').textContent=b===win?'猜對了！你對客人的直覺很準。':'差一點！答案是「'+win.querySelector('.q__t').textContent+'」，它拿下 '+win.querySelector('.q__r b').textContent+'。';});});
    });
  }
  /* 換行業看開頭 */
  var tb=$('[data-trade]');tb.forEach(function(t){t.addEventListener('click',function(){tb.forEach(function(x){x.setAttribute('aria-pressed',String(x===t));});$('[data-set]').forEach(function(p){p.hidden=p.dataset.set!==t.dataset.trade;});});});
  /* 案例篩選與細節 */
  var ct=$('[data-cat-tab]');ct.forEach(function(t){t.addEventListener('click',function(){ct.forEach(function(x){x.setAttribute('aria-pressed',String(x===t));});$('#cases>li').forEach(function(k){k.hidden=t.dataset.catTab!=='all'&&k.dataset.cat!==t.dataset.catTab;});});});
  var dlg=document.getElementById('dlg');
  if(dlg){var openCase=function(id){var t=document.getElementById('t-'+id);if(!t)return;var b=dlg.querySelector('.dlg__b');b.textContent='';b.appendChild(t.content?t.content.cloneNode(true):t.firstElementChild.cloneNode(true));dlg.setAttribute('aria-label',b.querySelector('.c__w').textContent);if(window.__shifengLightEntry)window.__shifengLightEntry.apply();dlg.showModal();dlg.scrollTop=0;};
    $('[data-case]').forEach(function(c){c.addEventListener('click',function(){openCase(c.dataset.case);});});
    dlg.querySelector('.x').addEventListener('click',function(){dlg.close();});dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    var byHash=function(){if(location.hash.indexOf('#case-')===0&&!dlg.open)openCase(location.hash.slice(6));};byHash();window.addEventListener('hashchange',byHash);}
  var bar=document.getElementById('mbar'),h=document.getElementById('hero');
  if(bar&&h&&'IntersectionObserver' in window)new IntersectionObserver(function(es){bar.classList.toggle('is-on',!es[0].isIntersecting);},{threshold:.1}).observe(h);else if(bar)bar.classList.add('is-on');
})();
