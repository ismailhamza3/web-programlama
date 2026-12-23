      app.component('app-input', {
        props: ['modelValue', 'type', 'placeholder', 'error'],
        emits: ['update:modelValue'],
        template: `
          <input :type="type || 'text'" :value="modelValue" :placeholder="placeholder" @input="$emit('update:modelValue', $event.target.value)"
                 :class="['w-full px-3.5 py-2.5 text-sm border bg-white text-[#181818] focus:outline-none focus:ring-1',
                   error ? 'border-red-500 focus:ring-red-400' : 'border-[#d1d5db] focus:border-[#006ce1] focus:ring-[#006ce1]']" />
        `
      });
