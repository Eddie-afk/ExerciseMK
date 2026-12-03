class Popup {
  constructor(selector) {
    this.selector = selector;
    this.element = document.querySelector(this.selector);

    if (!this.element) {
      console.error(`No se encontró el popup: ${selector}`);
      return;
    }

    this.popupContent = this.element.querySelector(".popup_content");
    this.popupTittle = this.element.querySelector(".popup_tittle");

    this.popupClose = this.element.querySelector(
      ".popup_close_card, .popup_close_user, .popup_close_image, .popup_close_edit_card",
    );
  }

  open(title) {
    if (!this.element) return;

    if (this.popupTittle && title) {
      this.popupTittle.textContent = title;
    }
    this.element.classList.add("popup_open");
  }

  close() {
    if (!this.element) return;

    this.element.classList.remove("popup_open");
  }

  setEventListeners() {
    if (!this.element) return;

    if (this.popupClose) {
      this.popupClose.addEventListener("click", () => {
        this.close();
      });
    }

    this.element.addEventListener("mousedown", (evt) => {
      if (evt.target === this.element) {
        this.close();
      }
    });
  }
}

export default Popup;
