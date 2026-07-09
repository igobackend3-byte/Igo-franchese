/* =========================================================
   IGO FRANCHISE — "IGO Assistant" widget
   NOTE: This is a lightweight, rule-based (keyword-matching)
   assistant that runs entirely in the browser — it is NOT
   connected to a real AI/LLM backend. It answers common
   franchise questions from a local knowledge base and hands
   off to WhatsApp/the enquiry form for anything else.
   Wire this up to a real AI API later if needed.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const fab = document.getElementById('chatbot-fab');
  const win = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close');
  const body = document.getElementById('chatbot-body');
  const quickReplies = document.getElementById('chatbot-quick-replies');
  const inputForm = document.getElementById('chatbot-input-form');
  const input = document.getElementById('chatbot-input');

  if (!fab || !win) return;

  const KB = [
    { keys: ['invest', 'cost', 'price', 'budget', 'money'], reply: "Franchise investment ranges from roughly ₹4L (Quarter Acre agri-estate plan) up to ₹50L for larger verticals like Farmers Factory processing units. Check the Franchise Opportunities page for the full breakdown, or share your budget on the Apply Now form." },
    { keys: ['roi', 'return', 'profit', 'payout'], reply: "Our agri-estate plans target 40–80% annual returns with 6 payouts a year across 3 crop cycles. Returns vary by business vertical — the Franchise Opportunities page has vertical-specific figures." },
    { keys: ['vertical', 'business', 'category'], reply: "IGO franchises span 9+ verticals: Agri Mart, Pharmacy, Nursery, Crop Care, Agri Estate, Green Energy, Farmers Factory, Import & Export, and Academy. See the Business Verticals page for details on each." },
    { keys: ['land', 'acre', 'space', 'area'], reply: "Land/space needs depend on the vertical — agri-estate plans start at a quarter acre, while retail verticals like Agri Mart need 500–1000 sq ft. A site visit confirms exact suitability." },
    { keys: ['support', 'training', 'mentor'], reply: "Every franchisee gets an Annual Maintenance Contract, hands-on training, and ongoing mentorship from our specialists, plus a dedicated relationship manager." },
    { keys: ['buyback', 'sell', 'market'], reply: "For agri-estate plans, IGO buys back your produce at pre-agreed rates fixed in your JV agreement, removing market price risk." },
    { keys: ['apply', 'application', 'join', 'partner', 'franchise'], reply: "You can start your application on the Apply Now page — it takes about 2 minutes. Our team responds within 24 hours." },
    { keys: ['contact', 'call', 'phone', 'email'], reply: "You can reach the franchise team via the Contact page, by phone, or instantly on WhatsApp using the button in the corner." },
    { keys: ['process', 'steps', 'how it works', 'timeline'], reply: "The journey is: Enquiry → Site Visit → Agreement → Setup → Harvest & Payout. Full details are on the Franchise Opportunities page." },
  ];

  const QUICK_REPLIES = [
    'Investment plans',
    'What verticals are available?',
    'How do I apply?',
    'Talk to a human',
  ];

  function addMessage(text, sender) {
    const el = document.createElement('div');
    el.className = `chat-msg ${sender}`;
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function respond(userText) {
    const lower = userText.toLowerCase();
    if (lower.includes('human') || lower.includes('agent') || lower.includes('talk to')) {
      addMessage("Sure — tap the WhatsApp button in the corner and our franchise team will take it from here.", 'bot');
      return;
    }
    const match = KB.find(entry => entry.keys.some(k => lower.includes(k)));
    if (match) {
      addMessage(match.reply, 'bot');
    } else {
      addMessage("I don't have a specific answer for that yet, but our franchise team does — tap WhatsApp below or use the Contact page and someone will get back to you within 24 hours.", 'bot');
    }
  }

  function renderQuickReplies() {
    quickReplies.innerHTML = '';
    QUICK_REPLIES.forEach(q => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = q;
      btn.addEventListener('click', () => {
        addMessage(q, 'user');
        respond(q);
      });
      quickReplies.appendChild(btn);
    });
  }

  let greeted = false;
  fab.addEventListener('click', () => {
    win.classList.toggle('open');
    if (win.classList.contains('open') && !greeted) {
      addMessage("Hi! I'm the IGO Assistant. Ask me about investment plans, business verticals, ROI, or how to apply.", 'bot');
      renderQuickReplies();
      greeted = true;
    }
  });
  if (closeBtn) closeBtn.addEventListener('click', () => win.classList.remove('open'));

  if (inputForm) {
    inputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, 'user');
      input.value = '';
      setTimeout(() => respond(text), 300);
    });
  }
});
