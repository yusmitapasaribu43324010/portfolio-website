// Data isi tiap tahap
const tahap = [
  {
    judul: "Gali: pahami masalah dari sumbernya",
    isi: "Saya mulai dari pengguna, bukan dari solusi, untuk menemukan masalah yang sebenarnya.",
    hasil: "Hasil: catatan wawancara, daftar pemangku kepentingan."
  },
  {
    judul: "Analisis: petakan proses dan temukan celahnya",
    isi: "Saya menggambar alur kerja saat ini untuk melihat di mana waktu terbuang atau data hilang.",
    hasil: "Hasil: diagram BPMN, daftar prioritas masalah, user story."
  },
  {
    judul: "Rancang: ubah analisis menjadi rancangan",
    isi: "Rancangan didokumentasikan secara visual agar jelas bagi tim teknis dan pengguna.",
    hasil: "Hasil: use case, activity diagram, ERD, wireframe."
  },
  {
    judul: "Validasi: uji bersama pengguna",
    isi: "Rancangan ditunjukkan kembali ke pengguna. Revisi di tahap ini jauh lebih murah.",
    hasil: "Hasil: catatan revisi dan dokumen SRS final."
  }
];

const tombol = document.querySelectorAll(".tab");
const panel = document.getElementById("panel");

function tampilkan(index) {
  // Tandai tombol yang aktif
  tombol.forEach(function (t, i) {
    t.classList.toggle("active", i === index);
  });

  // Ganti isi panel
  const data = tahap[index];
  panel.innerHTML =
    "<h3>" + data.judul + "</h3>" +
    "<p>" + data.isi + "</p>" +
    "<p><strong>" + data.hasil + "</strong></p>";
}

// Saat tombol diklik, tampilkan tahap yang sesuai
tombol.forEach(function (t) {
  t.addEventListener("click", function () {
    tampilkan(Number(t.dataset.i));
  });
});

// Tampilkan tahap pertama saat halaman dibuka
tampilkan(0);