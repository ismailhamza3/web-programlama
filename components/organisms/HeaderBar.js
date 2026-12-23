
      // =========================================================================
      // 10. ORGANISMS (Authentic https://www.asus.com/tr/ Header, Deals Card,
      //     Hero Carousel, Filters, Drawers, Modals, Help Widget, Footer)
      // =========================================================================
      app.component('header-bar', {
        setup() {
          const activeMenuKey = ref(null);
          const activeSubIdx = ref(0);
          const searchOpen = ref(false);
          const annIdx = ref(0);
          let annTimer = null;

          // Complete 1:1 Mega Menu Data Structure mirroring https://www.asus.com/tr/
          const MEGA_MENUS = {
            ai: {
              bottomLink: { label: 'ASUS AI Çözümleri', page: 'search', query: { q: 'AI' } },
              sections: [
                {
                  label: 'Copilot+ PC',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Copilot+ PC Laptoplar', icon: 'copilot', page: 'search', query: { q: 'Copilot' } },
                    { label: 'AMD Ryzen™ AI Laptoplar', icon: 'amd', page: 'search', query: { q: 'Ryzen AI' } },
                    { label: 'Intel® Core™ Ultra', icon: 'intel', page: 'search', query: { q: 'Ultra' } },
                    { label: 'Snapdragon® X Serisi', icon: 'snapdragon', page: 'search', query: { q: 'Snapdragon' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Zenbook 14 (UX3480)', page: 'brand', params: { slug: 'zenbook' } },
                    { label: 'Zenbook DUO UX8407', page: 'product', params: { id: 'asus-020' } },
                    { label: 'Vivobook S16 (S3607)', page: 'product', params: { id: 'asus-003' } }
                  ],
                  featured: [
                    { id: 'asus-001', title: 'ASUS Zenbook 14 (UX3480, AMD)', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop' },
                    { id: 'asus-002', title: 'ASUS Zenbook 14 (UX3480, Intel)', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'Masaüstü AI',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Masaüstü AI Süper Bilgisayar', icon: 'nuc', page: 'product', params: { id: 'asus-081' } },
                    { label: 'NUC 14 Pro AI Mini PC', icon: 'desktop', page: 'product', params: { id: 'asus-089' } },
                    { label: 'İş İstasyonu Çözümleri', icon: 'chip', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ASUS Ascent GX10', page: 'product', params: { id: 'asus-081' } },
                    { label: 'ProArt Station PD5', page: 'product', params: { id: 'asus-084' } },
                    { label: 'ExpertCenter Serisi', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  featured: [
                    { id: 'asus-081', title: 'ASUS Ascent GX10', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop' }
                  ]
                },
                {
                  label: 'İçerik Üretimi AI',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'NVIDIA Blackwell RTX AI', icon: 'gpu', page: 'product', params: { id: 'asus-004' } },
                    { label: 'ProArt OLED Ekranlar', icon: 'oled', page: 'brand', params: { slug: 'proart' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ProArt P14 (H7407)', page: 'product', params: { id: 'asus-004' } },
                    { label: 'ProArt Ekran Kartları', page: 'product', params: { id: 'asus-040' } }
                  ],
                  featured: [
                    { id: 'asus-004', title: 'ProArt P14 (H7407)', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop' }
                  ]
                }
              ]
            },

            mobil: {
              bottomLink: { label: 'Mobil / Oyun El Bilgisayarı', page: 'category', params: { slug: 'el-konsolu' } },
              sections: [
                {
                  label: 'Oyun El Bilgisayarı',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'ROG Ally X (RC72LA)', icon: 'handheld', page: 'product', params: { id: 'asus-091' } },
                    { label: 'ROG Ally Z1 Extreme', icon: 'handheld', page: 'product', params: { id: 'asus-093' } },
                    { label: 'Seyahat Kılıfı & Stand', icon: 'bag', page: 'product', params: { id: 'asus-095' } },
                    { label: 'Oyun Kontrolcüleri', icon: 'handheld', page: 'product', params: { id: 'asus-098' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'el-konsolu' } },
                    { label: 'ROG Ally X 1TB', page: 'product', params: { id: 'asus-091' } },
                    { label: 'ROG Ally X 2TB Özel Seri', page: 'product', params: { id: 'asus-092' } },
                    { label: 'ROG Gaming Charger Dock', page: 'product', params: { id: 'asus-097' } }
                  ],
                  featured: [
                    { id: 'asus-091', title: 'ROG Ally X 1TB (RC72LA)', image: null, fallbackKind: 'handheld' },
                    { id: 'asus-093', title: 'ROG Ally Z1 Extreme', image: null, fallbackKind: 'handheld' }
                  ]
                },
                {
                  label: 'Giyilebilir & Sağlık',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: '65W PD Şarj Dock', icon: 'psu', page: 'product', params: { id: 'asus-097' } },
                    { label: '9H Cam Ekran Koruyucu', icon: 'display', page: 'product', params: { id: 'asus-099' } },
                    { label: 'Alüminyum Stand Seti', icon: 'size', sizeText: '7"', page: 'product', params: { id: 'asus-100' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Aksesuarları', page: 'category', params: { slug: 'el-konsolu' } },
                    { label: 'Tüm Mobil Ürünler', page: 'category', params: { slug: 'el-konsolu' } }
                  ],
                  featured: []
                }
              ]
            },

            dizustu: {
              bottomLink: { label: 'Dizüstü Bilgisayar', page: 'category', params: { slug: 'dizustu-bilgisayar' } },
              sections: [
                {
                  label: 'Ev',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Copilot+ PC Laptoplar', icon: 'copilot', page: 'search', query: { q: 'Copilot' } },
                    { label: 'İnce ve hafif', icon: 'thin', page: 'brand', params: { slug: 'zenbook' } },
                    { label: 'OLED kategorisi', icon: 'oled', page: 'search', query: { q: 'OLED' } },
                    { label: "Tablet ve 2'si 1 arada Laptop", icon: '2in1', page: 'search', query: { q: 'Flip' } },
                    { label: 'Günlük Kullanım', icon: 'daily', page: 'brand', params: { slug: 'vivobook' } },
                    { label: 'Intel laptops', icon: 'intel', page: 'search', query: { q: 'Intel' } },
                    { label: 'AMD laptops', icon: 'amd', page: 'search', query: { q: 'AMD' } },
                    { label: 'Snapdragon laptops', icon: 'snapdragon', page: 'search', query: { q: 'Snapdragon' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'dizustu-bilgisayar' } },
                    { label: 'ProArt Studiobook', page: 'brand', params: { slug: 'proart' } },
                    { label: 'Zenbook', page: 'brand', params: { slug: 'zenbook' } },
                    { label: 'Vivobook', page: 'brand', params: { slug: 'vivobook' } }
                  ],
                  featured: []
                },
                {
                  label: 'İş',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Kurumsal Dizüstüler', icon: 'thin', page: 'brand', params: { slug: 'expertbook' } },
                    { label: "2'si 1 arada Flip", icon: '2in1', page: 'search', query: { q: 'Flip' } },
                    { label: 'Güvenlik ve Dayanıklılık', icon: 'shield', page: 'brand', params: { slug: 'expertbook' } },
                    { label: 'Intel Core Serisi', icon: 'intel', page: 'search', query: { q: 'Core' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'brand', params: { slug: 'expertbook' } },
                    { label: 'ExpertBook B3 Flip', page: 'product', params: { id: 'asus-008' } },
                    { label: 'ExpertCenter Masaüstü', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  featured: [
                    { id: 'asus-008', title: 'ASUS ExpertBook B3 Flip (B3402)', image: OFFICIAL_ASUS_IMAGES.laptop_p1, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'Oyun',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'RTX 50 Serisi Laptoplar', icon: 'gpu', page: 'search', query: { q: 'RTX™ 50' } },
                    { label: 'OLED ROG Nebula HDR', icon: 'oled', page: 'search', query: { q: 'Nebula' } },
                    { label: 'Espor & Yüksek Yenileme', icon: 'daily', page: 'brand', params: { slug: 'rog-strix' } },
                    { label: 'Dayanıklı TUF Serisi', icon: 'shield', page: 'brand', params: { slug: 'tuf-gaming' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'oyun-dizustu' } },
                    { label: 'ROG Zephyrus', page: 'brand', params: { slug: 'rog-zephyrus' } },
                    { label: 'ROG Strix', page: 'brand', params: { slug: 'rog-strix' } },
                    { label: 'TUF Gaming', page: 'brand', params: { slug: 'tuf-gaming' } }
                  ],
                  featured: [
                    { id: 'asus-011', title: 'ROG Zephyrus Duo (2026)', image: null, fallbackKind: 'dual-laptop' },
                    { id: 'asus-012', title: 'ROG Zephyrus G16 (2026)', image: OFFICIAL_ASUS_IMAGES.laptop_p1, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'İçerik Üretimi',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'OLED Dokunmatik Laptoplar', icon: 'oled', page: 'search', query: { q: 'ProArt' } },
                    { label: 'NVIDIA Blackwell RTX', icon: 'gpu', page: 'brand', params: { slug: 'proart' } },
                    { label: 'Çift Ekranlı Üretkenlik', icon: '2in1', page: 'product', params: { id: 'asus-020' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'brand', params: { slug: 'proart' } },
                    { label: 'ProArt P14 (H7407)', page: 'product', params: { id: 'asus-004' } },
                    { label: 'Zenbook DUO UX8407', page: 'product', params: { id: 'asus-020' } }
                  ],
                  featured: [
                    { id: 'asus-004', title: 'ProArt P14 (H7407)', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'Öğrenci',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Hafif ve Taşınabilir', icon: 'thin', page: 'brand', params: { slug: 'vivobook' } },
                    { label: 'Tüm Gün Pil Ömrü', icon: 'daily', page: 'search', query: { q: 'Snapdragon' } },
                    { label: 'Fiyat / Performans', icon: 'star', page: 'product', params: { id: 'asus-010' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Vivobook 15 (A1504)', page: 'product', params: { id: 'asus-010' } },
                    { label: 'Vivobook S16 (S3607)', page: 'product', params: { id: 'asus-003' } },
                    { label: 'Zenbook 14 (UX3480)', page: 'product', params: { id: 'asus-005' } }
                  ],
                  featured: [
                    { id: 'asus-003', title: 'ASUS Vivobook S16 (S3607)', image: OFFICIAL_ASUS_IMAGES.laptop_p1, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'Aksesuar',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Çantalar ve Kılıflar', icon: 'bag', page: 'product', params: { id: 'asus-059' } },
                    { label: 'Klavye / Mouse', icon: 'mouse', page: 'category', params: { slug: 'klavye-aksesuar' } },
                    { label: 'SSD Kutusu (Arion)', icon: 'nuc', page: 'product', params: { id: 'asus-055' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Aksesuarlar', page: 'category', params: { slug: 'klavye-aksesuar' } },
                    { label: 'MD101 Kokulu Mouse', page: 'product', params: { id: 'asus-053' } }
                  ],
                  featured: [
                    { id: 'asus-055', title: 'ROG Strix Arion SSD Kutusu', image: OFFICIAL_ASUS_IMAGES.ssd_arion, fallbackKind: 'bag' }
                  ]
                },
                {
                  label: 'Yazılım',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'MyASUS', icon: 'doc', page: 'faq' },
                    { label: 'Armoury Crate', icon: 'star', page: 'brand', params: { slug: 'rog' } },
                    { label: 'Adobe Creative Cloud', icon: 'copilot', page: 'campaigns' }
                  ],
                  col3Title: 'BAĞLANTILAR',
                  col3: [
                    { label: 'Sürücü ve Rehber', page: 'faq' },
                    { label: 'Kampanyalar', page: 'campaigns' }
                  ],
                  featured: []
                },
                {
                  label: 'AI PC',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Copilot+ PC Laptoplar', icon: 'copilot', page: 'search', query: { q: 'Copilot' } },
                    { label: 'AMD Ryzen™ AI (50 TOPS)', icon: 'amd', page: 'search', query: { q: 'Ryzen™ AI' } },
                    { label: 'Intel® Core™ Ultra', icon: 'intel', page: 'search', query: { q: 'Ultra' } },
                    { label: 'Snapdragon® X (45 TOPS)', icon: 'snapdragon', page: 'search', query: { q: 'Snapdragon' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Zenbook 14 (UX3480)', page: 'brand', params: { slug: 'zenbook' } },
                    { label: 'ProArt P14 (H7407)', page: 'product', params: { id: 'asus-004' } }
                  ],
                  featured: [
                    { id: 'asus-001', title: 'ASUS Zenbook 14 (UX3480, AMD)', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop' }
                  ]
                },
                {
                  label: 'Garanti Paketleri',
                  col2Title: 'GARANTİ VE GÜVENCE',
                  col2: [
                    { label: 'ASUS Kusursuz Güvence (4000 TL)', icon: 'shield', page: 'campaigns' },
                    { label: 'Onarım Durumu Sorgula', icon: 'wrench', page: 'repair' },
                    { label: '5 Yıl ProArt Premium Garanti', icon: 'shield', page: 'campaigns' }
                  ],
                  col3Title: 'DESTEK',
                  col3: [
                    { label: 'Sıkça Sorulan Sorular', page: 'faq' },
                    { label: 'İade ve Değişim', page: 'returns' },
                    { label: 'Bize Ulaşın', page: 'contact' }
                  ],
                  featured: []
                }
              ]
            },

            ekran: {
              bottomLink: { label: 'Monitör / Masaüstü', page: 'category', params: { slug: 'monitor' } },
              sections: [
                {
                  label: 'Monitör',
                  col2Title: 'EKRAN BOYUTU',
                  col2: [
                    { label: '17.9" ve altı', icon: 'size', sizeText: '17.9', page: 'search', query: { q: '16"' } },
                    { label: '18" - 22.9"', icon: 'size', sizeText: '18', page: 'search', query: { q: '24"' } },
                    { label: '23" - 26.9"', icon: 'size', sizeText: '23', page: 'search', query: { q: '24.5"' } },
                    { label: '27" - 30.9"', icon: 'size', sizeText: '27', page: 'search', query: { q: '27"' } },
                    { label: '31" - 34.9"', icon: 'size', sizeText: '31', page: 'search', query: { q: '32"' } },
                    { label: '35" ve üstü', icon: 'size', sizeText: '35', page: 'search', query: { q: '34"' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'monitor' } },
                    { label: 'Oyun', page: 'search', query: { q: 'Gaming' } },
                    { label: 'TUF Gaming', page: 'brand', params: { slug: 'tuf-gaming' } },
                    { label: 'ROG - Republic of Gamers', page: 'brand', params: { slug: 'rog-swift' } },
                    { label: 'ProArt', page: 'brand', params: { slug: 'proart' } },
                    { label: 'ZenScreen', page: 'search', query: { q: 'OLED' } },
                    { label: 'Eye Care', page: 'category', params: { slug: 'monitor' } },
                    { label: 'Dokunmatik', page: 'category', params: { slug: 'monitor' } },
                    { label: 'Kurumsal', page: 'brand', params: { slug: 'proart' } },
                    { label: 'Sağlık', page: 'category', params: { slug: 'monitor' } },
                    { label: 'Monitör Aksesuarları - Kol/ Light Bar / Diğerleri', page: 'category', params: { slug: 'klavye-aksesuar' } }
                  ],
                  featured: [
                    { id: 'asus-025', title: 'ProArt Display OLED PA32UCDM', image: OFFICIAL_ASUS_IMAGES.monitor_pg32, fallbackKind: 'monitor' },
                    { id: 'asus-022', title: 'ROG Strix OLED XG27AQDPG', image: OFFICIAL_ASUS_IMAGES.monitor_oled, fallbackKind: 'monitor' }
                  ]
                },
                {
                  label: 'Projeksiyon',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Taşınabilir LED Projeksiyon', icon: 'proj', page: 'category', params: { slug: 'monitor' } },
                    { label: 'Ev Sineması & İş', icon: 'proj', page: 'category', params: { slug: 'monitor' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [{ label: 'Tüm Ekran Çözümleri', page: 'category', params: { slug: 'monitor' } }],
                  featured: []
                },
                {
                  label: 'İş İstasyonu',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'ProArt Station', icon: 'desktop', page: 'product', params: { id: 'asus-084' } },
                    { label: 'ASUS Ascent GX10 AI', icon: 'nuc', page: 'product', params: { id: 'asus-081' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [
                    { label: 'ProArt', page: 'brand', params: { slug: 'proart' } },
                    { label: 'ExpertCenter', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  featured: [
                    { id: 'asus-081', title: 'ASUS Ascent GX10', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop' }
                  ]
                },
                {
                  label: 'Hepsi Bir Arada Bilgisayarlar',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: '24" All-in-One PC', icon: 'display', page: 'product', params: { id: 'asus-088' } },
                    { label: 'Kurumsal AiO', icon: 'display', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [{ label: 'ASUS A5402 Serisi', page: 'product', params: { id: 'asus-088' } }],
                  featured: [
                    { id: 'asus-088', title: 'ASUS A5402 All-in-One 24"', image: OFFICIAL_ASUS_IMAGES.monitor_pg32, fallbackKind: 'monitor' }
                  ]
                },
                {
                  label: 'Masaüstü Bilgisayarlar',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Ev ve Ofis Sistemleri', icon: 'desktop', page: 'category', params: { slug: 'masaustu-mini-pc' } },
                    { label: 'ExpertCenter D7', icon: 'desktop', page: 'product', params: { id: 'asus-087' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [{ label: 'Tüm Masaüstüler', page: 'category', params: { slug: 'masaustu-mini-pc' } }],
                  featured: []
                },
                {
                  label: 'Oyuncu Masaüstü Bilgisayarlar',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'ROG G22CH Kompakt', icon: 'desktop', page: 'product', params: { id: 'asus-082' } },
                    { label: 'TUF Gaming Hazır Sistem', icon: 'desktop', page: 'product', params: { id: 'asus-085' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [
                    { label: 'ROG Masaüstü', page: 'brand', params: { slug: 'rog' } },
                    { label: 'TUF Gaming', page: 'brand', params: { slug: 'tuf-gaming' } }
                  ],
                  featured: []
                },
                {
                  label: "NUC'lar",
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'ROG NUC 970 Gaming', icon: 'nuc', page: 'product', params: { id: 'asus-083' } },
                    { label: 'ASUS NUC 14 Pro AI', icon: 'nuc', page: 'product', params: { id: 'asus-089' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [{ label: "Tüm NUC Modelleri", page: 'category', params: { slug: 'masaustu-mini-pc' } }],
                  featured: [
                    { id: 'asus-083', title: 'ROG NUC 970 Mini Gaming PC', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop' }
                  ]
                },
                {
                  label: 'Mini PC',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'ExpertCenter PN65', icon: 'nuc', page: 'product', params: { id: 'asus-086' } },
                    { label: 'ASUS Chromebox 5', icon: 'nuc', page: 'product', params: { id: 'asus-090' } }
                  ],
                  col3Title: 'SERİ',
                  col3: [{ label: 'Tüm Mini PC Modelleri', page: 'category', params: { slug: 'masaustu-mini-pc' } }],
                  featured: [
                    { id: 'asus-086', title: 'ASUS ExpertCenter PN65', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop' }
                  ]
                }
              ]
            },

            donanim: {
              bottomLink: { label: 'Anakart / Donanım', page: 'category', params: { slug: 'anakart' } },
              sections: [
                {
                  label: 'Anakart',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'BTF Gizli Bağlantı', icon: 'chip', page: 'search', query: { q: 'BTF' } },
                    { label: 'Intel Z790 Serisi', icon: 'intel', page: 'search', query: { q: 'Z790' } },
                    { label: 'AMD X670E & B650', icon: 'amd', page: 'search', query: { q: 'B650' } },
                    { label: 'DDR5 & PCIe 5.0', icon: 'chip', page: 'category', params: { slug: 'anakart' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'anakart' } },
                    { label: 'ROG Maximus & Crosshair', page: 'brand', params: { slug: 'rog' } },
                    { label: 'ROG Strix', page: 'brand', params: { slug: 'rog-strix' } },
                    { label: 'TUF Gaming', page: 'brand', params: { slug: 'tuf-gaming' } },
                    { label: 'ProArt Creator', page: 'brand', params: { slug: 'proart' } },
                    { label: 'ASUS Prime', page: 'brand', params: { slug: 'asus-prime' } }
                  ],
                  featured: [
                    { id: 'asus-041', title: 'ROG Maximus Z790 Hero BTF', image: OFFICIAL_ASUS_IMAGES.mb_z790_btf, fallbackKind: 'motherboard' },
                    { id: 'asus-042', title: 'ROG Maximus Z790 Hero', image: OFFICIAL_ASUS_IMAGES.mb_z790, fallbackKind: 'motherboard' }
                  ]
                },
                {
                  label: 'Ekran Kartı',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'GeForce RTX™ 4090 / 4080', icon: 'gpu', page: 'search', query: { q: 'RTX 40' } },
                    { label: 'Radeon™ RX 9070 OC', icon: 'amd', page: 'product', params: { id: 'asus-032' } },
                    { label: 'ASUS Dual Kompakt', icon: 'gpu', page: 'search', query: { q: 'Dual' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Seriler', page: 'category', params: { slug: 'ekran-karti' } },
                    { label: 'ROG Strix', page: 'brand', params: { slug: 'rog-strix' } },
                    { label: 'TUF Gaming', page: 'brand', params: { slug: 'tuf-gaming' } },
                    { label: 'ProArt & Prime', page: 'brand', params: { slug: 'asus-prime' } }
                  ],
                  featured: [
                    { id: 'asus-031', title: 'ROG Strix GeForce RTX 4090 OC', image: OFFICIAL_ASUS_IMAGES.gpu_strix, fallbackKind: 'gpu' },
                    { id: 'asus-032', title: 'ASUS Prime Radeon RX 9070 OC', image: OFFICIAL_ASUS_IMAGES.gpu_prime_9070, fallbackKind: 'gpu' }
                  ]
                },
                {
                  label: 'Güç Kaynağı',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: '1200W / 1000W Platinum', icon: 'psu', page: 'search', query: { q: 'Platinum' } },
                    { label: 'ATX 3.0 Gold Modüler', icon: 'psu', page: 'search', query: { q: 'ATX 3.0' } },
                    { label: 'SFX-L Kompakt', icon: 'psu', page: 'product', params: { id: 'asus-073' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Thor', page: 'product', params: { id: 'asus-071' } },
                    { label: 'ROG Loki', page: 'product', params: { id: 'asus-073' } },
                    { label: 'TUF Gaming Gold', page: 'product', params: { id: 'asus-074' } }
                  ],
                  featured: [
                    { id: 'asus-071', title: 'ROG Thor 1200W Platinum II', image: OFFICIAL_ASUS_IMAGES.psu_thor, fallbackKind: 'psu' }
                  ]
                },
                {
                  label: 'Soğutma',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: '360mm AIO Sıvı Soğutma', icon: 'cooler', page: 'search', query: { q: '360mm' } },
                    { label: '420mm Sessiz Seri', icon: 'cooler', page: 'product', params: { id: 'asus-080' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Ryujin III', page: 'product', params: { id: 'asus-077' } },
                    { label: 'TUF Gaming LC II', page: 'product', params: { id: 'asus-079' } },
                    { label: 'ProArt LC 420', page: 'product', params: { id: 'asus-080' } }
                  ],
                  featured: [
                    { id: 'asus-077', title: 'ROG Ryujin III 360 ARGB', image: null, fallbackKind: 'cooler' }
                  ]
                },
                {
                  label: 'Veri Depolama',
                  col2Title: 'KATEGORİLER',
                  col2: [{ label: 'Harici NVMe SSD Kutusu', icon: 'nuc', page: 'product', params: { id: 'asus-055' } }],
                  col3Title: 'SERİLER',
                  col3: [{ label: 'ROG Strix Arion', page: 'product', params: { id: 'asus-055' } }],
                  featured: [
                    { id: 'asus-055', title: 'ROG Strix Arion ESD-S1C', image: OFFICIAL_ASUS_IMAGES.ssd_arion, fallbackKind: 'bag' }
                  ]
                }
              ]
            },

            ag: {
              bottomLink: { label: 'Ağ Ürünleri / IoT', page: 'category', params: { slug: 'ag-urunleri' } },
              sections: [
                {
                  label: 'WiFi 7 & Router',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'WiFi 7 Router', icon: 'wifi', page: 'search', query: { q: 'Wi-Fi 7' } },
                    { label: 'WiFi 6 / 6E Router', icon: 'wifi', page: 'search', query: { q: 'Wi-Fi 6' } },
                    { label: 'Tüm Evi Kapsayan Mesh Sistemleri', icon: 'wifi', page: 'search', query: { q: 'Mesh' } },
                    { label: 'Bluetooth 5.4 / Adaptörler', icon: 'chip', page: 'product', params: { id: 'asus-061' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'Tüm Ağ Ürünleri', page: 'category', params: { slug: 'ag-urunleri' } },
                    { label: 'ROG Rapture', page: 'product', params: { id: 'asus-062' } },
                    { label: 'ASUS ZenWiFi', page: 'product', params: { id: 'asus-066' } },
                    { label: 'TUF Gaming Router', page: 'product', params: { id: 'asus-067' } }
                  ],
                  featured: [
                    { id: 'asus-062', title: 'ROG Rapture GT-BE98 Wi-Fi 7', image: OFFICIAL_ASUS_IMAGES.router_wifi, fallbackKind: 'router' },
                    { id: 'asus-061', title: 'ASUS USB-BT600 Adaptör', image: OFFICIAL_ASUS_IMAGES.router_wifi, fallbackKind: 'router' }
                  ]
                },
                {
                  label: 'AIoT & Sunucu',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Masaüstü AI Süper Bilgisayar', icon: 'nuc', page: 'product', params: { id: 'asus-081' } },
                    { label: 'Endüstriyel Mini PC', icon: 'desktop', page: 'category', params: { slug: 'masaustu-mini-pc' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [{ label: 'ASUS Ascent GX10', page: 'product', params: { id: 'asus-081' } }],
                  featured: [
                    { id: 'asus-081', title: 'ASUS Ascent GX10', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop' }
                  ]
                }
              ]
            },

            aksesuar: {
              bottomLink: { label: 'Tüm Aksesuarlar', page: 'category', params: { slug: 'klavye-aksesuar' } },
              sections: [
                {
                  label: 'Klavye',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Mekanik & Optik Klavyeler', icon: 'keyboard', page: 'search', query: { q: 'Klavye' } },
                    { label: 'Kablosuz %75 Custom', icon: 'keyboard', page: 'product', params: { id: 'asus-056' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Falcata Gaming Keyboard', page: 'product', params: { id: 'asus-052' } },
                    { label: 'ROG Strix Scope RX', page: 'product', params: { id: 'asus-054' } },
                    { label: 'TUF Gaming K3 Gen II', page: 'product', params: { id: 'asus-060' } }
                  ],
                  featured: [
                    { id: 'asus-052', title: 'ROG Falcata Gaming Keyboard', image: OFFICIAL_ASUS_IMAGES.kb_scope, fallbackKind: 'keyboard' },
                    { id: 'asus-054', title: 'ROG Strix Scope RX', image: OFFICIAL_ASUS_IMAGES.kb_scope, fallbackKind: 'keyboard' }
                  ]
                },
                {
                  label: 'Mouse / Mouse Pad',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Oyuncu Mouseları', icon: 'mouse', page: 'product', params: { id: 'asus-051' } },
                    { label: 'Günlük & Tasarım (MD101)', icon: 'mouse', page: 'product', params: { id: 'asus-053' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG CHAKRAM', page: 'product', params: { id: 'asus-051' } },
                    { label: 'ASUS Kokulu Mouse MD101', page: 'product', params: { id: 'asus-053' } }
                  ],
                  featured: [
                    { id: 'asus-051', title: 'ROG CHAKRAM Wireless', image: null, fallbackKind: 'rog-mouse' },
                    { id: 'asus-053', title: 'ASUS Kokulu Mouse MD101', image: null, fallbackKind: 'md101-mouse' }
                  ]
                },
                {
                  label: 'Kulaklık / Ses',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Kablosuz Oyuncu Kulaklık', icon: 'headset', page: 'product', params: { id: 'asus-057' } },
                    { label: '2.4GHz Hafif Seri', icon: 'headset', page: 'product', params: { id: 'asus-058' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Delta II', page: 'product', params: { id: 'asus-057' } },
                    { label: 'TUF Gaming H3 Wireless', page: 'product', params: { id: 'asus-058' } }
                  ],
                  featured: [
                    { id: 'asus-057', title: 'ROG Delta II Wireless', image: null, fallbackKind: 'headset' }
                  ]
                },
                {
                  label: 'Çantalar ve Diğerleri',
                  col2Title: 'KATEGORİLER',
                  col2: [
                    { label: 'Sırt Çantaları (17")', icon: 'bag', page: 'product', params: { id: 'asus-059' } },
                    { label: 'Harici SSD Kutusu', icon: 'nuc', page: 'product', params: { id: 'asus-055' } }
                  ],
                  col3Title: 'SERİLER',
                  col3: [
                    { label: 'ROG Ranger BP2701', page: 'product', params: { id: 'asus-059' } },
                    { label: 'ROG Strix Arion', page: 'product', params: { id: 'asus-055' } }
                  ],
                  featured: [
                    { id: 'asus-059', title: 'ROG Ranger BP2701 17"', image: null, fallbackKind: 'bag' }
                  ]
                }
              ]
            },

            destek: {
              bottomLink: { label: 'Destek Merkezi', page: 'faq' },
              sections: [
                {
                  label: 'Destek & Rehber',
                  col2Title: 'YARDIM KANALLARI',
                  col2: [
                    { label: 'Sürücü ve Rehber / SSS', icon: 'doc', page: 'faq' },
                    { label: 'Onarım Durumu Sorgula', icon: 'wrench', page: 'repair' },
                    { label: 'Bize Ulaşın', icon: 'doc', page: 'contact' }
                  ],
                  col3Title: 'GARANTİ & HİZMET',
                  col3: [
                    { label: 'ASUS Uluslararası Garanti', page: 'returns' },
                    { label: 'Garanti Paketleri', page: 'campaigns' },
                    { label: 'ASUS Kusursuz Güvence', page: 'campaigns' },
                    { label: 'Kişisel Verilere İlişkin Talepler', page: 'privacy' }
                  ],
                  featured: []
                },
                {
                  label: 'ASUS Hesabım',
                  col2Title: 'HESAP İŞLEMLERİ',
                  col2: [
                    { label: 'Profilim', icon: 'doc', page: 'account-profile' },
                    { label: 'Sipariş Takibi', icon: 'bag', page: 'account-orders' },
                    { label: 'Cihaz Kaydı / Hesap Oluştur', icon: 'shield', page: 'register' }
                  ],
                  col3Title: 'KURALLAR',
                  col3: [
                    { label: 'İade ve Değişim Koşulları', page: 'returns' },
                    { label: 'Gizlilik Politikası', page: 'privacy' },
                    { label: 'Kullanım Koşulları', page: 'terms' }
                  ],
                  featured: []
                }
              ]
            }
          };

          // Exact Navbar items matching image_be94c1.png and image_be9501.png
          const navItems = [
            { key: 'estore', label: 'E-Store', wrap: ['E-', 'Store'], page: 'search', query: { q: '' } },
            { key: 'ai', label: 'AI', sparkle: true, page: 'search', query: { q: 'AI' }, mega: MEGA_MENUS.ai },
            { key: 'mobil', label: 'Mobil/ Oyun El Bilgisayarı', wrap: ['Mobil/ Oyun El', 'Bilgisayarı'], page: 'category', params: { slug: 'el-konsolu' }, mega: MEGA_MENUS.mobil },
            { key: 'dizustu', label: 'Dizüstü Bilgisayar', wrap: ['Dizüstü', 'Bilgisayar'], page: 'category', params: { slug: 'dizustu-bilgisayar' }, mega: MEGA_MENUS.dizustu },
            { key: 'ekran', label: 'Monitör / Masaüstü Bilgisayar', wrap: ['Monitör / Masaüstü', 'Bilgisayar'], page: 'category', params: { slug: 'monitor' }, mega: MEGA_MENUS.ekran },
            { key: 'donanim', label: 'Anakart / Donanım', wrap: ['Anakart /', 'Donanım'], page: 'category', params: { slug: 'anakart' }, mega: MEGA_MENUS.donanim },
            { key: 'ag', label: 'Ağ Ürünleri / IoT / Sunucu', wrap: ['Ağ Ürünleri / IoT /', 'Sunucu'], page: 'category', params: { slug: 'ag-urunleri' }, mega: MEGA_MENUS.ag },
            { key: 'aksesuar', label: 'Aksesuar', page: 'category', params: { slug: 'klavye-aksesuar' }, mega: MEGA_MENUS.aksesuar },
            { key: 'kampanya', label: 'Kampanyalar', page: 'campaigns' },
            { key: 'teklifler', label: 'Özel Teklifler', wrap: ['Özel', 'Teklifler'], page: 'campaigns' },
            { key: 'destek', label: 'Destek', page: 'faq', mega: MEGA_MENUS.destek }
          ];

          const activeMega = computed(() => activeMenuKey.value ? MEGA_MENUS[activeMenuKey.value] || null : null);
          const activeSection = computed(() => {
            if (!activeMega.value) return null;
            return activeMega.value.sections[activeSubIdx.value] || activeMega.value.sections[0];
          });

          const onKeydown = (e) => {
            if (e.key === 'Escape') {
              activeMenuKey.value = null;
              searchOpen.value = false;
            }
          };

          onMounted(() => {
            annTimer = setInterval(() => {
              annIdx.value = (annIdx.value + 1) % catalogStore.announcements.length;
            }, 5500);
            window.addEventListener('keydown', onKeydown);
          });
          onUnmounted(() => {
            if (annTimer) clearInterval(annTimer);
            window.removeEventListener('keydown', onKeydown);
          });

          const currentAnn = computed(() => catalogStore.announcements[annIdx.value]);
          const nextAnn = () => { annIdx.value = (annIdx.value + 1) % catalogStore.announcements.length; };
          const prevAnn = () => { annIdx.value = (annIdx.value - 1 + catalogStore.announcements.length) % catalogStore.announcements.length; };

          const openMega = (item) => {
            if (item.mega) {
              if (activeMenuKey.value !== item.key) activeSubIdx.value = 0;
              activeMenuKey.value = item.key;
              searchOpen.value = false;
            } else {
              activeMenuKey.value = null;
            }
          };
          const toggleMenu = (item) => {
            if (item.mega) {
              if (activeMenuKey.value === item.key) {
                activeMenuKey.value = null;
              } else {
                activeSubIdx.value = 0;
                activeMenuKey.value = item.key;
                searchOpen.value = false;
              }
            } else {
              activeMenuKey.value = null;
              navigate(item.page, item.params || {}, item.query || {});
            }
          };
          const goLink = (l) => {
            activeMenuKey.value = null;
            searchOpen.value = false;
            navigate(l.page, l.params || {}, l.query || {});
          };
          const closeAll = () => { activeMenuKey.value = null; };
          return {
            activeMenuKey, activeSubIdx, activeMega, activeSection,
            searchOpen, navItems, currentAnn, nextAnn, prevAnn,
            openMega, toggleMenu, goLink, closeAll,
            cartStore, authStore, uiStore, router
          };
        },
        template: `
          <div class="sticky top-0 z-40">
            <!-- Real asus.com/tr/ Thin White Top Utility Bar -->
            <div class="bg-white border-b border-[#ececec] h-[34px] text-[11px] text-[#595959]">
              <div class="max-w-[1440px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
                <div class="flex items-center gap-3 sm:gap-4">
                  <button type="button" @click="closeAll(); $navigate('brand', { slug: 'rog' })" class="hover:text-[#181818]"><rog-wordmark></rog-wordmark></button>
                  <span class="h-3.5 w-px bg-[#dcdcdc]"></span>
                  <button type="button" @click="closeAll(); $navigate('brand', { slug: 'proart' })" class="text-[#8a8a8a] hover:text-[#181818] font-medium tracking-wide text-[12px]">ProArt</button>
                  <span class="h-3.5 w-px bg-[#dcdcdc]"></span>
                  <button type="button" @click="closeAll(); $navigate('category', { slug: 'ag-urunleri' })" class="text-[#8a8a8a] hover:text-[#181818] tracking-wide text-[11px]">
                    <span class="font-semibold">ASUS</span> <span class="font-light">IoT</span>
                  </button>
                </div>
                <div class="flex items-center gap-3 sm:gap-5 text-[#333333]">
                  <button type="button" @click="closeAll(); $navigate('brand', { slug: 'rog-strix' })" class="hidden sm:inline hover:text-[#006ce1]">Powered by ASUS</button>
                  <button type="button" @click="closeAll(); $navigate('brand', { slug: 'expertbook' })" class="hover:text-[#006ce1]">Kurumsal</button>
                </div>
              </div>
            </div>

            <!-- Real asus.com/tr/ Main Navbar + Full-Width 4-Column Mega Menu -->
            <header class="bg-white border-b border-[#e5e5e5] relative" @mouseleave="activeMenuKey = null">
              <div class="max-w-[1440px] mx-auto px-3 sm:px-6 h-[60px] flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 shrink-0">
                  <button type="button" @click="uiStore.mobileMenuOpen = true" class="lg:hidden p-1.5 hover:bg-[#f5f5f5]" aria-label="Menü">
                    <icon-svg name="menu"></icon-svg>
                  </button>
                  <button type="button" @click="closeAll(); $navigate('home')" class="flex items-center mr-1 xl:mr-3" aria-label="ASUS Ana Sayfa">
                    <asus-logo></asus-logo>
                  </button>
                </div>

                <!-- Centered ASUS Navigation Tabs (visible from lg >= 1024px so split-view shows all tabs!) -->
                <nav class="hidden lg:flex items-stretch h-full gap-0.5 xl:gap-2 flex-1 justify-center">
                  <button v-for="item in navItems" :key="item.key" type="button"
                          @mouseenter="openMega(item)"
                          @click="toggleMenu(item)"
                          :class="['h-full px-1.5 xl:px-2.5 flex items-center justify-center text-center text-[11px] xl:text-[12px] leading-[1.2] font-normal border-b-[2px] transition-colors shrink-0',
                            activeMenuKey === item.key
                              ? 'border-[#181818] text-[#181818] font-medium'
                              : (router.page === item.page && !activeMenuKey && (!item.params || router.params?.slug === item.params.slug) && item.key !== 'teklifler' && item.key !== 'ai')
                                ? 'border-[#181818] text-[#181818]'
                                : 'border-transparent text-[#333333] hover:text-[#181818]']">
                    <span v-if="item.wrap" class="flex flex-col items-center">
                      <span>{{ item.wrap[0] }}</span>
                      <span>{{ item.wrap[1] }}</span>
                    </span>
                    <span v-else class="inline-flex items-center gap-0.5">
                      <span>{{ item.label }}</span>
                      <svg v-if="item.sparkle" viewBox="0 0 16 16" class="w-2.5 h-2.5 -mt-2.5 text-[#3b82f6] fill-current">
                        <path d="M8 0l1.8 5.2L15 7l-5.2 1.8L8 14l-1.8-5.2L1 7l5.2-1.8L8 0z"/>
                      </svg>
                    </span>
                  </button>
                </nav>

                <!-- Right Minimalist Utility Icons -->
                <div class="flex items-center gap-0.5 sm:gap-1 shrink-0">
                  <button type="button" @click="closeAll(); searchOpen = !searchOpen" class="p-2 hover:bg-[#f5f5f5] text-[#181818]" title="Ara">
                    <icon-svg name="search"></icon-svg>
                  </button>
                  <button type="button" @click="closeAll(); uiStore.miniCartOpen = true" class="relative p-2 hover:bg-[#f5f5f5] text-[#181818]" title="Sepetim">
                    <icon-svg name="cart"></icon-svg>
                    <span v-if="cartStore.itemCount()" class="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#006ce1] text-white text-[9px] font-bold flex items-center justify-center">{{ cartStore.itemCount() }}</span>
                  </button>
                  <button type="button" @click="closeAll(); authStore.isAuthenticated() ? $navigate('account-profile') : uiStore.authModalOpen = true"
                          class="p-2 hover:bg-[#f5f5f5] text-[#181818] flex items-center gap-1" title="Hesabım">
                    <icon-svg name="user"></icon-svg>
                  </button>
                </div>
              </div>

              <!-- Full-Width 4-Column ASUS Mega Menu Panel (Exact Match to Screenshots!) -->
              <transition name="fade">
                <div v-if="activeMega && activeSection"
                     class="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-[#efefef] border-b border-b-[#e5e5e5] asus-mega-shadow z-50">
                  <div class="max-w-[1220px] mx-auto px-8 py-8 relative min-h-[380px]">
                    <!-- Top-Right Close Button (Exact × from Screenshots) -->
                    <button type="button" @click="closeAll()" aria-label="Menüyü Kapat"
                            class="absolute top-5 right-6 p-1.5 text-[#595959] hover:text-[#181818] transition-colors">
                      <icon-svg name="x"></icon-svg>
                    </button>

                    <div class="flex items-stretch">
                      <!-- Column 1: Left Section Tabs (Ev, İş, Oyun... / Monitör, Projeksiyon...) -->
                      <div class="w-[215px] shrink-0 border-r border-[#e5e5e5] flex flex-col justify-between min-h-[310px]">
                        <div class="space-y-0.5">
                          <button v-for="(sec, idx) in activeMega.sections" :key="sec.label" type="button"
                                  @mouseenter="activeSubIdx = idx"
                                  @click="activeSubIdx = idx"
                                  :class="['w-full text-left px-4 py-2.5 text-[13px] transition-colors',
                                    activeSubIdx === idx
                                      ? 'bg-[#f2f2f2] text-[#181818] font-medium'
                                      : 'text-[#3d3d3d] hover:bg-[#f7f7f7] hover:text-[#181818]']">
                            {{ sec.label }}
                          </button>
                        </div>
                        <button v-if="activeMega.bottomLink" type="button" @click="goLink(activeMega.bottomLink)"
                                class="mt-5 px-4 py-1 text-left text-[13px] font-medium text-[#006ce1] hover:underline inline-flex items-center gap-1">
                          <span>{{ activeMega.bottomLink.label }}</span>
                          <span class="text-sm leading-none">›</span>
                        </button>
                      </div>

                      <!-- Column 2: KATEGORİLER / EKRAN BOYUTU with Monochrome Outline Icons -->
                      <div class="w-[260px] shrink-0 border-r border-[#e5e5e5] px-7">
                        <p class="text-[11px] font-medium uppercase tracking-[0.06em] text-[#8a8a8a] mb-3.5">
                          {{ activeSection.col2Title }}
                        </p>
                        <ul class="space-y-1">
                          <li v-for="c in activeSection.col2" :key="c.label">
                            <button type="button" @click="goLink(c)"
                                    class="w-full text-left py-1.5 flex items-center gap-2.5 text-[13px] text-[#333333] hover:text-[#006ce1] transition-colors leading-snug">
                              <mega-icon :name="c.icon" :label="c.sizeText || ''"></mega-icon>
                              <span>{{ c.label }}</span>
                            </button>
                          </li>
                        </ul>
                      </div>

                      <!-- Column 3: SERİLER / SERİ -->
                      <div :class="['w-[260px] shrink-0 px-7', activeSection.featured && activeSection.featured.length ? 'border-r border-[#e5e5e5]' : '']">
                        <p class="text-[11px] font-medium uppercase tracking-[0.06em] text-[#8a8a8a] mb-3.5">
                          {{ activeSection.col3Title }}
                        </p>
                        <ul class="space-y-1.5">
                          <li v-for="s in activeSection.col3" :key="s.label">
                            <button type="button" @click="goLink(s)"
                                    class="w-full text-left py-1 text-[13px] text-[#333333] hover:text-[#006ce1] transition-colors leading-snug">
                              {{ s.label }}
                            </button>
                          </li>
                        </ul>
                      </div>

                      <!-- Column 4: Stacked Featured Product Showcase Cards (Like PA32UCDM & XG27AQDPG!) -->
                      <div v-if="activeSection.featured && activeSection.featured.length" class="flex-1 pl-7 pr-8 space-y-4">
                        <button v-for="f in activeSection.featured" :key="f.id" type="button"
                                @click="goLink({ page: 'product', params: { id: f.id } })"
                                class="w-[195px] bg-[#f4f4f4] hover:bg-[#ebebeb] transition-colors px-4 py-4 flex flex-col items-center text-center group">
                          <div class="w-full h-[98px] flex items-center justify-center mb-2.5">
                            <product-image :src="f.image" :alt="f.title" :fallback-kind="f.fallbackKind"></product-image>
                          </div>
                          <span class="text-[12.5px] font-normal text-[#181818] group-hover:text-[#006ce1] leading-snug">
                            {{ f.title }}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>

              <!-- Slide-down Search Panel -->
              <div v-if="searchOpen" class="border-t border-[#e5e5e5] bg-white px-4 py-3 shadow-sm">
                <div class="max-w-2xl mx-auto flex items-center gap-2">
                  <search-bar @done="searchOpen = false"></search-bar>
                  <button type="button" @click="searchOpen = false" class="p-2 text-gray-500 hover:text-[#181818]"><icon-svg name="x"></icon-svg></button>
                </div>
              </div>
            </header>

            <!-- Real asus.com/tr/ Slim Promo Announcement Bar with Arrows -->
            <div v-if="router.page === 'home'" class="bg-[#006ce1] text-white text-[11px] sm:text-xs">
              <div class="max-w-[1440px] mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-2">
                <button type="button" @click="prevAnn" class="px-1.5 opacity-80 hover:opacity-100" aria-label="Önceki duyuru">‹</button>
                <div class="truncate text-center flex-1">
                  <span>{{ currentAnn.text }}</span>
                  <button type="button" @click="$navigate(currentAnn.page, currentAnn.params)" class="ml-2 font-semibold underline underline-offset-2 hover:text-blue-100">
                    {{ currentAnn.cta }} ›
                  </button>
                </div>
                <button type="button" @click="nextAnn" class="px-1.5 opacity-80 hover:opacity-100" aria-label="Sonraki duyuru">›</button>
              </div>
            </div>
          </div>
        `
      });
