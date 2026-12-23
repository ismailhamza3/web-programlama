      app.component('app-select', {
        props: ['modelValue'],
        emits: ['update:modelValue'],
        template: `<select :value="modelValue" @change="$emit('update:modelValue', $event.target.value)" class="w-full px-3 py-2 text-sm border border-[#d1d5db] bg-white focus:outline-none focus:border-[#006ce1]"><slot></slot></select>`
      });
