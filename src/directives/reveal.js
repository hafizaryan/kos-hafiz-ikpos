let observer

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
          } else {
            entry.target.classList.remove('in')
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' },
    )
  }
  return observer
}

export const vReveal = {
  mounted(el) {
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) getObserver().observe(el)
    else el.classList.add('in')
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
  // wajib agar prerender (SSR) tidak error pada direktif kustom
  getSSRProps: () => ({}),
}
