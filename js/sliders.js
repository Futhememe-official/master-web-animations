import { gsap } from "gsap";

//? - =========================  SLIDER 1  ========================= -//
//? - =========================  SLIDER 1  ========================= -//
const slider1 = {
    $prev: document.querySelector('.slider1 .btn-prev'),
    $next: document.querySelector('.slider1 .btn-next'),
}
const tl_slider1 = gsap.timeline({ paused: true })
    // first_ interaction
    .to('.slider1 .slide:nth-child(1)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'power3.inOut' })
    .from('.slider1 .slide:nth-child(2)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'power3.inOut' },'<')
    .addPause()

    // second interaction
    .to('.slider1 .slide:nth-child(2)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'power3.inOut' })
    .from('.slider1 .slide:nth-child(3)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'power3.inOut' },'<')
    .addPause()

    // third interaction
    .to('.slider1 .slide:nth-child(3)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'power3.inOut' })
    .from('.slider1 .slide:nth-child(4)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'power3.inOut' },'<')

slider1.$prev.addEventListener('click', () => {
    tl_slider1.reverse()
})

slider1.$next.addEventListener('click', () => {
    tl_slider1.play()
})



//? - =========================  SLIDER 2  ========================= -//
//? - =========================  SLIDER 2  ========================= -//
const slider2 = {
    $btns: document.querySelectorAll('.slider2 .controls__btn'),
    animating: false
}
const tl_slider2 = gsap.timeline({ paused: true })
    // first_ interaction
    .addLabel("Slide1")
    .to('.slider2 .slide:nth-child(1)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'linear' })
    .from('.slider2 .slide:nth-child(2)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'linear' },'<')
    .addLabel("Slide2")

    // second interaction
    .to('.slider2 .slide:nth-child(2)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'linear' })
    .from('.slider2 .slide:nth-child(3)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'linear' },'<')
    .addLabel("Slide3")

    // third interaction
    .to('.slider2 .slide:nth-child(3)', { xPercent: -100, duration: 1.2, scale: .85, ease: 'linear' })
    .from('.slider2 .slide:nth-child(4)', { xPercent: 100, duration: 1.2, scale: .85, ease: 'linear' },'<')
    .addLabel("Slide4")

slider2.$btns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if(slider2.animating) return
        slider2.animating = true
        tl_slider2.tweenTo(`Slide${index + 1}`, { duration: 2, ease: 'expo.inOut', onComplete: () => slider2.animating = false })
    })
})


//? - =========================  SLIDER 3  ========================= -//
//? - =========================  SLIDER 3  ========================= -//
const slider3 = {
    $slides: document.querySelectorAll('.slider3 .slide'),
    $prev: document.querySelector('.slider3 .btn-prev'),
    $next: document.querySelector('.slider3 .btn-next'),
    current: 0,
    prev: null,
    animating: false
}

slider3.length = slider3.$slides.length
gsap.set(slider3.$slides, { yPercent: -100, scale: .6 })
gsap.set(slider3.$slides[slider3.current], { yPercent: 0, scale: 1 }) //reset first

function walkSlider(forward) {
    gsap.fromTo(slider3.$slides[slider3.prev],
        { yPercent: 0, scale: 1 },
        { duration: 1.2, yPercent: forward ? -100 : 100 , scale: .6, ease: 'expo.inOut' })

    gsap.fromTo(slider3.$slides[slider3.current],
        { yPercent: forward ? 100 : -100 , scale: .6},
        { duration: 1.2, yPercent: 0, scale: 1, ease: 'expo.inOut', 
            onComplete: () => slider3.animating = false
        })
}

slider3.$prev.addEventListener('click', () => {
    if(slider3.animating || slider3.current == 0) return
    slider3.animating = true
    slider3.prev = slider3.current
    slider3.current--
    walkSlider(false)
})

slider3.$next.addEventListener('click', () => {
    if(slider3.animating || slider3.current == slider3.length - 1) return
    slider3.animating = true
    slider3.prev = slider3.current
    slider3.current++
    walkSlider(true)
})



//? - =========================  CHALLENGE  ========================= -//
//? - =========================  CHALLENGE  ========================= -//
/*
const challenge = {
    $slides: document.querySelectorAll('.challenge .slide'),
    $imgs: document.querySelectorAll('.challenge .slide img'),
    $subt: document.querySelectorAll('.challenge .slide .event'),
    $title: document.querySelectorAll('.challenge .slide h1'),
    $span: document.querySelectorAll('.challenge .slide span'),
    $btn: document.querySelectorAll('.challenge .slide button'),
    $prev: document.querySelector('.challenge .btn-prev'),
    $next: document.querySelector('.challenge .btn-next'),
    current: 0,
    prev: null,
    animating: false
}
const cpBackward = `inset(100% 0% 0% 0% round 2rem)`
const cpForward = `inset(0% 0% 100% 0% round 2rem)`
const cpNeutral = `inset(0% 0% 0% 0% round 2rem)`
challenge.length = challenge.$slides.length
gsap.set(challenge.$slides, { clipPath: cpForward })
gsap.set(challenge.$slides[challenge.current], { clipPath: cpNeutral }) //reset first

function walkChallenge(forward) {
    challenge.$slides[challenge.prev].style.zIndex = 1 
    challenge.$slides[challenge.current].style.zIndex = 2 
    gsap.timeline()
        .fromTo(challenge.$imgs[challenge.prev],
            { opacity: .65 },
            { duration: 1.8, opacity: .2 , ease: 'expo.inOut' }, '<')
            .fromTo(challenge.$imgs[challenge.prev],
                { scale: 1 },
                { duration: 1.8, scale: 1.5 , ease: 'power2.inOut' }, '<')

            .fromTo([
                challenge.$subt[challenge.prev],
                challenge.$title[challenge.prev],
                challenge.$span[challenge.prev],
                challenge.$btn[challenge.prev],
            ],
                { opacity: 1, y: 0  },
                { duration: 1.6, opacity: 0,  y: forward ? -200 : 200,  ease: 'expo.inOut' }, '<')
                
    gsap.timeline()
        .fromTo(challenge.$slides[challenge.current],
            { clipPath: forward ? cpBackward : cpForward },
            { duration: 1.8, clipPath: cpNeutral, ease: 'expo.inOut', 
                onComplete: () => {
                    challenge.$slides[challenge.prev].style.zIndex = `auto`
                    challenge.$slides[challenge.current].style.zIndex = 1 
                    challenge.animating = false
                }
            })
        .fromTo(challenge.$imgs[challenge.current],
            { opacity: 0 },
            { duration: 1.5, opacity: .65 , ease: 'power2.inOut' }, '<')

        .fromTo(challenge.$imgs[challenge.current],
            { scale: 2 },
            { duration: 2, scale: 1 , ease: 'power2.inOut' }, '<')
            
        .fromTo([
            challenge.$subt[challenge.current],
            challenge.$title[challenge.current],
            challenge.$span[challenge.current],
            challenge.$btn[challenge.current],
        ],
            { opacity: 0, y: forward ? 200 : -200   },
            { duration: 1.8, opacity: 1, y: 0,   ease: 'expo.out', stagger: forward ? 0.15 : -0.15  }, '<50%')
}

challenge.$prev.addEventListener('click', () => {
    if(challenge.animating || challenge.current == 0) return
    challenge.animating = true
    challenge.prev = challenge.current
    challenge.current--
    walkChallenge(false)
})

challenge.$next.addEventListener('click', () => {
    if(challenge.animating || challenge.current == challenge.length - 1) return
    challenge.animating = true
    challenge.prev = challenge.current
    challenge.current++
    walkChallenge(true)
})
*/