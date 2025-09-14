import { gsap } from "gsap";
const duration = 2.2
const time = 1.8
new SplitType('.ctn-title__title', { type: 'words, chars' })
const tl_hero = gsap.timeline({  defaults: { duration: duration, ease: 'expo.out'  } })
    .from('.word', { yPercent: 105,stagger: .1 })
    .from('.ctn-title__cta', { scale: 0, y: `10vh` }, '<25%')
    .from('.header__holder > *', { opacity: 0, y: `-3vh`, stagger: 0.08 }, '<15%')
    .from('.copyrights, .descr', { opacity: 0, y: `3vh`, stagger: 0.08 }, '<')
    .from('.bg-media img', { duration: time, scale: 2, ease: 'expo.inOut' }, 0)
const tl_intro = gsap.timeline({  defaults: { duration: duration, ease: 'expo.inOut'  } })
    .from('.intro__img__hold', { duration: time, clipPath: 'inset(50%)', ease: 'expo.out', stagger: 0.2 })
    .to('.intro__hold', { yPercent: -50 })
    .from('.bg-media', { yPercent: 100 }, '<')
    .from('.intro__fader', { opacity: 0 }, '<')
    .from('.bg-media img', { yPercent: -50 }, '<')
const tl_master = gsap.timeline()
    .add(tl_intro)
    .add(tl_hero, '-=.8')
