import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

document.addEventListener("DOMContentLoaded", (event) => {

    //? - =========================  GRID  ========================= -//
    //? - =========================  GRID  ========================= -//

    const $ctn = document.querySelector(".cards-grid");
    const $trg_two_cols = document.querySelector(".trg__two-col");
    const $trg_four_cols = document.querySelector(".trg__four-col");
    function flipCards(button) {
        const state_container = Flip.getState(".card, .card__holder, .card__content, .card img", {
            props: "font-size, height, width"
        });
        $ctn.classList.toggle("is-flip");
        $trg_two_cols.classList.toggle('is-active')
        $trg_four_cols.classList.toggle('is-active')
        const flip_tl = Flip.from(state_container, {
            // absolute: true,
            duration: 1,
            // scale: true,
            // stagger: {each: 0.01 },
            // nested: true,
            // spin: true,
            ease: "power3.inOut",
        });
    }
    $trg_two_cols.addEventListener("click", () => { flipCards('two-cols') });
    $trg_four_cols.addEventListener("click", () => { flipCards('four-cols') });



    //? - =========================  DRAWER  ========================= -//
    //? - =========================  DRAWER  ========================= -//

    const $each_drawer = document.querySelectorAll('.drawer__each')
    function flipGrid($element) {
        const state_container = Flip.getState(".drawer__each, .drawer__card__holder, .drawer__card__content, .drawer__card__img", {
            props: "opacity"
        });
        $each_drawer.forEach(el => el.classList.remove('is-active'))
        $element.classList.add('is-active')
        Flip.from(state_container, {
            absolute: true,
            duration: 1.2,
            nested: true,
            ease: "power3.out",
        });
    }
    $each_drawer.forEach((element, index) => {
        element.addEventListener('mouseenter', () => flipGrid(element))
    })


    //? - =========================  GALLERY  ========================= -//
    //? - =========================  GALLERY  ========================= -//
    const $body = document.querySelector('body')
    const $items = document.querySelectorAll('.gallery-grid__each')
    const $ctn_gallery = document.querySelector(".gallery-grid__hold");
    const $close = document.querySelector('.close-grid')
    $items.forEach(($item) => {
        $item.addEventListener('click', () => { flipGallery($item) })
    })
    $close.addEventListener('click', () => { flipGallery(null) })
    function flipGallery($item) {
        const state_container = Flip.getState(".gallery-grid__hold, .gallery-grid__each");
        $items.forEach(item => item.classList.remove("current-item"))
        if ($item) {
            $item.classList.toggle("current-item")
            $ctn_gallery.classList.add("grid-flipped");
            $body.classList.add('is-flipped')
            console.log($item)
            console.log($ctn_gallery)
            console.log($body)
        }
        else {
            $body.classList.remove('is-flipped')
            $ctn_gallery.classList.remove("grid-flipped");
        }
        Flip.from(state_container, {
            absolute: true,
            duration: 1,
            stagger: { each: 0.05 },
            nested: true,
            ease: "back.inOut(1.2)",
        });
    }



});
