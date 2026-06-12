import gsap from "gsap";
import "./style.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/*
==================================
CONFIGURATION
==================================
*/
const radius = 520; 
const totalRotation = 360; 
const cards = gsap.utils.toArray(".card");

// We use an object to smoothly animate the rotation via GSAP
let rotationTarget = { value: 0 };
let isHovered = false;

/*
==================================
POSITION CARDS (The Math)
==================================
*/
function updateCards(rotation) {
  const total = cards.length;

  cards.forEach((card, index) => {
    // 1. Calculate the specific angle for this card in radians
    const baseAngle = (360 / total) * index;
    const angleInRadians = ((baseAngle + rotation) * Math.PI) / 180;

    // 2. Trigonometry to get X and Y coordinates from the center
    const x = Math.cos(angleInRadians) * radius;
    const y = Math.sin(angleInRadians) * radius;

    // 3. Apply styles quickly using gsap.set
    gsap.set(card, {
      x,
      y,
      // The +90 keeps the cards tangent to the circle (facing outwards)
      // rotation: baseAngle + rotation + 90,
      xPercent: -50,
      yPercent: -50,
    });
  });
}

// Set initial positions
updateCards(0);

/*
==================================
HOVER PAUSE (Fixed)
==================================
*/
cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    isHovered = true;
    // Visually emphasize the hovered card if you want
    gsap.to(card, { scale: 1.1, duration: 0.3 });
  });

  card.addEventListener("mouseleave", () => {
    isHovered = false;
    gsap.to(card, { scale: 1, duration: 0.3 });
    
    // Smoothly catch up to the current scroll position's rotation
    gsap.to(rotationTarget, {
      value: scrollTriggerInstance.progress * totalRotation,
      duration: 0.5,
      onUpdate: () => updateCards(rotationTarget.value)
    });
  });
});

/*
==================================
SCROLLTRIGGER
==================================
*/
const scrollTriggerInstance = ScrollTrigger.create({
  trigger: ".circular-section",
  start: "top top",
  end: "+=3000",
  pin: true,
  scrub: 1,
  onUpdate: (self) => {
    // If hovering, do NOT update the wheel rotation based on scroll
    if (isHovered) return; 

    // Otherwise, smoothly animate the rotation target value
    gsap.to(rotationTarget, {
      value: self.progress * totalRotation,
      overwrite: "auto",
      duration: 0.1, // Adds a slight easing to the wheel movement
      onUpdate: () => updateCards(rotationTarget.value),
    });
  },
});