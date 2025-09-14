import { gsap } from "gsap";

const $cursor = document.querySelector(".cursor")
const $cards = document.querySelectorAll(".section__img-holder")
const $text = document.querySelector(".cursor__text")
const original_text =  $text.textContent
let is_challenge = false

gsap.set($cursor, { xPercent: -50, yPercent: -50 })
function onMouseMove(e) {

	let mouse_x = e.clientX
	let mouse_y = e.clientY

	gsap.to($cursor, {
		duration: 2,
		ease: 'expo.out',
		x: mouse_x,
		y: mouse_y,
	})

    //  challenge init
    /*
    if(!is_challenge) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const middle_mouse_x = ( mouse_x - (vw / 2)) / vw
    const middle_mouse_y = ( mouse_y - (vh / 2)) / vh

    gsap.to('.challenge-card img', {
        duration: 3,
        ease: 'expo.out',
        x: - middle_mouse_x * 200,
        y: - middle_mouse_y * 200
    })
    */
}

$cards.forEach(card => {
    const version = card.dataset.version

    card.addEventListener('mouseenter', () => {
		$cursor.classList.add(`is-hovering`, `${version}`) 
        if(version == 'option4') { $text.textContent = `NEW TEXT` }
        if(card.classList.contains('challenge-card')) { is_challenge = true }
    })
    card.addEventListener('mouseleave', () => {
		$cursor.classList.remove(`is-hovering`, `${version}`) 
        if(version == 'option4') { $text.textContent = `${original_text}` }
        if(card.classList.contains('challenge-card')) { 
            is_challenge = false
            gsap.to('.challenge-card img', {
                duration: 3,
                ease: 'expo.out',
                x: 0,
                y: 0
            })
        }
    })
})


document.addEventListener('mousemove', (e) => onMouseMove(e), { passive: true })