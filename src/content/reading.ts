import type { Lang } from '@/i18n/lang';

/**
 * Reading modules shown above the scored course on the Academy page.
 * Reference material only: no quiz, no score. Malay text comes from the
 * client's documents (Nov 2026); English is a translation for the EN toggle.
 */
export type ReadingBlock =
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol' | 'check'; items: string[] }
  | { type: 'tip'; label: string; text: string }
  | { type: 'qa'; items: { q: string; a: string; ref: string }[] }
  | { type: 'ref'; text: string };

export interface ReadingLesson {
  id: string;
  label: string;
  title: string;
  blocks: ReadingBlock[];
}

export interface ReadingCollection {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  lessons: ReadingLesson[];
  limits: string;
}

const ms: ReadingCollection[] = [
  {
    id: 'starter',
    title: 'Modul Permulaan: Mula Berniaga dengan Halal',
    summary:
      'Untuk peniaga makanan kecil yang baru menyertai HALALNiaga. Lima pelajaran pendek, senarai semak hari pertama dan semak kendiri lima soalan. Selepas selesai, anda bersedia untuk enam modul kursus dan kuiz.',
    minutes: 25,
    lessons: [
      {
        id: 's1',
        label: 'Pelajaran 1',
        title: 'Kenapa halal penting untuk gerai kecil',
        blocks: [
          { type: 'p', text: 'Pelanggan Muslim mahu makan makanan yang halal lagi baik. Halal bermaksud dibenarkan oleh Syarak; toyyib bermaksud baik, bersih dan selamat. Gerai kecil yang menjaga kedua-duanya mendapat kepercayaan pelanggan, dan kepercayaan itulah yang membuatkan mereka kembali.' },
          { type: 'p', text: 'HALALNiaga membantu anda dengan pembekal yang disahkan, latihan halal yang praktikal, rekod pembelian yang boleh dikesan, dan rekod program yang boleh diimbas pelanggan di gerai.' },
          { type: 'tip', label: 'Ingat', text: 'Halal bukan sekadar tiada babi dan arak. Makanan halal mesti memenuhi lima syarat dalam undang-undang: bukan daripada haiwan terlarang atau yang tidak disembelih mengikut Syarak, tiada najis, tidak memabukkan, tiada bahagian manusia yang tidak dibenarkan, dan tidak beracun atau memudaratkan.' },
          { type: 'ref', text: "al-Baqarah 2:168 dan al-Ma'idah 5:88 (perlu disahkan penyemak syariah); Takrif Halal 2011, seksyen 3(1); laman HALALNiaga." },
        ],
      },
      {
        id: 's2',
        label: 'Pelajaran 2',
        title: 'Halal tidak sama dengan "ada sijil halal"',
        blocks: [
          { type: 'p', text: 'Anda boleh menjaga halal dengan baik tetapi belum memegang sijil halal. Selagi belum disahkan, jangan guna perkataan atau logo "halal" pada gerai, menu atau produk. Penggunaan perihal halal dikawal oleh Akta Perihal Dagangan 2011, dan perakuan dikeluarkan oleh pihak berkuasa yang diiktiraf. Di Sabah, permohonan boleh dibuat melalui JHEAINS atau MUIS Halal Hub.' },
          { type: 'tip', label: 'Boleh', text: 'Beritahu pelanggan bahan yang anda guna, dengan jujur.' },
          { type: 'tip', label: 'Jangan', text: 'Pasang logo halal atau berkata "gerai ini halal" tanpa perakuan.' },
          { type: 'tip', label: 'Ingat', text: 'Latihan HALALNiaga Academy ialah rekod pembelajaran, bukan sijil halal.' },
          { type: 'ref', text: 'Akta Perihal Dagangan 2011 (Akta 730); P.U.(A) 431; Sabah dan MUIS Halal Hub (NST, 2024).' },
        ],
      },
      {
        id: 's3',
        label: 'Pelajaran 3',
        title: 'Semak tiga perkara sebelum membeli bahan',
        blocks: [
          { type: 'p', text: 'Halal bermula daripada bahan mentah. Kajian ke atas peniaga makanan kecil mendapati ramai tahu kebolehkesanan itu penting, tetapi ramai tidak tahu status halal pembekal mereka dan tidak menyimpan dokumen (Saffinee & Nor Isamudin, 2026). Elakkan jurang itu dengan tiga semakan mudah:' },
          { type: 'ol', items: [
            'Sijil asal. Minta sijil halal asal pembekal. JHEAINS pernah mengingatkan bahawa premis perlu mempunyai sijil asal, bukan salinan fotostat (Borneo Post, 2017).',
            'Nama dan produk sepadan. Pastikan nama pembekal dan produk pada sijil sama dengan yang anda beli.',
            'Sijil masih sah. Jika tamat tempoh atau tidak jelas, tangguhkan pembelian dan tanya JHEAINS.',
          ] },
          { type: 'p', text: 'Gunakan pembekal yang telah disahkan dalam HALALNiaga apabila ada.' },
        ],
      },
      {
        id: 's4',
        label: 'Pelajaran 4',
        title: 'Gerai yang bersih dan terasing',
        blocks: [
          { type: 'p', text: 'Bahan halal boleh hilang statusnya jika bersentuhan dengan najis atau bahan bukan halal. Tiga tabiat asas:' },
          { type: 'ol', items: [
            'Asingkan. Bahan mentah berasingan daripada makanan masak; perkakas dan bekas untuk bahan halal tidak dikongsi dengan bahan bukan halal.',
            'Bersihkan. Basuh tangan sebelum dan selepas mengendalikan bahan mentah. Jika perkakas terkena najis, bersihkan mengikut Hukum Syarak dan tanya ustaz atau JHEAINS tentang kaedahnya.',
            'Tutup dan simpan. Simpan bahan dalam bekas bertutup dan berlabel, jauh daripada sampah dan perosak.',
          ] },
          { type: 'ref', text: 'MS 1500:2019, tajuk "Premises and equipment", "Devices, utensils, machines and processing aids", "Hygiene, sanitation and food safety" (Jabatan Standard Malaysia); Takrif Halal 2011, seksyen 3(1)(b). Amalan di atas ialah panduan am yang perlu dipadankan dengan teks klausa.' },
        ],
      },
      {
        id: 's5',
        label: 'Pelajaran 5',
        title: 'Catat setiap pembelian',
        blocks: [
          { type: 'p', text: 'Amalan yang baik tetapi tidak direkodkan sukar dibuktikan. Dalam kajian yang sama, hanya sebahagian kecil peniaga menyimpan invois atau dokumen halal. Mulakan dengan tabiat kecil: setiap kali membeli bahan mentah, simpan invois dan salinan dokumen halal pembekal, kemudian catat tarikh, pembekal dan bahan dalam rekod pembelian HALALNiaga. Rekod ini membantu anda menjawab pelanggan atau pegawai dengan yakin, dan memudahkan permohonan sijil kelak.' },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026); MS 1500:2019 dan MHMS 2020 (keperluan rekod dan senarai induk pembekal, seperti dihuraikan kajian itu).' },
        ],
      },
      {
        id: 's-check',
        label: 'Senarai semak',
        title: 'Senarai semak hari pertama',
        blocks: [
          { type: 'p', text: 'Tanda apabila siap. Setiap item sepadan dengan satu pelajaran.' },
          { type: 'check', items: [
            'Saya tahu halal mempunyai lima syarat, bukan sekadar tiada babi dan arak (Pelajaran 1)',
            'Saya tidak menggunakan perkataan atau logo halal pada gerai selagi belum disahkan (Pelajaran 2)',
            'Saya minta sijil asal pembekal dan semak nama, produk dan tarikh sah (Pelajaran 3)',
            'Saya mengasingkan bahan mentah dan masak, serta perkakas halal daripada bukan halal (Pelajaran 4)',
            'Saya menyimpan invois dan dokumen halal, dan mencatat setiap pembelian dalam HALALNiaga (Pelajaran 5)',
          ] },
        ],
      },
      {
        id: 's-self',
        label: 'Semak kendiri',
        title: 'Semak kendiri: lima soalan',
        blocks: [
          { type: 'p', text: 'Ini bukan kuiz rasmi dan tidak direkodkan. Cuba jawab dahulu, kemudian buka jawapan.' },
          { type: 'qa', items: [
            { q: 'Gerai saya tidak menjual babi dan arak. Bolehkah saya letak logo halal?', a: 'Tidak. Logo atau perkataan halal memerlukan perakuan pihak berkuasa yang diiktiraf.', ref: 'Pelajaran 2' },
            { q: 'Pembekal ayam menunjukkan salinan fotostat sijil halal. Apa yang patut saya buat?', a: 'Minta sijil asal, atau sahkan status dengan pihak berkuasa sebelum membeli.', ref: 'Pelajaran 3' },
            { q: 'Sebut dua daripada lima syarat takrif halal.', a: 'Contohnya: tiada najis; tidak memabukkan; tidak beracun atau memudaratkan.', ref: 'Pelajaran 1' },
            { q: 'Perkakas saya terkena najis. Bolehkah ia digunakan terus?', a: 'Tidak, sehingga dibersihkan mengikut Hukum Syarak; tanya ustaz atau JHEAINS tentang kaedahnya.', ref: 'Pelajaran 4' },
            { q: 'Apa yang patut disimpan selepas membeli bahan mentah?', a: 'Invois dan salinan dokumen halal pembekal, serta catatan dalam rekod pembelian.', ref: 'Pelajaran 5' },
          ] },
          { type: 'p', text: 'Selepas ini, anda bersedia untuk enam modul kursus di bawah (asas halal dan toyyib, undang-undang, pembekal, gerai dan dapur, simpanan dan paparan, rekod dan pensijilan), dan kemudian kuiz. Modul ini hanya pengenalan; ia tidak menggantikan modul penuh.' },
        ],
      },
    ],
    limits:
      'Ayat al-Quran ditulis daripada pengetahuan am dan perlu disahkan penyemak syariah. Teks penuh MS 1500:2019, MPPHM 2020 dan MHMS 2020 belum dibuka, jadi amalan di Pelajaran 4 dan 5 perlu dipadankan dengan klausa. Kajian USIM mewakili Negeri Sembilan, bukan Sabah. Modul ini bukan fatwa atau nasihat undang-undang; soalan hukum dan status halal dirujuk kepada JHEAINS.',
  },
  {
    id: 'notes',
    title: 'Nota Pengendalian Makanan Halal untuk Peniaga',
    summary:
      'Enam nota rujukan tentang syarat halal, penggunaan perkataan halal, semakan pembekal, gerai dan dapur, simpanan dan paparan, serta rekod dan pensijilan.',
    minutes: 20,
    lessons: [
      {
        id: 'n1',
        label: 'Nota 1',
        title: 'Halal itu bukan sekadar tiada babi dan arak',
        blocks: [
          { type: 'p', text: 'Halal bermaksud dibenarkan oleh Syarak. Makanan yang kita jual mesti halal dan juga toyyib, iaitu baik, bersih dan selamat. Undang-undang Malaysia mentakrifkan makanan halal sebagai makanan yang memenuhi lima syarat:' },
          { type: 'ol', items: [
            'Bukan daripada haiwan yang dilarang Syarak, dan haiwan yang dibenarkan mesti disembelih mengikut Hukum Syarak.',
            'Tidak mengandungi benda najis mengikut Hukum Syarak.',
            'Tidak memabukkan.',
            'Tidak mengandungi bahagian anggota manusia atau hasilannya yang tidak dibenarkan Syarak.',
            'Tidak beracun atau memudaratkan kesihatan.',
          ] },
          { type: 'tip', label: 'Ingat', text: 'Satu syarat gagal, makanan itu tidak lagi boleh dikatakan halal. Jika ragu tentang sesuatu bahan, jangan guna dahulu dan tanya pihak berkuasa halal.' },
          { type: 'ref', text: "al-Baqarah 2:168 dan al-Ma'idah 5:88 (perintah makan yang halal lagi baik; teks dan terjemahan perlu disahkan penyemak syariah); Perintah Perihal Dagangan (Takrif Halal) 2011, seksyen 3(1)(a) hingga (e)." },
        ],
      },
      {
        id: 'n2',
        label: 'Nota 2',
        title: 'Jangan guna perkataan "halal" tanpa kelayakan',
        blocks: [
          { type: 'p', text: 'Menjual makanan yang tidak mengandungi babi dan arak tidak automatik membolehkan gerai anda dilabel atau dikatakan "halal". Di Malaysia, penggunaan perihal halal pada makanan dikawal oleh Akta Perihal Dagangan 2011 dan dua perintah di bawahnya, iaitu Takrif Halal dan Perakuan dan Penandaan Halal. Perakuan halal dikeluarkan oleh pihak berkuasa yang diiktiraf; di Sabah, permohonan boleh dibuat melalui JHEAINS atau MUIS Halal Hub.' },
          { type: 'tip', label: 'Boleh', text: 'Menerangkan dengan jujur bahan yang anda guna, dan menyatakan bahawa anda sedang belajar atau sedang memohon sijil.' },
          { type: 'tip', label: 'Jangan', text: 'Meletakkan perkataan atau logo halal, atau berkata "halal" kepada pelanggan, jika gerai atau produk anda belum disahkan.' },
          { type: 'tip', label: 'Ingat', text: 'Latihan HALALNiaga Academy ialah rekod pembelajaran. Ia bukan sijil halal.' },
          { type: 'ref', text: 'Akta Perihal Dagangan 2011 (Akta 730); Perintah Perihal Dagangan (Perakuan dan Penandaan Halal) 2011, P.U.(A) 431; JHEAINS dan MUIS Halal Hub (NST, 2024).' },
        ],
      },
      {
        id: 'n3',
        label: 'Nota 3',
        title: 'Semak pembekal sebelum membeli',
        blocks: [
          { type: 'p', text: 'Halal bermula dari bahan mentah. Kajian ke atas peniaga makanan kecil mendapati ramai tahu kepentingan mengesan sumber bahan, tetapi ramai tidak tahu status halal pembekal mereka dan tidak menyimpan dokumen. Bahan mentah yang tidak disahkan ialah risiko besar kepada status halal.' },
          { type: 'p', text: 'Sebelum membeli:' },
          { type: 'ul', items: [
            'Minta sijil halal asal pembekal. Salinan fotostat tidak mencukupi; JHEAINS pernah mengingatkan premis perlu mempunyai sijil asal.',
            'Semak nama pembekal dan produk pada sijil sepadan dengan apa yang anda beli.',
            'Gunakan pembekal yang telah disahkan dalam HALALNiaga apabila ada.',
            'Jika sijil tidak jelas atau tamat tempoh, tangguh pembelian dan rujuk JHEAINS.',
          ] },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026), dapatan kajian dan huraian MHMS 2020 serta MPPHM 2020; JHEAINS: sijil asal, bukan fotostat (Borneo Post, 2017).' },
        ],
      },
      {
        id: 'n4',
        label: 'Nota 4',
        title: 'Asingkan dan bersihkan di gerai dan dapur',
        blocks: [
          { type: 'p', text: 'Bahan halal boleh hilang statusnya jika bersentuhan dengan najis atau bahan tidak halal. Standard halal makanan Malaysia (MS 1500:2019) meletakkan keperluan khusus untuk premis dan peralatan, perkakas dan mesin, serta kebersihan dan keselamatan makanan.' },
          { type: 'p', text: 'Amalan asas di gerai:' },
          { type: 'ul', items: [
            'Asingkan bahan mentah daripada makanan yang sudah masak.',
            'Guna perkakas, papan pemotong dan bekas yang khas untuk bahan halal; jangan kongsi dengan bahan bukan halal.',
            'Basuh tangan sebelum dan selepas mengendalikan bahan mentah; pakai apron atau sarung tangan jika perlu.',
            'Jika perkakas terkena najis atau bahan bukan halal, jangan guna sehingga ia dibersihkan mengikut Hukum Syarak. Tanya ustaz atau JHEAINS tentang kaedahnya.',
            'Kawal perosak dan simpan sampah jauh daripada bahan makanan.',
          ] },
          { type: 'ref', text: 'MS 1500:2019, tajuk "Premises and equipment", "Devices, utensils, machines and processing aids" dan "Hygiene, sanitation and food safety" (Jabatan Standard Malaysia); Takrif Halal 2011, syarat tiada najis, seksyen 3(1)(b). Senarai amalan di atas ialah panduan am dan perlu dipadankan dengan teks klausa.' },
        ],
      },
      {
        id: 'n5',
        label: 'Nota 5',
        title: 'Simpan, paparkan dan hidangkan dengan selamat',
        blocks: [
          { type: 'p', text: 'Kawalan halal tidak berhenti di dapur. MS 1500:2019 turut meliputi simpanan, pengangkutan, paparan, jualan dan hidangan, serta pembungkusan dan pelabelan.' },
          { type: 'ul', items: [
            'Simpan bahan halal berasingan daripada bahan bukan halal, dengan bekas bertutup dan berlabel.',
            'Semasa mengangkut bahan dari pasar atau pembekal, pastikan ia tidak bercampur dengan barang bukan halal dan tidak rosak.',
            'Di meja jualan, tutup makanan, guna sudu dan penyepit berasingan bagi setiap hidangan, dan jauhkan daripada bahan bukan halal.',
            'Label hanya maklumat yang benar tentang bahan. Jangan guna label atau logo halal jika belum disahkan (rujuk Nota 2).',
          ] },
          { type: 'ref', text: 'MS 1500:2019, tajuk "Storage, transportation, display, sale and servings of halal food" dan "Packaging and labelling" (Jabatan Standard Malaysia). Butiran amalan ialah panduan am yang perlu dipadankan dengan teks klausa.' },
        ],
      },
      {
        id: 'n6',
        label: 'Nota 6',
        title: 'Rekod ialah bukti, dan sijil ialah pengesahan',
        blocks: [
          { type: 'p', text: 'Amalan yang baik tetapi tidak direkodkan sukar dibuktikan. Kajian ke atas peniaga kecil menunjukkan jurang terbesar ialah dokumen: hanya sebahagian kecil menyimpan invois atau dokumen halal pembekal. MS 1500:2019 versi terkini menambah keperluan integriti halal, pengurusan rekod dan penyertaan kakitangan, dan MHMS 2020 meminta sistem kawalan dalaman termasuk senarai induk pembekal.' },
          { type: 'p', text: 'Apa yang peniaga boleh buat:' },
          { type: 'ul', items: [
            'Simpan invois dan salinan dokumen halal setiap pembelian bahan mentah.',
            'Catat tarikh, pembekal dan bahan dalam rekod pembelian HALALNiaga.',
            'Latih pekerja gerai tentang nota-nota ini.',
            'Jika mahu menggunakan perkataan halal secara sah, mohon pensijilan melalui JHEAINS atau MUIS Halal Hub.',
          ] },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026); MS 1500:2019, Prakata (Jabatan Standard Malaysia); MPPHM 2020 dan MHMS 2020, JAKIM (halal.gov.my); Sabah dan MUIS Halal Hub (NST, 2024).' },
        ],
      },
    ],
    limits:
      'Ayat al-Quran ditulis daripada pengetahuan am dan perlu disahkan penyemak syariah. Teks penuh MS 1500:2019, MPPHM 2020 dan MHMS 2020 belum dibuka, jadi butiran amalan di Nota 4 hingga 6 perlu dipadankan dengan klausa. Nota ini bukan fatwa atau nasihat undang-undang; soalan hukum dan status halal dirujuk kepada JHEAINS.',
  },
];

const en: ReadingCollection[] = [
  {
    id: 'starter',
    title: 'Starter Module: Starting Your Business with Halal',
    summary:
      'For small food vendors who have just joined HALALNiaga. Five short lessons, a first-day checklist and a five-question self-check. Once done, you are ready for the six course modules and quizzes.',
    minutes: 25,
    lessons: [
      {
        id: 's1',
        label: 'Lesson 1',
        title: 'Why halal matters for a small stall',
        blocks: [
          { type: 'p', text: 'Muslim customers want food that is halal and good. Halal means permitted by Syariah; toyyib means good, clean and safe. A small stall that looks after both earns customer trust, and that trust is what brings them back.' },
          { type: 'p', text: 'HALALNiaga helps you with verified suppliers, practical halal training, traceable purchase records, and a programme record customers can scan at the stall.' },
          { type: 'tip', label: 'Remember', text: 'Halal is not just "no pork and no alcohol". Halal food must meet five legal conditions: not from a forbidden animal or one not slaughtered according to Syariah, free of najis, not intoxicating, no impermissible human parts, and not poisonous or harmful.' },
          { type: 'ref', text: "al-Baqarah 2:168 and al-Ma'idah 5:88 (to be verified by a Syariah reviewer); Trade Descriptions (Definition of Halal) Order 2011, section 3(1); HALALNiaga site." },
        ],
      },
      {
        id: 's2',
        label: 'Lesson 2',
        title: 'Halal is not the same as "has a halal certificate"',
        blocks: [
          { type: 'p', text: 'You can keep halal well without holding a halal certificate yet. Until you are certified, do not use the word or logo "halal" on your stall, menu or products. Halal descriptions are controlled by the Trade Descriptions Act 2011, and certification is issued by a recognised authority. In Sabah, you can apply through JHEAINS or MUIS Halal Hub.' },
          { type: 'tip', label: 'Do', text: 'Tell customers honestly which ingredients you use.' },
          { type: 'tip', label: "Don't", text: 'Display a halal logo or say "this stall is halal" without certification.' },
          { type: 'tip', label: 'Remember', text: 'HALALNiaga Academy training is a learning record, not a halal certificate.' },
          { type: 'ref', text: 'Trade Descriptions Act 2011 (Act 730); P.U.(A) 431; Sabah and MUIS Halal Hub (NST, 2024).' },
        ],
      },
      {
        id: 's3',
        label: 'Lesson 3',
        title: 'Check three things before buying ingredients',
        blocks: [
          { type: 'p', text: 'Halal starts with raw ingredients. A study of small food vendors found many know traceability matters, yet many do not know their suppliers’ halal status and keep no documents (Saffinee & Nor Isamudin, 2026). Close that gap with three simple checks:' },
          { type: 'ol', items: [
            'Original certificate. Ask for the supplier’s original halal certificate. JHEAINS has reminded premises that they need the original, not a photocopy (Borneo Post, 2017).',
            'Name and product match. Make sure the supplier name and product on the certificate match what you buy.',
            'Certificate still valid. If it has expired or is unclear, hold the purchase and ask JHEAINS.',
          ] },
          { type: 'p', text: 'Use suppliers already verified in HALALNiaga where available.' },
        ],
      },
      {
        id: 's4',
        label: 'Lesson 4',
        title: 'A clean, separated stall',
        blocks: [
          { type: 'p', text: 'A halal ingredient can lose its status if it touches najis or non-halal material. Three basic habits:' },
          { type: 'ol', items: [
            'Separate. Keep raw ingredients apart from cooked food; utensils and containers for halal ingredients are not shared with non-halal ones.',
            'Clean. Wash hands before and after handling raw ingredients. If a utensil touches najis, clean it according to Syariah and ask an ustaz or JHEAINS about the method.',
            'Cover and store. Keep ingredients in covered, labelled containers, away from rubbish and pests.',
          ] },
          { type: 'ref', text: 'MS 1500:2019, headings "Premises and equipment", "Devices, utensils, machines and processing aids", "Hygiene, sanitation and food safety" (Department of Standards Malaysia); Definition of Halal Order 2011, section 3(1)(b). These practices are general guidance to be matched against the clause text.' },
        ],
      },
      {
        id: 's5',
        label: 'Lesson 5',
        title: 'Record every purchase',
        blocks: [
          { type: 'p', text: 'Good practice that is not recorded is hard to prove. In the same study, only a small share of vendors kept invoices or halal documents. Start with a small habit: every time you buy raw ingredients, keep the invoice and a copy of the supplier’s halal document, then log the date, supplier and ingredient in the HALALNiaga purchase record. This record helps you answer customers or officers with confidence, and makes a certificate application easier later.' },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026); MS 1500:2019 and MHMS 2020 (record keeping and supplier master list, as described in that study).' },
        ],
      },
      {
        id: 's-check',
        label: 'Checklist',
        title: 'First-day checklist',
        blocks: [
          { type: 'p', text: 'Tick when done. Each item matches one lesson.' },
          { type: 'check', items: [
            'I know halal has five conditions, not just "no pork and no alcohol" (Lesson 1)',
            'I do not use the word or logo halal at my stall until certified (Lesson 2)',
            'I ask for the supplier’s original certificate and check the name, product and validity date (Lesson 3)',
            'I separate raw and cooked food, and halal utensils from non-halal ones (Lesson 4)',
            'I keep invoices and halal documents, and log every purchase in HALALNiaga (Lesson 5)',
          ] },
        ],
      },
      {
        id: 's-self',
        label: 'Self-check',
        title: 'Self-check: five questions',
        blocks: [
          { type: 'p', text: 'This is not an official quiz and is not recorded. Try answering first, then open the answer.' },
          { type: 'qa', items: [
            { q: 'My stall sells no pork or alcohol. Can I put up a halal logo?', a: 'No. The halal logo or word requires certification from a recognised authority.', ref: 'Lesson 2' },
            { q: 'A chicken supplier shows a photocopy of their halal certificate. What should I do?', a: 'Ask for the original, or confirm the status with the authority before buying.', ref: 'Lesson 3' },
            { q: 'Name two of the five conditions in the halal definition.', a: 'For example: free of najis; not intoxicating; not poisonous or harmful.', ref: 'Lesson 1' },
            { q: 'A utensil touched najis. Can I keep using it?', a: 'No, not until it is cleaned according to Syariah; ask an ustaz or JHEAINS about the method.', ref: 'Lesson 4' },
            { q: 'What should I keep after buying raw ingredients?', a: 'The invoice and a copy of the supplier’s halal document, plus an entry in the purchase record.', ref: 'Lesson 5' },
          ] },
          { type: 'p', text: 'After this, you are ready for the six course modules below (halal and toyyib basics, the law, suppliers, stall and kitchen, storage and display, records and certification), and then the quizzes. This module is only an introduction; it does not replace the full modules.' },
        ],
      },
    ],
    limits:
      'Quranic verses are written from general knowledge and must be verified by a Syariah reviewer. The full texts of MS 1500:2019, MPPHM 2020 and MHMS 2020 have not been opened, so the practices in Lessons 4 and 5 must be matched against the clauses. The USIM study covers Negeri Sembilan, not Sabah. This module is not a fatwa or legal advice; questions of ruling and halal status go to JHEAINS.',
  },
  {
    id: 'notes',
    title: 'Halal Food Handling Notes for Vendors',
    summary:
      'Six reference notes on the halal conditions, using the word halal, checking suppliers, stall and kitchen, storage and display, and records and certification.',
    minutes: 20,
    lessons: [
      {
        id: 'n1',
        label: 'Note 1',
        title: 'Halal is more than "no pork and no alcohol"',
        blocks: [
          { type: 'p', text: 'Halal means permitted by Syariah. The food we sell must be halal and also toyyib: good, clean and safe. Malaysian law defines halal food as food that meets five conditions:' },
          { type: 'ol', items: [
            'Not from an animal forbidden by Syariah, and permitted animals must be slaughtered according to Syariah.',
            'Contains nothing that is najis according to Syariah.',
            'Not intoxicating.',
            'Contains no human body parts or derivatives not permitted by Syariah.',
            'Not poisonous or harmful to health.',
          ] },
          { type: 'tip', label: 'Remember', text: 'If one condition fails, the food can no longer be called halal. If you are unsure about an ingredient, do not use it yet and ask the halal authority.' },
          { type: 'ref', text: "al-Baqarah 2:168 and al-Ma'idah 5:88 (the command to eat what is halal and good; text and translation to be verified by a Syariah reviewer); Trade Descriptions (Definition of Halal) Order 2011, section 3(1)(a) to (e)." },
        ],
      },
      {
        id: 'n2',
        label: 'Note 2',
        title: 'Do not use the word "halal" without qualifying',
        blocks: [
          { type: 'p', text: 'Selling food with no pork or alcohol does not automatically let your stall be labelled or described as "halal". In Malaysia, halal descriptions on food are controlled by the Trade Descriptions Act 2011 and two orders under it: Definition of Halal, and Certification and Marking of Halal. Halal certification is issued by a recognised authority; in Sabah, you can apply through JHEAINS or MUIS Halal Hub.' },
          { type: 'tip', label: 'Do', text: 'Explain honestly which ingredients you use, and say that you are learning or applying for a certificate.' },
          { type: 'tip', label: "Don't", text: 'Display the word or logo halal, or tell customers "halal", if your stall or product is not certified.' },
          { type: 'tip', label: 'Remember', text: 'HALALNiaga Academy training is a learning record. It is not a halal certificate.' },
          { type: 'ref', text: 'Trade Descriptions Act 2011 (Act 730); Trade Descriptions (Certification and Marking of Halal) Order 2011, P.U.(A) 431; JHEAINS and MUIS Halal Hub (NST, 2024).' },
        ],
      },
      {
        id: 'n3',
        label: 'Note 3',
        title: 'Check the supplier before buying',
        blocks: [
          { type: 'p', text: 'Halal starts with raw ingredients. A study of small food vendors found many understand the importance of tracing ingredients, yet many do not know their suppliers’ halal status and keep no documents. Unverified raw ingredients are a major risk to halal status.' },
          { type: 'p', text: 'Before buying:' },
          { type: 'ul', items: [
            'Ask for the supplier’s original halal certificate. A photocopy is not enough; JHEAINS has reminded premises they need the original.',
            'Check that the supplier name and product on the certificate match what you buy.',
            'Use suppliers already verified in HALALNiaga where available.',
            'If the certificate is unclear or expired, hold the purchase and refer to JHEAINS.',
          ] },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026), study findings and description of MHMS 2020 and MPPHM 2020; JHEAINS: original certificate, not a photocopy (Borneo Post, 2017).' },
        ],
      },
      {
        id: 'n4',
        label: 'Note 4',
        title: 'Separate and clean at the stall and kitchen',
        blocks: [
          { type: 'p', text: 'A halal ingredient can lose its status if it touches najis or non-halal material. The Malaysian halal food standard (MS 1500:2019) sets specific requirements for premises and equipment, utensils and machines, and hygiene and food safety.' },
          { type: 'p', text: 'Basic practice at the stall:' },
          { type: 'ul', items: [
            'Keep raw ingredients apart from cooked food.',
            'Use utensils, cutting boards and containers dedicated to halal ingredients; do not share them with non-halal ones.',
            'Wash hands before and after handling raw ingredients; wear an apron or gloves when needed.',
            'If a utensil touches najis or non-halal material, do not use it until it is cleaned according to Syariah. Ask an ustaz or JHEAINS about the method.',
            'Control pests and keep rubbish away from food.',
          ] },
          { type: 'ref', text: 'MS 1500:2019, headings "Premises and equipment", "Devices, utensils, machines and processing aids" and "Hygiene, sanitation and food safety" (Department of Standards Malaysia); Definition of Halal Order 2011, najis-free condition, section 3(1)(b). This list is general guidance to be matched against the clause text.' },
        ],
      },
      {
        id: 'n5',
        label: 'Note 5',
        title: 'Store, display and serve safely',
        blocks: [
          { type: 'p', text: 'Halal control does not stop in the kitchen. MS 1500:2019 also covers storage, transport, display, sale and serving, and packaging and labelling.' },
          { type: 'ul', items: [
            'Store halal ingredients apart from non-halal ones, in covered, labelled containers.',
            'When carrying ingredients from the market or supplier, make sure they do not mix with non-halal goods and are not damaged.',
            'At the counter, cover food, use separate spoons and tongs for each dish, and keep it away from non-halal items.',
            'Label only true information about ingredients. Do not use a halal label or logo unless certified (see Note 2).',
          ] },
          { type: 'ref', text: 'MS 1500:2019, headings "Storage, transportation, display, sale and servings of halal food" and "Packaging and labelling" (Department of Standards Malaysia). Practice details are general guidance to be matched against the clause text.' },
        ],
      },
      {
        id: 'n6',
        label: 'Note 6',
        title: 'Records are evidence; a certificate is confirmation',
        blocks: [
          { type: 'p', text: 'Good practice that is not recorded is hard to prove. Studies of small vendors show the biggest gap is documents: only a small share keep invoices or suppliers’ halal documents. The latest MS 1500:2019 adds requirements for halal integrity, record management and staff involvement, and MHMS 2020 asks for an internal control system including a supplier master list.' },
          { type: 'p', text: 'What a vendor can do:' },
          { type: 'ul', items: [
            'Keep the invoice and a copy of the halal document for every raw-ingredient purchase.',
            'Log the date, supplier and ingredient in the HALALNiaga purchase record.',
            'Train stall workers on these notes.',
            'To use the word halal lawfully, apply for certification through JHEAINS or MUIS Halal Hub.',
          ] },
          { type: 'ref', text: 'Saffinee & Nor Isamudin (2026); MS 1500:2019, Foreword (Department of Standards Malaysia); MPPHM 2020 and MHMS 2020, JAKIM (halal.gov.my); Sabah and MUIS Halal Hub (NST, 2024).' },
        ],
      },
    ],
    limits:
      'Quranic verses are written from general knowledge and must be verified by a Syariah reviewer. The full texts of MS 1500:2019, MPPHM 2020 and MHMS 2020 have not been opened, so the practice details in Notes 4 to 6 must be matched against the clauses. These notes are not a fatwa or legal advice; questions of ruling and halal status go to JHEAINS.',
  },
];

export const READING: Record<Lang, ReadingCollection[]> = { ms, en };
