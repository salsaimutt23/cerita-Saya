function waktuLibur() {
  alert("Cerita Hari Libur Saya");

  var cerita = [
    "Hari Sabtu pagi saya mencuci pakaian.",
    "Siang harinya saya beberes di rumah,makan siang dan tidur siang.",
    "Sore harinya saya mandi.",
    "Malam harinya saya bermain bersama teman saya.",
    "Minggu pagi saya jogging bersama teman saya.",
    "Minggu malam saya menyiapkan buku untuk sekolah besok.",
  ];

  // gabungin semua cerita jadi satu teks
  var teks = "<h3>Kegiatan Hari Libur:</h3>";
  for (var i = 0; i < cerita.length; i++) {
    teks += cerita[i] + "<br>";
  }

  // tampilkan ke div id="hasil"
  document.getElementById("hasil").innerHTML = teks;
}
