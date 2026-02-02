// A robust dataset representing your "Backend"
const globalHealthData = [
    { id: 1, country: "Japan", index: 98.2, lifeExp: 84.6, status: "Excellent", region: "Asia" },
    { id: 2, country: "Switzerland", index: 97.5, lifeExp: 83.8, status: "Excellent", region: "Europe" },
    { id: 3, country: "Singapore", index: 96.3, lifeExp: 83.9, status: "Excellent", region: "Asia" },
    { id: 4, country: "Australia", index: 94.1, lifeExp: 83.4, status: "Excellent", region: "Oceania" },
    { id: 5, country: "United States", index: 88.4, lifeExp: 77.3, status: "Good", region: "North America" },
    { id: 6, country: "United Kingdom", index: 87.2, lifeExp: 81.2, status: "Good", region: "Europe" },
    { id: 7, country: "Germany", index: 89.1, lifeExp: 81.3, status: "Good", region: "Europe" },
    { id: 8, country: "China", index: 78.5, lifeExp: 78.2, status: "Developing", region: "Asia" },
    { id: 9, country: "India", index: 76.8, lifeExp: 70.1, status: "Developing", region: "Asia" },
    { id: 10, country: "Brazil", index: 74.2, lifeExp: 75.9, status: "Developing", region: "South America" },
    { id: 11, country: "South Africa", index: 62.5, lifeExp: 64.8, status: "Critical", region: "Africa" },
    { id: 12, country: "Nigeria", index: 52.4, lifeExp: 55.2, status: "Critical", region: "Africa" }
];
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Icons Load
    lucide.createIcons();

    // 2. DASHBOARD: Line Chart
    const lineChartCanvas = document.getElementById('lineChart');
    if (lineChartCanvas) {
        new Chart(lineChartCanvas.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['2019', '2020', '2021', '2022', '2023'],
                datasets: [{
                    label: 'Avg Life Expectancy',
                    data: [71.5, 72.0, 71.8, 72.4, 73.2],
                    borderColor: '#2563eb',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(37, 99, 235, 0.1)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 3. DASHBOARD: Bar Chart
    const barChartCanvas = document.getElementById('barChart');
    if (barChartCanvas) {
        new Chart(barChartCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['NA', 'EU', 'Asia', 'Africa', 'SA'],
                datasets: [{
                    label: 'Budget ($B)',
                    data: [850, 620, 450, 180, 210],
                    backgroundColor: '#3b82f6',
                    borderRadius: 5
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 4. ANALYTICS: Pie Chart (Distribution)
    const pieChartCanvas = document.getElementById('pieChart');
    if (pieChartCanvas) {
        new Chart(pieChartCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Cardiovascular', 'Respiratory', 'Infectious', 'Others'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#64748b']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 5. ANALYTICS: Radar Chart (Infrastructure)
    const radarChartCanvas = document.getElementById('radarChart');
    if (radarChartCanvas) {
        new Chart(radarChartCanvas.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['Hospitals', 'Doctors', 'Medicine', 'Tech', 'Transport'],
                datasets: [{
                    label: 'Readiness Score',
                    data: [80, 70, 90, 60, 75],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.2)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
});

// --- Function to Export Data (Fake Download) ---
function exportData() {
    // 1. Create dummy data
    const data = `
Country,Health Index,Status
Japan,98.2,Excellent
USA,88.4,Good
India,76.8,Developing
    `;
    
    // 2. Create a blob
    const blob = new Blob([data.trim()], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    // 3. Create a fake link and click it
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global_health_report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    alert("Report Downloaded Successfully!");
}
// ... [Keep your existing Chart.js code here] ...

// --- DYNAMIC TABLE & SEARCH LOGIC ---
const tableBody = document.querySelector('tbody');
const searchInput = document.getElementById('searchBar');

// 1. Function to render rows
function renderTable(data) {
    if (!tableBody) return; // Guard clause if we are not on the reports page
    tableBody.innerHTML = ''; // Clear existing rows

    data.forEach(row => {
        // Determine badge color based on status
        let badgeColor = 'bg-blue-100 text-blue-700';
        if (row.status === 'Excellent') badgeColor = 'bg-green-100 text-green-700';
        if (row.status === 'Developing') badgeColor = 'bg-yellow-100 text-yellow-700';
        if (row.status === 'Critical') badgeColor = 'bg-red-100 text-red-700';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition-colors';
        tr.innerHTML = `
            <td class="p-4 font-medium flex items-center gap-2">
                ${row.country}
                <span class="text-xs text-slate-400 font-normal">(${row.region})</span>
            </td>
            <td class="p-4 text-slate-600">${row.index}</td>
            <td class="p-4 text-slate-600">${row.lifeExp} Years</td>
            <td class="p-4">
                <span class="${badgeColor} px-2 py-1 rounded text-xs font-semibold">
                    ${row.status}
                </span>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// 2. Event Listener for Search
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredData = globalHealthData.filter(item => 
            item.country.toLowerCase().includes(searchTerm) || 
            item.region.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredData);
    });
}

// 3. Initial Load
document.addEventListener('DOMContentLoaded', () => {
    // ... [Your existing Chart loading code] ...
    
    // Load table if we are on reports page
    if(tableBody) {
        renderTable(globalHealthData);
    }
});