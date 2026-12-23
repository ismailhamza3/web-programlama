
      app.component('pagination-bar', {
        props: ['page', 'totalPages'],
        emits: ['change'],
        template: `
          <div v-if="totalPages > 1" class="flex justify-center items-center gap-1.5 pt-4">
            <button type="button" :disabled="page <= 1" @click="$emit('change', page - 1)" class="px-3 py-1.5 border border-[#e5e5e5] text-xs font-medium disabled:opacity-40 hover:border-[#006ce1]">‹ Önceki</button>
            <button v-for="n in totalPages" :key="n" type="button" @click="$emit('change', n)"
                    :class="['w-8 h-8 text-xs font-semibold', page === n ? 'bg-[#006ce1] text-white' : 'border border-[#e5e5e5] hover:border-[#006ce1]']">{{ n }}</button>
            <button type="button" :disabled="page >= totalPages" @click="$emit('change', page + 1)" class="px-3 py-1.5 border border-[#e5e5e5] text-xs font-medium disabled:opacity-40 hover:border-[#006ce1]">Sonraki ›</button>
          </div>
        `
      });
