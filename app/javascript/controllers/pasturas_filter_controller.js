import { Controller } from "stimulus";

export default class extends Controller {
  static targets = ["item", "panel"];

  connect() {
    const activeGroup = this._activeGroup();
    const activeGrade = this._activeGrade();

    this._showGroup(activeGroup);
    this._filterByGrade(activeGrade);

    if (window.innerWidth <= 768) {
      this.itemTargets.forEach((i) => i.classList.remove("active"));
      this.panelTargets.forEach((p) => p.classList.remove("active"));
    } else {
      const firstVisible = this.itemTargets.find((i) => i.style.display !== "none");
      if (firstVisible) this._activateDesktop(firstVisible);
    }
  }

  filterGroup(event) {
    const group = event.currentTarget.dataset.group;

    // Toggle pill tabs
    this.element.querySelectorAll(".past-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.group === group);
    });

    // Show correct category row
    this._showGroup(group);

    // Activate first cat tab of the new group and filter
    const activeRow = this.element.querySelector(`.past-cat-row--${group}`);
    const firstCat = activeRow ? activeRow.querySelector(".past-cat-tab") : null;
    if (firstCat) {
      activeRow.querySelectorAll(".past-cat-tab").forEach((t) => t.classList.remove("active"));
      firstCat.classList.add("active");
      this._filterByGrade(firstCat.dataset.grade);
    }
  }

  filter(event) {
    const grade = event.currentTarget.dataset.grade;

    // Toggle active within the visible category row
    const parentRow = event.currentTarget.closest(".past-cat-row");
    if (parentRow) {
      parentRow.querySelectorAll(".past-cat-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.grade === grade);
      });
    }

    this._filterByGrade(grade);
  }

  select(event) {
    if (window.innerWidth <= 768) {
      this._activateMobile(event.currentTarget);
    } else {
      this._activateDesktop(event.currentTarget);
    }
  }

  // ── private ──────────────────────────────────────────────────────

  _activeGroup() {
    const tab = this.element.querySelector(".past-tab.active");
    return tab ? tab.dataset.group : "gramineas";
  }

  _activeGrade() {
    const group = this._activeGroup();
    const row = this.element.querySelector(`.past-cat-row--${group}`);
    const tab = row ? row.querySelector(".past-cat-tab.active") : null;
    return tab ? tab.dataset.grade : null;
  }

  _showGroup(group) {
    this.element.querySelectorAll(".past-cat-row").forEach((row) => {
      row.classList.toggle("active", row.classList.contains(`past-cat-row--${group}`));
    });
  }

  _filterByGrade(grade) {
    this.itemTargets.forEach((item) => {
      const show = !grade || item.dataset.grade === grade;
      item.style.display = show ? "" : "none";
    });

    const firstVisible = this.itemTargets.find((i) => i.style.display !== "none");
    if (firstVisible && window.innerWidth > 768) this._activateDesktop(firstVisible);
  }

  _activateDesktop(item) {
    const variety = item.dataset.variety;
    this.itemTargets.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
    this.panelTargets.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.variety === variety);
    });
  }

  _activateMobile(item) {
    const variety = item.dataset.variety;
    const isAlreadyActive = item.classList.contains("active");

    this.itemTargets.forEach((i) => i.classList.remove("active"));
    this.panelTargets.forEach((p) => p.classList.remove("active"));

    if (isAlreadyActive) return;

    item.classList.add("active");

    const panel = this.panelTargets.find((p) => p.dataset.variety === variety);
    if (panel) {
      item.insertAdjacentElement("afterend", panel);
      panel.classList.add("active");
    }
  }
}
