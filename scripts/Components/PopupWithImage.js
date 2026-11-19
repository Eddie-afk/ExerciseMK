import Popup from "./Popup.js";

class PopupWithImage extends Popup {
  constructor(selector) {
    super(selector);

    if (!this.element) return;

    this._image = this.element.querySelector(".popup__image");
    this._caption = this.element.querySelector(".popup__title");
  }

  open(link, title) {
    if (!this.element) return;

    if (this._image) {
      this._image.src = link;
      this._image.alt = title;
    }

    if (this._caption) {
      this._caption.textContent = title;
    }

    this.element.classList.add("popup_open");
  }
}

export default PopupWithImage;
