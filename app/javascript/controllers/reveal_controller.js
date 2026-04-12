import { Controller } from "stimulus";
import { gsap } from "gsap";

export default class extends Controller {
  connect() {
    gsap.set(this.element, { opacity: 0, y: 40, scale: 0.96 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(this.element, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              delay: this.delayValue,
            });
            observer.unobserve(this.element);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(this.element);
  }

  get delayValue() {
    return parseFloat(this.element.dataset.revealDelay || "0");
  }
}
