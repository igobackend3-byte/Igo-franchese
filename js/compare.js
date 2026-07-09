/* =========================================================
   IGO FRANCHISE — Vertical Comparison Tool (compare.html)
   IGO-only static data, no backend.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  const VERTICALS = [
    { id: 'agri-mart', name: 'Agri Mart', investment: '₹8L – ₹15L', space: '500–1000 sq ft', model: 'Retail Franchise', ideal: 'Retailers & distributors', roi: 'Moderate, steady', training: '2–3 weeks retail ops', support: 'Supply chain + branding' },
    { id: 'pharmacy', name: 'Pharmacy', investment: '₹10L – ₹20L', space: '400–800 sq ft', model: 'Retail Franchise', ideal: 'Healthcare entrepreneurs', roi: 'Moderate, steady', training: 'Regulatory + retail training', support: 'Licensing guidance + supply' },
    { id: 'nursery', name: 'Nursery', investment: '₹5L – ₹12L', space: '0.25–1 acre', model: 'Retail Franchise', ideal: 'First-time entrepreneurs', roi: 'Moderate', training: 'Horticulture basics', support: 'Plant sourcing + mentorship' },
    { id: 'crop-care', name: 'Crop Care', investment: '₹6L – ₹12L', space: 'Outlet + storage', model: 'Retail Franchise', ideal: 'Agri-input dealers', roi: 'Moderate', training: 'Agronomy advisory training', support: 'Technical backing' },
    { id: 'agri-estate', name: 'Agri Estate', investment: '₹4L – ₹15L', space: 'Quarter/Half/One acre', model: 'Joint Venture', roi: '40–80%/yr (illustrative)', ideal: 'Landowners & investors', training: 'Guided, IGO-managed', support: 'Full setup + buyback' },
    { id: 'green-energy', name: 'Green Energy', investment: '₹10L – ₹25L', space: 'Regional distribution', model: 'Processing & Trade', ideal: 'Energy entrepreneurs', roi: 'Higher, longer cycle', training: 'Technical installation training', support: 'Supply chain + install training' },
    { id: 'farmers-factory', name: 'Farmers Factory', investment: '₹20L – ₹50L', space: 'Processing facility', model: 'Processing & Trade', ideal: 'Manufacturers & investors', roi: 'Higher, longer cycle', training: 'Plant operations training', support: 'Technical backing + QA' },
    { id: 'import-export', name: 'Import & Export', investment: '₹15L – ₹30L', space: 'Office + logistics', model: 'Processing & Trade', ideal: 'Trading entrepreneurs', roi: 'Higher, market-linked', training: 'Trade compliance training', support: 'Logistics + documentation' },
    { id: 'academy', name: 'Academy', investment: '₹5L – ₹10L', space: 'Training center', model: 'Retail Franchise', ideal: 'Educators & trainers', roi: 'Moderate', training: 'Curriculum + facilitation', support: 'Content + certification' },
  ];

  const picker = document.getElementById('compare-picker');
  const tableWrap = document.getElementById('compare-table-wrap');
  const MAX_SELECT = 3;

  VERTICALS.forEach(v => {
    const label = document.createElement('label');
    label.innerHTML = `<input type="checkbox" value="${v.id}"><span>${v.name}</span>`;
    picker.appendChild(label);
  });

  function render() {
    const checked = Array.from(picker.querySelectorAll('input:checked')).map(i => i.value);
    picker.querySelectorAll('label').forEach(l => {
      l.classList.toggle('selected', l.querySelector('input').checked);
    });
    if (checked.length < 2) {
      tableWrap.innerHTML = '<p class="compare-empty">Select at least two verticals above to see a side-by-side comparison.</p>';
      return;
    }
    const rows = ['Investment Range', 'Space Required', 'Franchise Model', 'Ideal For', 'ROI Potential*', 'Training', 'Ongoing Support'];
    const keys = ['investment', 'space', 'model', 'ideal', 'roi', 'training', 'support'];
    const selected = checked.map(id => VERTICALS.find(v => v.id === id));

    let html = '<div class="table-wrap"><table class="compare-table"><thead><tr><th>Criteria</th>';
    selected.forEach(v => { html += `<th>${v.name}</th>`; });
    html += '</tr></thead><tbody>';
    rows.forEach((label, i) => {
      html += `<tr><td><strong>${label}</strong></td>`;
      selected.forEach(v => { html += `<td>${v[keys[i]]}</td>`; });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    tableWrap.innerHTML = html;
  }

  picker.addEventListener('change', (e) => {
    const checkedCount = picker.querySelectorAll('input:checked').length;
    if (checkedCount > MAX_SELECT) {
      e.target.checked = false;
      return;
    }
    render();
  });

  // Pre-select two popular verticals so the table isn't empty on first view
  const defaults = ['agri-estate', 'agri-mart'];
  picker.querySelectorAll('input').forEach(input => {
    if (defaults.includes(input.value)) input.checked = true;
  });
  render();
});
