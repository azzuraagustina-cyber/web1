// Validasi JavaScript tambahan
document.getElementById("formDaftar").addEventListener("submit", function(event) {
    let pass = document.getElementById("password").value;
    let pesan = document.getElementById("pesan");

    // Cek apakah password mengandung angka
    let mengandungAngka = /\d/.test(pass);

    if (!mengandungAngka) {
        event.preventDefault(); // menghentikan submit
        pesan.textContent = "Password harus mengandung minimal satu angka!";
    } else {
        pesan.textContent = "";
    }
});