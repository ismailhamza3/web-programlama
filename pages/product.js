
      app.component('page-product', {
        setup() {
          const product = computed(() => catalogStore.getById(router.params?.id));
          const activeImg = ref(0);
          const selectedVar = ref(null);
          const qty = ref(1);
          const activeTab = ref('overview');
          const revRating = ref(5);
          const revComment = ref('');

          watch(product, (p) => {
            activeImg.value = 0;
            selectedVar.value = p && p.variants ? p.variants[0] : null;
            qty.value = 1;
            activeTab.value = 'overview';
          }, { immediate: true });

          const finalPrice = computed(() => product.value ? product.value.price + (selectedVar.value?.priceDelta || 0) : 0);
          const reviews = computed(() => product.value ? authStore.reviews.filter(r => r.productId === product.value.id) : []);
          const relatedProducts = computed(() => product.value ? catalogStore.products.filter(p => p.category === product.value.category && p.id !== product.value.id).slice(0, 4) : []);
          const add = () => { cartStore.addItem(product.value, selectedVar.value?.label || 'Standart', finalPrice.value, qty.value); uiStore.miniCartOpen = true; };
          const buyNow = () => { cartStore.addItem(product.value, selectedVar.value?.label || 'Standart', finalPrice.value, qty.value); navigate('checkout'); };
          const addRev = () => {
            if (!revComment.value.trim()) { uiStore.addToast('Lütfen yorumunuzu yazın.', 'error'); return; }
            authStore.addReview(product.value.id, revRating.value, revComment.value);
            revComment.value = '';
            uiStore.addToast('Değerlendirmeniz eklendi.', 'success');
          };
          return { product, relatedProducts, activeImg, selectedVar, qty, activeTab, finalPrice, reviews, revRating, revComment, favoritesStore, authStore, uiStore, add, buyNow, addRev, router };
        },
        template: `
          <div v-if="product" class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-12">
            <breadcrumb-bar :items="[{ label: product.category, page: 'category', params: { slug: product.category } }, { label: product.name }]"></breadcrumb-bar>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div class="space-y-3">
                <div class="h-72 sm:h-[420px] bg-[#fafafa] border border-[#e5e5e5] p-8 flex items-center justify-center">
                  <product-image :src="product.gallery[activeImg] || product.image" :alt="product.name" :fallback-kind="product.fallbackKind"></product-image>
                </div>
                <div v-if="product.gallery.length > 1" class="flex gap-2">
                  <button v-for="(img, i) in product.gallery" :key="i" type="button" @click="activeImg = i"
                          :class="['w-20 h-16 p-1.5 bg-[#fafafa] border', activeImg === i ? 'border-[#006ce1]' : 'border-[#e5e5e5]']">
                    <product-image :src="img" :alt="product.name" :fallback-kind="product.fallbackKind"></product-image>
                  </button>
                </div>
              </div>
              <div class="space-y-4">
                <div class="flex flex-wrap items-center gap-2"><app-badge tone="blue">{{ product.brand }}</app-badge><stock-pill :stock="product.stock"></stock-pill><span class="text-xs font-mono text-[#767676]">{{ product.sku }}</span></div>
                <h1 class="text-2xl sm:text-3xl font-semibold">{{ product.name }}</h1>
                <rating-stars :value="product.rating" :count="product.reviewCount + reviews.length"></rating-stars>
                <p class="text-sm text-[#595959] leading-relaxed">{{ product.description }}</p>
                <div v-if="product.variants.length > 1" class="space-y-2">
                  <p class="text-xs font-bold uppercase text-[#595959]">Konfigürasyon</p>
                  <div class="flex flex-wrap gap-2">
                    <button v-for="v in product.variants" :key="v.label" type="button" @click="selectedVar = v"
                            :class="['px-3 py-2 text-xs font-medium border', selectedVar && selectedVar.label === v.label ? 'border-[#006ce1] bg-blue-50 text-[#006ce1]' : 'border-[#e5e5e5] hover:border-gray-400']">
                      {{ v.label }}
                    </button>
                  </div>
                </div>
                <div class="pt-1">
                  <p class="text-xs text-[#595959] mb-0.5">ASUS estore fiyatı</p>
                  <price-text :price="finalPrice" :old-price="product.oldPrice" :large="true"></price-text>
                </div>
                <div class="flex flex-wrap items-center gap-3 pt-2">
                  <quantity-selector v-model="qty"></quantity-selector>
                  <app-button class="flex-1" :disabled="product.stock === 0" @click="add">Satın Al / Sepete Ekle</app-button>
                  <app-button variant="dark" :disabled="product.stock === 0" @click="buyNow">Hemen Al</app-button>
                  <button type="button" @click="favoritesStore.toggle(product.id)" class="p-2.5 border border-[#d1d5db] hover:border-[#006ce1]"><icon-svg :name="favoritesStore.has(product.id) ? 'heart-filled' : 'heart'"></icon-svg></button>
                </div>
              </div>
            </div>

            <div>
              <div class="flex gap-5 border-b border-[#e5e5e5] overflow-x-auto no-scrollbar">
                <button v-for="t in [['overview','Genel Bakış'],['specs','Teknik Özellikler'],['reviews','Değerlendirmeler (' + reviews.length + ')'],['support','Destek & Sürücüler']]" :key="t[0]"
                        type="button" @click="activeTab = t[0]"
                        :class="['px-2 py-3 text-sm font-medium border-b-2 whitespace-nowrap', activeTab === t[0] ? 'border-[#006ce1] text-[#006ce1]' : 'border-transparent text-[#595959] hover:text-[#181818]']">
                  {{ t[1] }}
                </button>
              </div>
              <div class="py-6">
                <div v-if="activeTab === 'overview'" class="text-sm text-[#333333] leading-relaxed max-w-3xl space-y-2">
                  <p>{{ product.description }}</p>
                  <p>ASUS Türkiye E-Store güvencesi ile 14 gün koşulsuz iade ve 2 yıl resmi teknik servis desteği dahildir.</p>
                </div>
                <div v-else-if="activeTab === 'specs'" class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
                  <div v-for="s in product.specs" :key="s" class="p-3 bg-[#f5f5f5] border border-[#e5e5e5] text-sm">{{ s }}</div>
                </div>
                <div v-else-if="activeTab === 'reviews'" class="space-y-4 max-w-3xl">
                  <div v-if="authStore.isAuthenticated()" class="p-4 bg-[#f5f5f5] border border-[#e5e5e5] space-y-3">
                    <h4 class="text-sm font-bold">Yorum Ekle</h4>
                    <app-select v-model="revRating"><option :value="5">5 Yıldız</option><option :value="4">4 Yıldız</option><option :value="3">3 Yıldız</option><option :value="2">2 Yıldız</option><option :value="1">1 Yıldız</option></app-select>
                    <app-input v-model="revComment" placeholder="Ürün hakkındaki görüşleriniz..."></app-input>
                    <app-button size="sm" @click="addRev">Gönder</app-button>
                  </div>
                  <p v-else class="text-xs text-[#595959]">Yorum yazmak için <button type="button" @click="uiStore.authModalOpen = true" class="text-[#006ce1] font-semibold underline">giriş yapın</button>.</p>
                  <div v-for="r in reviews" :key="r.id" class="p-4 border border-[#e5e5e5] bg-white space-y-1">
                    <div class="flex justify-between text-xs"><span class="font-bold">{{ r.userName }}</span><span class="text-gray-400">{{ r.date }}</span></div>
                    <rating-stars :value="r.rating"></rating-stars>
                    <p class="text-sm text-[#333333]">{{ r.comment }}</p>
                  </div>
                </div>
                <div v-else class="p-5 bg-[#f5f5f5] border border-[#e5e5e5] text-sm space-y-2 max-w-3xl">
                  <p class="font-bold">Resmi Sürücü ve MyASUS Desteği (Simüle)</p>
                  <p class="text-[#595959]">Bu ürünün en güncel Windows 11 sürücüleri, BIOS güncellemeleri ve kullanıcı kılavuzları MyASUS uygulaması üzerinden takip edilebilir.</p>
                </div>
              </div>
            </div>

            <div v-if="relatedProducts.length" class="space-y-5">
              <h2 class="text-xl font-semibold">Benzer Ürünler</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><product-card v-for="p in relatedProducts" :key="p.id" :product="p"></product-card></div>
            </div>
          </div>
          <empty-state v-else title="Ürün Bulunamadı" desc="Lütfen kataloğumuza geri dönün." cta-text="Ana Sayfa" cta-page="home"></empty-state>
        `
      });
