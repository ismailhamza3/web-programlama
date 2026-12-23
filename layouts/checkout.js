
      app.component('layout-checkout', {
        template: `
          <div class="min-h-screen bg-white flex flex-col">
            <header class="border-b border-[#e5e5e5] py-4 px-6">
              <div class="max-w-5xl mx-auto flex items-center justify-between">
                <button type="button" @click="$navigate('home')"><asus-logo></asus-logo></button>
                <span class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1">Güvenli Ödeme (Simüle)</span>
              </div>
            </header>
            <main class="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8"><slot></slot></main>
          </div>
        `
      });
