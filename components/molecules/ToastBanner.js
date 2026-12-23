
      app.component('toast-banner', {
        props: ['toast'],
        emits: ['close'],
        template: `
          <div :class="['px-4 py-3 shadow-lg text-xs font-medium flex items-center justify-between gap-2 text-white',
                toast.type === 'error' ? 'bg-red-600' : toast.type === 'info' ? 'bg-[#181818]' : 'bg-[#006ce1]']">
            <span>{{ toast.message }}</span>
            <button type="button" @click="$emit('close')" class="opacity-80 hover:opacity-100">✕</button>
          </div>
        `
      });
