import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const smoother = ScrollSmoother.create({ smooth: 2 });

const tl_marquee = gsap.timeline({ repeat: -1 })
    .to('.mq-gsap .marquee-travel', { duration: 20,  xPercent: -50, ease: 'linear' })

ScrollTrigger.create({
    trigger: '.mq-gsap .marquee-travel',
    start: 'top 100%',
    end: 'bottom top',
    onUpdate: (self) => {
        let velo = self.getVelocity() * 0.01
        if(velo < 0.01) {
            velo =  velo * -1
        }

        tl_marquee.timeScale(1 + velo)
    }
});



//? - =========================  CHALLENGE  ========================= -//
//? - =========================  CHALLENGE  ========================= -//
/*
const tl_marquee_challenge = gsap.timeline({ repeat: -1 })
    .fromTo('.first', { xPercent: -68.2 }, { duration: 20,  xPercent: -18.2, ease: 'linear' })
    .to('.second', { duration: 20,  xPercent: -50, ease: 'linear' }, 0)

ScrollTrigger.create({
    trigger: '.first',
    start: 'top 100%',
    end: 'bottom top',
    onUpdate: (self) => {
        let velo = self.getVelocity() * 0.01

        gsap.to('.first', { skewX: velo })
        gsap.to('.second', { skewX: - velo })
        tl_marquee_challenge.timeScale( 1 + velo )
    }
});
*/