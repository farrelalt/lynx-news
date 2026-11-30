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

/* BERITA TERBARU — 30 NOVEMBER 2026 */
{
  slug: "cristiano-ronaldo-cristiano-jr-latihan-bersama-al-nassr",
  title: "Momen Bersejarah! Cristiano Ronaldo dan Cristiano Jr. Akhirnya Latihan Bersama di Al-Nassr",
  subtitle: "Cristiano Jr. mendapat kesempatan berlatih bersama skuad utama Al-Nassr. Momen ini semakin mendekatkan impian Ronaldo untuk bermain satu tim dengan putranya.",
  category: "Olahraga",
  author: "Tim Olahraga",
  date: "2026-11-30",
  image: "assets/images/olahraga/cr71.png",
  caption: "Cristiano Ronaldo Jr. mengikuti sesi latihan bersama tim utama Al-Nassr. Foto: Al-Nassr.",
  content: [
    "Momen spesial terjadi di lingkungan klub Al-Nassr pada Senin (30/11/2026). Cristiano Ronaldo akhirnya berkesempatan menjalani sesi latihan bersama putra sulungnya, Cristiano Ronaldo Jr., yang mendapat panggilan untuk bergabung dengan skuad utama klub asal Arab Saudi tersebut.",
    "Kabar ini pertama kali ramai diperbincangkan setelah jurnalis transfer ternama Fabrizio Romano mengunggah informasi melalui akun media sosialnya. Romano mengonfirmasi bahwa Cristiano Jr. telah menyelesaikan sesi latihan pertamanya bersama tim utama Al-Nassr pada pagi hari waktu setempat. Ia juga menyebut bahwa pelatih Ange Postecoglou ingin memberikan kesempatan kepada pemain muda untuk berintegrasi dengan skuad senior.",
    { h: "Langkah Baru dalam Perjalanan Cristiano Jr." },
    "Cristiano Jr. yang lahir pada 17 Juni 2010 telah menghabiskan beberapa tahun terakhir dalam lingkungan akademi Al-Nassr sejak kepindahan ayahnya ke Arab Saudi pada 2023. Pemain muda tersebut terus menjalani perkembangan melalui kompetisi kelompok umur dan mendapatkan pengalaman bersama tim nasional kelompok usia Portugal.",
    "Kesempatan berlatih bersama tim utama menjadi perkembangan penting dalam perjalanan kariernya. Ia kini dapat merasakan langsung intensitas latihan bersama pemain senior, termasuk ayahnya sendiri yang telah memiliki pengalaman panjang di level tertinggi sepak bola dunia.",
    "Pemanggilan pemain akademi untuk mengikuti latihan tim utama juga merupakan bagian dari proses pengembangan pemain muda. Namun, kesempatan tersebut tidak otomatis berarti seorang pemain akan langsung mendapatkan tempat dalam pertandingan resmi.",
    { h: "Impian Ronaldo Bermain Bersama Putranya" },
    "Salah satu hal yang membuat kabar ini menarik perhatian penggemar sepak bola adalah impian Cristiano Ronaldo untuk suatu hari bermain bersama putranya dalam satu pertandingan profesional. Ronaldo sebelumnya pernah mengungkapkan keinginannya tersebut, meskipun ia tidak menjadikannya sebagai sesuatu yang harus terjadi.",
    "Bagi Ronaldo, perkembangan dan kebahagiaan putranya tetap menjadi hal utama. Kesempatan berlatih bersama di klub yang sama menjadi pengalaman tersendiri bagi keduanya, terlebih setelah perjalanan panjang Ronaldo membangun karier sepak bola hingga mencapai usia 41 tahun.",
    "Meski demikian, belum ada kepastian bahwa keduanya akan langsung tampil bersama dalam pertandingan resmi Al-Nassr. Cristiano Jr. masih harus menjalani proses pengembangan dan membuktikan kemampuannya untuk bersaing di level senior.",
    "Jika kesempatan tersebut benar-benar terwujud, Ronaldo dan Cristiano Jr. berpeluang menciptakan salah satu momen paling menarik dalam sejarah sepak bola modern: seorang ayah dan anak yang bermain bersama dalam satu tim profesional.",
    "Sumber: Fabrizio Romano, Yahoo Sports, Sky Sport."
  ]
},
/* 1. BARCELONA */
{
  slug: "barcelona-hancurkan-deportivo-raphinha-hattrick",
  title: "Barcelona Hancurkan Deportivo 5-1, Raphinha Cetak Hattrick",
  subtitle: "Kemenangan besar membawa Barcelona unggul lima poin di puncak klasemen LaLiga.",
  category: "Olahraga",
  author: "Tim Olahraga",
  date: "2026-11-30",
  image: "assets/images/olahraga/barcelona1.png",
  caption: "Raphinha merayakan gol bersama rekan setimnya. Foto: FC Barcelona.",
  content: [
    "FC Barcelona meraih kemenangan meyakinkan saat bertandang ke markas Deportivo La Coruña dalam lanjutan LaLiga, Minggu (29/11/2026). Bermain di Stadion ABANCA-Riazor, Barcelona berhasil membawa pulang tiga poin setelah mengalahkan tuan rumah dengan skor telak 5-1.",
    { h: "Raphinha Jadi Bintang Pertandingan" },
    "Lamine Yamal membuka keunggulan Barcelona pada menit kedua sebelum Deportivo menyamakan kedudukan melalui Pierre-Emerick Aubameyang pada menit kesembilan. Dani Olmo kemudian mengembalikan keunggulan Barcelona sebelum babak pertama berakhir.",
    "Memasuki babak kedua, Raphinha mengambil alih perhatian dengan mencetak tiga gol pada menit ke-50, 83, dan 90+1. Penampilan tersebut membuat pemain asal Brasil itu menjadi pemain paling menonjol dalam pertandingan.",
    { h: "Barcelona Makin Kokoh di Puncak" },
    "Tambahan tiga poin membuat Barcelona mengoleksi 39 poin dan unggul lima angka dari Atletico Madrid yang berada di posisi kedua. Kemenangan ini menjadi modal penting menjelang pertemuan mereka dengan Atletico pada pertandingan berikutnya.",
    "Sumber: Reuters, FC Barcelona, LaLiga."
  ]
},
{
  slug: "mbappe-terima-trofi-pichichi-2025-2026",
  title: "Mbappé Terima Trofi Pichichi 2025/2026, Dua Musim Beruntun Jadi Top Skor LaLiga",
  subtitle: "Penyerang Real Madrid tersebut kembali mendapatkan penghargaan pencetak gol terbanyak LaLiga setelah mengakhiri musim dengan koleksi 25 gol.",
  category: "Olahraga",
  author: "Tim Olahraga",
  date: "2026-11-30",
  image: "assets/images/olahraga/mbappe1.png",
  caption: "Kylian Mbappé menerima penghargaan Pichichi sebagai pencetak gol terbanyak LaLiga 2025/2026. Foto: Real Madrid.",
  content: [
    "Kylian Mbappé kembali mendapatkan pengakuan atas performanya di kompetisi sepak bola Spanyol. Penyerang Real Madrid tersebut menerima Trofi Pichichi 2025/2026 dalam acara penghargaan sepak bola Spanyol yang berlangsung di Barcelona pada Senin (30/11/2026). Penghargaan tersebut diberikan kepada pemain yang berhasil mencatatkan jumlah gol terbanyak di kompetisi LaLiga selama satu musim.",
    "Penghargaan ini menjadi pencapaian istimewa bagi Mbappé karena berhasil mempertahankan statusnya sebagai pencetak gol terbanyak LaLiga selama dua musim berturut-turut. Pada musim 2025/2026, pemain asal Prancis tersebut mengakhiri kompetisi dengan torehan 25 gol dari 31 pertandingan.",
    { h: "Unggul dari Para Pesaing di LaLiga" },
    "Mbappé berhasil mengungguli Vedat Muriqi dari Mallorca yang mencatatkan 23 gol. Sementara itu, Ante Budimir menempati posisi berikutnya dengan koleksi 17 gol. Perolehan tersebut menunjukkan konsistensi Mbappé dalam menjaga produktivitasnya sepanjang kompetisi.",
    "Catatan 25 gol tersebut juga memperlihatkan kontribusinya sebagai salah satu pemain paling produktif di lini serang Real Madrid. Meskipun perjalanan klub pada musim tersebut tidak sepenuhnya berjalan sesuai harapan, performa individu Mbappé tetap menjadi salah satu pencapaian penting.",
    { h: "Menyamai Catatan Legenda Real Madrid" },
    "Keberhasilan meraih Pichichi untuk kedua kalinya secara beruntun membuat Mbappé masuk dalam kelompok pemain Real Madrid yang pernah mencapai pencapaian serupa. Sebelumnya, nama-nama besar seperti Alfredo Di Stéfano, Ferenc Puskás, Amancio, Hugo Sánchez, dan Cristiano Ronaldo juga pernah mencatatkan prestasi tersebut.",
    "Dalam dua musim bersama Real Madrid, Mbappé telah mencetak 56 gol dari 65 pertandingan LaLiga. Statistik ini memperlihatkan bagaimana kontribusinya terus menjadi bagian penting dari kekuatan serangan Los Blancos.",
    "Penghargaan Pichichi 2025/2026 sekaligus menjadi motivasi bagi Mbappé untuk mempertahankan performanya pada musim berikutnya. Kini, perhatian akan tertuju pada kemampuannya untuk kembali bersaing dalam perebutan gelar pencetak gol terbanyak LaLiga.",
    "Sumber: Real Madrid, Grada3, Europa Press."
  ]
},
/* 2. SIDANG ETIK LISTYO SIGIT */
{
  slug: "listyo-sigit-absen-sidang-etik-delapan-saksi",
  title: "Listyo Sigit Kembali Absen, Sidang Etik Polri Hadirkan Delapan Saksi",
  subtitle: "Sidang Komisi Kode Etik Polri tetap berlangsung meski mantan Kapolri tidak menghadiri pemeriksaan.",
  category: "Nasional",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/Nasional/sigit1.jpg",
  caption: "Sidang Komisi Kode Etik Polri. Foto: Antara/Asprilla Dwi Adha)",
  content: [
    "Mantan Kapolri Jenderal Listyo Sigit Prabowo kembali tidak menghadiri sidang Komisi Kode Etik Profesi Polri (KKEP) yang dijadwalkan berlangsung pada Senin (30/11/2026). Meski demikian, proses persidangan tetap dilanjutkan dengan agenda pemeriksaan sejumlah saksi.",
    { h: "Delapan Personel Polri Dihadirkan" },
    "Karo Penmas Divisi Humas Polri Brigjen Trunoyudo Wisnu Andiko menyampaikan bahwa terdapat delapan personel kepolisian yang dijadwalkan memberikan keterangan. Mereka masing-masing disebut dengan inisial SU, PG, J, M, EHS, AS, AP, dan FSN.",
    "Pemeriksaan tersebut merupakan bagian dari proses sidang etik yang berkaitan dengan dugaan penyadapan ilegal terhadap Presiden Prabowo Subianto. Listyo sebelumnya juga tidak menghadiri sidang pertama yang dijadwalkan pada 26 November.",
    { h: "Sidang Tetap Berjalan Tanpa Kehadiran" },
    "Polri menyatakan mekanisme persidangan dapat dilanjutkan secara in absentia setelah pemanggilan dilakukan sesuai ketentuan. Pemeriksaan saksi menjadi salah satu tahapan yang tetap dijalankan dalam proses tersebut.",
    "Hingga berita ini disusun, perkembangan mengenai hasil pemeriksaan dan putusan majelis etik masih menunggu keterangan resmi dari Polri.",
    "Sumber: Okezone, Metro TV, Liputan6, Bisnis.com."
  ]
},

/* 3. KASUS PERUNDUNGAN MALANG */
{
  slug: "empat-tersangka-perundungan-siswi-malang-dikeluarkan",
  title: "Empat Tersangka Perundungan Siswi Malang Resmi Dikeluarkan dari Sekolah",
  subtitle: "Wakil Gubernur Jawa Timur memastikan keempat tersangka tidak lagi mengikuti kegiatan belajar maupun ujian.",
  category: "Nasional",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/Nasional/bully1.jpg",
  caption: "SMAN 7 Kota Malang, lokasi sekolah korban. Foto: X (@myshawti)",
  content: [
    "Kasus perundungan yang menewaskan Silva Nur Intania Putri (17), siswi SMAN 7 Kota Malang, kembali menjadi perhatian publik. Perkembangan terbaru menunjukkan bahwa empat anak yang berhadapan dengan hukum (ABH) dan telah ditetapkan sebagai tersangka tidak lagi berstatus sebagai siswa di sekolah masing-masing.",
    { h: "Dipastikan Tidak Mengikuti Ujian" },
    "Wakil Gubernur Jawa Timur Emil Elestianto Dardak memastikan keputusan tersebut telah ditetapkan oleh masing-masing sekolah. Keempat tersangka juga tidak diperbolehkan mengikuti kegiatan belajar mengajar maupun ujian sekolah.",
    "Keempat tersangka diketahui berasal dari sekolah yang berbeda di Kota Malang. Mereka masing-masing berinisial CAN (16), SP (16), IDH (17), dan WRLI (16).",
    { h: "Kasus Masih Menjadi Sorotan" },
    "Keputusan sekolah tersebut menjadi salah satu perkembangan penting setelah kasus yang menimpa Silva memicu perhatian masyarakat terhadap perlindungan anak dan penanganan kekerasan di lingkungan pendidikan.",
    "Publik juga menyoroti pentingnya pengawasan sekolah serta penegakan aturan agar kejadian serupa tidak kembali terulang.",
    "Sumber: TVOne, Media Indonesia, Kumparan."
  ]
},

/* 4. BANJIR PEKANBARU */
{
  slug: "banjir-pekanbaru-rendam-sekolah-dan-permukiman",
  title: "Hujan Deras Rendam Pekanbaru, Sekolah hingga Permukiman Terdampak",
  subtitle: "Sejumlah kawasan terendam banjir setelah hujan deras mengguyur Kota Pekanbaru sejak Minggu malam.",
  category: "Nasional",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/Nasional/banjir1.jpg",
  caption: "Banjir merendam kawasan permukiman di Pekanbaru. Foto: JPNN.",
  content: [
    "Hujan deras yang mengguyur Kota Pekanbaru, Riau, sejak Minggu (29/11) malam hingga Senin (30/11/2026) dini hari menyebabkan sejumlah kawasan terendam banjir. Genangan air dilaporkan mengganggu aktivitas masyarakat, mulai dari permukiman hingga fasilitas pendidikan.",
    { h: "Sekolah Ikut Terendam" },
    "Salah satu lokasi yang terdampak adalah SD Negeri 189 di Jalan Cipta Karya, Pekanbaru. Air dilaporkan mencapai ketinggian dada orang dewasa sehingga mengganggu aktivitas sekolah dan membuat kegiatan belajar harus diliburkan.",
    "Selain sekolah, sejumlah rumah warga juga terendam. Masyarakat terpaksa mengamankan barang-barang berharga untuk menghindari kerusakan akibat air yang masuk ke dalam rumah.",
    { h: "Sejumlah Jalan Tergenang" },
    "Banjir juga dilaporkan terjadi di Jalan HR Soebrantas, Jalan Sudirman ujung, Jalan Ahmad Dahlan, Jalan Nenas, dan Jalan Nuri. Kondisi tersebut menyebabkan arus lalu lintas di beberapa titik terganggu.",
    "Pemerintah daerah mengimbau masyarakat tetap waspada terhadap potensi hujan lanjutan dan menghindari jalur yang masih tergenang.",
    "Sumber: DetikSumut, Media Center Riau, Media Indonesia."
  ]
},

/* 5. STATUS SIAGA RIAU */
{
  slug: "riau-siaga-darurat-bencana-67-hari",
  title: "Riau Tetapkan Status Siaga Darurat Bencana Selama 67 Hari",
  subtitle: "Pemerintah daerah meningkatkan kesiapsiagaan menghadapi banjir, longsor, dan bencana hidrometeorologi.",
  category: "Nasional",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/Nasional/hujan.png",
  caption: "Petugas mengatur lalu lintas di kawasan banjir Pekanbaru. Foto: Ilustrasi.",
  content: [
    "Pemerintah Provinsi Riau menetapkan status Siaga Darurat Penanggulangan Bencana Hidrometeorologi Basah selama 67 hari, terhitung mulai 26 November 2026 hingga 31 Januari 2027. Kebijakan tersebut dilakukan sebagai langkah antisipasi menghadapi meningkatnya potensi bencana selama musim hujan.",
    { h: "Banjir dan Longsor Jadi Ancaman" },
    "Kepala BPBD dan Pemadam Kebakaran Riau Edy Afrizal menjelaskan bahwa status siaga tersebut mencakup berbagai potensi bencana, termasuk banjir, tanah longsor, dan pergerakan tanah.",
    "Sejumlah wilayah di Riau juga telah dilaporkan mengalami banjir, antara lain Indragiri Hilir, Indragiri Hulu, Kuantan Singingi, Rokan Hulu, Kota Dumai, dan Pekanbaru.",
    { h: "Upaya Antisipasi Pemerintah" },
    "Penetapan status tersebut tertuang dalam Keputusan Gubernur Riau Nomor 865/XI/2026. Pemerintah daerah diharapkan dapat meningkatkan koordinasi, kesiapan personel, serta penanganan darurat apabila terjadi bencana.",
    "Masyarakat yang tinggal di wilayah rawan banjir dan longsor juga diminta memperhatikan informasi cuaca serta mengikuti arahan petugas setempat.",
    "Sumber: ANTARA, Pemerintah Provinsi Riau."
  ]
},

/* 6. TARGET PLTN INDONESIA */
{
  slug: "indonesia-targetkan-pltn-modular-2032",
  title: "Indonesia Targetkan PLTN Modular Beroperasi Mulai 2032",
  subtitle: "Bangka Belitung dan Kalimantan Barat menjadi kandidat lokasi utama pembangunan pembangkit listrik tenaga nuklir.",
  category: "Nasional",
  author: "Tim Teknologi",
  date: "2026-11-30",
  image: "assets/images/Nasional/pltn.png",
  caption: "Foto: Liputan6.com/Christian",
  content: [
    "Indonesia mulai mempersiapkan rencana pengembangan pembangkit listrik tenaga nuklir (PLTN) modular dengan target pembangunan awal pada 2032. Program ini menjadi salah satu langkah pemerintah dalam mengembangkan sumber energi alternatif untuk mendukung kebutuhan listrik nasional.",
    { h: "Kapasitas Awal 500 Megawatt" },
    "Wakil Ketua MPR RI Eddy Soeparno menyampaikan bahwa tahap awal PLTN modular ditargetkan memiliki kapasitas sebesar 500 megawatt (MW). Kapasitas tersebut direncanakan terbagi menjadi dua unit pembangkit dengan masing-masing kapasitas 250 MW.",
    "Dari sejumlah lokasi potensial yang telah diidentifikasi, Bangka Belitung dan Kalimantan Barat disebut menjadi dua kandidat lokasi utama berdasarkan kajian sementara.",
    { h: "Target Jangka Panjang hingga 2040" },
    "Pemerintah juga memiliki target untuk meningkatkan kapasitas pembangkit listrik tenaga nuklir hingga mencapai 7 gigawatt pada 2040. Untuk merealisasikan rencana tersebut, sejumlah persiapan masih diperlukan, mulai dari kelembagaan, pengembangan sumber daya manusia, hingga penguasaan teknologi.",
    "Rencana ini masih berada dalam tahap persiapan dan kajian. Keputusan mengenai lokasi serta pembangunan akhir tetap bergantung pada proses perencanaan dan persetujuan pemerintah.",
    "Sumber: Liputan6."
  ]
},

/* 7. RUPIAH MELEMAH */
{
  slug: "rupiah-melemah-rp18360-per-dolar-30-november",
  title: "Rupiah Kembali Melemah ke Rp18.360 per Dolar AS",
  subtitle: "Ekspektasi kenaikan suku bunga The Fed menjadi salah satu faktor yang menekan nilai tukar rupiah.",
  category: "Ekonomi",
  author: "Tim Ekonomi",
  date: "2026-11-30",
  image: "assets/images/ekonomi/rupiah.png",
  caption: "Ilustrasi nilai tukar rupiah terhadap dolar AS.",
  content: [
    "Nilai tukar rupiah kembali mengalami tekanan pada pembukaan perdagangan Senin (30/11/2026). Mata uang Garuda tercatat melemah 30 poin atau sekitar 0,16 persen ke level Rp18.360 per dolar Amerika Serikat dibandingkan penutupan perdagangan sebelumnya di Rp18.330.",
    { h: "Sentimen The Fed Tekan Rupiah" },
    "Analis Doo Financial Futures Lukman Leong menyebut pelemahan rupiah berkaitan dengan meningkatnya ekspektasi pasar terhadap kemungkinan kenaikan suku bunga bank sentral Amerika Serikat atau Federal Reserve (The Fed).",
    "Penguatan indeks dolar AS dan imbal hasil obligasi pemerintah Amerika Serikat juga menjadi faktor yang diperhatikan pelaku pasar.",
    { h: "Investor Menanti Data Ekonomi" },
    "Selain perkembangan ekonomi global, pelaku pasar juga mencermati sejumlah data ekonomi domestik yang akan dirilis pada awal Desember, termasuk data inflasi dan perdagangan Indonesia.",
    "Pergerakan rupiah selanjutnya masih dipengaruhi oleh perkembangan kebijakan moneter global dan kondisi ekonomi dalam negeri.",
    "Sumber: ANTARA, Media Indonesia, Liputan6."
  ]
},

/* 8. KIM JONG UN KE CHINA */
{
  slug: "kim-jong-un-kunjungi-china-undangan-xi-jinping",
  title: "Kim Jong Un Akan Kunjungi China atas Undangan Xi Jinping",
  subtitle: "Rencana kunjungan kenegaraan ini menjadi sorotan di tengah perkembangan hubungan diplomatik Asia Timur.",
  category: "Dunia",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/dunia/kimjongun.png",
  caption: "Kim Jong Un dan Xi Jinping dalam pertemuan diplomatik. Foto: ANTARA.",
  content: [
    "Pemimpin Korea Utara Kim Jong Un dikabarkan akan melakukan kunjungan kenegaraan ke China atas undangan Presiden Xi Jinping. Informasi tersebut dikonfirmasi oleh media pemerintah kedua negara pada Senin (30/11/2026).",
    { h: "Kunjungan Kedua dalam Waktu Singkat" },
    "Rencana perjalanan ini menjadi perhatian karena Kim Jong Un sebelumnya juga melakukan kunjungan singkat ke wilayah perbatasan China pada Oktober lalu. Kunjungan terbaru tersebut menunjukkan upaya kedua negara untuk terus menjaga hubungan diplomatik.",
    "Namun, pemerintah China dan Korea Utara belum mengungkapkan secara terperinci tanggal maupun lokasi agenda kunjungan tersebut.",
    { h: "Hubungan China dan Korea Utara" },
    "Perkembangan ini berlangsung di tengah dinamika geopolitik Asia Timur, termasuk hubungan Korea Utara dengan Rusia serta persaingan kepentingan antara China dan Amerika Serikat.",
    "Para pengamat menilai pertemuan kedua pemimpin berpotensi menjadi momentum penting untuk membahas kerja sama bilateral dan perkembangan keamanan kawasan.",
    "Sumber: Yonhap News Agency, Reuters, The Guardian."
  ]
},

/* 9. ASTRONAUT PAKISTAN */
{
  slug: "astronaut-pakistan-kembali-dari-tiangong",
  title: "Astronaut Pertama Pakistan Kembali ke Bumi Usai Misi Bersejarah",
  subtitle: "Muhammad Zeeshan Ali menyelesaikan misi lima hari di stasiun luar angkasa Tiangong milik China.",
  category: "Dunia",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/dunia/astrounout.jpeg",
  caption: "Muhammad Zeeshan Ali setelah kembali ke Bumi. Foto: CNSpaceflight.",
  content: [
    "Astronaut Pakistan Muhammad Zeeshan Ali berhasil kembali ke Bumi pada Senin (30/11/2026) setelah menjalani misi selama lima hari di stasiun luar angkasa Tiangong milik China. Kepulangannya menjadi momen bersejarah bagi program antariksa Pakistan.",
    { h: "Kembali Bersama Dua Astronaut China" },
    "Zeeshan Ali tiba di Bumi menggunakan kapsul Shenzhou-23 bersama dua astronaut China, Zhang Zhiyuan dan Lai Ka-ying. Kapsul tersebut mendarat di lokasi pendaratan Dongfeng, wilayah Mongolia Dalam, China.",
    "Badan antariksa China melaporkan bahwa ketiga awak berada dalam kondisi fisik yang baik setelah proses pendaratan.",
    { h: "Misi Penelitian di Luar Angkasa" },
    "Selama berada di Tiangong, Zeeshan Ali berpartisipasi dalam sejumlah eksperimen ilmiah yang melibatkan kerja sama China dan Pakistan, termasuk penelitian bidang ilmu hayati dan material.",
    "Misi ini menjadikannya orang Pakistan pertama yang mencapai orbit Bumi sekaligus warga negara asing pertama yang mengunjungi stasiun luar angkasa Tiangong.",
    "Sumber: Associated Press, Reuters, Channel News Asia, Radio Pakistan."
  ]
},

/* 10. GEMPA ALASKA */
{
  slug: "gempa-magnitudo-75-guncang-alaska-peringatan-tsunami",
  title: "Gempa M 7,5 Guncang Alaska, Peringatan Tsunami Sempat Dikeluarkan",
  subtitle: "Gempa kuat di Kepulauan Aleutian memicu peringatan tsunami sebelum akhirnya dicabut oleh otoritas.",
  category: "Dunia",
  author: "Redaksi Lynx",
  date: "2026-11-30",
  image: "assets/images/dunia/gempa.png",
  caption: "Ilustrasi aktivitas seismik di wilayah Alaska. Foto: KGW8",
  content: [
    "Gempa bumi berkekuatan magnitudo 7,5 mengguncang wilayah Kepulauan Aleutian di Alaska pada Minggu malam waktu setempat. Guncangan kuat tersebut sempat memicu peringatan tsunami bagi sejumlah wilayah di sekitar kepulauan.",
    { h: "Peringatan Tsunami Dicabut" },
    "Otoritas setempat sempat mengeluarkan peringatan tsunami untuk beberapa kawasan, termasuk Kepulauan Pribilof. Namun, peringatan tersebut kemudian diturunkan dan akhirnya dicabut setelah pemantauan lebih lanjut.",
    "Sistem Peringatan Tsunami Amerika Serikat menyatakan bahwa gempa tersebut tidak menimbulkan ancaman tsunami bagi wilayah pesisir Pasifik lainnya di Amerika Serikat maupun Kanada.",
    { h: "Alaska Termasuk Wilayah Rawan Gempa" },
    "Alaska merupakan salah satu wilayah dengan aktivitas seismik tinggi karena berada di kawasan Cincin Api Pasifik atau Pacific Ring of Fire. Pergerakan lempeng tektonik di kawasan tersebut kerap memicu aktivitas gempa bumi.",
    "Masyarakat di wilayah terdampak tetap diimbau mengikuti informasi resmi dari otoritas setempat mengenai perkembangan aktivitas seismik.",
    "Sumber: Reuters."
  ]
},

/* 11/29 */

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
