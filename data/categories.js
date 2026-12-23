
      // =========================================================================
      // 3. CATALOG DATA — 10 Categories, 10 Series/Brands, 100 Realistic 2026 Models
      // =========================================================================
      const CATEGORIES = [
        { slug: 'dizustu-bilgisayar', name: 'Dizüstü Bilgisayar', short: 'Dizüstü', image: OFFICIAL_ASUS_IMAGES.zenbook_14, fallbackKind: 'laptop', desc: 'Zenbook, Vivobook, ExpertBook ve ProArt Copilot+ PC serileri' },
        { slug: 'oyun-dizustu', name: 'Oyun Dizüstü', short: 'Oyun Laptop', image: OFFICIAL_ASUS_IMAGES.laptop_p1, fallbackKind: 'laptop', desc: 'ROG Zephyrus Duo (2026), ROG Strix ve TUF Gaming performans makineleri' },
        { slug: 'monitor', name: 'Monitör', short: 'Monitör', image: OFFICIAL_ASUS_IMAGES.monitor_oled, fallbackKind: 'monitor', desc: 'ROG Swift OLED, 360Hz espor ve ProArt Display monitörler' },
        { slug: 'ekran-karti', name: 'Ekran Kartı', short: 'Ekran Kartı', image: OFFICIAL_ASUS_IMAGES.gpu_strix, fallbackKind: 'gpu', desc: 'ROG Strix, Prime RX 9070, TUF Gaming ve ASUS Dual serisi' },
        { slug: 'anakart', name: 'Anakart', short: 'Anakart', image: OFFICIAL_ASUS_IMAGES.mb_z790_btf, fallbackKind: 'motherboard', desc: 'ROG Maximus Z790 BTF, X670E ve B650 anakartlar' },
        { slug: 'klavye-aksesuar', name: 'Klavye / Mouse / Aksesuar', short: 'Aksesuar', image: OFFICIAL_ASUS_IMAGES.kb_scope, fallbackKind: 'keyboard', desc: 'ROG Chakram, ROG Falcata, MD101 Kokulu Mouse ve Arion SSD kutuları' },
        { slug: 'ag-urunleri', name: 'Ağ Ürünleri / IoT', short: 'Ağ / IoT', image: OFFICIAL_ASUS_IMAGES.router_wifi, fallbackKind: 'router', desc: 'Wi-Fi 7 & Wi-Fi 6E ROG Rapture, ZenWiFi Mesh ve USB-BT600' },
        { slug: 'guc-kaynagi-sogutma', name: 'Güç Kaynağı & Soğutma', short: 'PSU & Soğutma', image: OFFICIAL_ASUS_IMAGES.psu_thor, fallbackKind: 'psu', desc: 'ROG Thor Platinum II PSU ve AIO sıvı soğutma çözümleri' },
        { slug: 'masaustu-mini-pc', name: 'Masaüstü AI & Mini PC', short: 'AI & Mini PC', image: OFFICIAL_ASUS_IMAGES.ascent_gx10, fallbackKind: 'desktop', desc: 'ASUS Ascent GX10 AI Süper Bilgisayar, ROG NUC ve ExpertCenter' },
        { slug: 'el-konsolu', name: 'Mobil / Oyun El Bilgisayarı', short: 'ROG Ally', image: null, fallbackKind: 'handheld', desc: 'ROG Ally X ve taşınabilir oyun aksesuarları' }
      ];
