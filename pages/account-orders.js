
      app.component('page-account-orders', {
        setup() { return { orders: computed(() => authStore.userOrders()) }; },
        template: `
          <div class="space-y-4">
            <h1 class="text-xl font-bold">Siparişlerim</h1>
            <div v-for="o in orders" :key="o.id" class="border border-[#e5e5e5] p-5 space-y-2 bg-white">
              <div class="flex justify-between"><span class="font-bold text-sm text-[#006ce1]">{{ o.id }}</span><app-badge tone="green">{{ o.status }}</app-badge></div>
              <p class="text-xs text-[#595959]">{{ o.date }} • {{ o.items.length }} ürün</p>
              <div class="flex justify-between items-center pt-2 border-t border-[#f5f5f5]"><span class="text-xs">{{ o.address?.city }} / {{ o.address?.district }}</span><span class="font-bold">{{ $formatTL(o.total) }}</span></div>
            </div>
            <empty-state v-if="!orders.length" title="Henüz siparişiniz yok" desc="İlk siparişinizi hemen verebilirsiniz." cta-text="Alışverişe Başla" cta-page="home"></empty-state>
          </div>
        `
      });
