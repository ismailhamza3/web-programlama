
      app.component('page-register', {
        setup() {
          const name = ref(''); const email = ref(''); const password = ref(''); const err = ref('');
          const submit = () => {
            if (!name.value.trim() || !email.value.includes('@') || password.value.length < 6) { err.value = 'Tüm alanları geçerli şekilde doldurun (şifre min 6 karakter).'; return; }
            const r = authStore.register(name.value, email.value, password.value);
            if (!r.ok) { err.value = r.error; return; }
            navigate('account-profile');
          };
          return { name, email, password, err, submit };
        },
        template: `
          <div class="bg-white border border-[#e5e5e5] p-8 w-full max-w-md space-y-5">
            <h1 class="text-2xl font-bold">ASUS Hesabı Oluştur</h1>
            <form @submit.prevent="submit" class="space-y-3">
              <form-field label="Ad Soyad"><app-input v-model="name"></app-input></form-field>
              <form-field label="E-posta"><app-input v-model="email" type="email"></app-input></form-field>
              <form-field label="Şifre" :error="err"><app-input v-model="password" type="password"></app-input></form-field>
              <app-button type="submit" :block="true">Hesap Oluştur</app-button>
            </form>
            <button type="button" @click="$navigate('login')" class="w-full text-center text-xs text-[#006ce1] font-semibold">Zaten hesabınız var mı? Giriş Yap</button>
          </div>
        `
      });
