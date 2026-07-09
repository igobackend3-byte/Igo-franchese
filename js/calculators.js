/* =========================================================
   IGO FRANCHISE — Financial Calculators (calculators.html)
   Pure client-side math. Illustrative planning only.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

  // ---- Tab switching ----
  const tabs = document.querySelectorAll('.calc-tabs button');
  const panels = document.querySelectorAll('.calc-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('calc-' + tab.dataset.calc).classList.add('active');
    });
  });

  // ---- ROI Calculator ----
  function calcROI() {
    const investment = parseFloat(document.getElementById('roi-investment').value) || 0;
    const profit = parseFloat(document.getElementById('roi-profit').value) || 0;
    const roi = investment > 0 ? (profit / investment) * 100 : 0;
    const payback = profit > 0 ? investment / profit : 0;
    document.getElementById('roi-percent').textContent = roi.toFixed(1) + '%';
    document.getElementById('roi-payback').textContent = profit > 0 ? payback.toFixed(1) + ' years' : '–';
    document.getElementById('roi-5yr').textContent = fmt(profit * 5);
  }
  ['roi-investment', 'roi-profit'].forEach(id => document.getElementById(id).addEventListener('input', calcROI));
  calcROI();

  // ---- EMI Calculator ----
  function calcEMI() {
    const amount = parseFloat(document.getElementById('emi-amount').value) || 0;
    const rate = parseFloat(document.getElementById('emi-rate').value) || 0;
    const years = parseFloat(document.getElementById('emi-tenure').value) || 1;
    document.getElementById('emi-rate-val').textContent = rate.toFixed(1) + '%';
    document.getElementById('emi-tenure-val').textContent = years + ' yrs';
    const months = years * 12;
    const monthlyRate = rate / 12 / 100;
    let emi = 0;
    if (monthlyRate > 0) {
      emi = amount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    } else {
      emi = amount / months;
    }
    const total = emi * months;
    const interest = total - amount;
    document.getElementById('emi-monthly').textContent = fmt(emi);
    document.getElementById('emi-interest').textContent = fmt(interest);
    document.getElementById('emi-total').textContent = fmt(total);
  }
  ['emi-amount', 'emi-rate', 'emi-tenure'].forEach(id => document.getElementById(id).addEventListener('input', calcEMI));
  calcEMI();

  // ---- Investment Calculator ----
  function calcInvestment() {
    const [min, max] = document.getElementById('inv-vertical').value.split('-').map(Number);
    const pos = parseFloat(document.getElementById('inv-position').value) || 0;
    document.getElementById('inv-position-val').textContent = pos + '%';
    const total = min + ((max - min) * (pos / 100));
    document.getElementById('inv-total').textContent = fmt(total);
    document.getElementById('inv-setup').textContent = fmt(total * 0.55);
    document.getElementById('inv-working').textContent = fmt(total * 0.30);
    document.getElementById('inv-fee').textContent = fmt(total * 0.15);
  }
  ['inv-vertical', 'inv-position'].forEach(id => document.getElementById(id).addEventListener('input', calcInvestment));
  calcInvestment();

  // ---- Profit Calculator ----
  function calcProfit() {
    const revenue = parseFloat(document.getElementById('profit-revenue').value) || 0;
    const expenses = parseFloat(document.getElementById('profit-expenses').value) || 0;
    const monthly = revenue - expenses;
    document.getElementById('profit-monthly').textContent = fmt(monthly);
    document.getElementById('profit-annual').textContent = fmt(monthly * 12);
    document.getElementById('profit-margin').textContent = revenue > 0 ? ((monthly / revenue) * 100).toFixed(1) + '%' : '–';
  }
  ['profit-revenue', 'profit-expenses'].forEach(id => document.getElementById(id).addEventListener('input', calcProfit));
  calcProfit();

  // ---- Break-Even Calculator ----
  function calcBreakeven() {
    const fixed = parseFloat(document.getElementById('be-fixed').value) || 0;
    const price = parseFloat(document.getElementById('be-price').value) || 0;
    const variable = parseFloat(document.getElementById('be-variable').value) || 0;
    const margin = price - variable;
    const units = margin > 0 ? fixed / margin : 0;
    document.getElementById('be-units').textContent = Math.ceil(units).toLocaleString('en-IN');
    document.getElementById('be-revenue').textContent = fmt(units * price);
    document.getElementById('be-margin').textContent = fmt(margin);
  }
  ['be-fixed', 'be-price', 'be-variable'].forEach(id => document.getElementById(id).addEventListener('input', calcBreakeven));
  calcBreakeven();
});
