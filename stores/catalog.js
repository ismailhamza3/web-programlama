
      const catalogStore = reactive({
        products: CATALOG_DATA,
        categories: CATEGORIES,
        brands: BRANDS,
        campaigns: CAMPAIGNS,
        heroSlides: HERO_SLIDES,
        announcements: ANNOUNCEMENTS,
        getById(id) { return this.products.find(p => p.id === id) || null; },
        getCategory(slug) { return this.categories.find(c => c.slug === slug) || null; },
        getBrand(slug) { return this.brands.find(b => b.slug === slug) || null; },
        search(q) {
          const term = String(q || '').trim().toLowerCase();
          if (!term) return this.products;
          return this.products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            (p.sku && p.sku.toLowerCase().includes(term)) ||
            p.brand.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.specs.some(s => s.toLowerCase().includes(term))
          );
        }
      });
