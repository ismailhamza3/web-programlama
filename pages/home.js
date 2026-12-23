
      // =========================================================================
      // 12. PAGES (Home = Exact 1:1 Mirror of https://www.asus.com/tr/!)
      // =========================================================================
      app.component('page-home', {
        setup() {
          const activeDealTab = ref('laptops');
          const dealTabs = [
            { key: 'laptops', label: 'Dizüstü Bilgisayarlar' },
            { key: 'accessories', label: 'Aksesuarlar' },
            { key: 'components', label: 'Monitör & Donanım' }
          ];
          const dealTrack = ref(null);
          const dealsProducts = computed(() => {
            if (activeDealTab.value === 'laptops') {
              return [
                ...catalogStore.products.filter(p => p.category === 'dizustu-bilgisayar').slice(0, 6),
                ...catalogStore.products.filter(p => p.category === 'oyun-dizustu').slice(0, 2)
              ];
            }
            if (activeDealTab.value === 'accessories') {
              return [
                ...catalogStore.products.filter(p => p.category === 'klavye-aksesuar').slice(0, 6),
                ...catalogStore.products.filter(p => p.sku === 'USB-BT600'),
                ...catalogStore.products.filter(p => p.category === 'el-konsolu').slice(0, 1)
              ];
            }
            return [
              ...catalogStore.products.filter(p => p.category === 'monitor').slice(0, 4),
              ...catalogStore.products.filter(p => p.category === 'ekran-karti').slice(0, 2),
              ...catalogStore.products.filter(p => p.category === 'anakart').slice(0, 2)
            ];
          });
          const scrollDeals = (dir) => {
            if (!dealTrack.value) return;
            dealTrack.value.scrollBy({ left: dir * 340, behavior: 'smooth' });
          };
          const promoGrid = [
            {
              title: 'ROG CHAKRAM',
              sub: 'Üç modlu kablosuz oyuncu faresi & programlanabilir joystick',
              bgClass: 'hero-rog-bg',
              dark: true,
              image: null,
              fallbackKind: 'rog-mouse',
              links: [
                { label: 'Daha fazla bilgi', page: 'product', params: { id: 'asus-051' } },
                { label: 'Satın Al', page: 'product', params: { id: 'asus-051' } }
              ]
            },
            {
              title: 'ROG Falcata Gaming Keyboard',
              sub: 'Yüksek tepki süreli mekanik anahtarlar ve Aura Sync RGB',
              bgClass: 'hero-dark-bg',
              dark: true,
              image: OFFICIAL_ASUS_IMAGES.kb_scope,
              fallbackKind: 'keyboard',
              links: [
                { label: 'Daha fazla bilgi', page: 'product', params: { id: 'asus-052' } },
                { label: 'Satın Al', page: 'product', params: { id: 'asus-052' } }
              ]
            },
            {
              title: 'ASUS Kokulu Mouse MD101',
              sub: 'Kokunu seç, tarzını yansıt — Yeniden doldurulabilir aroma bölmesi',
              bgClass: 'promo-rose-bg',
              dark: false,
              image: null,
              fallbackKind: 'md101-mouse',
              links: [
                { label: 'Daha fazla bilgi', page: 'product', params: { id: 'asus-053' } },
                { label: 'Satın Al', page: 'product', params: { id: 'asus-053' } }
              ]
            },
            {
              title: 'Laptopunuzu bir üst seviyeye taşıyın',
              sub: 'Windows 11 Home ve Copilot+ PC yapay zeka deneyimi',
              bgClass: 'promo-win-bg',
              dark: false,
              image: OFFICIAL_ASUS_IMAGES.zenbook_14,
              fallbackKind: 'laptop',
              links: [
                { label: 'Daha fazla bilgi', page: 'category', params: { slug: 'dizustu-bilgisayar' } },
                { label: 'Zenbook Modelleri', page: 'brand', params: { slug: 'zenbook' } }
              ]
            }
          ];
          return {
            activeDealTab, dealTabs, dealsProducts, dealTrack, scrollDeals,
            promoGrid, campaigns: catalogStore.campaigns, OFFICIAL_ASUS_IMAGES
          };
        },
        template: `
          <div class="bg-white space-y-3">
            <!-- 1. Full-Bleed Hero Carousel -->
            <hero-carousel></hero-carousel>

            <!-- 2. Full-Width Stacked Dark Banner: ASUS Ascent GX10 -->
            <section class="hero-dark-bg text-white text-center px-4 sm:px-10 pt-12 pb-8 flex flex-col items-center">
              <div class="max-w-2xl mx-auto space-y-2">
                <p class="text-[11px] font-bold tracking-[0.2em] text-blue-300 uppercase">MASAÜSTÜ AI SÜPER BİLGİSAYAR</p>
                <h2 class="text-3xl sm:text-5xl font-semibold tracking-tight">ASUS Ascent GX10</h2>
                <p class="text-sm sm:text-base text-gray-300">Kendi AI ajanınızı geliştirin — kompakt masaüstü form faktöründe devrim niteliğinde güç.</p>
                <div class="flex items-center justify-center gap-6 pt-2 text-sm">
                  <button type="button" @click="$navigate('product', { id: 'asus-081' })" class="asus-link-arrow-light">Daha fazla bilgi ›</button>
                  <button type="button" @click="$navigate('category', { slug: 'masaustu-mini-pc' })" class="asus-link-arrow-light">Satın Al ›</button>
                </div>
              </div>
              <div class="w-full max-w-xl h-[210px] sm:h-[260px] mt-6 group">
                <product-image :src="OFFICIAL_ASUS_IMAGES.ascent_gx10" alt="ASUS Ascent GX10" fallback-kind="desktop"></product-image>
              </div>
            </section>

            <!-- 3. Full-Width Stacked Light Banner: Zenbook DUO UX8407 -->
            <section class="hero-duo-bg text-[#181818] text-center px-4 sm:px-10 pt-12 pb-8 flex flex-col items-center">
              <div class="max-w-2xl mx-auto space-y-2">
                <p class="text-[11px] font-bold tracking-[0.2em] text-[#006ce1] uppercase">ÇİFT EKRANLI ÜRETKENLİK</p>
                <h2 class="text-3xl sm:text-5xl font-semibold tracking-tight">Zenbook DUO UX8407</h2>
                <p class="text-sm sm:text-base text-[#444444]">Çift 14" 3K 120Hz OLED dokunmatik ekran, ayrılabilir klavye ve Copilot+ PC performansı.</p>
                <div class="flex items-center justify-center gap-6 pt-2 text-sm">
                  <button type="button" @click="$navigate('product', { id: 'asus-020' })" class="asus-link-arrow">Daha fazla bilgi ›</button>
                  <button type="button" @click="$navigate('brand', { slug: 'zenbook' })" class="asus-link-arrow">Tüm Zenbook Serisi ›</button>
                </div>
              </div>
              <div class="w-full max-w-xl h-[200px] sm:h-[250px] mt-6">
                <product-image :src="null" alt="Zenbook DUO UX8407" fallback-kind="dual-laptop"></product-image>
              </div>
            </section>

            <!-- 4. Full-Width Protection Banner: 4000 TL Kusursuz Güvence -->
            <section class="banner-blue-bg text-white text-center px-4 sm:px-8 py-12 sm:py-14">
              <div class="max-w-3xl mx-auto space-y-2.5">
                <h2 class="text-2xl sm:text-4xl font-semibold tracking-tight">4000 TL Değerinde Koruma Ücretsiz!</h2>
                <p class="text-sm sm:text-base text-blue-50">ASUS cihazınızı kaydederek Kusursuz Güvence avantajlarından yararlanın.</p>
                <div class="pt-3 flex flex-wrap justify-center gap-3">
                  <button type="button" @click="$navigate('campaigns')" class="px-6 py-2.5 bg-white text-[#006ce1] text-sm font-semibold hover:bg-blue-50 transition">Keşfet</button>
                  <button type="button" @click="$navigate('product', { id: 'asus-061' })" class="px-6 py-2.5 border border-white/60 text-white text-sm font-semibold hover:bg-white/10 transition">USB-BT600 Adaptörü Gör</button>
                </div>
              </div>
            </section>

            <!-- 5. Signature 2x2 Edge-to-Edge Editorial Promo Grid -->
            <section class="px-0 sm:px-3">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div v-for="tile in promoGrid" :key="tile.title"
                     :class="['min-h-[420px] sm:min-h-[460px] pt-10 pb-6 px-6 flex flex-col justify-between items-center text-center group', tile.bgClass, tile.dark ? 'text-white' : 'text-[#181818]']">
                  <div class="max-w-md space-y-1.5">
                    <h3 class="text-2xl sm:text-[32px] font-semibold tracking-tight leading-tight">{{ tile.title }}</h3>
                    <p :class="['text-xs sm:text-sm', tile.dark ? 'text-gray-300' : 'text-[#4f4f4f]']">{{ tile.sub }}</p>
                    <div class="flex items-center justify-center gap-5 pt-2 text-xs sm:text-sm">
                      <button v-for="l in tile.links" :key="l.label" type="button" @click="$navigate(l.page, l.params)"
                              :class="tile.dark ? 'asus-link-arrow-light' : 'asus-link-arrow'">
                        {{ l.label }} ›
                      </button>
                    </div>
                  </div>
                  <div class="w-full max-w-sm h-[200px] sm:h-[235px] mt-4">
                    <product-image :src="tile.image" :alt="tile.title" :fallback-kind="tile.fallbackKind"></product-image>
                  </div>
                </div>
              </div>
            </section>

            <!-- 6. Kampanyalar ve Etkinlikler (Real asus.com/tr/ Editorial Section) -->
            <section class="max-w-[1440px] mx-auto px-4 sm:px-8 pt-14 pb-6">
              <div class="text-center mb-8">
                <h2 class="text-2xl sm:text-4xl font-semibold text-[#181818]">Kampanyalar ve Etkinlikler</h2>
                <button type="button" @click="$navigate('campaigns')" class="asus-link-arrow text-sm mt-2">Tümünü Gör ›</button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                <article v-for="c in campaigns" :key="c.id" @click="$navigate(c.targetPage, c.targetParams)"
                         class="cursor-pointer group bg-white border border-[#e5e5e5] overflow-hidden flex flex-col hover:shadow-md transition">
                  <div :class="['h-48 p-6 flex items-center justify-center relative overflow-hidden',
                        c.style === 'adobe' ? 'bg-gradient-to-br from-[#2b1055] via-[#7597de] to-[#111827]' :
                        c.style === 'proart' ? 'bg-gradient-to-br from-[#18181b] to-[#27272a]' :
                        'banner-blue-bg']">
                    <product-image v-if="c.style === 'proart'" :src="OFFICIAL_ASUS_IMAGES.monitor_pg32" :alt="c.title" fallback-kind="monitor"></product-image>
                    <product-image v-else-if="c.style === 'adobe'" :src="OFFICIAL_ASUS_IMAGES.zenbook_14" :alt="c.title" fallback-kind="laptop"></product-image>
                    <div v-else class="text-center text-white">
                      <p class="text-4xl font-extrabold tracking-tight">1000₺</p>
                      <p class="text-xs tracking-widest uppercase mt-1 opacity-90">ASUS E-Store Fırsatı</p>
                    </div>
                  </div>
                  <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="text-base font-semibold text-[#181818] group-hover:text-[#006ce1] transition">{{ c.title }}</h3>
                      <p class="text-xs text-[#595959] mt-1.5 leading-relaxed">{{ c.desc }}</p>
                    </div>
                    <span class="asus-link-arrow text-xs mt-4">Detayları İncele ›</span>
                  </div>
                </article>
              </div>
            </section>

            <!-- 7. Signature "Sıcak Fırsatlar" Carousel (Exact asus.com/tr/ Card Anatomy!) -->
            <section class="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-10">
              <div class="text-center space-y-3 mb-7">
                <h2 class="text-2xl sm:text-4xl font-semibold text-[#181818]">Sıcak Fırsatlar</h2>
                <!-- Working Centered Category Tabs -->
                <div class="flex items-center justify-center gap-6 border-b border-[#e5e5e5] max-w-xl mx-auto">
                  <button v-for="t in dealTabs" :key="t.key" type="button" @click="activeDealTab = t.key"
                          :class="['pb-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                            activeDealTab === t.key ? 'border-[#006ce1] text-[#006ce1]' : 'border-transparent text-[#595959] hover:text-[#181818]']">
                    {{ t.label }}
                  </button>
                </div>
                <button type="button" @click="$navigate('search', {}, { q: '' })" class="asus-link-arrow text-xs sm:text-sm">Tüm Fırsatları Gör ›</button>
              </div>

              <!-- Horizontal Scrollable / Grid Carousel -->
              <div class="relative">
                <button type="button" @click="scrollDeals(-1)" aria-label="Sola kaydır"
                        class="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#d9d9d9] shadow hover:border-[#006ce1] items-center justify-center text-xl">‹</button>
                <div ref="dealTrack" class="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
                  <div v-for="p in dealsProducts" :key="p.id" class="min-w-[270px] w-[270px] sm:min-w-[300px] sm:w-[300px] shrink-0 snap-start flex">
                    <estore-deal-card :product="p" class="w-full"></estore-deal-card>
                  </div>
                </div>
                <button type="button" @click="scrollDeals(1)" aria-label="Sağa kaydır"
                        class="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#d9d9d9] shadow hover:border-[#006ce1] items-center justify-center text-xl">›</button>
              </div>
            </section>
          </div>
        `
      });
