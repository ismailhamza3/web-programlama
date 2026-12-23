      function formatTL(num) {
        const n = Number(num) || 0;
        return new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + ' TL';
      }
