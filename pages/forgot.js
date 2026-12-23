
      app.component('page-forgot', {
        setup() { const email = ref(''); const sent = ref(false); return { email, sent }; },
        template: `
          <div class="bg-white border border-[#e5e5e5] p-8 w-full max-w-md space-y-4">
            <h1 class="text-2xl font-bold">Şifre Sıfırlama</h1>
            <form v-if="!sent" @submit.prevent="sent = true" class="space-y-3">
              <form-field label="E-posta"><app-input v-model="email" type="email"></app-input></form-field>
              <app-button type="submit" :block="true">Sıfırlama Bağlantısı Gönder</app-button>
            </form>
            <p v-else class="text-xs text-emerald-700 bg-emerald-50 p-3">Sıfırlama bağlantısı gönderildi (simüle).</p>
            <button type="button" @click="$navigate('login')" class="w-full text-center text-xs text-[#006ce1] font-semibold">Giriş ekranına dön</button>
          </div>
        `
      });
