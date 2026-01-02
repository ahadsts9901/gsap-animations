gsap.from(".ball", {
  y: -300,
  ease: "power1.inOut",
  repeat: -1,
  yoyo: true,
})

gsap.from(".shadow", {
  scaleX: 0.5,
  ease: "power1.inOut",
  repeat: -1,
  yoyo: true,
})