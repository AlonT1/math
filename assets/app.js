(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('math-graph-theme');
  if (saved) root.setAttribute('data-theme', saved);

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('math-graph-theme', next);
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(btn =>
    btn.addEventListener('click', toggleTheme)
  );

  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu-toggle');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    sidebar.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => sidebar.classList.remove('open'))
    );
  }

  const bar = document.getElementById('progress-bar');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const links = Array.from(document.querySelectorAll('#toc a'));
  if (bar || links.length) {
    window.addEventListener('scroll', () => {
      if (bar) {
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (dh > 0 ? Math.min(100, (window.scrollY / dh) * 100) : 0) + '%';
      }
      if (links.length && sections.length) {
        let current = sections[0].id;
        for (const s of sections) {
          if (s.getBoundingClientRect().top <= 130) current = s.id;
        }
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
      }
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const timer = setInterval(() => {
      if (window.renderMathInElement) {
        clearInterval(timer);
        renderMathInElement(document.body, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      }
    }, 30);
  });

  // Auto-reload on localhost only (never runs on GitHub Pages)
  if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
    let lastMod = null;
    setInterval(async () => {
      try {
        const res = await fetch(location.href, { method: 'HEAD', cache: 'no-store' });
        const mod = res.headers.get('Last-Modified');
        if (lastMod && mod && mod !== lastMod) location.reload();
        if (mod) lastMod = mod;
      } catch (_) {}
    }, 1000);
  }
})();
