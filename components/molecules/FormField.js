
      // =========================================================================
      // 9. MOLECULES (12 Reusable Components)
      // =========================================================================
      app.component('form-field', {
        props: ['label', 'error'],
        template: `
          <div class="space-y-1">
            <label v-if="label" class="block text-xs font-semibold text-[#333333]">{{ label }}</label>
            <slot></slot>
            <p v-if="error" class="text-xs text-red-600 font-medium">{{ error }}</p>
          </div>
        `
      });
