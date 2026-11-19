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
      ".popup_close_card, .popup_close_user",
    );
  }

  open(title) {
    if (!this.element) return;

    this.popupTittle.textContent = title;
    this.element.classList.add("popup_open");

    console.log("Se abrió el popup");
  }

  close() {
    if (!this.element) return;

    this.element.classList.remove("popup_open");

    console.log("Se cerró el popup");
  }

  setEventListeners() {
    if (!this.element || !this.popupClose) return;

    this.popupClose.addEventListener("click", () => {
      this.close();
    });
  }
}

export default Popup;
