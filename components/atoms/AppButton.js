
      app.component('app-button', {
        props: { variant: { type: String, default: 'primary' }, size: { type: String, default: 'md' }, disabled: Boolean, block: Boolean, type: { type: String, default: 'button' } },
        computed: {
          cls() {
            const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3 text-sm sm:text-base' };
            const vars = {
              primary: 'bg-[#006ce1] text-white hover:bg-[#0056b8]',
              dark: 'bg-[#181818] text-white hover:bg-black',
              outline: 'border border-[#006ce1] bg-white text-[#006ce1] hover:bg-blue-50',
              outlineGray: 'border border-[#d1d5db] bg-white text-[#181818] hover:border-[#181818]',
              ghost: 'text-[#333333] hover:bg-[#f5f5f5]',
              danger: 'bg-red-600 text-white hover:bg-red-700'
            };
            return ['inline-flex items-center justify-center font-medium rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed', sizes[this.size], vars[this.variant] || vars.primary, this.block ? 'w-full' : ''].join(' ');
          }
        },
        template: `<button :type="type" :disabled="disabled" :class="cls"><slot></slot></button>`
      });
