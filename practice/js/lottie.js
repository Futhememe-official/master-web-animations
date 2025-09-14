import { gsap } from "gsap";
import lottie from 'lottie-web'
// import LottieAnimation from '../medias/lotties/friend.json'
const DOM = {
    $lottie_ctn: document.querySelector('.lottie-ctn'),
    $play: document.querySelector('.play'),
    $pause: document.querySelector('.pause'),
    $half: document.querySelector('.speed_half'),
    $normal: document.querySelector('.speed_normal'),
    $speed_2x: document.querySelector('.speed_2x'),
    $reset: document.querySelector('.reset')
}
const lottieAnimation = lottie.loadAnimation({
    container: DOM.$lottie_ctn,
    renderer: 'svg',
    loop: true,
    autoplay: true,
    // animationData: LottieAnimation,
    path: DOM.$lottie_ctn.dataset.path,

});
console.log(DOM.$lottie_ctn.dataset.path)

// utils
const durationFrame = lottieAnimation.getDuration(true);
console.log('durationFrame', durationFrame);
const durationTime = lottieAnimation.getDuration(false);
console.log('durationTime', durationTime);

// control
DOM.$play.addEventListener('click', () => {
    lottieAnimation.play();
})
DOM.$pause.addEventListener('click', () => {
    lottieAnimation.pause();
})
DOM.$half.addEventListener('click', () => {
    lottieAnimation.setSpeed(0.25);
})
DOM.$normal.addEventListener('click', () => {
    lottieAnimation.setSpeed(1);
})
DOM.$speed_2x.addEventListener('click', () => {
    lottieAnimation.setSpeed(2);
})
DOM.$reset.addEventListener('click', () => {
    lottieAnimation.goToAndStop(0);
})

// callbacks
lottieAnimation.addEventListener('DOMLoaded', () => {
    console.log('DOMLoaded');
})
lottieAnimation.addEventListener('enterFrame', (e) => {
    console.log('enterFrame', e.currentTime);
})
lottieAnimation.addEventListener('loopComplete', () => {
    console.log('loopComplete');
})
lottieAnimation.addEventListener('complete', () => {
    console.log('complete');
})



//? - =========================  MULTIPLES  ========================= -//
//? - =========================  MULTIPLES  ========================= -//
const $multiple_lotties = document.querySelectorAll('.lottie-each');
$multiple_lotties.forEach($lottie_ctn => {
    const lottieAnimation = lottie.loadAnimation({
        container: $lottie_ctn,
        renderer: 'svg',
        loop: true,
        autoplay: false,
        path: $lottie_ctn.dataset.path,
    });
    // control
    $lottie_ctn.addEventListener('mouseenter', () => {
        lottieAnimation.play();
    })
    $lottie_ctn.addEventListener('mouseleave', () => {
        lottieAnimation.pause();
    })
})




//? - =========================  CHALLENGE  ========================= -//
//? - =========================  CHALLENGE  ========================= -//
const slider = {
    $ctn_list: document.querySelector('.slider__media-list'),
    $lotties_ctn: document.querySelectorAll('.slider__media-list__each'),
    $titles: document.querySelectorAll('h1.heading'),
    $trg_prev: document.querySelector('.slider__controls__prev'),
    $trg_next: document.querySelector('.slider__controls__next'),
    $index_number: document.querySelector('.slider__content__index__numb'),
}

let is_animating = false
let duration = 1
let distanceTravel =  slider.$ctn_list.getBoundingClientRect().height / 4;
let current = 0
let prev = null
const lotties_slider = []

slider.$lotties_ctn.forEach($lottie_ctn => {
    const lottieAnimation = lottie.loadAnimation({
        container: $lottie_ctn,
        renderer: 'svg',
        loop: true,
        autoplay: false,
        path: $lottie_ctn.dataset.path,
    });
    lotties_slider.push(lottieAnimation)
})


gsap.set(slider.$titles, { yPercent: 100 })
gsap.set(slider.$titles[current], { yPercent: 0 })
function WalkSlide(direction) {
    gsap.to(slider.$ctn_list, { y: direction == 'prev' ? `+=${distanceTravel}`: `-=${distanceTravel}`, duration: duration, ease: 'power3.inOut' })
    gsap.to(slider.$titles[prev], { yPercent: direction == 'prev' ? 100 : -100, duration: duration, ease: 'power3.inOut' })
    gsap.to(slider.$titles[current], { yPercent: direction ==  0, duration: duration, ease: 'power3.inOut' })

    gsap.delayedCall(duration / 2, () =>  slider.$index_number.textContent = `0${current + 1}` )
    gsap.delayedCall(duration, () => {
        lotties_slider[prev].pause()
        is_animating = false
    } )
    
}

lotties_slider[current].play()
slider.$trg_prev.addEventListener('click', () => {
    if (is_animating || current === 0) return
    is_animating = true
    prev = current
    current -= 1
    lotties_slider[current].play()
    WalkSlide('prev')

})

slider.$trg_next.addEventListener('click', () => {
    if (is_animating || current == slider.$lotties_ctn.length - 1) return
    is_animating = true
    prev = current
    current += 1
    lotties_slider[current].play()
    WalkSlide('next')
})

window.addEventListener('resize', () => {
    distanceTravel =  slider.$ctn_list.getBoundingClientRect().height / 4;
    gsap.set(slider.$ctn_list, { y: - distanceTravel * current })
})