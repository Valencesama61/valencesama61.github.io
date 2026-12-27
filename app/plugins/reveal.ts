import type { Directive } from 'vue'

// v-reveal="n": the element fades in the first time it is scrolled to, n steps after its neighbours.
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  function show(el: HTMLElement) {
    observer?.unobserve(el)
    el.classList.add('in')
    el.addEventListener('animationend', () => el.classList.remove('reveal', 'in'), { once: true })
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: () => ({}),
    mounted(el, { value = 0 }) {
      // First load only: later pages come with their own transition, and "back" must not find blank blocks.
      if (!nuxtApp.isHydrating || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (el.getBoundingClientRect().top < window.innerHeight) return

      observer ??= new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target as HTMLElement)
      }, { rootMargin: '0px 0px -8% 0px' })
      el.style.setProperty('--step', String(value))
      el.classList.add('reveal')
      observer.observe(el)
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
