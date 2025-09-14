gsap.registerPlugin(ScrollTrigger)

const images = document.querySelectorAll('.img')

images.forEach((image) => {
  gsap.fromTo(
    image,
    { y: -window.innerHeight / 4 },
    {
      y: window.innerHeight / 4,
      ease: 'none',
      scrollTrigger: {
        trigger: image,
        scrub: true,
      },
    }
  )
})
