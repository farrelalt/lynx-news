/* ==========================================================
   DATA LYNX NEWS — semua isi website diedit di file ini.
   1) SITE : nama, kategori menu, footer
   2) NEWS : daftar berita (berita BARU taruh paling ATAS)
   ========================================================== */

const SITE = {
  name1: "LYNX",
  name2: "NEWS",
  description: "Berita cepat, tajam, dan terpercaya dari Indonesia dan dunia.",
  categories: ["Nasional", "Dunia", "Ekonomi", "Teknologi", "Olahraga", "Hiburan"],
  footerLinks: ["Redaksi", "Pedoman Media Siber", "Kontak", "Iklan"],
  copyright: "© 2026 Lynx News. Seluruh hak cipta dilindungi."
};

/* ----------------------------------------------------------
   CARA TAMBAH BERITA
   1. Copy satu blok { ... } di bawah, tempel PALING ATAS.
   2. Ganti isinya. `slug` harus unik (huruf kecil, pakai "-").
   3. Foto: taruh di assets/images/ lalu isi `image`.
      Kosongkan "" kalau belum ada foto.
   4. `content`: tiap paragraf = satu teks, dipisah koma.
      Selain paragraf, bisa pakai:
        { h: "Sub judul" }
        { image: "assets/images/x.jpg", caption: "Keterangan" }
        { quote: "Kutipan penting" }
        { list: ["Poin 1", "Poin 2"] }
   ---------------------------------------------------------- */
const NEWS = [
    {
    slug: "gta-vi-pecahkan-rekor-penjualan",
    title: "GTA VI Pecahkan Rekor: 32 Juta Kopi Terjual dalam Hitungan Hari",
    subtitle: "Take-Two menyebut pendapatan awal game Rockstar ini melampaui $3,79 miliar.",
    category: "Teknologi",
    author: "Redaksi Lynx",
    date: "2026-11-29",
    image: "assets/images/gtavi.jpg",
    caption: "Artwork resmi Grand Theft Auto VI. Foto: Rockstar Games.",
    content: [
      "Grand Theft Auto VI resmi menjadi salah satu peluncuran hiburan tersukses. Take-Two Interactive mengumumkan game itu terjual lebih dari 32 juta kopi hanya beberapa hari setelah rilis pada 19 November 2026.",
      { h: "Pendapatan miliaran dolar" },
      "Menurut Take-Two, pendapatan dari pre-order dan penjualan hari-hari awal melampaui $3,79 miliar. Angka ini melewati perkiraan banyak analis sebelum rilis.",
      { h: "Hanya di konsol" },
      "GTA VI tersedia di PS5 dan Xbox Series X|S. Rockstar belum mengumumkan versi PC resmi.",
      "Sumber: Variety, KitGuru. Periksa ulang angka terbaru sebelum menayangkan."
    ]
  },
    {
    slug: "marquez-pensiun-finis-kedua-valencia",
    title: "Marc Marquez Pensiun, Tutup Karier MotoGP dengan Finis Kedua di Valencia",
    subtitle: "Juara dunia delapan kali itu mengakhiri kariernya di balapan terakhir musim 2026.",
    category: "Olahraga",
    author: "Tim Olahraga",
    date: "2026-11-29",
    image: "assets/images/olahraga/marcmarquez1.png",
    caption: "Marc Marquez. Foto: (isi sumber foto berlisensi).",
    content: [
      "Marc Marquez menutup kariernya di MotoGP dengan finis di posisi kedua pada GP Valencia, balapan terakhir musim 2026, Minggu (29/11). Pembalap Ducati itu berada di belakang Raul Fernandez yang keluar sebagai pemenang.",
      { h: "Pengumuman mendadak" },
      "Kabar pensiun disampaikan Marquez pada Jumat (27/11), beberapa hari sebelum balapan. Ducati lewat pernyataan resminya membenarkan bahwa GP Valencia menjadi balapan terakhirnya sebagai pembalap profesional sekaligus bersama tim.",
      { h: "Akhir karier yang penuh gelar" },
      "Marquez mengakhiri karier sebagai juara dunia MotoGP delapan kali. Gelar kedelapan ia raih sepekan sebelumnya di Portimao. Di Valencia, Marco Bezzecchi finis keempat dan memastikan posisi kedua di klasemen akhir.",
      "Sumber: Crash.net, MotoGP.com, Motorsport.com. Periksa ulang sebelum menayangkan."
    ]
  },
  {
    slug: "rupiah-menguat-tipis-jumat-tekanan-masih-ada",
    title: "Rupiah Ditutup Menguat Tipis ke Rp18.330, Tekanan Belum Sepenuhnya Reda",
    subtitle: "Mata uang Garuda rebound setelah sehari sebelumnya menyentuh level terlemah.",
    category: "Ekonomi",
    author: "Tim Ekonomi",
    date: "2026-11-29",
    image: "assets/images/rupiah.png",
    caption: "",
    content: [
      "Rupiah ditutup menguat 0,18 persen ke Rp18.330 per dolar AS di pasar spot pada Jumat (27/11). Penutupan sebelumnya berada di Rp18.364.",
      "Penguatan ini terjadi setelah rupiah sempat tertekan hingga mendekati Rp18.400 pada Kamis (26/11), level yang disebut sebagai yang terlemah sepanjang masa.",
      { h: "Acuan Bank Indonesia" },
      "Kurs tengah transaksi Bank Indonesia tercatat Rp18.390 per dolar AS, dengan kurs jual Rp18.481,95 dan kurs beli Rp18.298,05.",
      { list: ["Penutupan spot Jumat: Rp18.330", "Penutupan spot Kamis: Rp18.364", "Kurs tengah BI: Rp18.390"] },
      "Pasar valuta asing tidak beroperasi pada akhir pekan, sehingga angka pada Minggu hanya referensi. Pergerakan berikutnya akan terlihat saat perdagangan dibuka Senin.",
      "Sumber: Kontan, ANTARA, Journalarta. Periksa kurs terbaru sebelum menayangkan."
    ]
  },
    {
    slug: "openai-dikabarkan-siapkan-smartphone-foxconn",
    title: "OpenAI Dikabarkan Siapkan Smartphone Pertama, Foxconn Disebut Jadi Perakit",
    subtitle: "Ponsel berbasis AI agent itu disebut baru meluncur akhir 2027 atau 2028, belum ada konfirmasi resmi.",
    category: "Teknologi",
    author: "Tim Teknologi",
    date: "2026-11-29",
    image: "assets/images/teknologi/openai1.png",
    caption: "Ilustrasi pabrik perakitan elektronik. Foto: (isi sumber foto berlisensi).",
    content: [
      "OpenAI, pembuat ChatGPT, dikabarkan sedang menyiapkan smartphone pertamanya. Laporan rantai pasok dari media China menyebut FIH Mobile, anak usaha Foxconn, mendapat pesanan untuk merakit perangkat tersebut.",
      { h: "Berpusat pada AI agent" },
      "Ponsel itu disebut dirancang untuk menjalankan tugas lintas aplikasi lewat AI agent, bukan sekadar menjalankan aplikasi seperti ponsel pada umumnya.",
      { h: "Belum ada konfirmasi" },
      "Peluncurannya diperkirakan akhir 2027 atau 2028. Namun OpenAI maupun FIH Mobile belum mengonfirmasi laporan ini, dan belum ada keterangan resmi soal desain maupun harga.",
      "Sumber: Digital Trends, TechRepublic, Android Headlines. Ini kabar dari laporan rantai pasok, bukan pengumuman resmi."
    ]
  },
];
