
      app.component('quantity-selector', {
        props: { modelValue: { type: Number, default: 1 }, min: { type: Number, default: 1 }, max: { type: Number, default: 20 } },
        emits: ['update:modelValue'],
        template: `
          <div class="inline-flex items-center border border-[#d1d5db] bg-white">
            <button type="button" class="px-2.5 py-1 text-sm font-bold hover:bg-[#f5f5f5] disabled:opacity-40" :disabled="modelValue <= min" @click="$emit('update:modelValue', modelValue - 1)">−</button>
            <span class="px-3 py-1 text-sm font-semibold min-w-[2rem] text-center">{{ modelValue }}</span>
            <button type="button" class="px-2.5 py-1 text-sm font-bold hover:bg-[#f5f5f5] disabled:opacity-40" :disabled="modelValue >= max" @click="$emit('update:modelValue', modelValue + 1)">+</button>
          </div>
        `
      });
