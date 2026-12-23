
      app.component('breadcrumb-bar', {
        props: { items: { type: Array, default: () => [] } },
        template: `
          <nav class="flex flex-wrap items-center gap-1.5 text-xs text-[#595959] mb-5">
            <button type="button" @click="$navigate('home')" class="hover:text-[#006ce1]">Ana Sayfa</button>
            <template v-for="(item, i) in items" :key="i">
              <span>›</span>
              <button v-if="item.page" type="button" @click="$navigate(item.page, item.params || {})" class="hover:text-[#006ce1]">{{ item.label }}</button>
              <span v-else class="text-[#181818] font-medium">{{ item.label }}</span>
            </template>
          </nav>
        `
      });
