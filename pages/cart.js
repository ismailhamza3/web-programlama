
      app.component('page-cart', {
        setup() { return { cartStore }; },
        template: `
          <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8">
            <breadcrumb-bar :items="[{ label: 'Sepetim' }]"></breadcrumb-bar>
            <h1 class="text-2xl font-semibold mb-6">Alışveriş Sepeti ({{ cartStore.itemCount() }})</h1>
            <div v-if="cartStore.items.length" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div class="lg:col-span-2 space-y-3">
                <cart-line-item v-for="item in cartStore.items" :key="item.id + item.variant" :item="item"
                                @update-qty="cartStore.updateQty(item.id, item.variant, $event)"
                                @remove="cartStore.removeItem(item.id, item.variant)"></cart-line-item>
              </div>
              <div>
                <checkout-summary>
                  <app-button :block="true" @click="$navigate('checkout')">Ödeme Adımına Geç</app-button>
                  <app-button variant="outlineGray" size="sm" :block="true" @click="cartStore.clear()">Sepeti Temizle</app-button>
                </checkout-summary>
              </div>
            </div>
            <empty-state v-else title="Sepetiniz Boş" desc="Ürünlerimizi keşfetmek için ana sayfaya dönün." cta-text="Alışverişe Başla" cta-page="home"></empty-state>
          </div>
        `
      });
