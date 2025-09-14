import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);


const smoother = ScrollSmoother.create({
    smooth: 2,
});


// ________ basic scrolltrigger ________
// ________ basic scrolltrigger ________
const tl_basic = gsap.from('.scrl-trg .section__img-holder', {
    scrollTrigger: {
        start: 'top 10%',
        trigger: '.scrl-trg',
    },
    duration: 2,
    opacity: 0,
    yPercent: 100,
    ease: 'power3.out',
    stagger: "0.05"
})



// ________ batch scrolltrigger ________
// ________ batch scrolltrigger ________
gsap.set(".scrl-batch .section__img-holder", { opacity: 0, yPercent: 100 })
ScrollTrigger.batch(".scrl-batch .section__img-holder", {
    start: 'top 50%',
    onEnter: (elements, triggers) => {
        gsap.to(elements, { 
            duration: 2,
            opacity: 1, 
            yPercent: 0,
            ease: 'power3.out',
            stagger: '0.05'
        });
    }
});


// ________ scrub scrolltrigger ________
// ________ scrub scrolltrigger ________
const tl_scrub = gsap.timeline({
    scrollTrigger: {
        start: 'top top',
        trigger: '.scrl-scrub',
        pin: '.scrl-scrub',
        scrub: true,
    }
})
.from('.scrl-scrub .section__img-holder', {
    duration: 2,
    scale: 0,
    ease: 'power3.out',
    stagger: "0.5"
})


// ________ challenge ________
// ________ challenge ________
/* 
gsap.set('.section__texts > *', { y: 200, opacity: 0 })
gsap.set('.challenge img', { opacity: 0, scale: 1.275 })
gsap.set('.challenge .section__img-holder', { yPercent: 80 })

ScrollTrigger.batch('.challenge .section__img-holder', {
    start: 'top 100%',
    onEnter: (elements) => {

		const img = elements[0].querySelector('img')
		const each_wrapped = elements[0].querySelectorAll('.section__texts > *')

		gsap.timeline()
			.to(elements, { duration: 2, yPercent: 0, ease: 'expo.out' })
			.to(img, { duration: 1, opacity: 1, ease: 'power2.out' }, .5)
			.to(img, { duration: 4, scale: 1, ease: 'expo.out' }, .5)
			.to(each_wrapped, { duration: 2, y: 0, opacity: 1, ease: 'expo.out', stagger: .1 },.5)
    }
}) 
*/

