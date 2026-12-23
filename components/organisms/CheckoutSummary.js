
      app.component('checkout-summary', {
        props: { showCoupon: { type: Boolean, default: true } },
        setup() {
          const code = ref(cartStore.couponCode || '');
          const msg = ref('');
          const apply = () => {
            const r = cartStore.applyCoupon(code.value);
            msg.value = r.msg;
            uiStore.addToast(r.msg, r.ok ? 'success' : 'error');
          };
          return { cartStore, code, msg, apply };
        },
        template: `
          <div class="bg-[#f5f5f5] border border-[#e5e5e5] p-5 space-y-4">
            <h3 class="text-base font-bold text-[#181818]">Sipariş Özeti</h3>
            <div v-if="showCoupon" class="space-y-1.5">
              <div class="flex gap-2">
                <app-input v-model="code" placeholder="Kupon (ASUS10 / TUFKAMP)"></app-input>
                <app-button variant="dark" size="sm" @click="apply">Uygula</app-button>
              </div>
              <p v-if="msg" class="text-[11px] font-medium text-[#006ce1]">{{ msg }}</p>
            </div>
            <div class="space-y-2 text-sm text-[#333333]">
              <div class="flex justify-between"><span>Ara Toplam</span><span class="font-semibold">{{ $formatTL(cartStore.subtotal()) }}</span></div>
              <div v-if="cartStore.discount() > 0" class="flex justify-between text-emerald-700"><span>İndirim ({{ cartStore.couponCode }})</span><span class="font-semibold">-{{ $formatTL(cartStore.discount()) }}</span></div>
              <div class="flex justify-between"><span>Kargo</span><span class="font-semibold">{{ cartStore.shipping() === 0 ? 'Ücretsiz' : $formatTL(cartStore.shipping()) }}</span></div>
            </div>
            <app-divider></app-divider>
            <div class="flex justify-between items-center">
              <span class="font-bold text-[#181818]">Toplam (KDV Dahil)</span>
              <span class="text-xl font-bold text-[#006ce1]">{{ $formatTL(cartStore.total()) }}</span>
            </div>
            <slot></slot>
          </div>
        `
      });
