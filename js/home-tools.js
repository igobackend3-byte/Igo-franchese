/* =========================================================
   IGO FRANCHISE — Home page tools: site search, voice search,
   and the "Find My Fit" recommendation quiz (index.html only).
   Client-side only. Search index below covers static pages;
   voice search uses the browser's built-in Web Speech API
   (no external AI service involved).
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------
  // Site search index
  // ---------------------------------------------------------
  const SEARCH_INDEX = [
    { title: 'Agri Mart — Retail Franchise', url: 'business-verticals.html#agri-mart', tag: 'Vertical', keywords: 'retail store shop outlet' },
    { title: 'Pharmacy Franchise', url: 'business-verticals.html#pharmacy', tag: 'Vertical', keywords: 'medicine healthcare medical' },
    { title: 'Nursery Franchise', url: 'business-verticals.html#nursery', tag: 'Vertical', keywords: 'plants saplings gardening' },
    { title: 'Crop Care Franchise', url: 'business-verticals.html#crop-care', tag: 'Vertical', keywords: 'agri inputs pesticide fertilizer advisory' },
    { title: 'Agri Estate — Joint Venture Farming', url: 'business-verticals.html#agri-estate', tag: 'Vertical', keywords: 'land farming polyhouse acre buyback' },
    { title: 'Green Energy Franchise', url: 'business-verticals.html#green-energy', tag: 'Vertical', keywords: 'solar pump renewable' },
    { title: 'Farmers Factory — Processing', url: 'business-verticals.html#farmers-factory', tag: 'Vertical', keywords: 'processing manufacturing factory' },
    { title: 'Import & Export Franchise', url: 'business-verticals.html#import-export', tag: 'Vertical', keywords: 'trade logistics export import' },
    { title: 'Academy — Training Franchise', url: 'business-verticals.html#academy', tag: 'Vertical', keywords: 'training education courses' },
    { title: 'All Business Verticals', url: 'business-verticals.html', tag: 'Page', keywords: 'verticals business overview' },
    { title: 'Franchise Opportunities & Models', url: 'franchise-opportunities.html', tag: 'Page', keywords: 'joint venture retail model' },
    { title: 'Investment Plans (Quarter/Half/One Acre)', url: 'franchise-opportunities.html#investment-plans', tag: 'Page', keywords: 'investment plan acre price cost' },
    { title: 'Business Process Timeline', url: 'franchise-opportunities.html#process', tag: 'Page', keywords: 'process steps how it works' },
    { title: 'ROI / EMI / Investment / Profit / Break-Even Calculators', url: 'calculators.html', tag: 'Tool', keywords: 'calculator roi emi loan profit breakeven' },
    { title: 'Compare Business Verticals', url: 'compare.html', tag: 'Tool', keywords: 'compare comparison side by side' },
    { title: 'Knowledge Center — Guides, Schemes & Tips', url: 'knowledge-center.html', tag: 'Tool', keywords: 'guide scheme government pm-kisan tips' },
    { title: 'Agriculture News & Events', url: 'news-events.html', tag: 'Tool', keywords: 'news expo event exhibition' },
    { title: 'Agriculture Services (Soil Testing, Cold Storage...)', url: 'services.html', tag: 'Tool', keywords: 'soil testing storage logistics drone insurance loan' },
    { title: 'Platform Preview (Investor & Admin Dashboards)', url: 'platform-preview.html', tag: 'Preview', keywords: 'dashboard admin investor demo' },
    { title: 'Success Stories', url: 'success-stories.html', tag: 'Page', keywords: 'testimonials partners case studies' },
    { title: 'Photo Gallery', url: 'gallery.html', tag: 'Page', keywords: 'photos images farm facility' },
    { title: 'Blog — How to Choose the Right Vertical', url: 'blog-choosing-vertical.html', tag: 'Blog', keywords: 'guide choose vertical' },
    { title: 'Blog — 5 Agri-Tech Trends', url: 'blog-agritech-trends.html', tag: 'Blog', keywords: 'trends technology agritech' },
    { title: 'All Blog Articles', url: 'blog.html', tag: 'Blog', keywords: 'articles insights' },
    { title: 'Frequently Asked Questions', url: 'faq.html', tag: 'Page', keywords: 'faq questions answers' },
    { title: 'About IGO Franchise', url: 'about.html', tag: 'Page', keywords: 'company story mission vision' },
    { title: 'Contact Us', url: 'contact.html', tag: 'Page', keywords: 'contact phone email address' },
    { title: 'Apply for a Franchise', url: 'apply-now.html', tag: 'Page', keywords: 'apply application form' },
    { title: 'Careers at IGO', url: 'careers.html', tag: 'Page', keywords: 'jobs careers hiring' },
    { title: 'Partner With Us (Suppliers, Distributors)', url: 'partner-with-us.html', tag: 'Page', keywords: 'supplier distributor vendor partnership' },
    { title: 'Terms & Conditions', url: 'terms.html', tag: 'Legal', keywords: 'terms legal' },
    { title: 'Privacy Policy', url: 'privacy.html', tag: 'Legal', keywords: 'privacy data' },
    { title: 'Refund & Cancellation Policy', url: 'refund-policy.html', tag: 'Legal', keywords: 'refund cancellation' },
  ];

  const searchForm = document.getElementById('site-search-form');
  const searchInput = document.getElementById('site-search-input');
  const resultsPanel = document.getElementById('search-results-panel');
  const voiceBtn = document.getElementById('voice-search-btn');

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) { resultsPanel.classList.remove('open'); resultsPanel.innerHTML = ''; return; }
    const matches = SEARCH_INDEX.filter(item =>
      item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
    ).slice(0, 8);
    if (!matches.length) {
      resultsPanel.innerHTML = '<div class="search-empty">No matches. Try a broader term, or <a href="contact.html">ask our team</a>.</div>';
    } else {
      resultsPanel.innerHTML = matches.map(m =>
        `<a href="${m.url}"><span class="result-tag">${m.tag}</span>${m.title}</a>`
      ).join('');
    }
    resultsPanel.classList.add('open');
  }

  if (searchForm && searchInput) {
    searchInput.addEventListener('input', () => runSearch(searchInput.value));
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const matches = SEARCH_INDEX.filter(item =>
        item.title.toLowerCase().includes(searchInput.value.trim().toLowerCase()) ||
        item.keywords.toLowerCase().includes(searchInput.value.trim().toLowerCase())
      );
      if (matches.length) window.location.href = matches[0].url;
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.site-search-wrap')) { resultsPanel.classList.remove('open'); }
    });
  }

  // ---- Voice search (Web Speech API — native browser feature, no external AI) ----
  if (voiceBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      voiceBtn.addEventListener('click', () => {
        alert('Voice search is not supported in this browser. Try Chrome on desktop or Android.');
      });
    } else {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      voiceBtn.addEventListener('click', () => {
        voiceBtn.classList.add('listening');
        try { recognition.start(); } catch (err) { /* already started */ }
      });
      recognition.addEventListener('result', (e) => {
        const transcript = e.results[0][0].transcript;
        searchInput.value = transcript;
        runSearch(transcript);
      });
      recognition.addEventListener('end', () => voiceBtn.classList.remove('listening'));
      recognition.addEventListener('error', () => voiceBtn.classList.remove('listening'));
    }
  }

  // ---------------------------------------------------------
  // "Find My Fit" recommendation quiz
  // Simple rule-based scoring — NOT an AI/LLM recommendation.
  // ---------------------------------------------------------
  const finderWidget = document.querySelector('.finder-widget');
  if (!finderWidget) return;

  const VERTICAL_INFO = {
    'agri-mart': { name: 'Agri Mart', url: 'business-verticals.html#agri-mart', desc: 'A branded agri-retail outlet — strong fit for entrepreneurs who want a retail-style business without needing farmland.' },
    'pharmacy': { name: 'Pharmacy', url: 'business-verticals.html#pharmacy', desc: 'A retail pharmacy outlet under IGO branding — good for those interested in healthcare-adjacent retail.' },
    'nursery': { name: 'Nursery', url: 'business-verticals.html#nursery', desc: 'A plant nursery business — ideal for first-time entrepreneurs with a small plot of land.' },
    'crop-care': { name: 'Crop Care', url: 'business-verticals.html#crop-care', desc: 'An agri-input and advisory outlet — suited to those who enjoy advising farmers on crop protection.' },
    'agri-estate': { name: 'Agri Estate', url: 'business-verticals.html#agri-estate', desc: 'A guided, buyback-backed farming joint venture — best for landowners who want hands-on cultivation with IGO managing execution.' },
    'green-energy': { name: 'Green Energy', url: 'business-verticals.html#green-energy', desc: 'Solar pumps and renewable agri-energy distribution — fits technically-minded entrepreneurs with a larger budget.' },
    'farmers-factory': { name: 'Farmers Factory', url: 'business-verticals.html#farmers-factory', desc: 'A food processing operation — suited to those wanting technical, larger-scale manufacturing involvement.' },
    'import-export': { name: 'Import & Export', url: 'business-verticals.html#import-export', desc: 'Agri trade and logistics — fits entrepreneurs interested in cross-border/domestic trading operations.' },
    'academy': { name: 'Academy', url: 'business-verticals.html#academy', desc: 'A training and education center — ideal for those who want to teach and mentor future farmers and entrepreneurs.' },
  };

  const answers = { budget: null, space: null, interest: null };
  let currentStep = 1;

  function goToStep(step) {
    finderWidget.querySelectorAll('.finder-step').forEach(s => s.classList.remove('active'));
    if (step <= 3) {
      document.getElementById('finder-step-' + step).classList.add('active');
    } else {
      document.getElementById('finder-step-result').classList.add('active');
      showResult();
    }
    for (let i = 1; i <= 3; i++) {
      document.getElementById('fp-' + i).classList.toggle('done', i <= step);
    }
    currentStep = step;
  }

  finderWidget.querySelectorAll('.finder-options').forEach(group => {
    const question = group.dataset.question;
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        answers[question] = btn.dataset.value;
        setTimeout(() => goToStep(currentStep + 1), 250);
      });
    });
  });

  finderWidget.querySelectorAll('.finder-back').forEach(btn => {
    btn.addEventListener('click', () => goToStep(Math.max(1, currentStep - 1)));
  });

  finderWidget.querySelectorAll('.finder-restart').forEach(btn => {
    btn.addEventListener('click', () => {
      answers.budget = answers.space = answers.interest = null;
      finderWidget.querySelectorAll('.finder-options button').forEach(b => b.classList.remove('selected'));
      goToStep(1);
    });
  });

  function scoreVerticals() {
    const scores = {};
    Object.keys(VERTICAL_INFO).forEach(id => scores[id] = 0);

    const budgetMap = {
      low: ['nursery', 'crop-care', 'academy', 'agri-estate'],
      mid: ['agri-mart', 'crop-care', 'agri-estate', 'academy'],
      high: ['pharmacy', 'green-energy', 'import-export', 'agri-estate'],
      veryhigh: ['farmers-factory', 'import-export', 'green-energy'],
    };
    const spaceMap = {
      none: ['agri-mart', 'pharmacy', 'academy', 'import-export'],
      small: ['nursery', 'agri-estate', 'crop-care'],
      large: ['agri-estate', 'nursery'],
      facility: ['farmers-factory', 'green-energy', 'import-export'],
    };
    const interestMap = {
      retail: ['agri-mart', 'pharmacy', 'nursery'],
      farming: ['agri-estate', 'nursery', 'crop-care'],
      technical: ['green-energy', 'farmers-factory', 'import-export'],
      teaching: ['academy', 'crop-care'],
    };

    (budgetMap[answers.budget] || []).forEach(id => scores[id] += 2);
    (spaceMap[answers.space] || []).forEach(id => scores[id] += 2);
    (interestMap[answers.interest] || []).forEach(id => scores[id] += 3);

    let best = 'agri-estate', bestScore = -1;
    Object.entries(scores).forEach(([id, s]) => { if (s > bestScore) { bestScore = s; best = id; } });
    const maxPossible = 7;
    const pct = Math.max(45, Math.min(96, Math.round((bestScore / maxPossible) * 100)));
    return { id: best, pct };
  }

  function showResult() {
    const { id, pct } = scoreVerticals();
    const info = VERTICAL_INFO[id];
    document.getElementById('finder-result-name').textContent = info.name;
    document.getElementById('finder-result-score').textContent = pct + '%';
    document.getElementById('finder-result-desc').textContent = info.desc;
    document.getElementById('finder-result-link').href = info.url;
  }
});
