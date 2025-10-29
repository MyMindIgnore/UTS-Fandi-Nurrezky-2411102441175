let dataMahasiswa = [];

const form = document.getElementById('mahasiswaForm');
const errorMessage = document.getElementById('error-message');
const tableBody = document.getElementById('table-body');

function renderTable() {
    tableBody.innerHTML = '';
    
    dataMahasiswa.forEach(function(mahasiswa, index) {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${mahasiswa.nama}</td>
            <td>
                Prodi: ${mahasiswa.prodi}<br>
                Semester: ${mahasiswa.semester}
            </td>
        `;
        
        tableBody.appendChild(tr);
    });
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value;
    const nim = document.getElementById('nim').value;
    const semester = document.getElementById('semester').value;
    const prodi = document.getElementById('prodi').value;
    const email = document.getElementById('email').value;

    if (!nama || !nim || !semester || !prodi || !email) {
        errorMessage.style.display = 'block';
         return; 
    }

    errorMessage.style.display = 'none';

    const mahasiswaBaru = {
        nama: nama,
        nim: nim,
        semester: semester,
        prodi: prodi,
        email: email
    };

    dataMahasiswa.push(mahasiswaBaru);

    console.log("Data baru ditambahkan:", mahasiswaBaru);
    console.log("Jumlah data:", dataMahasiswa.length);
    
    renderTable();

    form.reset();
});