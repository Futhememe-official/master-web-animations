import { gsap } from "gsap";

import {SplitText} from 'gsap/SplitText'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(SplitText, ScrollTrigger)


const title_1 = new SplitText('.title_1', {
  type: 'chars,words',
  charsClass: 'char-js',
  wordsClass: 'word-js',
})

const chars_1 = title_1.chars

gsap.from(chars_1, {
  scrollTrigger: { start: 'top 50%', trigger: '.title_1' },
  duration: 0.8, yPercent: 100, ease: 'expo.out', stagger: 0.06
})


const title_2 = new SplitText('.title_2', {
  type: 'chars,words',
  charsClass: 'char-js',
  wordsClass: 'word-js',
})

const chars_2 = title_2.chars

gsap.from(chars_2, {
  scrollTrigger: { start: 'top 50%', trigger: '.title_2' },
  duration: 2, rotateX: -76, xPercent: -60, yPercent: 100, ease: 'expo.out', stagger: 0.06
})


const title_3 = new SplitText('.title_3', {
  type: 'chars,words',
  charsClass: 'char-js',
  wordsClass: 'word-js',
})

const chars_3 = title_3.chars

gsap.from(chars_3, {
  scrollTrigger: { start: 'top 50%', trigger: '.title_3' },
  duration: 1.8, rotateY: 90, xPercent: -80, ease: 'expo.out', stagger: 0.06
})

const title_4 = new SplitText('.title_4', {
  type: 'chars,words',
  charsClass: 'char-js',
  wordsClass: 'word-js',
})

const chars_4 = title_4.chars

gsap.from(chars_4, {
  scrollTrigger: { start: 'top 50%', trigger: '.title_4' },
  duration: 1.2, opacity: 0, scale: 0.2, xPercent: -50, yPercent: 60, ease: 'back.out', stagger: 0.1
})



const subt_1 = new SplitText('.subt_1', {
  type: 'lines,words',
  linesClass: 'lines-js',
  wordsClass: 'word-js',
})

const words_1 = subt_1.words

gsap.from(words_1, {
  scrollTrigger: { start: 'top 50%', trigger: '.subt_1' },
  duration: 0.8, yPercent: 100, ease: 'expo.out', stagger: 0.06
})


const subt_2 = new SplitText('.subt_2', {
  type: 'lines,words',
  linesClass: 'lines-js',
  wordsClass: 'word-js',
})

const words_2 = subt_2.words

gsap.from(words_2, {
  scrollTrigger: { start: 'top 50%', trigger: '.subt_2' },
  duration: 2, rotateX: -83, yPercent: 100, ease: 'expo.out', stagger: 0.07
})


const subt_3 = new SplitText('.subt_3', {
  type: 'lines,words',
  linesClass: 'lines-js',
  wordsClass: 'word-js',
})

const words_3 = subt_3.words

gsap.from(words_3, {
  scrollTrigger: { start: 'top 50%', trigger: '.subt_3' },
  duration: 1.8, yPercent: 100, ease: 'expo.out', stagger: {each: '0.085', from: 'random'}
})

// const challenge_1 = new SplitText('.challenge_title', {
//   type: 'chars,words',
//   charsClass: 'char-js',
//   wordsClass: 'word-js',
// })

// const c_chars_1 = challenge_1.chars

// gsap.timeline({
//   scrollTrigger: { start: 'top 50%', trigger: '.challenge_title' },
// })
// .from(c_chars_1, {
//   duration: 0.8, xPercent: 50, yPercent: 50, ease: 'expo.out', stagger: 0.06
// })
// .from(c_chars_1, {
//   duration: 2, scale: 1.25
// }, 0.6)


const challenge_1 = new SplitText('.challenge_title', {
  type: 'chars,words',
  charsClass: 'char-js',
  wordsClass: 'word-js',
})

const c_chars_1 = challenge_1.chars

gsap.set(c_chars_1, {scale: 0.85})

gsap.timeline({
  scrollTrigger: { start: 'top 50%', trigger: '.challenge_title' },
}).from(c_chars_1, {
  duration: 1, x: 115, yPercent: 20, ease: 'power3.inOut', stagger: 0.1
})
.to(c_chars_1, {duration: .5, scale: 1.5, color: 'red', ease: 'linear', stagger: 0.1}, 0)
.to(c_chars_1, {delay: .5, duration: .5, scale: 1, color: '#5d3136', ease: 'linear', stagger: 0.1}, 0)

