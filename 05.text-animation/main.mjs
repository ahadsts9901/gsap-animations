const texts = ["HTML", "CSS", "Javascript", "Python", "Typescript"]

let element = document.querySelector(".my-text")
let index = 0

function animateText() {
  element.innerText = texts[index]

  // entry
  gsap.fromTo(
    element,
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: "elastic.out(1, 0.5)" }
  )

  // exit
  gsap.to(
    element,
    {
      y: -50, opacity: 0, delay: 2, duration: 0.8, ease: "power2.in",
      onComplete: () => {
        index = (index + 1) % texts.length
        animateText()
      }
    },
  )

}

animateText()