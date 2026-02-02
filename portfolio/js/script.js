// Small interactions: nav toggle, current year, smooth scroll
document.addEventListener('DOMContentLoaded',function(){
  const toggle=document.getElementById('nav-toggle');
  const nav=document.getElementById('nav');
  if(toggle && nav){
    toggle.addEventListener('click',()=>{
      const isOpen = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', !isOpen);
      nav.style.display = !isOpen ? 'block' : '';
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }
  // set year
  const y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href'); if(href==="#") return;
      const target=document.querySelector(href); if(target){e.preventDefault(); target.scrollIntoView({behavior:'smooth'});} 
    })
  });
  // contact form: compose mailto with subject and body
  const form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
        const name=document.getElementById('name').value.trim();
      const email=document.getElementById('email').value.trim();
      const message=document.getElementById('message').value.trim();
      if(!name||!email||!message){alert('Please complete all fields.');return}
      // Contact details removed — show a confirmation to the user and recommend LinkedIn/GitHub
      alert('Thanks, ' + name + '! Your message is ready. Contact details have been removed from this demo. Please connect via LinkedIn or GitHub.');
      form.reset();
    });
  }
  // allow inserting real social links via script later
  // Ensure social links are set to provided accounts
  const gh=document.querySelectorAll('a[href*="github.com"]');
  gh.forEach(a=>{ if(a.href.includes('Tamilarsan123')) a.setAttribute('target','_blank'); });
  const ln=document.querySelectorAll('a[href*="linkedin.com"]');
  ln.forEach(a=>{ if(a.href.includes('tamilarasan-k-03a27834b')) a.setAttribute('target','_blank'); });

  // Project filtering
  const filterButtons = document.querySelectorAll('.filter');
  const projects = Array.from(document.querySelectorAll('.project'));
  function setActiveFilter(button){
    filterButtons.forEach(b=>b.classList.remove('active'));
    button.classList.add('active');
  }
  filterButtons.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const f = btn.dataset.filter;
      setActiveFilter(btn);
      projects.forEach(p=>{
        if(f==='all' || p.dataset.type===f){
          p.classList.remove('hidden');
        } else {
          p.classList.add('hidden');
        }
      });
    });
  });

  // Theme toggle (light/dark)
  const themeToggle = document.getElementById('theme-toggle');
  const userPref = localStorage.getItem('theme');
  if(userPref==='light') document.body.classList.add('light');
  themeToggle && themeToggle.addEventListener('click',()=>{
    const isLight = document.body.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  // Enhanced scroll reveal with staggered children and per-item delays
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        // If container with multiple items, reveal children with a staggered delay
        if(el.matches('.projects-grid, .contact-cards, .clients, .testimonials, .skills-grid, .timeline')){
          const children = Array.from(el.children);
          children.forEach((child, idx)=>{
            child.style.transitionDelay = `${idx * 80}ms`;
            child.classList.add('reveal');
          });
        } else if(el.matches('.card.project')){
          // small per-project stagger based on index
          const idx = projects.indexOf(el);
          el.style.transitionDelay = `${(idx % 6) * 60}ms`;
          el.classList.add('reveal');
        } else {
          el.classList.add('reveal');
        }
        revealObserver.unobserve(el);
      }
    });
  },{threshold:0.12});
  // Observe sections, specific grids and elements
  document.querySelectorAll('section, .projects-grid, .contact-cards, .clients, .testimonials, .skills-grid, .card.project, .timeline-item').forEach(el=>revealObserver.observe(el));

  // Copy-to-clipboard for contact details
  document.querySelectorAll('.copy-btn').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.preventDefault();
      const value = btn.getAttribute('data-copy');
      if(!value) return;
      navigator.clipboard.writeText(value).then(()=>{
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(()=>btn.textContent = orig,1500);
      }).catch(()=>{
        alert('Copy not supported. Please copy manually: ' + value);
      });
    });
  });

  // Project modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTech = document.getElementById('modal-tech');
  const modalGithub = document.getElementById('modal-github');
  const modalLive = document.getElementById('modal-live');
  const modalImage = document.querySelector('.modal-image img');
  const modalClose = document.querySelector('.modal-close');

  function openModalFromProject(project){
    const title = project.dataset.title || 'Project';
    const desc = project.dataset.desc || '';
    const tech = project.dataset.tech || '';
    const github = project.dataset.github || '#';
    const live = project.dataset.live || '#';
    const thumb = project.querySelector('.thumb img');

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTech.textContent = 'Tech: ' + tech;
    modalGithub.href = github;
    modalLive.href = live;
    if(thumb && thumb.src) modalImage.src = thumb.src;

    modal.setAttribute('aria-hidden','false');
    modalClose.focus();
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
  }

  projects.forEach(p=>{
    p.addEventListener('click',()=>openModalFromProject(p));
    p.addEventListener('keydown',e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); openModalFromProject(p);} });
  });

  modalClose && modalClose.addEventListener('click',closeModal);
  modal && modal.addEventListener('click',e=>{ if(e.target===modal) closeModal(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });
});