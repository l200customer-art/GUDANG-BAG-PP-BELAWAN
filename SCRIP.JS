// Data gudang awal
let warehouse = [
    {brand:"Brand A", variant:"50kg", stokAwal:100, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand B", variant:"50kg", stokAwal:120, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand C", variant:"50kg", stokAwal:80, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand D", variant:"50kg", stokAwal:90, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand E", variant:"50kg", stokAwal:110, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand F", variant:"50kg", stokAwal:95, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand G", variant:"50kg", stokAwal:70, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand H", variant:"50kg", stokAwal:60, stokMasuk:0, reales:0, fifo:30},
    {brand:"Brand I", variant:"50kg", stokAwal:85, stokMasuk:0, reales:0, fifo:30},
];

const brandSelects = document.querySelectorAll('#inputBrand, #outputBrand');
brandSelects.forEach(sel => {
    warehouse.forEach(item => {
        const option = document.createElement('option');
        option.value = item.brand;
        option.textContent = item.brand;
        sel.appendChild(option);
    });
});

// Show sheet
function showSheet(sheetId){
    document.querySelectorAll('.sheet').forEach(s => s.classList.add('hidden'));
    document.getElementById(sheetId).classList.remove('hidden');
    if(sheetId==='dashboard') renderDashboard();
}

// Render dashboard
function renderDashboard(){
    const table = document.getElementById('dashboardTable');
    table.innerHTML = '';
    warehouse.forEach(item => {
        const stokAkhir = item.stokAwal + item.stokMasuk - item.reales;
        const row = `<tr class="text-center border-b">
            <td class="p-2">${item.brand}</td>
            <td class="p-2">${item.variant}</td>
            <td class="p-2">${item.stokAwal}</td>
            <td class="p-2">${item.stokMasuk}</td>
            <td class="p-2">${item.reales}</td>
            <td class="p-2 font-bold">${stokAkhir}</td>
            <td class="p-2">${item.fifo} hari</td>
        </tr>`;
        table.innerHTML += row;
    });
}

// Form input
document.getElementById('inputForm').addEventListener('submit', function(e){
    e.preventDefault();
    const brand = document.getElementById('inputBrand').value;
    const variant = document.getElementById('inputVariant').value;
    const qty = parseInt(document.getElementById('inputQty').value);
    const date = new Date().toLocaleDateString();

    warehouse.forEach(item => {
        if(item.brand===brand && item.variant===variant){
            item.stokMasuk += qty;
        }
    });
    alert(`Stok Masuk ${qty} ${variant} ${brand} dicatat pada ${date}`);
    this.reset();
    renderDashboard();
});

// Form output
document.getElementById('outputForm').addEventListener('submit', function(e){
    e.preventDefault();
    const brand = document.getElementById('outputBrand').value;
    const variant = document.getElementById('outputVariant').value;
    const qty = parseInt(document.getElementById('outputQty').value);
    const date = new Date().toLocaleDateString();

    warehouse.forEach(item => {
        if(item.brand===brand && item.variant===variant){
            item.reales += qty;
        }
    });
    alert(`Reales ${qty} ${variant} ${brand} dicatat pada ${date}`);
    this.reset();
    renderDashboard();
});

// Init
showSheet('dashboard');
