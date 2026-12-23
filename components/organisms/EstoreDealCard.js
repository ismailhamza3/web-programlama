
      // Signature ASUS E-Store Card (with Expandable "Daha Az / Daha Fazla" Specs!)
      app.component('estore-deal-card', {
        props: { product: { type: Object, required: true } },
        setup(props) {
          const expanded = ref(false);
          const remind = () => {
            uiStore.addToast(`${props.product.name} için stok hatırlatıcısı kaydedildi.`, 'info');
          };
          return { expanded, remind, favoritesStore, cartStore, uiStore };
        },
        template: `
          <article class="group bg-white border border-[#e6e6e6] hover:border-[#006ce1] hover:shadow-md transition-all flex flex-col p-5">
            <!-- Top Row Badges (Exact asus.com/tr/ style: Yeni + Screen size + Heart) -->
            <div class="flex items-center justify-between gap-2 min-h-[24px] mb-2">
              <div class="flex items-center gap-1.5">
                <span v-if="product.badge" class="inline-block px-2 py-0.5 text-[10px] font-bold bg-[#006ce1] text-white">{{ product.badge }}</span>
                <span v-if="product.screenTag" class="inline-block px-1.5 py-0.5 text-[10px] font-medium bg-[#f2f2f2] text-[#333333]">{{ product.screenTag }}</span>
              </div>
              <div class="flex items-center gap-1">
                <button type="button" @click="favoritesStore.toggle(product.id)" class="p-1 text-gray-400 hover:text-red-600" title="Favori">
                  <icon-svg :name="favoritesStore.has(product.id) ? 'heart-filled' : 'heart'"></icon-svg>
                </button>
                <button type="button" @click="uiStore.quickViewProduct = product" class="p-1 text-gray-400 hover:text-[#006ce1]" title="Hızlı Önizle">
                  <icon-svg name="eye"></icon-svg>
                </button>
              </div>
            </div>

            <!-- Centered Clean Product Photo -->
            <button type="button" @click="$navigate('product', { id: product.id })" class="h-44 w-full flex items-center justify-center p-2 mb-3">
              <product-image :src="product.image" :alt="product.name" :fallback-kind="product.fallbackKind"></product-image>
            </button>

            <!-- Title & SKU Code -->
            <button type="button" @click="$navigate('product', { id: product.id })" class="text-left text-[15px] font-semibold text-[#181818] hover:text-[#006ce1] leading-snug line-clamp-2 min-h-[2.6rem]">
              {{ product.name }}
            </button>
            <p class="text-[11px] text-[#767676] mt-1 font-mono">{{ product.sku }}</p>

            <!-- Rating -->
            <div class="mt-2"><rating-stars :value="product.rating" :count="product.reviewCount"></rating-stars></div>

            <app-divider></app-divider>

            <!-- Price Block -->
            <div class="mb-3">
              <product-price-block :price="product.price" :old-price="product.oldPrice" :discount="product.discount"></product-price-block>
            </div>

            <!-- Expandable Bullet Spec List ("Daha Fazla" / "Daha Az") -->
            <div class="mb-4 text-[11.5px] text-[#4a4a4a] space-y-1 flex-1">
              <ul class="list-disc list-inside space-y-0.5 leading-snug">
                <li v-for="s in (expanded ? product.specs : product.specs.slice(0, 2))" :key="s">{{ s }}</li>
              </ul>
              <button v-if="product.specs.length > 2" type="button" @click="expanded = !expanded"
                      class="mt-1.5 text-[11px] font-semibold text-[#006ce1] hover:underline">
                {{ expanded ? 'Daha Az ▴' : 'Daha Fazla ▾' }}
              </button>
            </div>

            <!-- Exact asus.com/tr/ Bottom CTA Pair -->
            <div class="space-y-2 mt-auto">
              <app-button v-if="!product.remindOnly && product.stock > 0" :block="true" size="sm"
                          @click="cartStore.addItem(product, product.variants[0]?.label || 'Standart', product.price)">
                Satın Al
              </app-button>
              <app-button v-else variant="outline" :block="true" size="sm" @click="remind">
                Bana Hatırlat
              </app-button>
              <button type="button" @click="$navigate('product', { id: product.id })"
                      class="w-full py-1.5 text-xs font-medium text-[#006ce1] hover:underline">
                Daha fazla bilgi
              </button>
            </div>
          </article>
        `
      });
