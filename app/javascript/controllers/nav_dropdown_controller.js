import { Controller } from "stimulus";

const MOBILE_BREAKPOINT = 992;

export default class extends Controller {
  static targets = ["menu"];

  connect() {
    this.timer = null;
    this.boundScroll = this.hide.bind(this);
    window.addEventListener("scroll", this.boundScroll);
  }

  disconnect() {
    clearTimeout(this.timer);
    window.removeEventListener("scroll", this.boundScroll);
  }

  handleClick(event) {
    if (window.innerWidth < MOBILE_BREAKPOINT) {
      event.preventDefault();
      this.menuTarget.classList.toggle("show");
    }
  }

  show() {
    if (window.innerWidth < MOBILE_BREAKPOINT) return;
    clearTimeout(this.timer);
    this.menuTarget.classList.add("show");
  }

  scheduleHide() {
    if (window.innerWidth < MOBILE_BREAKPOINT) return;
    this.timer = setTimeout(() => {
      this.menuTarget.classList.remove("show");
    }, 5000);
  }

  hide() {
    clearTimeout(this.timer);
    this.menuTarget.classList.remove("show");
  }
}
