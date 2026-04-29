// Array untuk menyimpan data sementara 
let members = [];

// Logika untuk Form di data.html
const regForm = document.getElementById('registrationForm');
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah reload halaman

        // Mengambil nilai input
        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const minat = document.getElementById('minat').value;

        // Simpan ke array [cite: 25]
        const newMember = { nama, email, minat };
        members.push(newMember);

        // Menampilkan hasil [cite: 24]
        alert("Data Berhasil Disimpan!");
        document.getElementById('resultDisplay').innerHTML = 
            `Terima kasih ${nama}, anda telah terdaftar di bidang ${minat}.`;
        
        console.log(members); // Untuk pengecekan di console
    });
}

// Logika untuk Multimedia di multimedia.html [cite: 32]
function playAudio() {
    document.getElementById('myAudio').play();
}

function pauseAudio() {
    document.getElementById('myAudio').pause();
}

function changeImage() {
    const img = document.getElementById('mainImage');
    img.src = "https://bluekeyit.com/wp-content/uploads/2022/12/cybersecurity.jpg";
    alert("Gambar telah diganti!");
}