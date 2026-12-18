// 1. Les données
const categories = [
  { name: "House",          value: 41.35, color: "#a77bf0", icon: "🏠" },
  { name: "Credit card",    value: 21.51, color: "#ef4444", icon: "💳" },
  { name: "Transportation", value: 13.47, color: "#0ea5e9", icon: "🚌" },
  { name: "Groceries",      value: 9.97,  color: "#10b981", icon: "🛒" },
  { name: "Shopping",       value: 3.35,  color: "#4f56a8", icon: "🛍️" },
];

// La part grise = ce qui reste pour arriver à 100 %
const total = categories.reduce((sum, c) => sum + c.value, 0);
const other = { name: "Other", value: +(100 - total).toFixed(2), color: "#e8eaf0" };

const formatPct = n => n.toFixed(2).replace(".", ",") + "%";

// 2. Le graphe en anneau
const all = [...categories, other];

new Chart(document.querySelector(".expense-chart"), {
  type: "doughnut",
  data: {
    labels: all.map(c => c.name),
    datasets: [{
      data: all.map(c => c.value),
      backgroundColor: all.map(c => c.color),
      borderWidth: 2,
      borderColor: "#ffffff",  
    }]
  },
  options: {
    cutout: "55%",              
    responsive: true,
    plugins: {
      legend: { display: false },  
      tooltip: {
        callbacks: { label: item => ` ${item.label} : ${formatPct(item.parsed)}` }
      }
    }
  }
});

// 3. La légende
document.querySelector(".legend").innerHTML = categories.map(c => `
  <li>
    <span class="icon" style="background:${c.color}">${c.icon}</span>
    <span class="name">${c.name}</span>
    <span class="value">${formatPct(c.value)}</span>
  </li>
`).join("");

// 4. Les dernières transactions (exemple)
const transactions = [
  { title: "Netflix",       date: "01 dec. 2026", amount: -10,   icon: "🏠", color: "#a77bf0" },
  { title: "Supermarket", date: "28 nov. 2026", amount: -84.2,  icon: "🛒", color: "#10b981" },
  { title: "Transportation", date: "27 nov. 2026", amount: -35,    icon: "🚌", color: "#0ea5e9" },
  { title: "Debit card",  date: "25 nov. 2026", amount: -210.5, icon: "💳", color: "#ef4444" },
];

