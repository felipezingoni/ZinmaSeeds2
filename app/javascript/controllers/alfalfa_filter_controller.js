import { Controller } from "stimulus";

export default class extends Controller {
  static targets = ["item", "panel"];

  filter(event) {
    const grade = event.currentTarget.dataset.grade;

    // Update active tab
    this.element.querySelectorAll(".alf-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.grade === grade);
    });

    // Show/hide list items
    this.itemTargets.forEach((item) => {
      const show = grade === "all" || item.dataset.grade === grade;
      item.style.display = show ? "" : "none";
    });

    // Auto-select first visible item
    const firstVisible = this.itemTargets.find((item) => item.style.display !== "none");
    if (firstVisible) this._activate(firstVisible);
  }

  select(event) {
    this._activate(event.currentTarget);
  }

  _activate(item) {
    const variety = item.dataset.variety;

    // Update active list item
    this.itemTargets.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");

    // Show corresponding panel
    this.panelTargets.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.variety === variety);
    });
  }
}
