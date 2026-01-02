let tl = gsap.timeline()

tl.to("h1", {
  opacity: 1,
  duration: 1,
  y: -20,
  ease: "power3.out"
}).to("p", {
  opacity: 1,
  duration: 1,
  y: -20,
  ease: "power3.out"
}).to("button", {
  opacity: 1,
  duration: 1,
  y: -20,
  ease: "power3.out"
})