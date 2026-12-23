
      app.component('toast-container', {
        setup() { return { uiStore }; },
        template: `
          <div class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
            <div v-for="t in uiStore.toasts" :key="t.id" class="pointer-events-auto">
              <toast-banner :toast="t" @close="uiStore.removeToast(t.id)"></toast-banner>
            </div>
          </div>
        `
      });
