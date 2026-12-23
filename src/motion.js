import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

/* Which elements appear, and how. Nothing is hidden until this script has tagged it,
   so the page stays readable if it never runs or the visitor prefers less motion. */
const RULES = {
  rise: [
    '.title:not(.slider .title) > *', '.split:not(.split-flip) > .slider', '.slider-head', '.why-head h2 > *', '.why-head > p',
    '.aware h2 span', '.aware > p', '.aware-mid', '.service h2 > *', '.service > div > p', '.service li',
    '.page-hero h1', '.page-sub', '.page-intro > *', '.follow-row', '.intro .wrap p', '.booking-text', '.form-appointment', '.form-contact',
    '.bridal p', '.experts-copy > p', '.experts li', '.story > div', '.svc-list > li', '.featured > *', '.approach li', '.approach h2 > span', '.founder header > *', '.founder article > div:last-child',
  ],
  pop: ['.blog-grid > li', '.card-grid > li', '.photos > li', '.quotes > li', '.shop li', '.embeds > li'],
  grow: ['.why-face'],
  lift: ['.why-stage li'],
}

let lenis = null
/* Page changes and in-page links go through here so they never fight the smooth scroll. */
export const toTop = () => { if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0) }
export const toElement = el => { if (lenis) lenis.scrollTo(el); else el.scrollIntoView({ block: 'start' }) }

export default function useMotion() {
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.getElementById('root')

    // Lenis eases the wheel; phones keep their own natural touch scrolling.
    lenis = new Lenis({ lerp: .09, allowNestedScroll: true, smoothKeyboard: true, prevent: () => document.body.classList.contains('locked') })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = t => lenis?.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    // Pressing, dragging the scrollbar or tabbing ends the glide, so it never pulls the page back.
    const halt = () => lenis?.reset()
    addEventListener('pointerdown', halt, true); addEventListener('focusin', halt)

    const seen = new IntersectionObserver(list => {
      for (const { target, isIntersecting, boundingClientRect: r } of list) {
        if (isIntersecting || r.top < 0) target.dataset.on = ''
        // The face and its cards fold away again once they are back below the screen.
        else if (/grow|lift/.test(target.dataset.m) && r.top > innerHeight) delete target.dataset.on
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    // Scroll-linked movement. Each tween is kept with its element so it can be dropped when the page changes.
    const linked = new Map()
    const link = (el, make) => { if (!linked.has(el)) linked.set(el, make()) }
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: true, invalidateOnRefresh: true })

    const heroOut = hero => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scrub(hero.parentElement, 'top top', () => '+=' + hero.offsetHeight) })
      .to(hero.querySelector('.hero-pic'), { scale: 1.15 }, 0)
      .to(hero.querySelector('.hero-copy'), { y: -180, opacity: .1 }, 0)
      .to(hero, { '--shade': .55 }, 0)

    const drift = box => {
      const by = box.parentElement.matches('.split') ? .25 : .14
      return gsap.fromTo(box.firstElementChild, { y: () => -by * box.offsetHeight }, { y: () => by * box.offsetHeight, ease: 'none', scrollTrigger: scrub(box, 'top bottom', 'bottom top') })
    }

    const word = el => gsap.from(el.children, { yPercent: 110, ease: 'power2.out', stagger: .12, scrollTrigger: scrub(el, 'top bottom', 'bottom bottom') })

    const scan = () => {
      for (const [el, tween] of linked) if (!el.isConnected) { tween.scrollTrigger?.kill(); tween.kill(); linked.delete(el) }
      for (const [kind, sel] of Object.entries(RULES)) {
        for (const el of root.querySelectorAll(sel.map(s => s + ':not([data-m])').join())) {
          const order = [...el.parentElement.children].filter(x => x.tagName === el.tagName || kind === 'rise').indexOf(el)
          el.style.setProperty('--d', Math.min(order, 5) * 90 + 'ms')
          el.dataset.m = kind
          seen.observe(el)
        }
      }
      root.querySelectorAll('.hero').forEach(el => link(el, () => heroOut(el)))
      root.querySelectorAll('.pic:not(.still)').forEach(el => link(el, () => drift(el)))
      root.querySelectorAll('.foot-word').forEach(el => link(el, () => word(el)))
    }
    scan()
    const added = new MutationObserver(scan)
    added.observe(document.getElementById('main'), { childList: true, subtree: true })

    // Text and photos that load late change the page height, so the positions are measured again.
    let wait
    const sized = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => ScrollTrigger.refresh(), 150) })
    sized.observe(root)

    return () => {
      clearTimeout(wait); seen.disconnect(); added.disconnect(); sized.disconnect()
      for (const tween of linked.values()) { tween.scrollTrigger?.kill(); tween.revert() }
      root.querySelectorAll('[data-m]').forEach(el => { delete el.dataset.m; delete el.dataset.on })
      removeEventListener('pointerdown', halt, true); removeEventListener('focusin', halt)
      gsap.ticker.remove(raf); lenis.destroy(); lenis = null
    }
  }, [])
}
