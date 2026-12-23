
      app.component('page-order-confirmation', {
        setup() { return { order: computed(() => authStore.orders.find(o => o.id === router.params?.id)), router }; },
        template: `
          <div class="max-w-lg mx-auto text-center py-10 space-y-5">
            <div class="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><icon-svg name="check"></icon-svg></div>
            <h1 class="text-2xl font-bold">Siparişiniz Alındı!</h1>
            <p class="text-sm text-[#595959]">Sipariş No: <strong class="text-[#006ce1]">{{ router.params?.id }}</strong></p>
            <div v-if="order" class="bg-[#f5f5f5] p-5 text-left text-sm space-y-2 border border-[#e5e5e5]">
              <div class="flex justify-between"><span>Tarih</span><span class="font-semibold">{{ order.date }}</span></div>
              <div class="flex justify-between"><span>Toplam</span><span class="font-bold text-[#006ce1]">{{ $formatTL(order.total) }}</span></div>
            </div>
            <div class="flex justify-center gap-3"><app-button variant="outlineGray" @click="$navigate('account-orders')">Siparişlerim</app-button><app-button @click="$navigate('home')">Ana Sayfa</app-button></div>
          </div>
        `
      });
