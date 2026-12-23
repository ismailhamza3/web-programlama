
      app.component('page-login', {
        setup() {
          const email = ref(''); const password = ref(''); const err = ref('');
          const submit = () => { const r = authStore.login(email.value, password.value); if (!r.ok) { err.value = r.error; return; } navigate('account-profile'); };
          const demo = () => { authStore.demoLogin(); navigate('account-profile'); };
          return { email, password, err, submit, demo };
        },
        template: `
          <div class="bg-white border border-[#e5e5e5] p-8 w-full max-w-md space-y-5">
            <h1 class="text-2xl font-bold">Giriş Yap</h1>
            <form @submit.prevent="submit" class="space-y-3">
              <form-field label="E-posta"><app-input v-model="email" type="email" placeholder="test@asus-klon.edu.tr"></app-input></form-field>
              <form-field label="Şifre" :error="err"><app-input v-model="password" type="password" placeholder="••••••"></app-input></form-field>
              <app-button type="submit" :block="true">Giriş Yap</app-button>
            </form>
            <app-button variant="outlineGray" :block="true" @click="demo">Demo Girişi (test@asus-klon.edu.tr)</app-button>
            <div class="flex justify-between text-xs"><button type="button" @click="$navigate('forgot')" class="text-[#595959] hover:text-[#006ce1]">Şifremi Unuttum</button><button type="button" @click="$navigate('register')" class="text-[#006ce1] font-semibold">Kayıt Ol</button></div>
          </div>
        `
      });
