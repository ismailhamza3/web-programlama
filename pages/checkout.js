
      app.component('page-checkout', {
        setup() {
          const step = ref(1);
          const selectedAddr = ref(authStore.userAddresses()[0] || null);
          const shipMethod = ref('standard');
          const card = reactive({ name: '', number: '', expiry: '', cvv: '' });
          const errors = reactive({});
          const addresses = computed(() => authStore.userAddresses());
          watch(addresses, (l) => { if (!selectedAddr.value && l.length) selectedAddr.value = l[0]; });
          const complete = () => {
            Object.keys(errors).forEach(k => delete errors[k]);
            if (!card.name.trim()) errors.name = 'İsim zorunludur.';
            if (card.number.replace(/\s+/g, '').length < 16) errors.number = '16 haneli numara girin.';
            if (!/^\d{2}\/\d{2}$/.test(card.expiry)) errors.expiry = 'AA/YY formatında girin.';
            if (card.cvv.length < 3) errors.cvv = '3 haneli CVV girin.';
            if (Object.keys(errors).length) return;
            const orderId = 'ORD-2026-' + Math.floor(1000 + Math.random() * 9000);
            authStore.addOrder({
              id: orderId, userId: authStore.user?.id || 'guest', date: new Date().toLocaleDateString('tr-TR'), status: 'Hazırlanıyor',
              items: JSON.parse(JSON.stringify(cartStore.items)), subtotal: cartStore.subtotal(), discount: cartStore.discount(), shipping: cartStore.shipping(), total: cartStore.total(),
              address: { ...selectedAddr.value }
            });
            cartStore.clear();
            uiStore.addToast('Siparişiniz oluşturuldu!', 'success');
            navigate('order-confirmation', { id: orderId });
          };
          return { step, addresses, selectedAddr, shipMethod, card, errors, uiStore, complete };
        },
        template: `
          <div class="space-y-6">
            <div class="flex items-center justify-center gap-4 text-xs sm:text-sm font-semibold">
              <button v-for="s in [[1,'1. Adres'],[2,'2. Kargo'],[3,'3. Ödeme']]" :key="s[0]" type="button" @click="s[0] < step ? step = s[0] : null"
                      :class="['px-3 py-1.5 border', step === s[0] ? 'bg-[#006ce1] text-white border-[#006ce1]' : step > s[0] ? 'border-[#006ce1] text-[#006ce1] cursor-pointer' : 'border-[#e5e5e5] text-gray-400']">{{ s[1] }}</button>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div class="lg:col-span-2 border border-[#e5e5e5] p-6 bg-white">
                <div v-if="step === 1" class="space-y-4">
                  <div class="flex justify-between items-center"><h2 class="text-lg font-bold">Teslimat Adresi</h2><app-button variant="outlineGray" size="sm" @click="uiStore.editingAddress = null; uiStore.addressModalOpen = true">+ Yeni Adres</app-button></div>
                  <div v-for="a in addresses" :key="a.id" @click="selectedAddr = a"
                       :class="['p-4 border cursor-pointer', selectedAddr && selectedAddr.id === a.id ? 'border-[#006ce1] bg-blue-50/40' : 'border-[#e5e5e5]']">
                    <p class="font-bold text-sm">{{ a.title }}</p>
                    <p class="text-xs text-[#595959]">{{ a.detail }}, {{ a.district }} / {{ a.city }}</p>
                  </div>
                  <div class="flex justify-end"><app-button @click="selectedAddr ? step = 2 : uiStore.addToast('Lütfen adres seçin veya ekleyin.', 'error')">Kargo Seçimine Geç ›</app-button></div>
                </div>
                <div v-else-if="step === 2" class="space-y-4">
                  <h2 class="text-lg font-bold">Kargo Yöntemi</h2>
                  <label class="flex justify-between p-4 border cursor-pointer" :class="shipMethod === 'standard' ? 'border-[#006ce1] bg-blue-50/40' : 'border-[#e5e5e5]'">
                    <span><input type="radio" v-model="shipMethod" value="standard" class="mr-2" /><strong>Standart Kargo</strong> (1–3 iş günü)</span><span class="font-bold text-emerald-700">Ücretsiz</span>
                  </label>
                  <div class="flex justify-between"><app-button variant="outlineGray" @click="step = 1">‹ Geri</app-button><app-button @click="step = 3">Ödeme Adımına Geç ›</app-button></div>
                </div>
                <div v-else class="space-y-4">
                  <h2 class="text-lg font-bold">Ödeme Bilgileri (Simüle)</h2>
                  <form-field label="Kart Üzerindeki İsim" :error="errors.name"><app-input v-model="card.name" placeholder="AHMET YILMAZ"></app-input></form-field>
                  <form-field label="Kart Numarası" :error="errors.number"><app-input v-model="card.number" placeholder="4543 6000 1234 5678"></app-input></form-field>
                  <div class="grid grid-cols-2 gap-3">
                    <form-field label="AA/YY" :error="errors.expiry"><app-input v-model="card.expiry" placeholder="08/29"></app-input></form-field>
                    <form-field label="CVV" :error="errors.cvv"><app-input v-model="card.cvv" placeholder="123"></app-input></form-field>
                  </div>
                  <div class="flex justify-between"><app-button variant="outlineGray" @click="step = 2">‹ Geri</app-button><app-button @click="complete">Siparişi Onayla</app-button></div>
                </div>
              </div>
              <div><checkout-summary :show-coupon="false"></checkout-summary></div>
            </div>
          </div>
        `
      });
