const cleanups = new WeakMap()

export const vSkeleton = {
  mounted(el) {
    const frame = el.parentElement
    const finish = () => {
      frame.classList.remove('image-loading')
      frame.removeAttribute('aria-busy')
    }
    el.addEventListener('load', finish)
    el.addEventListener('error', finish)
    if (!el.complete) {
      frame.classList.add('image-loading')
      frame.setAttribute('aria-busy', 'true')
    }
    cleanups.set(el, () => {
      el.removeEventListener('load', finish)
      el.removeEventListener('error', finish)
      finish()
    })
  },
  beforeUnmount(el) {
    cleanups.get(el)?.()
    cleanups.delete(el)
  },
}
