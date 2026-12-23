
      // =========================================================================
      // 1. VERIFIED OFFICIAL ASUS CDN IMAGES (100% Real, Retrieved via Search)
      // =========================================================================
      const OFFICIAL_ASUS_IMAGES = {
        zenbook_14: 'https://dlcdnwebimgs.asus.com/gain/17952a29-49a2-4f51-8a94-3022642ce3ff/w800',
        laptop_p1: 'https://dlcdnwebimgs.asus.com/gain/0e978920-4083-4720-bf24-4fc394978096/w800',
        laptop_cx54: 'https://dlcdnwebimgs.asus.com/gain/e19b72cf-3ba6-48f4-a9fa-bf20a46ebf4f/w185/fwebp',
        ascent_gx10: 'https://dlcdnwebimgs.asus.com/gain/c66958f8-57de-4563-b0db-bd317bfaf1f3/',
        monitor_pg32: 'https://dlcdnwebimgs.asus.com/gain/A00C8F15-E127-4AB4-A5F3-B22FF0CB6BC9/w717/h525',
        monitor_oled: 'https://dlcdnwebimgs.asus.com/gain/307D2CE1-016B-4A61-B78C-F8F174505AC5/w717/h525',
        monitor_360: 'https://dlcdnwebimgs.asus.com/gain/C8567253-8AEC-4CBB-A471-131C0A018F52/w717/h525',
        monitor_xg27acmes: 'https://dlcdnwebimgs.asus.com/gain/3FCBFF83-8B7A-4736-9F4B-967E3A182F13/fwebp',
        monitor_ports: 'https://dlcdnwebimgs.asus.com/gain/08ac468c-c30c-40d7-bf8b-50b898ef53c1/w800/fwebp',
        gpu_strix: 'https://dlcdnwebimgs.asus.com/gain/F208AA8A-3138-47ED-A890-4814174FB12D/w1000/h732',
        gpu_prime_9070: 'https://dlcdnwebimgs.asus.com/gain/2105ed39-3696-49cf-bc0c-f2f5fe3d2420/w800/fwebp',
        gpu_dual: 'https://dlcdnwebimgs.asus.com/gain/30a18e24-a29c-4941-9a29-ba97bb519804/w692',
        gpu_tuf: 'https://dlcdnwebimgs.asus.com/gain/6d17d710-973c-4971-ae14-e67ca2f6733f/',
        mb_z790_btf: 'https://dlcdnwebimgs.asus.com/gain/90630765-5D76-4E15-BA0D-DFD14ED0B395/w1000/h732',
        mb_z790: 'https://dlcdnwebimgs.asus.com/gain/58078E43-D53C-46F0-8BE5-2EE79209BF8E/w1000/h732',
        mb_x670: 'https://dlcdnwebimgs.asus.com/gain/719A5CCD-3245-45D5-9471-7BB47B333CB9/w1000/h732',
        mb_m2: 'https://dlcdnwebimgs.asus.com/gain/A66D6A31-2E30-4DE6-9043-338F6FB5D2A0/w717/h525',
        mb_btf: 'https://dlcdnwebimgs.asus.com/gain/6ba49a5f-5335-4c02-86ab-86b885b51829//fwebp',
        mb_gen2: 'https://dlcdnwebimgs.asus.com/gain/74a71819-81ca-428c-b067-763b446eec4e//fwebp',
        mb_b650: 'https://dlcdnwebimgs.asus.com/gain/d52e1dd0-6b0b-4c62-a625-01c5e41a8b07/',
        mb_bios: 'https://dlcdnwebimgs.asus.com/gain/886ecc77-597e-470b-ac35-b8f16834728b/w800/fwebp',
        kb_scope: 'https://dlcdnwebimgs.asus.com/gain/FC322AD0-2B5C-4CDD-857C-484F9D2C30A3/w717/h525',
        ssd_arion: 'https://dlcdnwebimgs.asus.com/gain/31262020-38B0-4E35-8B9A-FE7642924EC5/w250',
        router_wifi: 'https://dlcdnwebimgs.asus.com/gain/9E94F3A2-65B2-478C-8BCA-E9C74F716856/w717/h525',
        psu_thor: 'https://dlcdnwebimgs.asus.com/gain/4B5F3FEB-99B5-4965-8925-2D29D1E2CC37/w1000/h732'
      };

      const failedImages = reactive({});
      function markImageFailed(url) {
        if (url) failedImages[url] = true;
      }
