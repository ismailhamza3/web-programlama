
      app.component('layout-auth', {
        template: `
          <div class="min-h-screen bg-[#f5f5f5] flex flex-col">
            <header class="py-5 px-6 max-w-5xl mx-auto w-full flex items-center justify-between">
              <button type="button" @click="$navigate('home')"><asus-logo></asus-logo></button>
              <button type="button" @click="$navigate('home')" class="text-xs font-medium text-[#595959] hover:text-[#006ce1]">‹ Mağazaya Dön</button>
            </header>
            <main class="flex-1 flex items-center justify-center p-4"><slot></slot></main>
          </div>
        `
      });
