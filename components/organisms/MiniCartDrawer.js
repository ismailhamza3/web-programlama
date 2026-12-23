
      app.component('mini-cart-drawer', {
        setup() { return { uiStore, cartStore }; },
        template: `
          <transition name="fade">
            <div v-if="uiStore.miniCartOpen" class="fixed inset-0 z-50 flex justify-end bg-black/45" @click.self="uiStore.miniCartOpen = false">
              <div class="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
                <div class="px-5 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
                  <h3 class="font-semibold text-base">Sepetim ({{ cartStore.itemCount() }})</h3>
                  <button type="button" @click="uiStore.miniCartOpen = false" class="p-1 hover:bg-[#f5f5f5]"><icon-svg name="x"></icon-svg></button>
                </div>
                <div class="flex-1 overflow-y-auto p-4 space-y-3">
                  <div v-if="!cartStore.items.length" class="text-center py-14 space-y-3">
                    <p class="text-sm text-[#595959]">Sepetiniz boş.</p>
                    <app-button size="sm" @click="uiStore.miniCartOpen = false; $navigate('search', {}, { q: '' })">ASUS E-Store'da Alışveriş Yap</app-button>
                  </div>
                  <cart-line-item v-for="item in cartStore.items" :key="item.id + item.variant" :item="item"
                                  @update-qty="cartStore.updateQty(item.id, item.variant, $event)"
                                  @remove="cartStore.removeItem(item.id, item.variant)"></cart-line-item>
                </div>
                <div v-if="cartStore.items.length" class="p-4 border-t border-[#e5e5e5] bg-[#f5f5f5] space-y-3">
                  <div class="flex justify-between font-bold text-sm"><span>Toplam</span><span class="text-[#006ce1]">{{ $formatTL(cartStore.total()) }}</span></div>
                  <div class="grid grid-cols-2 gap-2">
                    <app-button variant="outlineGray" @click="$navigate('cart')">Sepete Git</app-button>
                    <app-button @click="$navigate('checkout')">Ödemeye Geç</app-button>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        `
      });
