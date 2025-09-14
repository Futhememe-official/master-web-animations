import { gsap } from "gsap";

import {ScrollSmoother} from 'gsap/ScrollSmoother'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollSmoother, ScrollTrigger)

const smoother = ScrollSmoother.create({
  smooth: 3,
  effects: true
})

smoother.effects(".parallax-img img", { speed: '0.75' })