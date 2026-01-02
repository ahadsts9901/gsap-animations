// gsap.to(".hello", {
//     duration: 2,
//     opacity: 1,
//     y: -30,
//     ease: "power3.out",
// })

// gsap.from(".hello", {
//     duration: 2,
//     opacity: 1,
//     y: -30,
//     ease: "power3.out",
//     delay: 2,
// })

gsap.fromTo(".hello",
  {
    opacity: 0,
    y: -120
  },
  {
    opacity: 1,
    y: 0,
    duration: 2,
    ease: "power3.out",
  }
);
