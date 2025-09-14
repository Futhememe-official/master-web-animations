import { gsap } from "gsap";

import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

ScrollSmoother.create({
  smooth: 3
})

const tl_basic = gsap.from('.scrl-trg .section__img-holder', {
  scrollTrigger: {
    start: 'top 10%',
    trigger: '.scrl-trg',
    // markers: true
  },

  duration: 2,
  opacity: 0,
  yPercent: 100,
  ease: 'power3.out',
  stagger: 0.05
})

gsap.set('.scrl-batch .section__img-holder', { opacity: 0, yPercent: 100 })
ScrollTrigger.batch('.scrl-batch .section__img-holder', {
  start: 'top 50%',
  // markers: true,
  onEnter: (element, triggers) => {
    gsap.to(element, { duration: 2, opacity: 1, stagger: 0.15})
  }
})

const tl_scrub = gsap.timeline({
  scrollTrigger: {
    start: 'top top',
    trigger: '.scrl-scrub',
    pin: '.scrl-scrub',
    scrub: true,
    // markers: true
  },
}).from('.scrl-scrub .section__img-holder', {
  duration: 2,
  scale: 0,
  ease: 'power3.out',
  stagger: 0.5
})

// gsap.set('.challenge .section__img-holder', { opacity: 0, yPercent: 50 })
// ScrollTrigger.batch('.challenge .section__img-holder', {
//   start: 'top 50%',
//   // markers: true,
//   onEnter: (element, triggers) => {
//     gsap.timeline()
//     .to(element, { duration: 1.5, opacity: 1, stagger: 0.15, yPercent: 0 })
//     .from('.section__texts', {
//       yPercent: 100,
//       stagger: 0.5,
//       opacity: 0,
//     }, 0.5)
//   }
// })

gsap.set('.section__texts > *', { y: 200, opacity: 0 })
gsap.set('.challenge img', { opacity: 0, scale: 1.275 })
gsap.set('.challenge .section__img-holder', { yPercent: 80 })

ScrollTrigger.batch('.challenge .section__img-holder', {
  start: 'top 100%',
  onEnter: (element) => {
    const img = element[0].querySelector('img')
    const each_wrapped = element[0].querySelectorAll('.section__texts > *')

    gsap.timeline()
      .to(element, {duration: 2, yPercent: 0, ease: 'expo.out'})
      .to(img, {duration: 1, opacity: 1, ease: 'power2.out'}, .5)
      .to(img, {duration: 4, scale: 1, ease: 'expo.out'}, .5)
      .to(each_wrapped, {duration: 2, y: 0, opacity: 1, ease: 'expo.out', stagger: .1}, .5)
  }
})