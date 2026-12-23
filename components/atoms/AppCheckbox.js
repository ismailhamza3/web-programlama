      app.component('app-checkbox', {
        props: ['modelValue', 'label'],
        emits: ['update:modelValue'],
        template: `
          <label class="inline-flex items-center gap-2 text-sm text-[#333333] cursor-pointer select-none">
            <input type="checkbox" :checked="modelValue" @change="$emit('update:modelValue', $event.target.checked)" class="w-4 h-4 border-gray-300 text-[#006ce1] focus:ring-[#006ce1]" />
            <span>{{ label }}</span>
          </label>
        `
      });
