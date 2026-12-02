(function () {
  'use strict';
  if (document.getElementById('gxi-case-study-launch')) return;

  const questions = [
    {
      id: 71, topic: 'Posisi Strategis Indonesia sebagai Poros Maritim Dunia', level: 'Sedang',
      case: 'Indonesia berada di antara Samudra Hindia dan Pasifik serta di antara Benua Asia dan Australia. Kapal pada foto menggambarkan aktivitas pelayaran yang menjadi bagian dari jaringan perdagangan laut. Pemerintah ingin meningkatkan manfaat ekonomi posisi tersebut tanpa mengabaikan keselamatan pelayaran dan ekosistem laut.',
      prompt: 'Kebijakan yang paling tepat untuk memanfaatkan posisi strategis Indonesia sebagai poros maritim adalah ...',
      photo: { file: 'ContainerShip.jpg', author: 'Syukrimsw', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:ContainerShip.jpg', desc: 'Kapal kontainer dalam aktivitas pelayaran.' },
      options: [
        { text: 'Memusatkan seluruh kegiatan ekonomi di daratan agar transportasi laut tidak berkembang.', why: 'Pilihan ini mengabaikan karakter kepulauan Indonesia dan peran konektivitas laut.' },
        { text: 'Memperkuat pelabuhan, konektivitas antarpulau, keselamatan pelayaran, dan pengelolaan laut berkelanjutan.', correct: true, why: 'Posisi silang dua samudra dan dua benua memberi peluang perdagangan dan konektivitas, tetapi membutuhkan infrastruktur, keselamatan, dan tata kelola laut.' },
        { text: 'Membatasi pelayaran antarpulau agar sumber daya laut tidak dimanfaatkan masyarakat.', why: 'Pembatasan menyeluruh justru melemahkan konektivitas dan mata pencaharian; yang diperlukan adalah pemanfaatan terukur.' },
        { text: 'Mengutamakan jalur udara dan menghentikan pembangunan pelabuhan di wilayah kepulauan.', why: 'Transportasi udara tidak dapat menggantikan kapasitas angkutan laut untuk sebagian besar barang dan koneksi antarpulau.' }
      ],
      explanation: 'Lokasi Indonesia memberi peluang sebagai simpul pelayaran dan perdagangan internasional. Keuntungan geografis hanya dapat dimanfaatkan jika pelabuhan, armada, keamanan, dan konektivitas antarpulau berkembang bersama pengelolaan lingkungan laut.'
    },
    {
      id: 72, topic: 'Pengelolaan Sumber Daya Alam di Indonesia', level: 'Menantang',
      case: 'Foto menunjukkan kawasan lereng yang kehilangan tutupan pohon. Di wilayah hulu seperti ini, pembukaan lahan tanpa konservasi tanah dapat mengubah aliran air ketika hujan lebat. Warga di bagian hilir kemudian mengeluhkan air sungai yang lebih keruh dan meningkatnya sedimentasi.',
      prompt: 'Hubungan sebab-akibat yang paling tepat untuk menjelaskan masalah lingkungan pada kasus tersebut adalah ...',
      photo: { file: 'Deforestasi.png', author: 'Pawinihan', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Deforestasi.png', desc: 'Alih fungsi tutupan hutan di lereng Wilis, Nganjuk.' },
      options: [
        { text: 'Hilangnya vegetasi meningkatkan intersepsi air hujan dan memperkuat ikatan tanah.', why: 'Tutupan vegetasi justru berkurang, sehingga intersepsi dan perlindungan tanah melemah.' },
        { text: 'Pengurangan pohon menurunkan limpasan permukaan karena air hujan langsung menguap.', why: 'Tanpa vegetasi dan serasah, lebih banyak air dapat mengalir di permukaan, bukan otomatis menguap.' },
        { text: 'Berkurangnya akar dan tutupan lahan meningkatkan limpasan, erosi, dan pengangkutan sedimen ke sungai.', correct: true, why: 'Akar membantu mengikat tanah dan tajuk mengurangi energi jatuhnya hujan. Ketika tutupan hilang, tanah lebih mudah tererosi dan sedimen terbawa ke hilir.' },
        { text: 'Sedimentasi sungai hanya dipengaruhi pasang surut laut, sehingga kondisi hutan hulu tidak berkaitan.', why: 'Sedimen sungai dapat berasal dari erosi daerah tangkapan air, termasuk lereng di bagian hulu.' }
      ],
      explanation: 'Deforestasi di lereng dapat mengurangi perlindungan tanah. Rehabilitasi vegetasi, terasering sesuai kontur, pembatasan pembukaan lahan, dan pemantauan DAS merupakan bagian dari pengelolaan yang lebih berkelanjutan.'
    },
    {
      id: 73, topic: 'Pengelolaan Sumber Daya Alam di Indonesia', level: 'Menantang',
      case: 'Foto memperlihatkan tambang terbuka Batu Hijau di Sumbawa. Kegiatan pertambangan menyediakan bahan baku dan lapangan kerja, tetapi pembukaan lahan, timbunan batuan sisa, air asam tambang, serta perubahan bentang alam dapat menimbulkan dampak jangka panjang apabila tidak dikelola.',
      prompt: 'Langkah yang paling tepat dilakukan sebelum dan selama kegiatan pertambangan agar pemanfaatan sumber daya lebih bertanggung jawab adalah ...',
      photo: { file: 'Batu hijau mine.jpg', author: 'Iso1600', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Batu_hijau_mine.jpg', desc: 'Kawasan tambang terbuka Batu Hijau, Sumbawa.' },
      options: [
        { text: 'Memperluas area tambang terlebih dahulu, lalu menilai dampaknya setelah cadangan habis.', why: 'Penilaian terlambat membuat dampak penting sulit dicegah dan biaya pemulihan meningkat.' },
        { text: 'Menghentikan seluruh pemantauan lingkungan setelah izin operasi diterbitkan.', why: 'Dampak lingkungan dapat berubah selama operasi sehingga pemantauan harus berkelanjutan.' },
        { text: 'Memusatkan perhatian pada jumlah produksi karena manfaat ekonomi selalu lebih besar daripada dampak ekologis.', why: 'Manfaat ekonomi tidak menghapus risiko pencemaran, kerusakan lahan, dan konflik sosial.' },
        { text: 'Melakukan AMDAL sebelum kegiatan, mengelola limbah dan air tambang, memantau dampak, serta merencanakan reklamasi.', correct: true, why: 'AMDAL membantu mengidentifikasi dan merencanakan pengelolaan dampak penting sebelum proyek berjalan. Pemantauan dan reklamasi diperlukan selama serta setelah operasi.' }
      ],
      explanation: 'Pertambangan perlu mempertimbangkan manfaat ekonomi, daya dukung lingkungan, kesehatan warga, keselamatan, dan pemulihan lahan. AMDAL, pengelolaan limbah, pemantauan, dan reklamasi merupakan bagian dari rangkaian pengelolaan tersebut.'
    },
    {
      id: 74, topic: 'Flora dan Fauna Indonesia dan Dunia', level: 'Menantang',
      case: 'Orangutan pada foto hidup di ekosistem hutan Kalimantan. Pembukaan hutan untuk berbagai penggunaan lahan dapat memecah habitat menjadi petak-petak kecil. Ketika kelompok satwa terpisah, pergerakan, pencarian pakan, dan perkembangbiakannya menjadi lebih sulit.',
      prompt: 'Tindakan konservasi yang paling sesuai untuk mengatasi ancaman fragmentasi habitat orangutan adalah ...',
      photo: { file: 'Orangután Indonesia.jpg', author: 'PEDROVSA99', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Orangut%C3%A1n_Indonesia.jpg', desc: 'Orangutan di Taman Nasional Tanjung Puting, Kalimantan.' },
      options: [
        { text: 'Memindahkan semua orangutan ke kebun binatang agar tidak lagi bergantung pada hutan.', why: 'Penangkaran dapat membantu kondisi tertentu, tetapi tidak menggantikan pelestarian habitat alami populasi liar.' },
        { text: 'Melindungi habitat alami, memulihkan koridor antarkawasan hutan, dan mengendalikan pembukaan lahan.', correct: true, why: 'Konservasi in situ menjaga satwa di habitat aslinya, sementara koridor membantu menghubungkan populasi yang terfragmentasi.' },
        { text: 'Mengganti hutan alam dengan perkebunan monokultur yang dianggap memiliki fungsi ekologis sama.', why: 'Perkebunan monokultur umumnya tidak menyediakan struktur habitat dan sumber pakan yang setara dengan hutan alam.' },
        { text: 'Meningkatkan akses jalan ke seluruh habitat tanpa pembatasan agar pemantauan lebih mudah.', why: 'Jalan yang tidak terencana dapat mempercepat fragmentasi, perburuan, dan gangguan manusia.' }
      ],
      explanation: 'Konservasi in situ berarti melindungi spesies di habitat aslinya. Perlindungan kawasan, restorasi, koridor satwa, penegakan hukum, dan keterlibatan masyarakat membantu menjaga populasi dalam jangka panjang.'
    },
    {
      id: 75, topic: 'Flora dan Fauna Indonesia dan Dunia', level: 'Sedang',
      case: 'Komodo merupakan satwa endemik yang persebaran alaminya terbatas di beberapa pulau di Nusa Tenggara. Peningkatan kunjungan wisata, perubahan habitat, dan gangguan terhadap sumber pakan menuntut pengelolaan kawasan yang hati-hati.',
      prompt: 'Pendekatan yang paling tepat untuk menjaga kelestarian komodo dan ekosistem tempat hidupnya adalah ...',
      options: [
        { text: 'Melindungi habitat alaminya melalui kawasan konservasi, pengaturan aktivitas wisata, dan pemantauan populasi.', correct: true, why: 'Perlindungan habitat dan pengendalian aktivitas manusia menjaga proses ekologis sekaligus mengurangi tekanan terhadap satwa endemik.' },
        { text: 'Membuka seluruh kawasan sebagai lokasi wisata tanpa pembatasan jumlah pengunjung.', why: 'Kunjungan yang tidak terkendali dapat mengganggu satwa dan merusak habitat.' },
        { text: 'Melepaskan komodo ke semua pulau di Indonesia agar persebarannya menjadi luas.', why: 'Pelepasan di luar habitat alami dapat mengganggu ekosistem dan tidak menjamin kelangsungan hidup satwa.' },
        { text: 'Mengubah seluruh habitat menjadi lahan pertanian agar masyarakat tidak bergantung pada pariwisata.', why: 'Alih fungsi habitat akan mempersempit ruang hidup satwa yang persebarannya memang terbatas.' }
      ],
      explanation: 'Spesies endemik dengan wilayah persebaran terbatas rentan terhadap gangguan habitat. Konservasi in situ, pengelolaan wisata, pemantauan, dan dukungan masyarakat lokal menjadi bagian penting perlindungannya.'
    },
    {
      id: 76, topic: 'Flora dan Fauna Indonesia dan Dunia', level: 'Sedang',
      case: 'Sebuah tim peneliti membandingkan dua wilayah. Wilayah A memiliki suhu hangat sepanjang tahun, curah hujan tinggi hampir setiap bulan, tajuk pohon bertingkat, dan keanekaragaman spesies yang besar. Wilayah B memiliki musim kering panjang dan vegetasi yang lebih jarang.',
      prompt: 'Faktor geografis yang paling kuat menjelaskan perbedaan tipe vegetasi kedua wilayah tersebut adalah ...',
      photo: { file: 'Tropical rain forest.jpg', author: 'RED', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Tropical_rain_forest.jpg', desc: 'Hutan hujan tropis di Jawa Barat.' },
      options: [
        { text: 'Perbedaan iklim, terutama pola curah hujan dan suhu sepanjang tahun.', correct: true, why: 'Curah hujan tinggi dan suhu hangat mendukung hutan hujan tropis yang rapat, sedangkan musim kering panjang membatasi pertumbuhan vegetasi.' },
        { text: 'Perbedaan garis bujur semata, karena garis bujur menentukan jumlah hujan tahunan.', why: 'Garis bujur terutama digunakan untuk menentukan waktu. Pola vegetasi lebih langsung dipengaruhi iklim dan kondisi lingkungan.' },
        { text: 'Perbedaan bahasa penduduk, karena bahasa menentukan struktur tajuk hutan.', why: 'Bahasa tidak menjadi faktor fisik utama persebaran bioma.' },
        { text: 'Perbedaan jumlah penduduk saja, tanpa mempertimbangkan kondisi alam.', why: 'Aktivitas manusia berpengaruh, tetapi data suhu dan hujan dalam kasus menunjukkan peran kuat faktor iklim.' }
      ],
      explanation: 'Persebaran bioma dunia banyak dipengaruhi iklim, khususnya suhu dan curah hujan. Kondisi iklim memengaruhi jenis tumbuhan yang mampu tumbuh dan kemudian membentuk habitat bagi satwa.'
    },
    {
      id: 77, topic: 'Pengelolaan Sumber Daya Alam di Indonesia', level: 'Sedang',
      case: 'Desa pesisir pada foto memiliki kawasan mangrove di sepanjang muara. Warga melihat bahwa bagian pantai yang masih memiliki vegetasi mangrove cenderung lebih terlindung dari gelombang, sementara akar mangrove juga menjadi tempat hidup berbagai organisme kecil.',
      prompt: 'Fungsi ekologis mangrove yang paling tepat untuk dipertahankan melalui rehabilitasi kawasan tersebut adalah ...',
      photo: { file: 'Benoa Bali Indonesia-Mangrove-forest-01.jpg', author: 'CEphoto, Uwe Aranas', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Benoa_Bali_Indonesia-Mangrove-forest-01.jpg', desc: 'Hutan mangrove di Benoa, Bali.' },
      options: [
        { text: 'Mempercepat abrasi pantai dan mengurangi tempat berlindung biota muda.', why: 'Mangrove yang sehat justru membantu mengurangi energi gelombang dan menyediakan habitat bagi biota.' },
        { text: 'Menghilangkan seluruh sedimen dari muara sehingga pantai tidak mengalami perubahan.', why: 'Mangrove dapat menangkap sedimen, tetapi tidak menghilangkan seluruh proses sedimentasi alamiah.' },
        { text: 'Meredam energi gelombang, membantu menahan sedimen, dan menyediakan habitat pembesaran bagi biota pesisir.', correct: true, why: 'Akar mangrove memperlambat aliran air, membantu menstabilkan sedimen, dan menjadi habitat penting bagi ikan serta organisme pesisir.' },
        { text: 'Menggantikan semua fungsi terumbu karang dan padang lamun di perairan pesisir.', why: 'Mangrove, terumbu karang, dan padang lamun memiliki fungsi yang saling melengkapi, bukan saling menggantikan sepenuhnya.' }
      ],
      explanation: 'Mangrove memberikan perlindungan pesisir, menyimpan karbon, membantu menjaga kualitas habitat, dan menjadi tempat asuhan bagi berbagai biota. Rehabilitasi perlu memperhatikan kesesuaian lokasi dan keterlibatan masyarakat.'
    },
    {
      id: 78, topic: 'Ketahanan Pangan, Industri, dan Energi', level: 'Sedang',
      case: 'Foto memperlihatkan petani mengelola sawah di Jawa. Pada beberapa lahan miring, petani membentuk teras dan mengatur aliran air agar tanah tidak mudah hanyut. Cara ini juga membantu mempertahankan produktivitas lahan untuk musim tanam berikutnya.',
      prompt: 'Manfaat utama penerapan terasering pada lahan pertanian miring adalah ...',
      photo: { file: 'Rice terraces in Java - Indonesia.jpg', author: 'Thomas Fuhrmann', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Rice_terraces_in_Java_-_Indonesia.jpg', desc: 'Lahan pertanian padi di Jawa.' },
      options: [
        { text: 'Memperbesar kecepatan aliran permukaan agar unsur hara cepat terbawa ke hilir.', why: 'Aliran yang semakin cepat justru memperbesar risiko erosi dan kehilangan tanah subur.' },
        { text: 'Mengurangi panjang dan kemiringan efektif lereng sehingga limpasan melambat dan erosi berkurang.', correct: true, why: 'Terasering memecah panjang lereng, memperlambat aliran air, dan membantu menahan tanah serta air di lahan.' },
        { text: 'Menghilangkan kebutuhan pengelolaan air dan pemeliharaan tanah pada seluruh musim.', why: 'Terasering tetap membutuhkan perawatan saluran, pematang, dan pengaturan air.' },
        { text: 'Mengubah sawah menjadi kawasan industri tanpa kehilangan fungsi produksi pangan.', why: 'Alih fungsi lahan industri justru dapat mengurangi lahan produksi pangan.' }
      ],
      explanation: 'Terasering merupakan salah satu teknik konservasi tanah dan air di lahan miring. Teknik ini membantu mengurangi erosi, mempertahankan lapisan tanah atas, dan mendukung keberlanjutan produksi pangan.'
    },
    {
      id: 79, topic: 'Ketahanan Pangan, Industri, dan Energi', level: 'Menantang',
      case: 'Sebuah wilayah di Nusa Tenggara mengembangkan pembangkit listrik tenaga panas bumi seperti pada foto. Wilayah tersebut berada pada jalur aktivitas vulkanik. Pemerintah daerah ingin mengurangi ketergantungan pada bahan bakar fosil, tetapi juga harus menjaga sumber air dan lingkungan sekitar proyek.',
      prompt: 'Penjelasan paling tepat mengenai sumber energi yang dimanfaatkan pembangkit tersebut adalah ...',
      photo: { file: 'Pembangkit Listrik Tenaga Panas Bumi (PLTP) di Sokoria, Ende, NTT.jpg', author: 'Selisik', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Pembangkit_Listrik_Tenaga_Panas_Bumi_(PLTP)_di_Sokoria,_Ende,_NTT.jpg', desc: 'Pembangkit listrik tenaga panas bumi di Sokoria, Ende, Nusa Tenggara Timur.' },
      options: [
        { text: 'Energi fosil yang berasal dari pembakaran batu bara di lapisan kerak bumi.', why: 'Panas bumi tidak diperoleh melalui pembakaran batu bara.' },
        { text: 'Energi pasang surut yang memanfaatkan perbedaan tinggi muka air laut.', why: 'Pembangkit pasang surut memanfaatkan dinamika laut, bukan panas dari dalam bumi.' },
        { text: 'Energi angin yang menggerakkan turbin pada puncak gunung.', why: 'Energi angin menggunakan gerak udara untuk memutar turbin.' },
        { text: 'Energi panas bumi yang memanfaatkan panas dari dalam bumi untuk menghasilkan uap atau fluida penggerak turbin.', correct: true, why: 'Wilayah vulkanik berpotensi memiliki sumber panas bumi. Uap atau fluida panas digunakan untuk menggerakkan turbin dan menghasilkan listrik.' }
      ],
      explanation: 'Panas bumi termasuk energi terbarukan karena memanfaatkan panas dari dalam bumi. Pengembangan tetap memerlukan kajian geologi, pengelolaan fluida dan air, pemantauan lingkungan, serta keterlibatan masyarakat.'
    },
    {
      id: 80, topic: 'Ketahanan Pangan, Industri, dan Energi', level: 'Menantang',
      case: 'Kabupaten Arunika menghasilkan singkong dalam jumlah besar, tetapi harga bahan baku sering turun ketika panen raya dan naik ketika pasokan berkurang. Sebuah koperasi ingin bekerja sama dengan industri pengolahan tepung dan makanan lokal agar hasil tani memiliki nilai tambah serta pasokan bahan baku lebih stabil.',
      prompt: 'Strategi yang paling tepat untuk memperkuat ketahanan pangan sekaligus mengembangkan industri berbasis potensi lokal adalah ...',
      options: [
        { text: 'Membangun kemitraan petani dan industri, memperbaiki penyimpanan serta pengolahan, dan melakukan diversifikasi produk pangan.', correct: true, why: 'Kemitraan, penyimpanan, pengolahan, dan diversifikasi membantu mengurangi kehilangan hasil, menstabilkan pasokan, serta meningkatkan nilai tambah dan pendapatan.' },
        { text: 'Menghentikan semua produksi singkong dan mengganti seluruh lahan dengan satu komoditas ekspor.', why: 'Ketergantungan pada satu komoditas meningkatkan risiko ketika harga atau kondisi produksi berubah.' },
        { text: 'Menjual seluruh hasil panen sebagai bahan mentah tanpa pengolahan dan tanpa fasilitas penyimpanan.', why: 'Cara ini membatasi nilai tambah lokal dan membuat petani lebih rentan terhadap fluktuasi harga saat panen.' },
        { text: 'Mengurangi kerja sama dengan petani lokal dan hanya mengandalkan pasokan pangan dari luar daerah.', why: 'Ketergantungan pasokan luar dapat meningkatkan kerentanan ketika distribusi terganggu dan tidak mengembangkan potensi setempat.' }
      ],
      explanation: 'Ketahanan pangan tidak hanya ditentukan oleh jumlah produksi. Ketersediaan, akses, pemanfaatan, dan stabilitas pasokan perlu diperkuat melalui penyimpanan, pengolahan, distribusi, diversifikasi, dan kemitraan yang adil.'
    }
  ];

  const style = document.createElement('style');
  style.textContent = [
    '#gxi-case-study-launch{position:fixed;right:18px;bottom:18px;z-index:9998;border:0;border-radius:999px;padding:13px 18px;background:#153f38;color:#fff;font:700 14px/1.2 Arial,sans-serif;box-shadow:0 8px 28px #102d2a38;cursor:pointer}',
    '#gxi-case-study-launch:hover{background:#236b5e}',
    '#gxi-case-study-overlay{position:fixed;inset:0;z-index:9999;background:#101b1beF;padding:18px;overflow:auto;font-family:Arial,sans-serif;color:#173b36}',
    '#gxi-case-study-overlay[hidden]{display:none}',
    '.gxi-shell{width:min(920px,100%);margin:20px auto;background:#f7f9f6;border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #0005}',
    '.gxi-head{background:#153f38;color:#fff;padding:22px 25px;display:flex;justify-content:space-between;gap:14px;align-items:flex-start}',
    '.gxi-head h2{font-size:22px;margin:0 0 6px}.gxi-head p{font-size:13px;line-height:1.5;margin:0;color:#d3e5de}',
    '.gxi-close{border:1px solid #ffffff66;background:transparent;color:#fff;border-radius:8px;padding:8px 12px;cursor:pointer;font-weight:700}',
    '.gxi-progress{height:6px;background:#dce7e0}.gxi-progress span{display:block;height:100%;background:#d7a85b;width:0;transition:width .2s}',
    '.gxi-content{padding:22px 25px 26px}.gxi-meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:14px;color:#60746d;font-size:12px}',
    '.gxi-tag{display:inline-block;border-radius:20px;padding:5px 10px;background:#e7efe9;color:#245b4c;font-weight:700}',
    '.gxi-case{border:1px solid #d9e4dc;border-left:4px solid #2a7666;border-radius:10px;background:#fff;padding:15px 17px;margin:12px 0 16px}',
    '.gxi-case b{display:block;color:#2a7666;font-size:10px;letter-spacing:1.2px;margin-bottom:7px}.gxi-case p{font-size:14px;line-height:1.75;color:#344b43;margin:0}',
    '.gxi-photo{margin:14px 0 17px;border:1px solid #dbe4dd;background:#fff;border-radius:12px;overflow:hidden}',
    '.gxi-photo img{display:block;width:100%;max-height:390px;object-fit:cover;background:#e5ece7}',
    '.gxi-photo figcaption{padding:9px 12px;font-size:11px;line-height:1.55;color:#64756d}',
    '.gxi-photo a{color:#17665b;text-decoration:underline}',
    '.gxi-prompt{font-size:17px;line-height:1.55;margin:15px 0 13px;color:#173b36;font-weight:700}',
    '.gxi-options{display:grid;gap:9px}.gxi-option{display:flex;gap:11px;align-items:flex-start;width:100%;border:1px solid #d8e2dc;border-radius:10px;background:#fff;padding:12px 14px;text-align:left;color:#263f36;font:14px/1.55 Arial,sans-serif;cursor:pointer}',
    '.gxi-option:hover:not(:disabled){border-color:#3b8473;background:#f0f7f2}.gxi-option:disabled{cursor:default;opacity:1}',
    '.gxi-letter{flex:0 0 27px;height:27px;display:grid;place-items:center;border-radius:7px;background:#edf2ee;color:#285c4e;font-weight:800}',
    '.gxi-option.gxi-correct{border-color:#37936a;background:#eaf6ee}.gxi-option.gxi-wrong{border-color:#c87568;background:#fff0ed}',
    '.gxi-feedback{margin-top:15px;padding:14px 16px;background:#edf5ef;border-radius:10px;border:1px solid #d6e8db}',
    '.gxi-feedback strong{color:#215c42;display:block;margin-bottom:5px}.gxi-feedback p{font-size:13px;line-height:1.7;color:#3d5549;margin:0}',
    '.gxi-rationale{font-size:12px;color:#617269;line-height:1.5;margin:10px 0 0}',
    '.gxi-actions{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:20px}',
    '.gxi-btn{border:0;border-radius:9px;padding:11px 16px;background:#1d6254;color:#fff;font-weight:700;cursor:pointer}.gxi-btn:disabled{opacity:.4;cursor:not-allowed}.gxi-btn.alt{background:#e7eee9;color:#245747}',
    '.gxi-result{text-align:center;background:#fff;border:1px solid #dbe5dd;padding:28px;border-radius:14px}.gxi-result strong{display:block;font-size:42px;color:#1b6d58;margin:8px 0}.gxi-result p{font-size:14px;line-height:1.7;color:#50665c}',
    '@media(max-width:600px){#gxi-case-study-overlay{padding:8px}.gxi-shell{margin:5px auto;border-radius:13px}.gxi-head{padding:17px}.gxi-head h2{font-size:18px}.gxi-content{padding:16px}.gxi-photo img{max-height:260px}.gxi-prompt{font-size:16px}.gxi-option{font-size:13px;padding:11px}.gxi-actions{flex-wrap:wrap}#gxi-case-study-launch{right:12px;bottom:12px;padding:12px 14px;font-size:12px}}'
  ].join('');
  document.head.appendChild(style);

  const launcher = document.createElement('button');
  launcher.id = 'gxi-case-study-launch';
  launcher.type = 'button';
  launcher.textContent = '+ 10 Studi Kasus';
  launcher.setAttribute('aria-label', 'Buka 10 soal pilihan ganda studi kasus tambahan');
  document.body.appendChild(launcher);

  const overlay = document.createElement('div');
  overlay.id = 'gxi-case-study-overlay';
  overlay.hidden = true;
  overlay.innerHTML = '<div class="gxi-shell" role="dialog" aria-modal="true" aria-labelledby="gxi-title"><div class="gxi-head"><div><h2 id="gxi-title">10 Soal Studi Kasus Geografi XI</h2><p>Tambahan 10 pilihan ganda berbasis analisis situasi, foto, dan konteks wilayah Indonesia.</p></div><button class="gxi-close" type="button" id="gxi-close">Tutup</button></div><div class="gxi-progress"><span id="gxi-bar"></span></div><div class="gxi-content"><div id="gxi-question"></div><div class="gxi-actions"><button class="gxi-btn alt" type="button" id="gxi-prev">← Sebelumnya</button><div><button class="gxi-btn" type="button" id="gxi-next" disabled>Berikutnya →</button></div></div></div></div>';
  document.body.appendChild(overlay);

  const $ = id => document.getElementById(id);
  const storageKey = 'geoready-xi-photo-cases-v1';
  let answers = new Array(questions.length).fill(null);
  let current = 0;
  let showingResult = false;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (Array.isArray(saved.answers) && saved.answers.length === questions.length) answers = saved.answers;
    if (Number.isInteger(saved.current)) current = Math.max(0, Math.min(questions.length - 1, saved.current));
  } catch (_) {}

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify({ answers: answers, current: current })); } catch (_) {}
  }
  function countCorrect() {
    return answers.reduce((sum, value, index) => sum + (value !== null && questions[index].options[value].correct ? 1 : 0), 0);
  }
  function render() {
    showingResult = false;
    const q = questions[current];
    const given = answers[current];
    $('gxi-bar').style.width = (answers.filter(x => x !== null).length / questions.length * 100) + '%';
    $('gxi-prev').disabled = current === 0;
    $('gxi-next').disabled = given === null;
    $('gxi-next').textContent = current === questions.length - 1 ? 'Lihat hasil →' : 'Berikutnya →';
    const root = $('gxi-question');
    root.innerHTML = '';
    const meta = document.createElement('div');
    meta.className = 'gxi-meta';
    const left = document.createElement('span');
    left.innerHTML = '<span class="gxi-tag">Studi kasus ' + (current + 1) + ' dari ' + questions.length + '</span> &nbsp; ' + q.level;
    const right = document.createElement('span');
    right.textContent = q.topic;
    meta.append(left, right);
    root.appendChild(meta);

    if (q.photo) {
      const figure = document.createElement('figure');
      figure.className = 'gxi-photo';
      const img = document.createElement('img');
      img.loading = 'eager';
      img.alt = q.photo.desc;
      img.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(q.photo.file) + '?width=1200';
      img.onerror = function () {
        figure.style.display = 'none';
        const note = document.createElement('p');
        note.className = 'gxi-rationale';
        note.textContent = 'Foto tidak dapat dimuat pada perangkat ini. Konteks kasus tetap dapat dikerjakan.';
        root.insertBefore(note, caseBox);
      };
      const cap = document.createElement('figcaption');
      const source = document.createElement('a');
      source.href = q.photo.source;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = 'Foto: ' + q.photo.author + ', Wikimedia Commons (' + q.photo.license + ')';
      const license = document.createElement('a');
      license.href = q.photo.license === 'CC BY-SA 3.0'
        ? 'https://creativecommons.org/licenses/by-sa/3.0/'
        : q.photo.license === 'CC BY-SA 4.0'
          ? 'https://creativecommons.org/licenses/by-sa/4.0/'
          : 'https://creativecommons.org/licenses/by/4.0/';
      license.target = '_blank';
      license.rel = 'noopener noreferrer';
      license.textContent = q.photo.license;
      cap.append(source, document.createTextNode(' · Lisensi '), license, document.createTextNode(' · Foto ditampilkan tanpa perubahan.'));
      figure.append(img, cap);
      root.appendChild(figure);
    }

    const caseBox = document.createElement('div');
    caseBox.className = 'gxi-case';
    const caseTitle = document.createElement('b');
    caseTitle.textContent = 'KONTEKS KASUS';
    const caseText = document.createElement('p');
    caseText.textContent = q.case;
    caseBox.append(caseTitle, caseText);
    root.appendChild(caseBox);

    const prompt = document.createElement('div');
    prompt.className = 'gxi-prompt';
    prompt.textContent = q.prompt;
    root.appendChild(prompt);

    const options = document.createElement('div');
    options.className = 'gxi-options';
    q.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gxi-option';
      if (given !== null) {
        button.disabled = true;
        if (option.correct) button.classList.add('gxi-correct');
        else if (given === index) button.classList.add('gxi-wrong');
      }
      const letter = document.createElement('span');
      letter.className = 'gxi-letter';
      letter.textContent = 'ABCD'[index];
      const copy = document.createElement('span');
      copy.textContent = option.text;
      button.append(letter, copy);
      button.addEventListener('click', function () {
        if (answers[current] !== null) return;
        answers[current] = index;
        save();
        render();
      });
      options.appendChild(button);
    });
    root.appendChild(options);

    if (given !== null) {
      const feedback = document.createElement('div');
      feedback.className = 'gxi-feedback';
      const title = document.createElement('strong');
      const selectedCorrect = q.options[given].correct;
      title.textContent = selectedCorrect ? 'Jawaban benar!' : 'Jawaban belum tepat.';
      const explanation = document.createElement('p');
      explanation.textContent = q.explanation;
      feedback.append(title, explanation);
      const rationales = document.createElement('div');
      rationales.className = 'gxi-rationale';
      rationales.textContent = q.options.map((o, i) => 'ABCD'[i] + '. ' + o.why).join(' ');
      feedback.appendChild(rationales);
      root.appendChild(feedback);
    }
  }

  function showResult() {
    showingResult = true;
    $('gxi-bar').style.width = '100%';
    $('gxi-prev').disabled = true;
    $('gxi-next').disabled = false;
    $('gxi-next').textContent = 'Ulangi 10 soal';
    const root = $('gxi-question');
    root.innerHTML = '';
    const result = document.createElement('div');
    result.className = 'gxi-result';
    const heading = document.createElement('h3');
    heading.textContent = 'Latihan selesai';
    const score = document.createElement('strong');
    score.textContent = countCorrect() + ' / ' + questions.length;
    const message = document.createElement('p');
    message.textContent = 'Kamu telah menyelesaikan 10 soal tambahan. Baca kembali pembahasan untuk memahami hubungan antara kondisi geografis, pemanfaatan sumber daya, dan keberlanjutan.';
    result.append(heading, score, message);
    root.appendChild(result);
    $('gxi-next').disabled = false;
  }

  function open() {
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (answers.every(x => x !== null)) showResult();
    else {
      const firstUnanswered = answers.findIndex(x => x === null);
      if (firstUnanswered >= 0 && answers[current] !== null) current = firstUnanswered;
      render();
    }
  }
  function close() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    save();
  }

  launcher.addEventListener('click', open);
  $('gxi-close').addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  $('gxi-prev').addEventListener('click', () => { if (current > 0) { current--; save(); render(); } });
  $('gxi-next').addEventListener('click', () => {
    if (showingResult) {
      answers = new Array(questions.length).fill(null);
      current = 0;
      save();
      render();
      return;
    }
    if (answers[current] !== null) {
      if (current === questions.length - 1) {
        showResult();
      } else {
        current++;
        save();
        render();
      }
    }
  });

  // Tambahkan ringkasan tambahan tanpa mengubah isi 70 soal lama.
  const note = document.createElement('div');
  note.style.cssText = 'position:relative;z-index:2;max-width:980px;margin:14px auto;padding:12px 15px;border:1px solid #d5e4dc;border-radius:10px;background:#f0f7f2;color:#245447;font:13px/1.55 Arial,sans-serif';
  note.innerHTML = '<strong>Tambahan latihan:</strong> 70 soal pilihan ganda sebelumnya tetap dipertahankan. Sekarang tersedia 10 soal pilihan ganda studi kasus tambahan, sehingga total bank pilihan ganda menjadi 80 soal. <button type="button" style="margin-left:8px;border:0;border-radius:7px;padding:7px 10px;background:#1d6254;color:white;font-weight:700;cursor:pointer">Buka 10 soal tambahan</button>';
  note.querySelector('button').addEventListener('click', open);
  const main = document.querySelector('main');
  if (main && main.parentNode) main.parentNode.insertBefore(note, main.nextSibling);
  else document.body.insertBefore(note, launcher);

})();