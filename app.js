{
  const $=s=>document.querySelector(s), safe=f=>{try{f()}catch(e){console.error(e)}};
  const TQR='https://turnosconqr.com/gordofunky_barber_studio', WA='https://wa.me/5493878437442?text=Hola%20Gordo%20Funky%2C%20quiero%20consultar%20por%20un%20turno';
  document.body.classList.remove('sin-js');

  safe(()=>{
    const L=[
      {id:'cortes',label:'Corte y barba',s:[
        {n:'Corte',i:'Con cejas, diseño y vellos de oreja y nariz',p:18000,top:1},
        {n:'Corte y barba',i:'El corte completo más el arreglo de barba',p:24000},
        {n:'Barba',i:'Afeitado o modelado',p:8000},
        {n:'Corte VIP',i:'Corte, lavado y limpieza facial con vapor',p:30000}]},
      {id:'quimicos',label:'Rulos y color',s:[
        {n:'Permanente de rulos u ondas',i:'Con el corte incluido',p:60000},
        {n:'Color global',i:'Color en todo el pelo',p:70000,wa:1}]}
    ];
    let cur='cortes';
    const ars=v=>'$'+v.toLocaleString('es-AR');
    const draw=()=>{
      $('#tabs').innerHTML=L.map(l=>`<button type="button" role="tab" id="t-${l.id}" aria-selected="${l.id===cur}" tabindex="${l.id===cur?0:-1}" aria-controls="panel">${l.label}</button>`).join('');
      const l=L.find(x=>x.id===cur);
      $('#panel').setAttribute('aria-labelledby','t-'+cur);
      $('#panel').innerHTML='<ul class="rows">'+l.s.map(s=>`<li class="row"><div class="row-n"><span>${s.n}</span>${s.top?'<em class="badge">Más pedido</em>':''}<small>${s.i}</small></div><span class="row-p">${ars(s.p)}</span>`+(s.wa?`<a class="btn btn-line btn-sm" href="${WA}" target="_blank" rel="noopener">Consultar</a>`:`<a class="btn btn-line btn-sm" href="${TQR}" target="_blank" rel="noopener">Reservar</a>`)+'</li>').join('')+'</ul>';
    };
    $('#tabs').addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(b){cur=b.id.slice(2);draw();$('#t-'+cur).focus()}});
    $('#tabs').addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const i=L.findIndex(l=>l.id===cur);cur=L[(i+(/Right|Down/.test(e.key)?1:L.length-1))%L.length].id;draw();$('#t-'+cur).focus()});
    draw();
  });

  safe(()=>{
    const team=$('#team'),cards=[...team.querySelectorAll('.mate')];
    const open=id=>cards.forEach(c=>{const on=c.dataset.id===id;c.classList.toggle('open',on);c.querySelector('.mate-btn').setAttribute('aria-expanded',on)});
    team.addEventListener('click',e=>{const b=e.target.closest('.mate-btn');if(b)open(b.closest('.mate').dataset.id)});
    team.addEventListener('mouseover',e=>{if(!matchMedia('(hover:hover) and (min-width:761px)').matches)return;const c=e.target.closest('.mate');if(c&&!c.classList.contains('open'))open(c.dataset.id)});
  });

  safe(()=>{
    const C=[['todos','Todos'],['fade','Fades'],['textura','Texturas'],['rulos','Rulos y ondas']];
    let cat='todos';
    const shots=[...document.querySelectorAll('.shot')];
    const draw=()=>{
      $('#chips').innerHTML=C.map(([id,l])=>`<button type="button" class="chip" data-c="${id}" aria-pressed="${id===cat}">${l}</button>`).join('');
      shots.forEach(s=>s.hidden=!(cat==='todos'||s.dataset.c.split(' ').includes(cat)));
      $('#gal').classList.toggle('all',cat==='todos');
    };
    $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;draw()}});
    draw();
    const lb=$('#lb');let list=[],i=0;
    const show=k=>{i=(k+list.length)%list.length;const s=list[i].querySelector('img');$('#lbImg').src=s.src;$('#lbImg').alt=s.alt;$('#lbCap').textContent=s.alt};
    $('#gal').addEventListener('click',e=>{const s=e.target.closest('.shot');if(!s)return;list=shots.filter(x=>!x.hidden);show(list.indexOf(s));lb.showModal?lb.showModal():lb.setAttribute('open','')});
    $('#lbX').onclick=()=>lb.close();$('#lbP').onclick=()=>show(i-1);$('#lbN').onclick=()=>show(i+1);
    lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
    lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  });

  safe(()=>{
    const H={1:[600,1260],2:[570,1290],3:[570,1290],4:[570,1290],5:[570,1290],6:[600,1200]};
    const N=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    const hh=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
    const now=new Date();let d=now.getDay(),m=now.getHours()*60+now.getMinutes();
    try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Argentina/Salta',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday);m=(+p.hour%24)*60+(+p.minute)}catch(e){}
    $('#horas').innerHTML=[['Lunes',[1]],['Martes a viernes',[2,3,4,5]],['Sábado',[6]]].map(([n,ds])=>{const r=H[ds[0]];return `<li${ds.includes(d)?' class="hoy"':''}><span>${n}</span><span class="num">${hh(r[0])} a ${hh(r[1])}</span></li>`}).join('');
    const r=H[d];
    let est='Centro de Salta';
    if(r&&m>=r[0]&&m<r[1])est='Abierto ahora, hasta las '+hh(r[1]);
    else if(r&&m<r[0])est='Abre hoy a las '+hh(r[0]);
    else{for(let k=1;k<=7;k++){const dd=(d+k)%7;if(H[dd]){est='Abre '+(k===1?'mañana':'el '+N[dd].toLowerCase())+' a las '+hh(H[dd][0]);break}}}
    $('#estado').textContent=est;
    $('#yr').textContent=now.getFullYear();
  });

  safe(()=>{
    const v=$('.vip-media video'),hb=$('.hero-bg video');
    [v,hb].forEach(x=>{if(x){x.muted=true;x.defaultMuted=true;x.playsInline=true}});
    if(hb){hb.src=v.getAttribute('src');hb.play().catch(()=>{})}
    const pp=$('.vip-pp');let quiere=true;
    const pinta=()=>{pp.setAttribute('aria-pressed',String(quiere));pp.setAttribute('aria-label',quiere?'Pausar el video':'Reproducir el video')};pinta();
    pp.addEventListener('click',()=>{quiere=!quiere;pinta();if(quiere){v.play().catch(()=>{})}else v.pause()});
    if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(quiere)v.play().catch(()=>{})}else v.pause()}),{threshold:.25}).observe(v)}else if(quiere)v.play();
    const empuja=()=>{if(quiere&&v.paused){const r=v.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)v.play().catch(()=>{})}if(hb&&hb.paused)hb.play().catch(()=>{})};
    ['touchstart','pointerdown','scroll','keydown'].forEach(ev=>addEventListener(ev,empuja,{passive:true}));
  });

  safe(()=>{
    const els=document.querySelectorAll('[data-r]');
    if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('si'));return}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('si');io.unobserve(e.target)}}),{threshold:.01,rootMargin:'0px 0px -4% 0px'});
    els.forEach(e=>io.observe(e));
    setTimeout(()=>els.forEach(e=>e.classList.add('si')),6000);
  });

  safe(()=>{
    document.querySelectorAll('.ad-box').forEach(b=>{const r=b.querySelector('input');const f=()=>b.style.setProperty('--p',r.value+'%');r.addEventListener('input',f);f()});
  });

  /* Medición: completar con los IDs de Google Analytics 4 (G-XXXXXXX) y del Pixel de Meta (número).
     No se carga nada hasta que la persona acepta en el aviso de cookies. */
  const GA4_ID='', META_PIXEL_ID='';
  safe(()=>{
    const KEY='gf-cookies';
    const cargar=()=>{
      if(GA4_ID){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA4_ID);document.head.appendChild(s);
        window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA4_ID)}
      if(META_PIXEL_ID){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',META_PIXEL_ID);fbq('track','PageView')}
    };
    const leer=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
    const guardar=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
    const aviso=$('#cookies');
    if(GA4_ID||META_PIXEL_ID){
      const v=leer();
      if(v==='si')cargar();
      else if(v!=='no'&&aviso){aviso.hidden=false;
        aviso.addEventListener('click',e=>{const b=e.target.closest('button[data-ok]');if(!b)return;
          const ok=b.dataset.ok==='1';guardar(ok?'si':'no');aviso.hidden=true;if(ok)cargar()})}
      const priv=$('#priv-cambiar');
      if(priv){priv.hidden=false;priv.addEventListener('click',()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()})}
    }
    const mide=(ga,fb,extra)=>{try{window.gtag&&gtag('event',ga,extra||{});window.fbq&&fbq('track',fb,extra||{})}catch(e){}};
    document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.href;
      if(h.includes('turnosconqr'))mide('reserva_click','Schedule',{ubicacion:(a.closest('section,header,footer,.barra,.islas')||{}).id||a.className});
      else if(h.includes('wa.me'))mide('whatsapp_click','Contact');
      else if(h.includes('instagram.com'))mide('instagram_click','ViewContent');
      else if(h.includes('maps.app.goo.gl'))mide('como_llegar_click','FindLocation')});
  });

}
