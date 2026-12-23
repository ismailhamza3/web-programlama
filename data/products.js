
      function generateProducts() {
        const list = [];
        let n = 1;
        const add = (cfg) => {
          const id = 'asus-' + String(n++).padStart(3, '0');
          const oldPrice = cfg.oldPrice || null;
          const discount = oldPrice && oldPrice > cfg.price ? Math.round(((oldPrice - cfg.price) / oldPrice) * 100) : 0;
          list.push({
            id,
            sku: cfg.sku || ('90AS-' + String(n).padStart(4, '0')),
            screenTag: cfg.screenTag || '',
            name: cfg.name,
            category: cfg.category,
            brand: cfg.brand,
            price: cfg.price,
            oldPrice,
            discount,
            rating: cfg.rating !== undefined ? cfg.rating : Number((4.6 + (n % 5) * 0.1).toFixed(1)),
            reviewCount: cfg.reviewCount !== undefined ? cfg.reviewCount : (8 + (n * 7) % 94),
            stock: cfg.stock !== undefined ? cfg.stock : (n % 19 === 0 ? 0 : (5 + (n * 3) % 20)),
            remindOnly: !!cfg.remindOnly,
            badge: cfg.badge !== undefined ? cfg.badge : (discount > 0 ? 'İndirim' : (n % 3 === 0 ? 'Yeni' : '')),
            image: cfg.image !== undefined ? cfg.image : null,
            gallery: cfg.gallery || (cfg.image ? [cfg.image] : []),
            fallbackKind: cfg.fallbackKind || 'laptop',
            specs: cfg.specs || ['Windows 11 Home', 'Resmi ASUS Türkiye Garantisi', '2 Yıl Teknik Destek'],
            variants: cfg.variants || [{ label: 'Standart', priceDelta: 0 }],
            description: cfg.description || `${cfg.name}, ASUS Türkiye E-Store güvencesiyle yenilikçi tasarım, üstün performans ve 2 yıl resmi garanti sunar.`
          });
        };

        // 1. Dizüstü Bilgisayar (001-010) — Real 2026 asus.com/tr/ Live Models!
        const lapList = [
          ['ASUS Zenbook 14 (UX3480, AMD); Copilot+ PC', 'UX3480KA-U1360W', '14"', 'zenbook', 92999, null, 'Yeni', true, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'AMD Ryzen™ AI 7 345 Processor', 'AMD XDNA™ NPU up to 50TOPS', '14" WUXGA (1920 x 1200) 16:10 60Hz OLED', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS Zenbook 14 (UX3480, Intel); Copilot+ PC', 'UX3480AA-U1688W', '14"', 'zenbook', 95999, null, 'Yeni', true, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'Intel® Core™ Ultra 9 Processor 386H', 'Intel® Graphics', '14" WUXGA (1920 x 1200) 16:10 60Hz OLED', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS Vivobook S16 (S3607)', 'S3607AA-SH010', '16"', 'vivobook', 86999, 92999, 'Yeni', false, OFFICIAL_ASUS_IMAGES.laptop_p1,
            ['No OS', 'Intel® Core™ Ultra 7 Processor 355', 'Intel® Graphics', '16" WUXGA (1920 x 1200) 16:10 60Hz OLED', '1TB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ProArt P14 (H7407)', 'H7407BA-SM502W', '14"', 'proart', 384999, null, 'Yeni', false, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'NVIDIA RTX Spark N1X • 20-core CPU', 'NVIDIA Blackwell RTX 6144-core GPU', '14" 120Hz OLED Dokunmatik Ekran', '1TB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS Zenbook 14 (UX3480, Snapdragon); Copilot+ PC', 'UX3480QA-U1023W', '14"', 'zenbook', 74999, 81999, 'Yeni', false, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'Snapdragon® X X1 26 100 Processor', 'Qualcomm® Hexagon™ NPU up to 45TOPS', '14" WUXGA 16:10 60Hz OLED', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS Zenbook 14 (UX3480, AMD); Copilot+ PC', 'UX3480KA-U1094WS', '14"', 'zenbook', 80999, null, 'Yeni', false, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'AMD Ryzen™ AI 7 345 Processor', 'AMD XDNA™ NPU up to 50TOPS', '14" WUXGA 16:10 60Hz 300nits OLED', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS Zenbook 14 (UX3480, Intel); Copilot+ PC', 'UX3480AA-U1052W', '14"', 'zenbook', 84999, null, 'Yeni', false, OFFICIAL_ASUS_IMAGES.zenbook_14,
            ['Windows 11 Home', 'Intel® Core™ Ultra 7 Processor 355', 'Intel® Graphics', '14" WUXGA 16:10 60Hz 300nits OLED', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS ExpertBook B3 Flip (B3402, Series 1)', 'B3402FVA-C516512B0D', '14"', 'expertbook', 71999, null, '', false, OFFICIAL_ASUS_IMAGES.laptop_p1,
            ['No OS', 'Intel® Core™ 5 Processor 120U', 'Intel® UHD Graphics', '14" FHD (1920 x 1080) Dokunmatik', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ASUS ExpertBook B3 Flip (B3402, Series 1)', 'B3402FVA-C716512B0D', '14"', 'expertbook', 83999, 89999, '', false, OFFICIAL_ASUS_IMAGES.laptop_p1,
            ['No OS', 'Intel® Core™ 7 Processor 150U', 'Intel® UHD Graphics', '14" FHD (1920 x 1080) Dokunmatik', '512GB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['Vivobook 15 (A1504, Intel)', 'A1504MA-BQ1349W', '15.6"', 'vivobook', 26999, 29999, 'Yeni', false, OFFICIAL_ASUS_IMAGES.laptop_p1,
            ['Windows 11 Home', 'Intel® Core™ 3 Processor 304', 'Intel® Graphics', '15.6" FHD (1920 x 1080) 60Hz', '256GB M.2 NVMe™ PCIe® SSD']]
        ];
        lapList.forEach(([name, sku, screenTag, brand, price, oldPrice, badge, remindOnly, img, specs]) => add({
          name, sku, screenTag, brand, category: 'dizustu-bilgisayar', price, oldPrice, badge, remindOnly,
          stock: remindOnly ? 0 : 12,
          image: img, gallery: [img, OFFICIAL_ASUS_IMAGES.laptop_cx54], fallbackKind: 'laptop', specs,
          variants: [{ label: 'Standart (16GB / 512GB)', priceDelta: 0 }, { label: '32GB / 1TB SSD', priceDelta: 9000 }]
        }));

        // 2. Oyun Dizüstü (011-020) — Real 2026 ROG Zephyrus & Strix Models!
        const gameList = [
          ['ROG Zephyrus Duo (2026)', 'GX651AX-SR004W-Gaming', '16"', 'rog-zephyrus', 459999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.laptop_p1, 'dual-laptop',
            ['Windows 11 Home', 'NVIDIA® GeForce RTX™ 5090 Laptop GPU', 'Intel® Core™ Ultra 9 Processor 386H', '16" 3K (2880 x 1800) 120Hz OLED ROG Nebula HDR', '2TB PCIe® 5.0 NVMe™ M.2 SSD']],
          ['ROG Zephyrus G16 (2026)', 'GU606AR-TB047-Gaming', '16"', 'rog-zephyrus', 284999, 299999, 'Yeni', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['No OS', 'NVIDIA® GeForce RTX™ 5070 Ti Laptop GPU', 'Intel® Core™ Ultra 9 Processor 386H', '16" 2.5K (2560 x 1600) 240Hz OLED ROG Nebula HDR', '2TB M.2 NVMe™ PCIe® 4.0 SSD']],
          ['ROG Strix SCAR 18 RTX 4090', 'G834JYR-R6099W', '18"', 'rog-strix', 164999, 179999, 'Çok Satan', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['Windows 11 Home', 'NVIDIA® GeForce RTX™ 4090', 'Intel® Core™ i9-14900HX', '18" 2.5K 240Hz Mini LED Nebula HDR', '2TB PCIe® 4.0 SSD']],
          ['ROG Strix G16 (G614) RTX 4070', 'G614JIR-N3085W', '16"', 'rog-strix', 79999, 87999, 'İndirim', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['Windows 11 Home', 'NVIDIA® GeForce RTX™ 4070', 'Intel® Core™ i9-14900HX', '16" FHD+ 165Hz IPS', '1TB NVMe™ SSD']],
          ['ROG Strix G18 RTX 4080 Nebula', 'G814JZR-N6031', '18"', 'rog-strix', 119999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['No OS', 'NVIDIA® GeForce RTX™ 4080', 'Intel® Core™ i9-14900HX', '18" QHD+ 240Hz Nebula', '1TB NVMe™ SSD']],
          ['ROG Zephyrus G14 OLED RTX 4070', 'GA403UI-QS036W', '14"', 'rog-zephyrus', 94999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.zenbook_14, 'laptop',
            ['Windows 11 Home', 'NVIDIA® GeForce RTX™ 4070', 'AMD Ryzen™ 9 8945HS', '14" 3K 120Hz OLED', '1TB NVMe™ SSD']],
          ['TUF Gaming A16 Advantage Edition', 'FA617NSR-N3042', '16"', 'tuf-gaming', 54999, 61999, 'Fırsat', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['No OS', 'AMD Radeon™ RX 7600S', 'AMD Ryzen™ 7 7435HS', '16" FHD+ 165Hz', '512GB NVMe™ SSD']],
          ['TUF Gaming F16 RTX 4060', 'FX607JV-N3110W', '16"', 'tuf-gaming', 49999, 55999, 'Çok Satan', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['Windows 11 Home', 'NVIDIA® GeForce RTX™ 4060', 'Intel® Core™ i7-13650HX', '16" FHD+ 165Hz', '512GB NVMe™ SSD']],
          ['TUF Gaming A15 Ryzen 7 RTX 4060', 'FA507NV-LP023', '15.6"', 'tuf-gaming', 45999, null, '', OFFICIAL_ASUS_IMAGES.laptop_p1, 'laptop',
            ['No OS', 'NVIDIA® GeForce RTX™ 4060', 'AMD Ryzen™ 7 7735HS', '15.6" FHD 144Hz', '512GB NVMe™ SSD']],
          ['ASUS Zenbook DUO (UX8407)', 'UX8407CA-PZ012W', '14"', 'zenbook', 114999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.zenbook_14, 'dual-laptop',
            ['Windows 11 Home', 'Intel® Core™ Ultra 9 Processor', 'Çift 14" 3K 120Hz OLED Dokunmatik', 'Ayrılabilir Bluetooth Klavye', '1TB NVMe™ PCIe® 4.0 SSD']]
        ];
        gameList.forEach(([name, sku, screenTag, brand, price, oldPrice, badge, img, fk, specs]) => add({
          name, sku, screenTag, brand, category: 'oyun-dizustu', price, oldPrice, badge,
          image: fk === 'dual-laptop' ? null : img,
          gallery: img ? [img, OFFICIAL_ASUS_IMAGES.laptop_cx54] : [],
          fallbackKind: fk, specs,
          variants: [{ label: '16GB / 1TB SSD', priceDelta: 0 }, { label: '32GB / 2TB SSD', priceDelta: 14000 }]
        }));

        // 3. Monitör (021-030)
        const monSpecs = [
          ['ROG Swift PG32UQX 32" 4K Mini LED', 'PG32UQX', '32"', 'rog-swift', 69999, 76999, OFFICIAL_ASUS_IMAGES.monitor_pg32, 'Çok Satan'],
          ['ROG Strix OLED XG27AQDMG 27" 240Hz', 'XG27AQDMG', '27"', 'rog-strix', 32999, 36999, OFFICIAL_ASUS_IMAGES.monitor_oled, 'Yeni'],
          ['ROG Swift 360Hz PG259QNR 24.5"', 'PG259QNR', '24.5"', 'rog-swift', 24999, 28999, OFFICIAL_ASUS_IMAGES.monitor_360, 'Espor'],
          ['ROG Strix XG27ACMES 27" QHD 255Hz', 'XG27ACMES', '27"', 'rog-strix', 17999, 19999, OFFICIAL_ASUS_IMAGES.monitor_xg27acmes, 'Yeni'],
          ['ProArt Display PA32UCX-PK 32" 4K', 'PA32UCX-PK', '32"', 'proart', 79999, null, OFFICIAL_ASUS_IMAGES.monitor_pg32, ''],
          ['TUF Gaming VG27AQML1A 27" 260Hz', 'VG27AQML1A', '27"', 'tuf-gaming', 13999, 15999, OFFICIAL_ASUS_IMAGES.monitor_360, 'İndirim'],
          ['TUF Gaming VG249Q3A 24" 180Hz', 'VG249Q3A', '24"', 'tuf-gaming', 5499, 6499, OFFICIAL_ASUS_IMAGES.monitor_360, 'Fırsat'],
          ['ROG Swift OLED PG32UCDM 32" 4K', 'PG32UCDM', '32"', 'rog-swift', 59999, null, OFFICIAL_ASUS_IMAGES.monitor_oled, 'Öne Çıkan'],
          ['ProArt Display PA279CRV 27" 4K', 'PA279CRV', '27"', 'proart', 23999, null, OFFICIAL_ASUS_IMAGES.monitor_pg32, ''],
          ['ASUS TUF VG34VQL3A 34" Kavisli', 'VG34VQL3A', '34"', 'tuf-gaming', 16999, 18999, OFFICIAL_ASUS_IMAGES.monitor_xg27acmes, '']
        ];
        monSpecs.forEach(([name, sku, screenTag, brand, price, oldPrice, image, badge]) => add({
          name, sku, screenTag, brand, category: 'monitor', price, oldPrice, image, badge,
          gallery: [image, OFFICIAL_ASUS_IMAGES.monitor_ports],
          fallbackKind: 'monitor',
          specs: ['0.03ms–1ms Tepki Süresi', 'G-SYNC / FreeSync Premium', 'DisplayPort & HDMI 2.1', '3 Yıl OLED Yanma Garantisi (OLED serisi)'],
          variants: [{ label: 'Standart Stand', priceDelta: 0 }, { label: 'Monitör Kolu Dahil', priceDelta: 2499 }]
        }));

        // 4. Ekran Kartı (031-040)
        const gpuSpecs = [
          ['ROG Strix GeForce RTX 4090 OC 24GB', 'RTX4090-O24G', '24GB', 'rog-strix', 109999, 119999, OFFICIAL_ASUS_IMAGES.gpu_strix, 'Çok Satan'],
          ['ASUS Prime Radeon RX 9070 OC 16GB', 'PRIME-RX9070-O16G', '16GB', 'asus-prime', 34999, 37999, OFFICIAL_ASUS_IMAGES.gpu_prime_9070, 'Yeni'],
          ['TUF Gaming GeForce RTX 4080 SUPER OC', 'TUF-RTX4080S-O16G', '16GB', 'tuf-gaming', 59999, 64999, OFFICIAL_ASUS_IMAGES.gpu_tuf, 'Yeni'],
          ['ASUS Dual GeForce RTX 4070 OC 12GB', 'DUAL-RTX4070-O12G', '12GB', 'asus-prime', 27999, 31999, OFFICIAL_ASUS_IMAGES.gpu_dual, 'Fırsat'],
          ['ROG Strix GeForce RTX 4080 SUPER OC', 'STRIX-RTX4080S', '16GB', 'rog-strix', 68999, null, OFFICIAL_ASUS_IMAGES.gpu_strix, 'Öne Çıkan'],
          ['TUF Gaming GeForce RTX 4070 Ti SUPER', 'TUF-RTX4070TIS', '16GB', 'tuf-gaming', 44999, 48999, OFFICIAL_ASUS_IMAGES.gpu_tuf, 'İndirim'],
          ['ASUS Dual GeForce RTX 4060 Ti 8GB', 'DUAL-RTX4060TI', '8GB', 'asus-prime', 17999, null, OFFICIAL_ASUS_IMAGES.gpu_dual, ''],
          ['ROG Strix GeForce RTX 4070 Ti OC', 'STRIX-RTX4070TI', '12GB', 'rog-strix', 42999, null, OFFICIAL_ASUS_IMAGES.gpu_strix, ''],
          ['ASUS Dual GeForce RTX 4060 OC 8GB', 'DUAL-RTX4060-O8G', '8GB', 'asus-prime', 13999, 15499, OFFICIAL_ASUS_IMAGES.gpu_dual, 'Çok Satan'],
          ['ProArt GeForce RTX 4080 SUPER OC', 'PROART-RTX4080S', '16GB', 'proart', 62999, null, OFFICIAL_ASUS_IMAGES.gpu_prime_9070, '']
        ];
        gpuSpecs.forEach(([name, sku, screenTag, brand, price, oldPrice, image, badge]) => add({
          name, sku, screenTag, brand, category: 'ekran-karti', price, oldPrice, image, badge,
          gallery: [image, OFFICIAL_ASUS_IMAGES.gpu_strix],
          fallbackKind: 'gpu',
          specs: ['Axial-tech Gelişmiş Fanlar', 'Auto-Extreme Üretim Kalitesi', 'Çift BIOS Anahtarı', 'PCIe 4.0 / 5.0 Ready'],
          variants: [{ label: 'OC Edition', priceDelta: 0 }, { label: 'Standart', priceDelta: -2000 }]
        }));

        // 5. Anakart (041-050)
        const mbSpecs = [
          ['ROG Maximus Z790 Hero BTF', 'MAXIMUS-Z790-BTF', 'ATX', 'rog', 34999, 38999, OFFICIAL_ASUS_IMAGES.mb_z790_btf, 'Yeni'],
          ['ROG Maximus Z790 Hero DDR5', 'MAXIMUS-Z790', 'ATX', 'rog', 31999, 35999, OFFICIAL_ASUS_IMAGES.mb_z790, 'Çok Satan'],
          ['ROG Crosshair X670E Hero AM5', 'CROSSHAIR-X670E', 'ATX', 'rog', 29999, null, OFFICIAL_ASUS_IMAGES.mb_x670, 'Öne Çıkan'],
          ['TUF Gaming B650-Plus WiFi AM5', 'TUF-B650-PLUS', 'ATX', 'tuf-gaming', 9999, 11499, OFFICIAL_ASUS_IMAGES.mb_b650, 'Fırsat'],
          ['ASUS BTF Gaming Z790 WiFi', 'BTF-Z790-WIFI', 'ATX', 'rog-strix', 24999, null, OFFICIAL_ASUS_IMAGES.mb_btf, 'Yeni'],
          ['ROG Strix X670E-E Gaming WiFi', 'STRIX-X670E-E', 'ATX', 'rog-strix', 23999, 26999, OFFICIAL_ASUS_IMAGES.mb_x670, 'İndirim'],
          ['ProArt Z790-Creator WiFi', 'PROART-Z790', 'ATX', 'proart', 24999, null, OFFICIAL_ASUS_IMAGES.mb_m2, ''],
          ['TUF Gaming Z790-Plus WiFi DDR5', 'TUF-Z790-PLUS', 'ATX', 'tuf-gaming', 14999, null, OFFICIAL_ASUS_IMAGES.mb_gen2, ''],
          ['ASUS Prime B650M-A WiFi II', 'PRIME-B650M-A', 'mATX', 'asus-prime', 6999, 7999, OFFICIAL_ASUS_IMAGES.mb_bios, ''],
          ['ROG Strix B650E-F Gaming WiFi', 'STRIX-B650E-F', 'ATX', 'rog-strix', 14499, null, OFFICIAL_ASUS_IMAGES.mb_m2, '']
        ];
        mbSpecs.forEach(([name, sku, screenTag, brand, price, oldPrice, image, badge]) => add({
          name, sku, screenTag, brand, category: 'anakart', price, oldPrice, image, badge,
          gallery: [image, OFFICIAL_ASUS_IMAGES.mb_m2, OFFICIAL_ASUS_IMAGES.mb_bios],
          fallbackKind: 'motherboard',
          specs: ['PCIe 5.0 & DDR5 Bellek Desteği', 'AI Overclocking & Cooling II', 'Wi-Fi 6E / 2.5Gb Ethernet', '5 Yıl ProArt Garanti (ProArt serisi)']
        }));

        // 6. Klavye / Mouse / Aksesuar (051-060) — Exact Live asus.com/tr/ Accessories!
        const accSpecs = [
          ['ROG CHAKRAM Kablosuz Oyuncu Mouse', 'ROG-CHAKRAM-X', 'Tri-Mode', 'rog', 5499, 6299, null, 'rog-mouse', 'Çok Satan'],
          ['ROG Falcata Gaming Keyboard', 'ROG-FALCATA-TR', 'RGB', 'rog-strix', 6499, 7299, OFFICIAL_ASUS_IMAGES.kb_scope, 'keyboard', 'Yeni'],
          ['ASUS Kokulu Mouse MD101 (Beyaz)', 'MD101-MOUSE-WH', '2400 DPI', 'asus-prime', 2346, null, null, 'md101-mouse', 'Yeni'],
          ['ROG Strix Scope RX Optik Klavye', 'SCOPE-RX-RED', 'IP57', 'rog-strix', 4999, 5799, OFFICIAL_ASUS_IMAGES.kb_scope, 'keyboard', 'Çok Satan'],
          ['ROG Strix Arion NVMe SSD Kutusu', 'ESD-S1C-ARION', 'USB 3.2', 'rog-strix', 2799, 3199, OFFICIAL_ASUS_IMAGES.ssd_arion, 'bag', 'Fırsat'],
          ['ROG Azoth %75 Custom Klavye', 'ROG-AZOTH-WL', 'OLED', 'rog', 10999, null, OFFICIAL_ASUS_IMAGES.kb_scope, 'keyboard', 'Öne Çıkan'],
          ['ROG Delta II Kablosuz Kulaklık', 'ROG-DELTA-II', 'BT/2.4G', 'rog', 8999, 9999, null, 'headset', 'Yeni'],
          ['TUF Gaming H3 Wireless Kulaklık', 'TUF-H3-WL', '2.4GHz', 'tuf-gaming', 2899, 3499, null, 'headset', 'Fırsat'],
          ['ROG Ranger BP2701 Sırt Çantası', 'BP2701-17', '17"', 'rog', 3299, null, null, 'bag', ''],
          ['TUF Gaming K3 Gen II Klavye', 'TUF-K3-G2', 'IP57', 'tuf-gaming', 3699, 4199, OFFICIAL_ASUS_IMAGES.kb_scope, 'keyboard', 'İndirim']
        ];
        accSpecs.forEach(([name, sku, screenTag, brand, price, oldPrice, image, fallbackKind, badge]) => add({
          name, sku, screenTag, brand, category: 'klavye-aksesuar', price, oldPrice, image, fallbackKind, badge,
          remindOnly: sku === 'MD101-MOUSE-WH',
          stock: sku === 'MD101-MOUSE-WH' ? 0 : 18,
          specs: ['Aura Sync RGB / Çift Mod Bağlantı', 'Ergonomik & Uzun Ömürlü Tasarım', 'Armoury Crate / Çoklu OS Desteği', '2 Yıl Resmi ASUS Garantisi']
        }));

        // 7. Ağ Ürünleri / IoT (061-070) — Includes USB-BT600!
        const netNames = [
          ['ASUS USB-BT600 Bluetooth 5.4 Adaptör', 'USB-BT600', 'BT 5.4', 'asus-prime', 799, 949, 'Yeni'],
          ['ROG Rapture GT-BE98 Wi-Fi 7 Router', 'GT-BE98', 'Wi-Fi 7', 'rog', 36999, null, 'Yeni'],
          ['ROG Rapture GT-AXE16000 Quad-Band', 'GT-AXE16000', 'Wi-Fi 6E', 'rog', 24999, 27999, 'Öne Çıkan'],
          ['ASUS RT-BE88U Dual-Band Wi-Fi 7', 'RT-BE88U', 'Wi-Fi 7', 'asus-prime', 16499, 18499, 'İndirim'],
          ['ASUS ZenWiFi XT9 Mesh (2\'li Paket)', 'ZENWIFI-XT9', 'Mesh', 'asus-prime', 13999, null, 'Çok Satan'],
          ['ASUS ZenWiFi BT10 Wi-Fi 7 Mesh', 'ZENWIFI-BT10', 'Wi-Fi 7', 'asus-prime', 27999, null, 'Yeni'],
          ['TUF Gaming AX6000 Oyuncu Router', 'TUF-AX6000', 'Wi-Fi 6', 'tuf-gaming', 7999, 8999, 'Fırsat'],
          ['TUF Gaming BE6500 Wi-Fi 7 Router', 'TUF-BE6500', 'Wi-Fi 7', 'tuf-gaming', 9999, null, ''],
          ['ASUS RT-AX86U Pro Oyun Router', 'RT-AX86U-PRO', 'Wi-Fi 6', 'asus-prime', 10499, null, ''],
          ['ASUS RT-AX59U Duvara Monte Router', 'RT-AX59U', 'Wi-Fi 6', 'asus-prime', 4999, 5799, '']
        ];
        netNames.forEach(([name, sku, screenTag, brand, price, oldPrice, badge]) => add({
          name, sku, screenTag, brand, category: 'ag-urunleri', price, oldPrice, badge,
          image: OFFICIAL_ASUS_IMAGES.router_wifi,
          fallbackKind: 'router',
          specs: ['AiMesh Tüm Ev Kapsama', 'AiProtection Pro Güvenlik', '2.5G / 10G Oyun Portu', 'Triple-Level Game Acceleration']
        }));

        // 8. Güç Kaynağı & Soğutma (071-080)
        const psuSpecs = [
          ['ROG Thor 1200W Platinum II PSU', 'THOR-1200P2', '1200W', 'rog', 19999, 22499, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', 'Çok Satan'],
          ['ROG Thor 1000W Platinum II OLED', 'THOR-1000P2', '1000W', 'rog', 15999, null, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', 'Öne Çıkan'],
          ['ROG Loki 850W SFX-L Platinum', 'LOKI-850P', '850W', 'rog', 11499, null, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', 'Yeni'],
          ['TUF Gaming 1000W Gold ATX 3.0', 'TUF-1000G', '1000W', 'tuf-gaming', 8499, 9499, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', 'İndirim'],
          ['TUF Gaming 850W Gold Modüler', 'TUF-850G', '850W', 'tuf-gaming', 6499, 7299, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', 'Fırsat'],
          ['ASUS Prime 750W Gold Modüler', 'PRIME-750G', '750W', 'asus-prime', 4999, null, OFFICIAL_ASUS_IMAGES.psu_thor, 'psu', ''],
          ['ROG Ryujin III 360 ARGB Sıvı Soğutma', 'RYUJIN-III-360', '360mm', 'rog', 16499, null, null, 'cooler', 'Yeni'],
          ['ROG Ryuo III 360 ARGB Beyaz Soğutucu', 'RYUO-III-360', '360mm', 'rog', 12499, 13999, null, 'cooler', 'İndirim'],
          ['TUF Gaming LC II 360 ARGB Soğutucu', 'TUF-LC2-360', '360mm', 'tuf-gaming', 7499, null, null, 'cooler', 'Çok Satan'],
          ['ProArt LC 420 Sessiz Sıvı Soğutma', 'PROART-LC420', '420mm', 'proart', 13999, null, null, 'cooler', '']
        ];
        psuSpecs.forEach(([name, sku, screenTag, brand, price, oldPrice, image, fallbackKind, badge]) => add({
          name, sku, screenTag, brand, category: 'guc-kaynagi-sogutma', price, oldPrice, image, fallbackKind, badge,
          specs: ['ATX 3.0 / PCIe 5.0 Uyumlu', 'Düşük Gürültülü Fan Kontrolü', 'Uzun Ömürlü Japon Kapasitörler', '6–10 Yıl Garanti']
        }));

        // 9. Masaüstü AI & Mini PC (081-090) — Features Real ASUS Ascent GX10!
        const deskNames = [
          ['ASUS Ascent GX10 AI Süper Bilgisayar', 'ASCENT-GX10', 'AI GB10', 'proart', 189999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.ascent_gx10],
          ['ROG G22CH Kompakt Oyuncu Sistemi', 'G22CH-14900', 'Kompakt', 'rog', 109999, 119999, 'Yeni', OFFICIAL_ASUS_IMAGES.mb_z790],
          ['ROG NUC 970 Mini Gaming PC', 'RNUC14SRKU9', 'Mini PC', 'rog', 89999, null, 'Çok Satan', OFFICIAL_ASUS_IMAGES.ascent_gx10],
          ['ProArt Station PD5 Masaüstü', 'PD500TE', 'Studio', 'proart', 124999, null, 'Öne Çıkan', OFFICIAL_ASUS_IMAGES.mb_z790],
          ['TUF Gaming Hazır Sistem RTX 4070', 'TUF-SYS-4070', 'Tower', 'tuf-gaming', 64999, 71999, 'İndirim', OFFICIAL_ASUS_IMAGES.mb_b650],
          ['ASUS ExpertCenter PN65 Mini PC', 'PN65-B5', 'Mini PC', 'expertbook', 32999, null, '', OFFICIAL_ASUS_IMAGES.ascent_gx10],
          ['ASUS ExpertCenter D7 Mini Tower', 'D700TE', 'Kurumsal', 'expertbook', 38999, null, '', OFFICIAL_ASUS_IMAGES.mb_bios],
          ['ASUS A5402 All-in-One 24" PC', 'A5402WVAK', '24" AiO', 'asus-prime', 36999, 41999, 'Fırsat', OFFICIAL_ASUS_IMAGES.monitor_pg32],
          ['ASUS NUC 14 Pro AI Mini PC', 'NUC14RVH', 'Mini AI', 'asus-prime', 41999, null, 'Yeni', OFFICIAL_ASUS_IMAGES.ascent_gx10],
          ['ASUS Chromebox 5 Kurumsal', 'CB5-I5', 'ChromeOS', 'expertbook', 19499, null, '', OFFICIAL_ASUS_IMAGES.ascent_gx10]
        ];
        deskNames.forEach(([name, sku, screenTag, brand, price, oldPrice, badge, img]) => add({
          name, sku, screenTag, brand, category: 'masaustu-mini-pc', price, oldPrice, badge,
          image: img,
          fallbackKind: 'desktop',
          specs: ['Kompakt Termal Mimari', 'Wi-Fi 7 / 6E & Çoklu Ekran', 'Yüksek Hızlı NVMe Depolama', '2 Yıl Resmi Garanti']
        }));

        // 10. Mobil / Oyun El Bilgisayarı (091-100)
        const handNames = [
          ['ROG Ally X 1TB (RC72LA)', 'RC72LA-NH007W', '7" 120Hz', 'rog', 39999, 44999, 'Çok Satan'],
          ['ROG Ally X 2TB Özel Seri', 'RC72LA-NH012W', '7" 120Hz', 'rog', 44999, null, 'Yeni'],
          ['ROG Ally Z1 Extreme 512GB', 'RC71L-NH001W', '7" 120Hz', 'rog', 29999, 34999, 'İndirim'],
          ['ROG Ally Z1 Standart 512GB', 'RC71L-NH019W', '7" 120Hz', 'rog', 23999, null, 'Fırsat'],
          ['ROG Ally Seyahat Kılıfı (Siyah)', 'ALLY-CASE-BK', 'Aksesuar', 'rog', 1899, null, ''],
          ['ROG Ally Premium Hard Case', 'ALLY-HARD-CS', 'Aksesuar', 'rog', 2499, null, ''],
          ['ROG Gaming Charger Dock 65W', 'AC65-03', '65W PD', 'rog', 3199, null, ''],
          ['ROG Raikiri Pro Kablosuz Kontrolcü', 'RAIKIRI-PRO', 'OLED', 'rog', 5499, 6299, ''],
          ['ROG Ally Tempered Glass Koruyucu', 'ALLY-GLASS', '9H Cam', 'rog', 899, null, ''],
          ['ROG Ally Masaüstü Stand Seti', 'ALLY-STAND', 'Alüminyum', 'rog', 1599, null, '']
        ];
        handNames.forEach(([name, sku, screenTag, brand, price, oldPrice, badge]) => add({
          name, sku, screenTag, brand, category: 'el-konsolu', price, oldPrice, badge,
          image: null,
          fallbackKind: 'handheld',
          specs: ['7" FHD 120Hz VRR Dokunmatik Ekran', 'AMD Ryzen Z1 Extreme İşlemci', 'Zero Gravity Soğutma Sistemi', 'Windows 11 Oyun Ekosistemi']
        }));

        return list;
      }

      const CATALOG_DATA = generateProducts();
