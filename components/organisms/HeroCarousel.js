
      app.component('hero-carousel', {
        setup() {
          const slides = catalogStore.heroSlides;
          const idx = ref(0);
          const paused = ref(false);
          let timer = null;
          onMounted(() => {
            timer = setInterval(() => { if (!paused.value) idx.value = (idx.value + 1) % slides.length; }, 6500);
          });
          onUnmounted(() => { if (timer) clearInterval(timer); });
          const next = () => { idx.value = (idx.value + 1) % slides.length; };
          const prev = () => { idx.value = (idx.value - 1 + slides.length) % slides.length; };
          const current = computed(() => slides[idx.value]);
          return { slides, idx, paused, current, next, prev };
        },
        template: `
          <section class="relative overflow-hidden select-none">
            <div :class="['transition-all duration-500 text-white min-h-[480px] sm:min-h-[540px] flex flex-col justify-between items-center text-center px-4 sm:px-10 pt-10 sm:pt-14 pb-6', current.themeClass]">
              <!-- Top-Centered Authentic asus.com/tr/ Hero Copy -->
              <div class="max-w-3xl mx-auto space-y-2.5 z-10">
                <p class="text-[11px] font-bold tracking-[0.22em] text-blue-300 uppercase">{{ current.eyebrow }}</p>
                <h1 class="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">{{ current.title }}</h1>
                <p class="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto font-normal">{{ current.subtitle }}</p>
                <div class="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm sm:text-[15px]">
                  <button v-for="l in current.links" :key="l.label" type="button" @click="$navigate(l.page, l.params)" class="asus-link-arrow-light">
                    {{ l.label }} <span>›</span>
                  </button>
                </div>
              </div>

              <!-- Lower Dramatic Product Visual -->
              <div class="w-full max-w-3xl h-[210px] sm:h-[290px] flex items-center justify-center my-4 group">
                <product-image :src="current.image" :alt="current.title" :fallback-kind="current.fallbackKind"></product-image>
              </div>

              <!-- Minimal Pagination Bars & Pause -->
              <div class="flex items-center justify-center gap-2 z-10">
                <button v-for="(s, i) in slides" :key="s.id" type="button" @click="idx = i"
                        :class="['h-1 transition-all', i === idx ? 'w-10 bg-white' : 'w-6 bg-white/35 hover:bg-white/60']"
                        :aria-label="'Slayt ' + (i + 1)"></button>
                <button type="button" @click="paused = !paused" class="ml-3 text-[11px] text-white/70 hover:text-white px-1.5">
                  {{ paused ? '▶' : '❚❚' }}
                </button>
              </div>

              <!-- Edge Chevrons -->
              <button type="button" @click="prev" aria-label="Önceki slayt"
                      class="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center text-2xl transition">‹</button>
              <button type="button" @click="next" aria-label="Sonraki slayt"
                      class="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center text-2xl transition">›</button>
            </div>
          </section>
        `
      });
