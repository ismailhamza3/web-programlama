
      app.component('layout-account', {
        setup() {
          const tabs = [
            { page: 'account-profile', label: 'Profilim' },
            { page: 'account-orders', label: 'Siparişlerim' },
            { page: 'account-addresses', label: 'Adreslerim' },
            { page: 'account-favorites', label: 'Favorilerim' },
            { page: 'account-reviews', label: 'Yorumlarım' }
          ];
          const logout = () => { authStore.logout(); uiStore.addToast('Çıkış yapıldı.', 'info'); navigate('home'); };
          return { tabs, router, authStore, logout };
        },
        template: `
          <div class="min-h-screen flex flex-col">
            <header-bar></header-bar>
            <main class="flex-1 max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-8">
              <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <aside class="bg-[#f5f5f5] border border-[#e5e5e5] p-5 h-fit space-y-4">
                  <div>
                    <p class="font-bold text-sm text-[#181818]">{{ authStore.user?.name }}</p>
                    <p class="text-xs text-[#595959]">{{ authStore.user?.email }}</p>
                  </div>
                  <app-divider></app-divider>
                  <nav class="space-y-1">
                    <button v-for="t in tabs" :key="t.page" type="button" @click="$navigate(t.page)"
                            :class="['w-full text-left px-3 py-2 text-sm font-medium', router.page === t.page ? 'bg-[#006ce1] text-white' : 'text-[#333333] hover:bg-white']">{{ t.label }}</button>
                  </nav>
                  <app-button variant="outlineGray" size="sm" :block="true" @click="logout">Çıkış Yap</app-button>
                </aside>
                <section class="lg:col-span-3"><slot></slot></section>
              </div>
            </main>
            <footer-bar></footer-bar>
          </div>
        `
      });
