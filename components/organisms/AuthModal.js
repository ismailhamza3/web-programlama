
      app.component('auth-modal', {
        setup() {
          const email = ref('');
          const password = ref('');
          const err = ref('');
          const submit = () => {
            const r = authStore.login(email.value, password.value);
            if (!r.ok) { err.value = r.error; return; }
            uiStore.authModalOpen = false;
            uiStore.addToast('Hoş geldiniz, ' + authStore.user.name + '!', 'success');
          };
          const demo = () => {
            authStore.demoLogin();
            uiStore.authModalOpen = false;
            uiStore.addToast('Demo hesabıyla giriş yapıldı.', 'success');
          };
          return { uiStore, email, password, err, submit, demo };
        },
        template: `
          <transition name="fade">
            <div v-if="uiStore.authModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55" @click.self="uiStore.authModalOpen = false">
              <div class="bg-white max-w-sm w-full p-6 shadow-2xl space-y-4 relative">
                <button type="button" @click="uiStore.authModalOpen = false" class="absolute top-3 right-3"><icon-svg name="x"></icon-svg></button>
                <div class="pt-1"><asus-logo></asus-logo><h3 class="text-lg font-bold mt-3">ASUS Hesabına Giriş Yap</h3></div>
                <form @submit.prevent="submit" class="space-y-3">
                  <form-field label="E-posta"><app-input v-model="email" type="email" placeholder="test@asus-klon.edu.tr"></app-input></form-field>
                  <form-field label="Şifre" :error="err"><app-input v-model="password" type="password" placeholder="••••••"></app-input></form-field>
                  <app-button type="submit" :block="true">Giriş Yap</app-button>
                </form>
                <app-button variant="outlineGray" :block="true" @click="demo">Tek Tıkla Demo Girişi</app-button>
                <p class="text-xs text-center text-[#595959]">Hesabınız yok mu? <button type="button" @click="uiStore.authModalOpen = false; $navigate('register')" class="text-[#006ce1] font-semibold">ASUS Hesabı Oluştur</button></p>
              </div>
            </div>
          </transition>
        `
      });
