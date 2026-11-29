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
/* 1 */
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
      "Grand Theft Auto VI resmi mencatatkan pencapaian penjualan yang luar biasa sejak peluncurannya. Game terbaru besutan Rockstar Games tersebut dilaporkan berhasil terjual lebih dari 32 juta kopi hanya dalam hitungan hari setelah dirilis pada 19 November 2026. Pencapaian ini semakin memperkuat posisi GTA VI sebagai salah satu peluncuran terbesar dalam industri hiburan, sekaligus menunjukkan tingginya antusiasme pemain terhadap seri Grand Theft Auto.",

      { h: "Pendapatan Miliaran Dolar" },

      "Kesuksesan GTA VI tidak hanya terlihat dari jumlah kopi yang terjual, tetapi juga dari pendapatan yang berhasil diperoleh. Take-Two Interactive, selaku perusahaan induk Rockstar Games, menyebut bahwa pendapatan dari pemesanan awal (pre-order) dan penjualan pada hari-hari pertama peluncuran telah melampaui angka $3,79 miliar.",

      "Angka tersebut menjadi pencapaian yang sangat besar, bahkan melampaui berbagai perkiraan analis industri sebelum game ini resmi dirilis. Antusiasme terhadap GTA VI memang sudah terlihat sejak pengumuman pertamanya. Penantian panjang penggemar, perkembangan teknologi grafis, serta berbagai peningkatan yang dijanjikan Rockstar menjadi sejumlah faktor yang membuat game ini mendapat perhatian luas.",

      "Jika angka tersebut dapat dikonfirmasi, GTA VI berpotensi menjadi salah satu fenomena komersial terbesar dalam sejarah industri video game. Pencapaian ini juga memperlihatkan bahwa waralaba Grand Theft Auto masih memiliki daya tarik yang sangat kuat, meskipun sudah bertahun-tahun sejak peluncuran seri utamanya terdahulu.",

      { h: "Saat Ini Hanya Tersedia di Konsol" },

      "Di tengah tingginya permintaan pemain, GTA VI untuk saat ini tersedia di PlayStation 5 dan Xbox Series X|S. Rockstar Games belum mengumumkan tanggal maupun jadwal resmi peluncuran versi PC. Kondisi ini membuat pemain PC masih harus menunggu informasi lebih lanjut dari pengembang.",

      "Strategi peluncuran tersebut bukan hal baru bagi Rockstar. Pada beberapa seri sebelumnya, versi PC juga dirilis setelah versi konsol lebih dahulu tersedia. Oleh karena itu, kemungkinan hadirnya GTA VI di PC masih menjadi salah satu hal yang dinantikan oleh komunitas pemain.",

      "Sementara itu, para pemain konsol sudah dapat menikmati petualangan terbaru di dunia Grand Theft Auto. Dengan pencapaian penjualan yang begitu besar sejak awal peluncuran, GTA VI menjadi salah satu rilisan yang paling banyak diperbincangkan dalam industri game.",

      "Sumber: Variety, KitGuru. Angka penjualan dan pendapatan perlu diverifikasi kembali melalui laporan resmi Take-Two Interactive sebelum publikasi."
    ]
},
/* 2 */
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
/* 3 */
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
/* 4 */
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
/* 5 */
    {
    slug: "mpr-pilih-wapres-pengganti-gibran-11-desember",
    title: "MPR Jadwalkan Pemilihan Wapres Pengganti Gibran pada 11 Desember",
    subtitle: "Sugiono dan Andi Amran Sulaiman diusulkan Presiden Prabowo. Ini pertama kalinya mekanisme tersebut dijalankan sejak amendemen UUD 1945.",
    category: "Nasional",
    author: "Redaksi Lynx",
    date: "2026-11-30",
    image: "assets/images/Nasional/mpr-rapat-1.jpg",
    caption: "Foto: @ahmadmuzani2 / Instagram",
    content: [
      "Majelis Permusyawaratan Rakyat (MPR) menjadwalkan sidang paripurna untuk memilih wakil presiden pengganti Gibran Rakabuming Raka pada Jumat, 11 Desember 2026. Dalam sidang itu, MPR akan memilih satu dari dua nama yang diusulkan Presiden Prabowo Subianto.",
      { h: "Kronologi singkat" },
      "Gibran menyerahkan surat pernyataan berhenti dari jabatan wakil presiden pada 12 November 2026. Sebelas hari kemudian, pada 23 November, Prabowo datang ke kompleks parlemen dan menyerahkan dua nama calon: Menteri Koordinator Bidang Pembangunan Manusia dan Kebudayaan Sugiono, serta Menteri Pertanian Andi Amran Sulaiman.",
      "Menurut Prabowo, pengusulan itu dilakukan sesuai ketentuan konstitusi agar wakil presiden terpilih dapat menyelesaikan sisa masa jabatan hingga 2029. Pada hari yang sama, MPR memutuskan menggeser jadwal sidang paripurna dari semula 9 Desember menjadi 11 Desember.",
      { h: "Mekanisme yang belum pernah dipakai" },
      "Pasal 8 UUD 1945 mengatur bahwa jika wakil presiden berhenti di tengah masa jabatan, MPR harus bersidang paling lambat 60 hari untuk memilih pengganti dari dua calon yang diusulkan presiden. Wakil Ketua MPR Mohamad Sohibul Iman menyebut proses ini bersejarah karena belum pernah dijalankan sejak pemilihan presiden dan wakil presiden dilakukan langsung pada 2004.",
      "Sohibul mengatakan, jika kedua calon dinyatakan \"clear and clean\" secara administrasi dan hukum, wakil presiden pengganti akan langsung diputuskan dalam paripurna. Namun jika ada calon yang tidak memenuhi syarat, MPR akan mengembalikan proses itu kepada Presiden untuk mengajukan dua nama baru.",
      { list: [
        "Pemilihan dilakukan lewat pemungutan suara di sidang paripurna, dengan opsi musyawarah mufakat.",
        "Kedua calon wajib menyatakan kesiapan di paripurna sebelum pemilihan.",
        "Calon dengan suara terbanyak ditetapkan sebagai wakil presiden, lalu dilantik."
      ] },
      { h: "Landasan hukum disiapkan" },
      "Panitia Ad Hoc MPR, yang dibentuk pada 16 November, pada 25 November mengundang lima pakar hukum tata negara. Salah satunya Jimly Asshiddiqie, yang menurut keterangan panitia menilai kronologi pengunduran diri Gibran perlu dituangkan dalam ketetapan MPR agar posisi hukumnya jelas.",
      "Panitia dijadwalkan kembali rapat pada Senin (30/11) untuk membedah draf aturan sebelum dibawa ke sidang paripurna. Jadwal bisa berubah mengikuti hasil verifikasi.",
      "Sumber: CNN Indonesia, VIVA, Kompas.id, Investor.id, Demokratis. Periksa perkembangan terbaru sebelum menayangkan."
    ]
  },
  {
    slug: "bi-naikkan-suku-bunga-acuan-jadi-6-persen",
    title: "BI Naikkan Suku Bunga Acuan Jadi 6 Persen untuk Jaga Rupiah",
    subtitle: "Keputusan ini berbeda dari perkiraan sebagian besar ekonom yang memprediksi suku bunga ditahan.",
    category: "Nasional",
    author: "Redaksi Lynx",
    date: "2026-11-30",
    image: "assets/images/Nasional/BI1.png",
    caption: "Infografis hasil Rapat Dewan Gubernur Bank Indonesia, 17-18 November 2026. Sumber: Bank Indonesia",
    content: [
      "Bank Indonesia menaikkan BI-Rate sebesar 25 basis poin menjadi 6,00 persen dalam Rapat Dewan Gubernur (RDG) pada 17-18 November 2026. Ini menjadi kenaikan pertama setelah BI menahan suku bunga di level 5,75 persen sejak Juli.",
      { h: "Rupiah jadi pertimbangan utama" },
      "Gubernur BI Destry Damayanti menyatakan tekanan terhadap rupiah menjadi salah satu pertimbangan utama. Pada 17 November, rupiah tercatat di Rp18.245 per dolar AS, melemah 0,66 persen dibanding posisi akhir Oktober.",
      "Selain BI-Rate, suku bunga Deposit Facility naik 25 basis poin menjadi 5,25 persen dan Lending Facility naik menjadi 6,75 persen.",
      { h: "Di luar dugaan pasar" },
      "Keputusan ini mengejutkan karena sebagian besar ekonom dan analis memperkirakan BI akan mempertahankan suku bunga. Sejumlah ekonom menilai langkah itu bersifat antisipatif terhadap kemungkinan kenaikan suku bunga bank sentral AS, The Fed, pada Desember.",
      "BI menyatakan optimistis kenaikan ini tidak akan menggerus momentum pertumbuhan ekonomi nasional. Namun ekonom mengingatkan adanya tekanan pada margin bank dan peluang kenaikan lanjutan.",
      { list: [
        "BI-Rate: 6,00 persen (naik 25 bps)",
        "Deposit Facility: 5,25 persen",
        "Lending Facility: 6,75 persen"
      ] },
      "Dampak ke masyarakat: kenaikan suku bunga acuan dapat mendorong bank menaikkan bunga simpanan maupun kredit, meski penyesuaiannya tidak selalu langsung.",
      "Sumber: Bank Indonesia, Bisnis.com, Katadata, Okezone, Republika, Fortune Indonesia. Kurs dan kebijakan bisa berubah, cek data terbaru."
    ]
  },
  {
    slug: "dua-bibit-siklon-bmkg-siaga-cuaca-ekstrem",
    title: "Dua Bibit Siklon Muncul, BMKG Siagakan Cuaca Ekstrem di Sembilan Provinsi",
    subtitle: "Bibit siklon terpantau di barat Bengkulu dan Selat Malaka, penerbangan diminta waspada.",
    category: "Nasional",
    author: "Redaksi Lynx",
    date: "2026-11-30",
    image: "assets/images/Nasional/cuaca-ekstrem-1.png",
    caption: "",
    content: [
      "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) mendeteksi dua bibit siklon tropis sekaligus di perairan Indonesia pada awal pekan ini, Senin (30/11/2026). BMKG juga menetapkan status siaga cuaca ekstrem di sembilan provinsi.",
      { h: "Dua sistem tekanan rendah" },
      "Bibit Siklon Tropis 90S berada di Samudra Hindia sebelah barat Bengkulu, sedangkan Bibit Siklon Tropis 91W terpantau di Selat Malaka sebelah timur Aceh. Keduanya memicu pertemuan massa udara dan perlambatan kecepatan angin yang mendorong pertumbuhan awan hujan.",
      { h: "Peringatan untuk penerbangan" },
      "BMKG meminta otoritas bandara dan maskapai mewaspadai pertumbuhan awan Cumulonimbus yang berisiko mengganggu penerbangan. Wilayah yang disebut meliputi Sumatra, Jawa, Kalimantan, Sulawesi, Maluku, dan Papua. Pengguna transportasi udara diimbau memperbarui informasi dari bandara dan maskapai sebelum berangkat.",
      "Pada hari yang sama, BMKG juga memprakirakan hujan sedang hingga lebat di sejumlah wilayah Indonesia.",
      { list: [
        "Pantau prakiraan cuaca resmi BMKG secara berkala.",
        "Hindari beraktivitas di sekitar pohon besar atau tepi sungai saat hujan deras.",
        "Penumpang pesawat sebaiknya mengecek status penerbangan sebelum ke bandara."
      ] },
      "Sumber: Media Indonesia, BeritaNasional.com. Daftar sembilan provinsi mengikuti rilis resmi BMKG, cek ulang sebelum menayangkan."
    ]
  },
  {
    slug: "bnpb-113-juta-orang-berpotensi-terdampak-banjir-longsor",
    title: "BNPB: 113 Juta Orang Berpotensi Terdampak Hujan Lebat, Banjir, dan Longsor",
    subtitle: "Sebanyak 202 kabupaten dan kota juga berpotensi mengalami tanah longsor hingga awal 2027.",
    category: "Nasional",
    author: "Redaksi Lynx",
    date: "2026-11-30",
    image: "assets/images/Nasional/banjir.png",
    caption: "(Threads @nissabahrii)",
    content: [
      "Badan Nasional Penanggulangan Bencana (BNPB) mengimbau masyarakat meningkatkan kesiapsiagaan. Lembaga itu mencatat 113 juta orang berpotensi terdampak hujan lebat, banjir, dan tanah longsor, serta 202 kabupaten dan kota yang berpotensi mengalami longsor pada akhir 2026 hingga awal 2027.",
      { h: "Ribuan kejadian sepanjang tahun" },
      "Hingga 18 November 2026, BNPB mencatat 2.390 kejadian bencana di Indonesia sejak awal tahun. Memasuki musim hujan, ancaman banjir bandang dan longsor meningkat di sejumlah daerah.",
      { h: "Contoh di daerah" },
      "Di Sumatra Barat, banjir menerjang delapan kabupaten dan kota sepanjang 9-23 November. Genangan dilaporkan surut per 23 November, tetapi ancaman susulan masih ada. Peringatan dini mencatat 139 kecamatan di provinsi itu berstatus rawan bencana hidrometeorologi hingga akhir bulan, sehingga BNPB menyiapkan modifikasi cuaca.",
      "Longsor juga menewaskan satu orang di Bali pada awal pekan lalu, dan kejadian serupa dilaporkan di Tasikmalaya, Jawa Barat. Di Banyumas, Jawa Tengah, hujan deras pada 15 November memicu 11 kejadian bencana dan menewaskan satu warga.",
      { h: "Kenali tanda awal" },
      "Pada 27 November, BNPB juga mengingatkan warga untuk mengenali delapan tanda awal tanah longsor dan banjir. Warga diminta segera mengungsi dan mengikuti arahan petugas jika tanda-tanda itu muncul.",
      "Sumber: Jawa Pos, InfoPublik, Antara, Okezone, Metro TV. Jumlah korban dan wilayah terdampak dapat berubah, perbarui sebelum menayangkan."
    ]
  },

];
