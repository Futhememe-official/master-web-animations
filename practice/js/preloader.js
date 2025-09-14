import { gsap } from "gsap";

// document.addEventListener('DOMContentLoaded', () => {

//   const $counter_loader = document.querySelector('.counter-preloader')
//   const $imgs = document.querySelectorAll('.content__each img')
//   const length_imgs = $imgs.length
//   let to_load = 0

//   const tl_loaded = gsap.timeline({paused: true})
//     .to($counter_loader, { duration: .6, autoAlpha: 0, ease: 'power2.inOut' })
//     .from('.content', { duration: 3.6, yPercent: 100, ease: 'power3.inOut' })
//     .from('.content__each, .content__texts', { duration: 1.8, opacity: 0, y: 200, ease: 'power3.out', stagger: 0.06 }, '<32%')

//   function itemLoaded() {
//     to_load++
//     const percentage_loaded = ((to_load / length_imgs) * 100).toFixed(0)
//     $counter_loader.textContent = `${percentage_loaded}%`

//     if(to_load == length_imgs) {
//       tl_loaded.play(0)
//     }
//   }

//   function preloadImage(image) {
//     return new Promise((resolve) => {
//       image.onload = resolve
//     })
//   }
//   $imgs.forEach(img => {
//     img.src = `${img.dataset.src}`
//     preloadImage(img).then(() => {
//       itemLoaded()
//     })
//   })

//   document.querySelector('.master_preloader').remove()
// })


document.addEventListener('DOMContentLoaded', () => {

  const $counter_loader = document.querySelector('.counter-preloader')
  const $imgs = document.querySelectorAll('.content__each img')
  const length_imgs = $imgs.length
  let to_load = 0

  const tl_loaded = gsap.timeline({paused: true})
    .to($counter_loader, { duration: .6, autoAlpha: 0, ease: 'power2.inOut' })
    .from('.content', { 
      duration: 3.6, 
      background: '#5d3136', 
      clipPath: 'inset(calc(50% - 4vw) round 3rem)',
      ease: 'expo.inOut' }, "<30%"
    )
    .from('.bg', {duration: 3.6, clipPath: 'inset(50% round 1rem)', ease: 'expo.inOut'}, "<")
    .from('.content__each', {
      duration: 2.5,
      scale: 0,
      ease: 'power.out',
      stagger: {
        each: 0.15,
        from: 'center',
        grid: [4, 8]
      }
    }, "<38%")
    .from('.texts > *', {
      duration: 2,
      opacity: 0,
      y: 150,
      ease: 'power3.out',
      stagger: 0.15
    }, '<25%')

  function itemLoaded() {
    to_load++
    const percentage_loaded = ((to_load / length_imgs) * 100).toFixed(0)
    $counter_loader.textContent = `${percentage_loaded}%`

    if(to_load == length_imgs) {
      tl_loaded.play(0)
    }
  }

  function preloadImage(image) {
    return new Promise((resolve) => {
      image.onload = resolve
    })
  }
  $imgs.forEach(img => {
    img.src = `${img.dataset.src}`
    preloadImage(img).then(() => {
      itemLoaded()
    })
  })

  document.querySelector('.master_preloader').remove()
})