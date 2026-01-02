let tl = gsap.timeline({ paused: true })

tl.to(".box", {
  duration: 1,
  y: -100,
  ease: "power3.out",
}).to(".box", {
  duration: 1,
  x: -100,
  ease: "power3.out",
}).to(".box", {
  duration: 1,
  y: 0,
  ease: "power3.out",
}).to(".box", {
  duration: 1,
  x: 100,
  ease: "power3.out",
})