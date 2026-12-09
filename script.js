  // Fade-in on scroll via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // Desktop-mode notice for mobile visitors
  const notice = document.getElementById('desktopNotice');
  const closeNotice = document.getElementById('closeNotice');
  let noticeDismissed = false;
  function checkMobile(){
    if (window.innerWidth < 820 && !noticeDismissed) {
      notice.classList.add('show');
    } else {
      notice.classList.remove('show');
    }
  }
  closeNotice.addEventListener('click', () => {
    noticeDismissed = true;
    notice.classList.remove('show');
  });
  window.addEventListener('resize', checkMobile);
  checkMobile();

  // ---------- Portfolio detail modal ----------
  const modal = document.getElementById('portModal');
  const modalVisual = document.getElementById('modalVisual');
  const modalVisualImage = document.getElementById('modalVisualImage');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');
  let lastFocused = null;

  function openModal(el){
    const g1 = getComputedStyle(el).getPropertyValue('--g1') || '#274a86';
    const g2 = getComputedStyle(el).getPropertyValue('--g2') || '#0f1c38';
    modalVisual.style.setProperty('--mg1', g1);
    modalVisual.style.setProperty('--mg2', g2);
    const image = el.querySelector('img');
    modalVisualImage.src = image.src;
    modalVisualImage.alt = el.dataset.title || image.alt;
    modalTag.textContent = el.dataset.tag || 'Portofolio';
    modalTitle.textContent = el.dataset.title || 'Desain';
    modalDesc.textContent = el.dataset.desc || 'Penjelasan belum tersedia untuk item ini.';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lastFocused = document.activeElement;
    modalClose.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('.ph').forEach(el => {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-haspopup', 'dialog');
    el.addEventListener('click', () => openModal(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(el); }
    });
  });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });