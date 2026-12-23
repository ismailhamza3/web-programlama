
      app.component('quick-view-modal', {
        setup() {
          const selected = ref(null);
          watch(() => uiStore.quickViewProduct, (p) => { selected.value = p && p.variants ? p.variants[0] : null; });
          const price = computed(() => uiStore.quickViewProduct ? uiStore.quickViewProduct.price + (selected.value?.priceDelta || 0) : 0);
          const add = () => {
            const p = uiStore.quickViewProduct;
            cartStore.addItem(p, selected.value?.label || 'Standart', price.value);
            uiStore.quickViewProduct = null;
          };
          return { uiStore, selected, price, add };
        },
        template: `
          <transition name="fade">
            <div v-if="uiStore.quickViewProduct" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55" @click.self="uiStore.quickViewProduct = null">
              <div class="bg-white max-w-2xl w-full shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative">
                <button type="button" @click="uiStore.quickViewProduct = null" class="absolute top-3 right-3 p-1 hover:bg-[#f5f5f5]"><icon-svg name="x"></icon-svg></button>
                <div class="bg-[#f5f5f5] h-56 sm:h-auto p-6 flex items-center justify-center">
                  <product-image :src="uiStore.quickViewProduct.image" :alt="uiStore.quickViewProduct.name" :fallback-kind="uiStore.quickViewProduct.fallbackKind"></product-image>
                </div>
                <div class="p-6 space-y-4">
                  <div class="flex items-center gap-2"><app-badge tone="blue">{{ uiStore.quickViewProduct.brand }}</app-badge><span class="text-[11px] font-mono text-[#767676]">{{ uiStore.quickViewProduct.sku }}</span></div>
                  <h3 class="text-lg font-bold text-[#181818]">{{ uiStore.quickViewProduct.name }}</h3>
                  <rating-stars :value="uiStore.quickViewProduct.rating" :count="uiStore.quickViewProduct.reviewCount"></rating-stars>
                  <ul class="text-xs text-[#4a4a4a] list-disc list-inside space-y-0.5"><li v-for="s in uiStore.quickViewProduct.specs" :key="s">{{ s }}</li></ul>
                  <price-text :price="price" :old-price="uiStore.quickViewProduct.oldPrice" :large="true"></price-text>
                  <div class="flex gap-2">
                    <app-button :block="true" @click="add">Satın Al</app-button>
                    <app-button variant="outlineGray" @click="$navigate('product', { id: uiStore.quickViewProduct.id })">Detay</app-button>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        `
      });
