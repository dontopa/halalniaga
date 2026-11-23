const dictionary: Record<string, string> = {
  /* ------------------------------------------------------------------ */
  /* Landing content (site.json)                                        */
  /* ------------------------------------------------------------------ */

  // Hero
  'Sabah pilot · UMS student innovation': 'Perintis Sabah · Inovasi pelajar UMS',
  'Source with': 'Dapatkan sumber dengan',
  'confidence.': 'yakin.',
  'Serve with': 'Hidang dengan',
  'certainty.': 'pasti.',
  'HALALNiaga is a digital halal ecosystem for small food vendors — connecting goods suppliers with item-level halal status for fresh chicken, beef and mutton, practical training and a traceable record customers can scan at the stall.':
    'HALALNiaga ialah ekosistem halal digital untuk peniaga makanan kecil. Peniaga dapat mencari pembekal barangan dengan status halal peringkat barangan untuk ayam, daging lembu dan kambing segar, mengikuti latihan praktikal, dan menyimpan rekod boleh dijejak yang boleh diimbas pelanggan di gerai.',
  'Explore the live demo': 'Lihat demo langsung',
  'See how it works': 'Lihat cara ia berfungsi',
  'Programme recognition only. HALALNiaga does not issue halal certification — that remains with JAKIM and the state Islamic authorities.':
    'HALALNiaga hanya memberikan pengiktirafan program, bukan pensijilan halal. Pensijilan halal kekal di bawah JAKIM dan pihak berkuasa agama Islam negeri.',
  'Wet-market first': 'Pasar basah dahulu',
  'Poultry & meat first': 'Ayam & daging dahulu',
  'Installable PWA': 'PWA boleh dipasang',
  'Works offline': 'Berfungsi luar talian',
  'Integrated modules': 'Modul bersepadu',
  'Recognition tiers': 'Tahap pengiktirafan',
  'Wet-ingredient sources': 'Sumber bahan basah',
  'Poultry & meat sources': 'Sumber ayam & daging',
  'Shared record': 'Rekod dikongsi',

  // Problems
  'Suppliers are hard to verify': 'Pembekal sukar disahkan',
  'JAKIM halal certificates and the status of wet ingredients are hard to pin down because suppliers keep changing hands. Vendors end up overlooking whether raw ingredients are halal during the early-morning buy at the wet market.':
    'Sijil halal JAKIM dan status bahan basah sukar dikenal pasti kerana pembekal sering bertukar-tukar ganti, menyebabkan peniaga terlepas pandang untuk menyemak keabsahan halal bahan mentah semasa membuat pembelian awal pagi di pasar basah.',
  'Halal knowledge is uneven': 'Pengetahuan halal tidak sekata',
  'Many vendors still reduce halal to “no pork, no alcohol”, missing slaughter, storage and separation.':
    'Ramai peniaga masih menyempitkan halal kepada “tiada babi, tiada alkohol”, lalu terlepas pandang soal penyembelihan, penyimpanan dan pengasingan.',
  'Certification feels out of reach': 'Pensijilan terasa jauh',
  'A small stall assumes the official process is too complex or expensive to even explore.':
    'Peniaga kecil menganggap proses rasmi terlalu rumit atau mahal, jadi tidak cuba langsung.',
  'Purchase records do not exist': 'Rekod pembelian tiada',
  'Without receipts or supplier references, nobody can prove where the chicken, beef or mutton came from.':
    'Tanpa resit atau rujukan pembekal, tiada siapa dapat membuktikan dari mana ayam, daging lembu atau kambing itu datang.',
  'Cross-contamination is invisible': 'Pencemaran silang tidak kelihatan',
  'Cutting boards, knives and oil are shared every day with no documentation or proper control. The problem is plain when a knife used for raw chicken goes straight to the vegetables without being cleaned.':
    'Papan pemotong, pisau dan minyak dikongsi setiap hari tanpa ada sebarang dokumentasi atau kawalan yang betul. Isu ini jelas kelihatan apabila pisau yang digunakan untuk memotong ayam mentah terus dipakai untuk memotong sayur tanpa dibersihkan terlebih dahulu.',
  'Fresh meat moves faster than paperwork':
    'Daging segar bergerak lebih pantas daripada dokumen',
  'Chicken, beef and mutton are bought several times a week, often from different stalls. A record built for monthly invoices cannot keep up with a wet market.':
    'Ayam, daging lembu dan kambing dibeli beberapa kali seminggu, selalunya daripada gerai berbeza. Rekod yang dibina untuk invois bulanan tidak mampu mengikut rentak pasar basah.',

  // Wet-ingredient cards
  'Poultry & meat': 'Ayam & daging',
  'Chicken, beef, mutton': 'Ayam, daging lembu, kambing',
  '2 sources': '2 sumber',
  '3 suppliers': '3 pembekal',
  'Item-level halal status': 'Status halal peringkat barangan',
  'Slaughter source recorded': 'Sumber penyembelihan direkodkan',
  Seafood: 'Makanan laut',
  'Prawns, fish, shellfish': 'Udang, ikan, kerang-kerangan',
  '1 source': '1 sumber',
  'Certificate renewal due': 'Sijil perlu diperbaharui',
  Produce: 'Hasil segar',
  'Kangkung, tomato, shallots': 'Kangkung, tomato, bawang merah',
  'Market-direct sourcing': 'Perolehan terus dari pasar',
  'Dairy & eggs': 'Tenusu & telur',
  'Grade A eggs, fresh milk': 'Telur gred A, susu segar',
  'Chilled delivery': 'Penghantaran sejuk',

  // Module cards
  'Halal goods finder': 'Carian barangan halal',
  'Search goods suppliers for fresh chicken, beef and mutton by area, then check the halal status of each listed item — because a company certificate does not automatically cover every item.':
    'Cari pembekal barangan untuk ayam, daging lembu dan kambing segar mengikut kawasan, kemudian semak status halal setiap barangan yang tersenarai kerana sijil syarikat tidak semestinya merangkumi setiap barang.',
  'Poultry & meat focus': 'Fokus ayam & daging',
  'Nearest first': 'Terdekat dahulu',
  'Product-level status': 'Status peringkat produk',
  'Item-level status': 'Status peringkat barangan',
  'Halal supplier finder': 'Carian pembekal halal',
  'Search certified and verified suppliers of fresh poultry, meat, seafood, produce, dairy and eggs by area — with a nearest-first list and a wet-ingredients filter.':
    'Cari pembekal ayam, daging, makanan laut, hasil segar, tenusu dan telur yang diperakui dan disahkan mengikut kawasan. Senarai disusun dari yang terdekat, dengan penapis bahan basah.',
  'Wet-market focus': 'Fokus pasar basah',
  'Halal education & training': 'Pendidikan & latihan halal',
  'Six short modules written for busy stalls — foundations, slaughter, ingredients, separation, storage and records.':
    'Enam modul pendek untuk gerai yang sibuk: asas, penyembelihan, bahan, pengasingan, penyimpanan dan rekod.',
  'Video-length lessons': 'Pelajaran sependek video',
  'Scenario quizzes': 'Kuiz senario',
  '80% pass mark': 'Markah lulus 80%',
  'Purchase tracking': 'Penjejakan pembelian',
  'Every receipt becomes evidence: supplier, product, quantity, date and source reference in one traceable log.':
    'Setiap resit menjadi bukti. Pembekal, produk, kuantiti, tarikh dan rujukan sumber tersimpan dalam satu log boleh dijejak.',
  'Receipt numbers': 'Nombor resit',
  'Source verification': 'Pengesahan sumber',
  '30-day view': 'Paparan 30 hari',
  'A recurring eight-point check that surfaces the weakest control and tells the vendor what to fix next.':
    'Semakan lapan perkara secara berkala yang menunjukkan kawalan paling lemah dan memberitahu peniaga apa yang perlu diperbaiki.',
  'Weighted scoring': 'Pemarkahan berwajaran',
  'Corrective actions': 'Tindakan pembetulan',
  '90-day renewal': 'Pembaharuan 90 hari',
  'QR verification': 'Pengesahan QR',
  'A stall-side QR opens the vendor’s programme record — training, sourcing, assessment and last inspection.':
    'Imbas QR di gerai untuk membuka rekod program peniaga: latihan, perolehan, penilaian dan pemeriksaan terakhir.',
  'Customer-facing profile': 'Profil untuk pelanggan',
  'No app required': 'Tiada aplikasi diperlukan',
  'Clear programme disclaimer': 'Penafian program yang jelas',
  'Monitoring & recognition': 'Pemantauan & pengiktirafan',
  'Inspections and re-assessment move vendors through three recognition tiers, with validity periods that expire.':
    'Pemeriksaan dan penilaian semula menentukan tahap pengiktirafan peniaga. Setiap tahap ada tempoh sah yang akan tamat.',
  'Programme inspections': 'Pemeriksaan program',
  'Rolling re-assessment': 'Penilaian semula berterusan',
  'Expiring recognition': 'Pengiktirafan bertempoh',

  // Steps
  'Briefing': 'Briefing',
  'A short online briefing by screen share before anything is registered.':
    'Sesi briefing ringkas dalam talian melalui perkongsian skrin sebelum apa-apa didaftarkan.',
  'Register the stall + SSM licence': 'Daftarkan gerai + lesen SSM',
  'Owner, location, menu, SSM business licence and the ingredients that matter most.':
    'Pemilik, lokasi, menu, lesen perniagaan SSM dan bahan yang paling penting.',
  'Complete halal training': 'Selesaikan latihan halal',
  'Six practical modules, then a scored quiz for each one.':
    'Enam modul praktikal, kemudian satu kuiz bermarkah bagi setiap modul.',
  'Source with evidence': 'Beli dengan bukti',
  'Find goods with verified item-level status and attach every purchase to a source.':
    'Cari barangan dengan status peringkat barangan yang disahkan dan kaitkan setiap pembelian dengan sumbernya.',
  'Assess and correct': 'Nilai dan perbaiki',
  'Run the self-assessment, see the weakest control, close the gap.':
    'Jalankan penilaian kendiri, kenal pasti kawalan paling lemah, kemudian baiki.',
  'Earn recognition': 'Dapatkan pengiktirafan',
  'Publish a QR record, then maintain it through inspections.':
    'Terbitkan rekod QR, kemudian kekalkan melalui pemeriksaan.',

  // Tiers
  'Participant': 'Peserta',
  'Verification': 'Pengesahan',
  'Monitoring': 'Pemantauan',
  'All six training modules completed': 'Semua enam modul latihan selesai',
  'Quiz score of 80% or higher': 'Skor kuiz 80% ke atas',
  'Training record signed by the programme':
    'Rekod latihan ditandatangani oleh program',
  'Certificate of completion': 'Sijil penyempurnaan',
  'Everything in Participant': 'Semua keperluan Peserta',
  'At least 80% of recent purchases are verified goods':
    'Sekurang-kurangnya 80% pembelian terkini ialah barangan yang disahkan',
  'Self-assessment score of 80% or higher':
    'Skor penilaian kendiri 80% ke atas',
  'Participation badge + stall QR code': 'Lencana penyertaan + kod QR gerai',
  'Everything in Verification': 'Semua keperluan Pengesahan',
  'Programme inspection passed within six months':
    'Lulus pemeriksaan program dalam tempoh enam bulan',
  'Re-assessment within the current cycle': 'Penilaian semula dalam kitaran semasa',
  'Monitored badge + published inspection date':
    'Lencana Pemantauan + tarikh pemeriksaan diterbitkan',

  // Packages
  'Basic': 'Basic',
  'Premium': 'Premium',
  'Pro / Biz': 'Pro / Biz',
  'Free': 'Percuma',
  'RM30': 'RM30',
  'RM60–80': 'RM60–80',
  'For every small vendor': 'Untuk setiap peniaga kecil',
  'Once-off · starter kit': 'Sekali bayar · kit permulaan',
  'Per month · suggested': 'Sebulan · cadangan',
  'For small vendors who want basic protection and access.':
    'Untuk peniaga kecil yang ingin perlindungan dan akses asas.',
  'For vendors ready to manage their operation more carefully.':
    'Untuk peniaga yang mahu mengurus operasi dengan lebih tersusun.',
  'For vendors who want fuller guidance and monitoring.':
    'Untuk peniaga yang mahu bimbingan dan pemantauan lebih menyeluruh.',
  'Directory of nearby goods suppliers': 'Direktori pembekal barangan berdekatan',
  'Weekly food-safety and halal reminders':
    'Peringatan keselamatan makanan dan halal setiap minggu',
  'Basic halal food-handling guide': 'Panduan asas pengendalian makanan halal',
  'Tips to prevent cross-contamination': 'Tip mencegah pencemaran silang',
  'Basic consultation through the app or Q&A':
    'Konsultasi asas melalui aplikasi atau ruang soal jawab',
  'Halal news and notifications': 'Berita dan notifikasi berkaitan halal',
  'Everything in Basic': 'Semua kemudahan dalam Basic',
  'Halal Starter Kit': 'Kit permulaan halal',
  'Colour-coded cutting boards by raw-material category':
    'Papan pemotong berwarna mengikut kategori bahan mentah',
  'Storage and packaging labels': 'Pelekat label untuk penyimpanan dan pembungkusan',
  'Premises hygiene monitoring checklist': 'Senarai semak pemantauan kebersihan premis',
  'Purchase record book and supplier details':
    'Buku rekod pembelian dan maklumat pembekal',
  'Mentoring session with a halal consultant':
    'Sesi bimbingan bersama perunding halal',
  'Self-assessment of food-handling practice':
    'Penilaian kendiri amalan pengendalian makanan',
  'Everything in Premium': 'Semua kemudahan dalam Premium',
  'Scheduled premises monitoring visits': 'Lawatan pemantauan premis mengikut jadual',
  'Halal and hygiene self-audit': 'Audit kendiri halal dan kebersihan',
  'Help organising documentation and raw-material records':
    'Bantuan menyusun dokumentasi dan rekod bahan mentah',
  'Guidance on applying for halal certification':
    'Bimbingan permohonan pensijilan halal',
  'Priority access to the goods supplier directory':
    'Akses keutamaan kepada direktori pembekal barangan',
  'Periodic growth assessment and improvement recommendations':
    'Penilaian perkembangan dan cadangan penambahbaikan berkala',
  'Start free': 'Mula percuma',
  'Choose Premium': 'Pilih Premium',
  'Talk to a consultant': 'Hubungi perunding',

  // Pilot areas
  'Pilot core · 24 stalls': 'Teras perintis · 24 gerai',
  'Phase 2 · supplier onboarding': 'Fasa 2 · pendaftaran pembekal',
  'Phase 2 · cold-chain partners': 'Fasa 2 · rakan rantai sejuk',
  'Phase 3 · market vendors': 'Fasa 3 · peniaga pasar',
  'Phase 3 · food trucks': 'Fasa 3 · trak makanan',

  // Beneficiaries
  'Small food vendors': 'Peniaga makanan kecil',
  'A practical route to maintain halal practice, with the evidence built into daily work.':
    'Laluan praktikal untuk mengekalkan amalan halal, dengan bukti yang menjadi sebahagian daripada kerja harian.',
  'Non-Muslim vendors': 'Peniaga bukan Muslim',
  'Clear guidance and a fair, compliance-based route to serve Muslim customers.':
    'Panduan jelas dan laluan saksama berasaskan pematuhan untuk melayani pelanggan Muslim.',
  'Muslim consumers': 'Pengguna Muslim',
  'A QR check at the stall instead of relying on a logo or a rumour.':
    'Semakan QR di gerai, bukan bergantung pada logo atau khabar angin.',
  'Goods suppliers': 'Pembekal barangan',
  'Verified suppliers': 'Pembekal barangan disahkan',
  'A new, reachable market of small vendors looking for trustworthy sources.':
    'Pasaran baharu yang boleh dihubungi, terdiri daripada peniaga kecil yang mencari sumber dipercayai.',
  'Authorities & programme officers': 'Pihak berkuasa & pegawai program',
  'Better records, targeted education and a visible correction trail.':
    'Rekod lebih baik, pendidikan bersasar dan jejak pembetulan yang jelas.',

  // Personas
  'I already keep receipts. I just never had a reason to file them properly.':
    'Saya memang simpan resit. Cuma tiada sebab untuk failkan dengan betul.',
  'Nasi campur stall · Tanjung Aru': 'Gerai nasi campur · Tanjung Aru',
  'I want to do this properly, but it has to fit a two-person kitchen and a 6am prep window.':
    'Saya mahu melakukannya dengan betul, tetapi ia perlu sesuai dengan dapur dua orang dan waktu siap pukul 6 pagi.',
  'Kopitiam owner · Gaya Street': 'Pemilik kopitiam · Jalan Gaya',
  'I don’t need a certificate on the wall. I need to know where the chicken came from.':
    'Saya tidak perlukan sijil di dinding. Saya cuma mahu tahu dari mana ayam itu datang.',
  'Regular customer · Kota Kinabalu': 'Pelanggan tetap · Kota Kinabalu',

  /* ------------------------------------------------------------------ */
  /* Vendor profile (vendor.json)                                       */
  /* ------------------------------------------------------------------ */
  'Nasi campur & local favourites': 'Nasi campur & kegemaran tempatan',
  'Home-style Sabah cooking, sourced with care.':
    'Masakan Sabah gaya rumah, dengan bahan yang dipilih teliti.',

  /* ------------------------------------------------------------------ */
  /* Supplier tags (suppliers.json)                                     */
  /* ------------------------------------------------------------------ */
  'Fresh daily': 'Segar setiap hari',
  'Wet market': 'Pasar basah',
  'Halal slaughter evidence': 'Bukti penyembelihan halal',
  'Beef & mutton': 'Daging lembu & kambing',
  'Vacuum packed': 'Pek vakum',
  'Market-direct': 'Terus dari pasar',
  'Daily harvest': 'Hasil tuaian harian',
  'Grade A eggs': 'Telur gred A',
  'Bulk spices': 'Rempah pukal',
  'Local importer': 'Pengimport tempatan',
  'Product-level records': 'Rekod peringkat produk',
  Supermarket: 'Pasar raya',
  'Mixed brands': 'Pelbagai jenama',
  'Small-batch': 'Kelompok kecil',
  'No alcohol': 'Tanpa alkohol',
  'Farm-to-bottle': 'Dari ladang ke botol',
  'Frozen seafood': 'Makanan laut beku',
  'Bulk supply': 'Bekalan pukal',
  'Awaiting verification': 'Menunggu pengesahan',
  'Dry goods': 'Barang kering',
  'Sauces & condiments': 'Sos & perasa',

  /* ------------------------------------------------------------------ */
  /* Product names (products.json)                                      */
  /* ------------------------------------------------------------------ */
  'Fresh whole chicken': 'Ayam segar seekor',
  'Boneless chicken breast': 'Dada ayam tanpa tulang',
  'Chicken feet': 'Kaki ayam',
  'Beef brisket': 'Daging lembu brisket',
  'Mutton curry cut': 'Kambing potong kari',
  'Minced beef': 'Daging lembu kisar',
  'Ayam segar (Produk A)': 'Ayam segar (Produk A)',
  'Daging lembu (Produk B)': 'Daging lembu (Produk B)',
  'Produk ayam (Produk C)': 'Produk ayam (Produk C)',
  'Fresh chicken (Product A)': 'Ayam segar (Produk A)',
  'Beef (Product B)': 'Daging lembu (Produk B)',
  'Chicken product (Product C)': 'Produk ayam (Produk C)',
  'Example display — not an endorsement of CKS premises.':
    'Contoh paparan — bukan pengesahan status premis CKS.',
  'Added by vendor': 'Ditambah oleh peniaga',
  'Kangkung (water spinach)': 'Kangkung',
  'Local tomatoes': 'Tomato tempatan',
  Shallots: 'Bawang merah',
  'Grade A chicken eggs': 'Telur ayam gred A',
  'Fresh full-cream milk': 'Susu segar penuh krim',
  'Premium fragrant rice': 'Beras wangi premium',
  'Refined palm cooking oil': 'Minyak masak kelapa sawit ditapis',
  'House curry powder': 'Serbuk kari resipi rumah',
  'Small-batch chilli sauce': 'Sos cili kelompok kecil',
  'Naturally brewed soy sauce': 'Kicap ditapai semula jadi',
  'Frozen tiger prawns': 'Udang harimau beku',
  'White peppercorns': 'Lada putih',

  /* ------------------------------------------------------------------ */
  /* Self-assessment questions (seed.ts)                                */
  /* ------------------------------------------------------------------ */
  'Raw meat and ready-to-eat food use separate boards, knives and containers.':
    'Daging mentah dan makanan sedia dimakan menggunakan papan, pisau dan bekas berasingan.',
  'Cross-contamination is the most common avoidable halal risk in small kitchens.':
    'Pencemaran silang ialah risiko halal yang paling biasa dan boleh dielakkan di dapur kecil.',
  'Every main ingredient comes from a supplier whose item-level halal status I can show.':
    'Setiap bahan utama datang daripada pembekal yang status halal peringkat barangan boleh saya tunjukkan.',
  'A product certificate, a verified programme record, or a signed declaration all count.':
    'Sijil produk, rekod program yang disahkan, atau akuan bertandatangan semuanya diterima.',
  'My purchase records and receipts for the last 30 days are complete.':
    'Rekod pembelian dan resit saya untuk 30 hari lepas lengkap.',
  'Records make it possible to trace an ingredient back to its source.':
    'Rekod membolehkan sesuatu bahan dijejak kembali kepada sumbernya.',
  'Chicken, beef and mutton are sourced from halal-slaughtered animals.':
    'Ayam, daging lembu dan kambing diperoleh daripada haiwan yang disembelih secara halal.',
  'The supplier must be able to evidence the source and method of slaughter.':
    'Pembekal mesti dapat membuktikan sumber dan kaedah penyembelihan.',
  'Raw ingredients are stored covered, labelled and at the correct temperature.':
    'Bahan mentah disimpan bertutup, berlabel dan pada suhu yang betul.',
  'Separate raw and cooked food, and keep chilled stock below 4°C.':
    'Asingkan makanan mentah dan masak, dan simpan stok sejuk di bawah 4°C.',
  'I check the halal status of sauces, stock cubes, flavourings and additives.':
    'Saya menyemak status halal sos, kiub stok, perisa dan bahan tambahan.',
  'Ambiguous ingredients such as gelatine, emulsifiers and alcohol-based flavourings need checking.':
    'Bahan samar seperti gelatin, pengemulsi dan perisa berasaskan alkohol perlu disemak.',
  'Everyone handling food at my stall has completed basic halal handling guidance.':
    'Semua yang mengendalikan makanan di gerai saya telah mengikuti panduan asas pengendalian halal.',
  'This includes part-time helpers and family members.':
    'Termasuk pembantu sambilan dan ahli keluarga.',
  'The stall is clean, pest-free and hand-washing facilities are available.':
    'Gerai bersih, bebas perosak, dan ada kemudahan membasuh tangan.',
  'Cleanliness underpins every other halal control.':
    'Kebersihan menjadi asas kepada semua kawalan halal yang lain.',

  /* ------------------------------------------------------------------ */
  /* Training modules (seed.ts)                                         */
  /* ------------------------------------------------------------------ */
  'Halal foundations for food vendors': 'Asas halal untuk peniaga makanan',
  'What halal actually covers — from ingredients and slaughter to handling, storage and trust.':
    'Apa sebenarnya yang diliputi halal: daripada bahan dan penyembelihan hingga pengendalian, penyimpanan dan kepercayaan.',
  'Halal and haram': 'Halal dan haram',
  'Toyyib quality': 'Kualiti toyyib',
  'Your responsibilities': 'Tanggungjawab anda',
  'Myth-busting': 'Betulkan salah faham',
  'Which statement best describes halal food?':
    'Pernyataan manakah paling tepat tentang makanan halal?',
  'Food that contains no pork or alcohol only':
    'Makanan yang sekadar tiada babi atau alkohol',
  'Food that is lawful, clean and safe across the whole supply chain':
    'Makanan yang halal, bersih dan selamat sepanjang rantaian bekalan',
  'Food prepared by a Muslim vendor': 'Makanan yang disediakan oleh peniaga Muslim',
  'Food with a halal logo on the packaging':
    'Makanan yang mempunyai logo halal pada bungkusan',
  'Halal covers source, slaughter, ingredients, handling, storage and hygiene — not only the absence of pork and alcohol.':
    'Halal meliputi sumber, penyembelihan, bahan, pengendalian, penyimpanan dan kebersihan. Ia bukan sekadar ketiadaan babi dan alkohol.',
  'A Malaysian halal certificate is issued by:':
    'Sijil halal Malaysia dikeluarkan oleh:',
  'Any restaurant owner': 'Mana-mana pemilik restoran',
  'The local council only': 'Pihak berkuasa tempatan sahaja',
  'JAKIM or a recognised state Islamic authority':
    'JAKIM atau pihak berkuasa agama Islam negeri yang diiktiraf',
  'The supplier’s customers': 'Pelanggan pembekal',
  'The Malaysian Halal Certification (SPHM) is issued by JAKIM or a recognised MAIN/JAIN. HALALNiaga recognition is not a halal certificate.':
    'Pensijilan Halal Malaysia (SPHM) dikeluarkan oleh JAKIM atau MAIN/JAIN yang diiktiraf. Pengiktirafan HALALNiaga bukan sijil halal.',
  'A product carries a foreign halal logo. What should you do?':
    'Sebuah produk membawa logo halal asing. Apa yang perlu anda lakukan?',
  'Assume it is recognised in Malaysia': 'Anggap ia diiktiraf di Malaysia',
  'Check whether the certifier is recognised by JAKIM':
    'Semak sama ada badan pensijil itu diiktiraf JAKIM',
  'Ignore it — only local logos matter':
    'Abaikan, hanya logo tempatan penting',
  'Rely on the shop assistant’s opinion': 'Bergantung pada pendapat pembantu kedai',
  'Foreign halal certificates must be issued by a certifier recognised by JAKIM to be treated as halal certification in Malaysia.':
    'Sijil halal asing mesti dikeluarkan oleh badan pensijil yang diiktiraf JAKIM untuk dianggap sebagai pensijilan halal di Malaysia.',

  'Meat, poultry and the slaughter question':
    'Daging, ayam dan persoalan penyembelihan',
  'How to verify the source of chicken, beef and mutton, and what evidence to keep.':
    'Cara mengesahkan sumber ayam, daging lembu dan kambing, serta bukti yang perlu disimpan.',
  'Halal slaughter': 'Penyembelihan halal',
  'Supplier evidence': 'Bukti pembekal',
  'Frozen vs fresh': 'Beku berbanding segar',
  'Red flags': 'Tanda bahaya',
  'Which document is the strongest evidence of a halal meat source?':
    'Dokumen manakah bukti terkuat bagi sumber daging halal?',
  'A handwritten note from the driver': 'Nota tulisan tangan daripada pemandu',
  'A valid halal certificate covering the slaughterhouse and product':
    'Sijil halal sah yang meliputi rumah sembelih dan produk',
  'A receipt with no supplier details': 'Resit tanpa butiran pembekal',
  'A verbal assurance from the seller': 'Jaminan lisan daripada penjual',
  'A valid certificate that names the product and slaughterhouse is the strongest evidence. Keep it with the purchase record.':
    'Sijil sah yang menamakan produk dan rumah sembelih ialah bukti terkuat. Simpan bersama rekod pembelian.',
  'Frozen chicken with no label and no supplier reference should be:':
    'Ayam beku tanpa label dan tanpa rujukan pembekal patut:',
  'Used quickly before it spoils': 'Digunakan segera sebelum rosak',
  'Accepted if it looks fresh': 'Diterima jika kelihatan segar',
  'Treated as unverified until the source is evidenced':
    'Dianggap belum disahkan sehingga sumber dibuktikan',
  'Mixed with certified chicken to save cost':
    'Dicampur dengan ayam diperakui untuk menjimatkan kos',
  'Without a traceable source it cannot be treated as halal-verified, even if it looks and smells normal.':
    'Tanpa sumber yang boleh dijejak, ia tidak boleh dianggap disahkan halal walaupun kelihatan dan berbau normal.',
  'Why is cross-contamination a halal issue?':
    'Mengapa pencemaran silang dianggap isu halal?',
  'It changes the price of the dish': 'Ia mengubah harga hidangan',
  'It can transfer non-halal substances onto halal food':
    'Ia boleh memindahkan bahan tidak halal ke makanan halal',
  'It only matters for pork': 'Ia hanya penting untuk babi',
  'It affects the colour of the meat': 'Ia mempengaruhi warna daging',
  'Physical transfer of non-halal material — through boards, knives, oil or hands — makes halal food non-halal.':
    'Pemindahan fizikal bahan tidak halal melalui papan, pisau, minyak atau tangan menjadikan makanan halal tidak halal.',

  'Ingredients, additives and hidden risks':
    'Bahan, bahan tambahan dan risiko tersembunyi',
  'Read labels with confidence: emulsifiers, gelatine, flavourings and alcohol carriers.':
    'Baca label dengan yakin: pengemulsi, gelatin, perisa dan pembawa alkohol.',
  'E-numbers': 'Nombor-E',
  Gelatine: 'Gelatin',
  'Alcohol in flavourings': 'Alkohol dalam perisa',
  'Label reading': 'Membaca label',
  'Gelatine in a dessert is a halal concern because:':
    'Gelatin dalam pencuci mulut menimbulkan kebimbangan halal kerana:',
  'It always contains alcohol': 'Ia sentiasa mengandungi alkohol',
  'It may be derived from pork or non-halal-slaughtered animals':
    'Ia mungkin berasal daripada babi atau haiwan yang tidak disembelih secara halal',
  'It is always plant-based': 'Ia sentiasa berasaskan tumbuhan',
  'It is banned in Malaysia': 'Ia diharamkan di Malaysia',
  'Gelatine can come from pork or from animals not slaughtered according to halal requirements. Check for a recognised halal certificate.':
    'Gelatin boleh berasal daripada babi atau haiwan yang tidak disembelih mengikut keperluan halal. Semak sijil halal yang diiktiraf.',
  'An emulsifier listed as E471 may be a concern because:':
    'Pengemulsi yang tersenarai sebagai E471 mungkin menimbulkan kebimbangan kerana:',
  'It is always haram': 'Ia sentiasa haram',
  'Its source (animal or plant) is not clear from the code alone':
    'Sumbernya (haiwan atau tumbuhan) tidak jelas hanya daripada kod itu',
  'It is only used in drinks': 'Ia hanya digunakan dalam minuman',
  'It changes the taste': 'Ia mengubah rasa',
  'E471 can be plant- or animal-derived. If the source is unclear, verify with the manufacturer or choose a certified product.':
    'E471 boleh berasal daripada tumbuhan atau haiwan. Jika sumbernya tidak jelas, sahkan dengan pengeluar atau pilih produk yang diperakui.',
  'Alcohol used as a carrier in a flavouring is:':
    'Alkohol yang digunakan sebagai pembawa dalam perisa:',
  'Always permissible in any amount': 'Sentiasa dibenarkan dalam apa jua jumlah',
  'A matter to verify with the manufacturer and halal authority':
    'Perkara yang perlu disahkan dengan pengeluar dan pihak berkuasa halal',
  'Only a problem in drinks': 'Hanya masalah dalam minuman',
  'The same as ethanol used for cleaning':
    'Sama seperti etanol untuk pembersihan',
  'The ruling depends on the source, quantity and purpose. Do not assume — verify with the manufacturer and current halal guidance.':
    'Hukumnya bergantung pada sumber, kuantiti dan tujuan. Jangan andaikan. Sahkan dengan pengeluar dan panduan halal semasa.',

  'Separating equipment and preventing contamination':
    'Mengasingkan peralatan dan mencegah pencemaran',
  'A practical colour-coding and workflow system that works in a small stall.':
    'Sistem kod warna dan aliran kerja praktikal yang sesuai untuk gerai kecil.',
  'Colour coding': 'Kod warna',
  'Workflow order': 'Urutan kerja',
  'Shared oil': 'Minyak dikongsi',
  Cleaning: 'Pembersihan',
  'The safest workflow when preparing raw and cooked food is:':
    'Aliran kerja paling selamat semasa menyediakan makanan mentah dan masak:',
  'Cooked food first, then raw food on the same board':
    'Makanan masak dahulu, kemudian makanan mentah pada papan yang sama',
  'Raw food first, clean and sanitise, then cooked food':
    'Makanan mentah dahulu, cuci dan sanitasi, kemudian makanan masak',
  'Use the same board and wipe it with a cloth':
    'Gunakan papan yang sama dan lap dengan kain',
  'Prepare both at the same time': 'Sediakan kedua-duanya serentak',
  'Work from the least contaminated to the most contaminated, and clean and sanitise between tasks.':
    'Mulakan dengan yang paling kurang tercemar, bergerak ke yang paling tercemar, dan bersihkan serta sanitasi antara tugasan.',
  'A simple way to keep tools separate is:':
    'Cara mudah untuk mengasingkan peralatan:',
  'Use one knife for everything': 'Gunakan satu pisau untuk semuanya',
  'Colour-code boards and knives by food type':
    'Kod warna papan dan pisau mengikut jenis makanan',
  'Rinse tools in the same sink': 'Bilas peralatan dalam sinki yang sama',
  'Store all tools together': 'Simpan semua peralatan bersama',
  'Colour-coded equipment makes separation visible and easy to maintain during a busy service.':
    'Peralatan berkod warna memudahkan pengasingan kekal jelas walaupun waktu sibuk.',
  'Shared frying oil should be:': 'Minyak goreng yang dikongsi patut:',
  'Reused indefinitely': 'Digunakan semula tanpa had',
  'Changed on a schedule and kept free of non-halal contamination':
    'Ditukar mengikut jadual dan bebas daripada pencemaran tidak halal',
  'Topped up with fresh oil only': 'Ditambah dengan minyak baharu sahaja',
  'Filtered once a month': 'Ditapis sebulan sekali',
  'Oil can carry contamination. Use a documented change schedule and never fry non-halal items in halal oil.':
    'Minyak boleh membawa pencemaran. Gunakan jadual penukaran yang didokumenkan dan jangan goreng bahan tidak halal dalam minyak halal.',

  'Storage, labelling and temperature control':
    'Penyimpanan, pelabelan dan kawalan suhu',
  'Keep ingredients identifiable, covered and cold — and know when to discard.':
    'Pastikan bahan mudah dikenali, bertutup dan sejuk, dan tahu bila perlu dibuang.',
  'Temperature zones': 'Zon suhu',
  Labelling: 'Pelabelan',
  Waste: 'Pembaziran',
  'Chilled raw poultry should be stored at:':
    'Ayam mentah yang disejukkan patut disimpan pada suhu:',
  'Below 4°C': 'Bawah 4°C',
  'Below 15°C': 'Bawah 15°C',
  'Room temperature': 'Suhu bilik',
  'Below 25°C': 'Bawah 25°C',
  'Chilled high-risk food should be kept at 4°C or below. Frozen food should stay at -18°C or below.':
    'Makanan berisiko tinggi yang disejukkan patut disimpan pada 4°C atau ke bawah. Makanan beku kekal pada -18°C atau ke bawah.',
  'FIFO means:': 'FIFO bermaksud:',
  'Freeze It For Overnight': 'Freeze It For Overnight',
  'First In, First Out': 'First In, First Out',
  'Food Inspection For Operators': 'Food Inspection For Operators',
  'Fresh Ingredients First Only': 'Fresh Ingredients First Only',
  'First In, First Out: use older stock first, and label opening dates so nothing is used past its safe life.':
    'First In, First Out: gunakan stok lama dahulu dan labelkan tarikh dibuka supaya tiada stok digunakan melebihi tempoh selamatnya.',
  'A container of unknown sauce left in the chiller overnight should be:':
    'Bekas sos yang tidak diketahui asalnya dan ditinggalkan dalam peti sejuk semalaman patut:',
  'Used if it smells fine': 'Digunakan jika baunya elok',
  'Labelled and used the next day': 'Dilabelkan dan digunakan esok',
  'Discarded if it cannot be identified and dated':
    'Dibuang jika tidak dapat dikenal pasti dan bertarikh',
  'Given to staff': 'Diberikan kepada kakitangan',
  'Unidentified, undated food cannot be verified as halal or safe, so it should be discarded.':
    'Makanan yang tidak dikenal pasti dan tiada tarikh tidak boleh disahkan halal atau selamat, jadi ia patut dibuang.',

  'Records, traceability and customer trust':
    'Rekod, kebolehkesanan dan kepercayaan pelanggan',
  'How to keep a 30-second purchase log that stands up to a spot check.':
    'Cara menyimpan log pembelian dalam 30 saat yang tahan semakan mengejut.',
  Receipts: 'Resit',
  'Digital records': 'Rekod digital',
  'QR transparency': 'Ketelusan QR',
  'Inspection prep': 'Persediaan pemeriksaan',
  'A useful purchase record includes:':
    'Rekod pembelian yang berguna mengandungi:',
  'Only the amount paid': 'Jumlah dibayar sahaja',
  'Supplier, product, quantity, date and source reference':
    'Pembekal, produk, kuantiti, tarikh dan rujukan sumber',
  'The supplier’s phone number only': 'Nombor telefon pembekal sahaja',
  'A photo of the packaging only': 'Gambar bungkusan sahaja',
  'Four fields make an ingredient traceable: who supplied it, what it was, how much, and when.':
    'Empat medan menjadikan bahan boleh dijejak: siapa yang membekalkannya, apa barangnya, berapa banyak, dan bila.',
  'The HALALNiaga QR code tells customers:':
    'Kod QR HALALNiaga memberitahu pelanggan:',
  'That the stall holds a JAKIM halal certificate':
    'Bahawa gerai memiliki sijil halal JAKIM',
  'The vendor’s programme status, training and verification record':
    'Status program peniaga, latihan dan rekod pengesahan',
  'The vendor’s bank details': 'Butiran bank peniaga',
  'Nothing useful': 'Tiada apa yang berguna',
  'The QR shows programme participation and evidence — it is not a JAKIM halal certificate.':
    'QR menunjukkan penyertaan program dan bukti, bukan sijil halal JAKIM.',
  'A supplier’s certificate expires tomorrow. You should:':
    'Sijil pembekal tamat tempoh esok. Anda patut:',
  'Keep buying until someone complains':
    'Terus membeli sehingga ada yang mengadu',
  'Ask for the renewed certificate and pause until it is confirmed':
    'Minta sijil baharu dan hentikan pembelian sehingga disahkan',
  'Assume renewal is automatic': 'Anggap pembaharuan automatik',
  'Remove the supplier from your records': 'Buang pembekal daripada rekod',
  'Pause purchases tied to the expiring certificate until the renewal is confirmed, then update the record.':
    'Hentikan pembelian yang berkaitan dengan sijil yang akan tamat sehingga pembaharuan disahkan, kemudian kemas kini rekod.',

  /* ------------------------------------------------------------------ */
  /* Inspections and community (seed.ts, store.tsx)                     */
  /* ------------------------------------------------------------------ */
  'Hafiz Roslan, Programme Officer': 'Hafiz Roslan, Pegawai Program',
  'Hand-washing basin had no soap at the time of visit.':
    'Besen membasuh tangan tidak ada sabun semasa lawatan.',
  'Receipts for two vegetable purchases were not filed.':
    'Resit bagi dua pembelian sayur tidak difailkan.',
  'Raw and cooked boards were stored together.':
    'Papan untuk bahan mentah dan makanan masak disimpan bersama.',
  'One unlabelled container of prepped sambal in the chiller.':
    'Satu bekas sambal siap tanpa label di dalam peti sejuk.',

  'Caterer · Likas': 'Katering · Likas',
  'Programme officer': 'Pegawai program',
  'Night market vendor · Api-Api': 'Peniaga pasar malam · Api-Api',
  'Food truck · UMS': 'Trak makanan · UMS',
  'Sharing a small win: Sri Tanjung now sends the slaughterhouse certificate with every invoice. My inspection last week took 20 minutes because everything was already filed.':
    'Berkongsi kejayaan kecil: Sri Tanjung kini menghantar sijil rumah sembelih bersama setiap invois. Pemeriksaan saya minggu lepas hanya 20 minit kerana semuanya sudah difailkan.',
  'Question for the group — do you keep separate boards for chicken and beef? I run a small stall and I am trying to work out a practical setup without buying twice the equipment.':
    'Soalan untuk semua: adakah anda menggunakan papan berasingan untuk ayam dan daging lembu? Saya ada gerai kecil dan sedang mencari cara praktikal tanpa perlu membeli dua set peralatan.',
  'Reminder: certificate checks are now product-level, not just company-level. If a supplier changes product lines, ask for the updated certificate scope.':
    'Peringatan: semakan sijil kini pada peringkat produk, bukan sekadar peringkat syarikat. Jika pembekal menukar produk yang dibekalkan, minta skop sijil yang dikemas kini.',
  'The QR sticker changed how customers talk to me. They scan, see the training record, and ask fewer suspicious questions. It feels good to be trusted.':
    'Pelekat QR mengubah cara pelanggan bercakap dengan saya. Mereka mengimbas, melihat rekod latihan, dan tidak lagi bertanya dengan ragu. Seronok apabila dipercayai.',
  'Looking for a verified chicken supplier around Sepanggar. Sri Tanjung is good but the delivery window clashes with my prep time.':
    'Mencari pembekal ayam yang disahkan di sekitar Sepanggar. Sri Tanjung bagus tetapi waktu penghantaran bercanggah dengan waktu persiapan saya.',

  'Assalamualaikum Kak Nur. I saw your last self-assessment — storage temperature was the only amber item. Want me to walk you through a simple chiller checklist?':
    'Assalamualaikum Kak Nur. Saya lihat penilaian kendiri terakhir akak. Suhu penyimpanan satu-satunya perkara yang masih kuning. Mahu saya tunjukkan semakan peti sejuk yang mudah?',
  'Waalaikumussalam. Yes please. My chiller is small and I share it with drinks. I am not sure how to arrange it.':
    'Waalaikumussalam. Boleh, terima kasih. Peti sejuk saya kecil dan dikongsi dengan minuman. Saya tidak pasti cara menyusunnya.',
  'Keep raw meat on the bottom shelf, cooked food above it, and drinks in a separate basket. Label everything with the date it was opened. I can send a one-page layout you can stick on the door.':
    'Letakkan daging mentah di rak paling bawah, makanan masak di atasnya, dan minuman dalam bakul berasingan. Labelkan setiap barang dengan tarikh dibuka. Saya boleh hantar panduan susun atur satu halaman untuk ditampal pada pintu.',

  'Check the certificate scope, not just the company name. If it has lapsed, pause that product line and ask the supplier for a renewed certificate naming the product. Record the date you paused — an inspector will want to see the decision trail.':
    'Semak skop sijil, bukan sekadar nama syarikat. Jika sudah tamat tempoh, hentikan produk itu dan minta sijil baharu daripada pembekal yang menamakan produk tersebut. Catat tarikh anda berhenti. Pemeriksa mahu melihat jejak keputusan itu.',
  'Use the bottom shelf for raw meat, the middle for cooked food, and a separate basket for drinks. Label every container with the date it was opened. Keep a simple thermometer log twice a day — a photo on your phone is enough.':
    'Gunakan rak paling bawah untuk daging mentah, rak tengah untuk makanan masak, dan bakul berasingan untuk minuman. Labelkan setiap bekas dengan tarikh ia dibuka. Simpan log suhu ringkas dua kali sehari. Gambar di telefon sudah memadai.',
  'Colour-code the basics: red for raw meat, green for produce, white for cooked food. At a busy stall, the board colour is faster than thinking about it. Clean and sanitise between tasks, not just at the end of service.':
    'Kod warna asas: merah untuk daging mentah, hijau untuk hasil segar, putih untuk makanan masak. Di gerai yang sibuk, warna papan lebih pantas daripada berfikir. Bersihkan dan sanitasi antara tugasan, bukan hanya di penghujung waktu berniaga.',
  'Before a visit: file the last 30 days of receipts, label open containers, and put your training certificates where they can be seen. The officer is checking consistency, not perfection — show them how you correct an issue.':
    'Sebelum lawatan: failkan resit 30 hari lepas, labelkan bekas yang telah dibuka, dan letakkan sijil latihan di tempat yang mudah dilihat. Pegawai menilai sama ada anda konsisten, bukan sempurna. Tunjukkan cara anda membaiki sesuatu isu.',
  'That is a good question. For your stall, the practical first step is to write down what you currently do for source, storage and separation, then fix the weakest link. I can review a short checklist with you — send me a photo of your prep area and chiller layout.':
    'Soalan yang bagus. Untuk gerai anda, mulakan dengan mencatat apa yang anda lakukan sekarang untuk sumber, penyimpanan dan pengasingan, kemudian baiki bahagian paling lemah. Saya boleh semak senarai semak ringkas bersama anda. Hantar gambar ruang penyediaan dan susunan peti sejuk.',

  /* ------------------------------------------------------------------ */
  /* Module education notes (seed.ts)                                   */
  /* ------------------------------------------------------------------ */
  'Halal is more than ingredients':
    'Halal lebih daripada sekadar bahan',
  'Halal covers the source, the slaughter, the ingredients, and the way food is handled, stored and served. A dish can avoid pork and alcohol and still fail on contamination or an unverified ingredient.':
    'Halal merangkumi sumber, penyembelihan, bahan, serta cara makanan dikendalikan, disimpan dan dihidangkan. Satu hidangan boleh bebas daripada babi dan alkohol tetapi masih gagal dari segi pencemaran atau bahan yang belum disahkan.',
  'Know where certification sits':
    'Fahami kedudukan pensijilan',
  'JAKIM or a recognised state Islamic authority issues Malaysian halal certification. HALALNiaga recognition records participation and evidence; it is not a halal certificate.':
    'JAKIM atau pihak berkuasa Islam negeri yang diiktiraf mengeluarkan pensijilan halal Malaysia. Pengiktirafan HALALNiaga merekodkan penyertaan dan bukti; ia bukan sijil halal.',
  'Follow the animal back to its source':
    'Jejak haiwan kembali kepada sumbernya',
  'For chicken, beef and mutton, the strongest evidence is a valid certificate that names the product and the slaughterhouse. Keep it with the purchase record.':
    'Bagi ayam, daging lembu dan kambing, bukti paling kukuh ialah sijil sah yang menamakan barangan dan rumah sembelih. Simpan bersama rekod pembelian.',
  'What to do when evidence is missing':
    'Apa perlu dibuat jika bukti tiada',
  'Unlabelled frozen meat or a receipt with no supplier details is not proof. Treat it as unverified, pause the purchase, and ask the supplier for documents before using it.':
    'Daging beku tanpa label atau resit tanpa butiran pembekal bukan bukti. Anggap ia belum disahkan, hentikan pembelian, dan minta dokumen daripada pembekal sebelum menggunakannya.',
  'Read the label for what is not named':
    'Baca label untuk perkara yang tidak dinyatakan',
  'Gelatine, emulsifiers such as E471, and flavourings can come from animal or plant sources. A code alone rarely tells you which, so check the manufacturer’s evidence.':
    'Gelatin, pengemulsi seperti E471 dan perisa boleh berasal daripada haiwan atau tumbuhan. Kod sahaja jarang memberitahu sumbernya, jadi semak bukti daripada pengeluar.',
  'When in doubt, verify':
    'Jika ragu, sahkan',
  'An unclear additive is not automatically haram, but it is not verified either. Ask the supplier for a product certificate or choose a product with accepted evidence.':
    'Bahan tambahan yang tidak jelas bukan automatik haram, tetapi ia juga belum disahkan. Minta sijil produk daripada pembekal atau pilih barangan yang mempunyai bukti diterima.',
  'Separate by colour and by order':
    'Asingkan mengikut warna dan urutan',
  'Use colour-coded boards and knives for raw meat, produce and cooked food. Work from the least to the most contaminated, and clean and sanitise between tasks.':
    'Gunakan papan dan pisau berwarna untuk daging mentah, hasil segar dan makanan masak. Bekerja dari yang paling kurang tercemar ke yang paling tercemar, dan bersihkan serta sanitasi antara tugasan.',
  'Shared oil and shared tools':
    'Minyak dan peralatan yang dikongsi',
  'Frying oil, cloths and sinks can carry contamination from one item to another. Keep a change schedule and never fry a non-halal item in halal oil.':
    'Minyak goreng, kain dan sink boleh memindahkan pencemaran dari satu barangan ke barangan lain. Simpan jadual penukaran dan jangan goreng barangan tidak halal dalam minyak halal.',
  'Keep food identifiable':
    'Pastikan makanan boleh dikenal pasti',
  'Store raw food covered, labelled and at the right temperature: chilled stock below 4°C and frozen stock below -18°C. Use First In, First Out so older stock is used first.':
    'Simpan makanan mentah bertutup, berlabel dan pada suhu betul: stok sejuk di bawah 4°C dan stok beku di bawah -18°C. Gunakan Masuk Dahulu, Keluar Dahulu supaya stok lama digunakan dulu.',
  'Discard what you cannot identify':
    'Buang apa yang tidak dapat dikenal pasti',
  'An unlabelled container cannot be verified as halal or safe. If you cannot identify and date it, discard it rather than guess.':
    'Bekas tanpa label tidak dapat disahkan halal atau selamat. Jika anda tidak dapat mengenal pasti dan menarikhkannya, buang daripada meneka.',
  'Four fields make a record useful':
    'Empat ruangan menjadikan rekod berguna',
  'Write down the supplier, the item, the quantity and the date. Add the receipt number or a photo so the record can be checked later.':
    'Catat pembekal, barangan, kuantiti dan tarikh. Tambah nombor resit atau gambar supaya rekod boleh disemak kemudian.',
  'The record is the evidence':
    'Rekod ialah buktinya',
  'A receipt alone does not make food halal. The record links each item to a source and a status, which is what an inspector or a customer can verify.':
    'Resit semata-mata tidak menjadikan makanan halal. Rekod menghubungkan setiap barangan dengan sumber dan status, dan itulah yang boleh disahkan oleh pemeriksa atau pelanggan.',
};

export default dictionary;
