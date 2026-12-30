(function () {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  mobileToggle.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Solution filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const solCards = document.querySelectorAll('#suite-grid .sol-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      solCards.forEach((card) => {
        const show = f === 'all' || card.dataset.category === f;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Inquiry modal
  const inquiryModal = document.getElementById('inquiry-modal');
  const inquiryContext = document.getElementById('inquiry-context');
  const mailtoLink = document.getElementById('mailto-link');
  const copyFeedback = document.getElementById('copy-feedback');
  const copyBtn = document.getElementById('copy-email-btn');

  function openModal(modal) {
    modal.classList.add('is-open');
  }
  function closeModal(modal) {
    modal.classList.remove('is-open');
  }

  // Privacy labeling & TOC smooth scroll
  document.querySelectorAll('[data-pv-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.pvScroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ctx = btn.dataset.openInquiry || '일반 사업 · 도입 문의';
      inquiryContext.textContent = ctx;
      mailtoLink.href = 'mailto:sodam@sodamenc.kr?subject=' + encodeURIComponent('[소담이엔씨 주식회사] ' + ctx);
      copyFeedback.textContent = '';
      mobileDrawer.classList.remove('is-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      openModal(inquiryModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.closeModal);
      if (m) closeModal(m);
    });
  });

  inquiryModal.addEventListener('click', (e) => {
    if (e.target === inquiryModal) closeModal(inquiryModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(inquiryModal);
    }
  });

  copyBtn.addEventListener('click', () => {
    const email = 'sodam@sodamenc.kr';
    const showDone = () => {
      copyFeedback.textContent = '이메일 주소가 복사되었습니다: ' + email;
      copyBtn.textContent = '복사 완료';
      setTimeout(() => { copyBtn.textContent = '이메일 복사'; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showDone).catch(() => {
        fallbackCopy(email, showDone);
      });
    } else {
      fallbackCopy(email, showDone);
    }
  });

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (err) {
      copyFeedback.textContent = '직접 복사해 주세요: ' + text;
    }
    document.body.removeChild(ta);
  }
})();
