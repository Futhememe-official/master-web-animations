import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(SplitText, ScrollTrigger);


// ________ title 1
const title_1 = new SplitText('.title_1', {  type: "chars,words", charsClass: "char-js", wordsClass: "word-js"
})
const chars_1 = title_1.chars
gsap.from(chars_1, {
    scrollTrigger: { start: 'top 50%', trigger: '.title_1' },
    duration: 1.8, yPercent: 100, ease: 'expo.out', stagger: 0.06
})

// ________ title 2
const title_2 = new SplitText('.title_2', {  type: "chars,words", charsClass: "char-js", wordsClass: "word-js"
})
const chars_2 = title_2.chars
gsap.from(chars_2, {
    scrollTrigger: { start: 'top 50%', trigger: '.title_2' },
    duration: 2, rotateX: -76, xPercent: -60,  yPercent: 100, ease: 'expo.out', stagger: 0.06
})

// ________ title 3
const title_3 = new SplitText('.title_3', {  type: "chars,words", charsClass: "char-js", wordsClass: "word-js"
})
const chars_3 = title_3.chars
gsap.from(chars_3, {
    scrollTrigger: { start: 'top 50%', trigger: '.title_3' },
    duration: 1.8, rotateY: 90, xPercent: -80, ease: 'expo.out', stagger: 0.1
})

// ________ title 4
const title_4 = new SplitText('.title_4', {  type: "chars,words", charsClass: "char-js", wordsClass: "word-js"
})
const chars_4 = title_4.chars
gsap.from(chars_4, {
    scrollTrigger: { start: 'top 50%', trigger: '.title_4' },
    duration: 1.2, opacity: 0, scale: 0.2, xPercent: -50, yPercent: 60, ease: 'back.out', stagger: 0.1
})



//? - =========================  SUBTITLES  ========================= -//
//? - =========================  SUBTITLES  ========================= -//

// ________ subtitle 1
const subt_1 = new SplitText('.subt_1', {  type: "lines,words", linesClass: "lines-js", wordsClass: "word-js"
})
const words_1 = subt_1.words
gsap.from(words_1, {
    scrollTrigger: { start: 'top 50%', trigger: '.subt_1' },
    duration: 1.8, yPercent: 100, ease: 'expo.out', stagger: 0.06
})


// ________ subtitle 2
const subt_2 = new SplitText('.subt_2', {  type: "lines,words", linesClass: "lines-js", wordsClass: "word-js"
})
const words_2 = subt_2.words
gsap.from(words_2, {
    scrollTrigger: { start: 'top 50%', trigger: '.subt_2' },
    duration: 2,rotateX: -83, yPercent: 100, ease: 'expo.out', stagger: 0.07
})

// ________ subtitle 3
const subt_3 = new SplitText('.subt_3', {  type: "lines,words", linesClass: "lines-js", wordsClass: "word-js"
})
const words_3 = subt_3.words
gsap.from(words_3, {
    scrollTrigger: { start: 'top 50%', trigger: '.subt_3' },
    duration: 1.8, yPercent: 100, ease: 'expo.out', stagger: {each: '0.085', from: 'random'}
})


// ________ challenge 
/*
const challenge = new SplitText('.challenge_title', {  type: "chars,words", charsClass: "char-js", wordsClass: "word-js"
})
const challenge_chars = challenge.chars
gsap.set(challenge_chars, { scale: 0.85 })
gsap.timeline({ scrollTrigger: { start: 'top 90%', trigger: '.challenge_title' } })
.from(challenge_chars, { duration: 1, x: 115, yPercent: 20, ease: 'power3.inOut', stagger: 0.1 })
.to(challenge_chars,  { duration: .5, scale: 1.5, color: "red", ease: 'linear', stagger: 0.1 }, 0)
.to(challenge_chars,  { delay: 0.5, duration: .5, scale: 1, color: "#5d3136", ease: 'linear', stagger: 0.1 }, 0)
*/