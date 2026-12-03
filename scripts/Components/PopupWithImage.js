import Popup from "./Popup.js";

class PopupWithImage extends Popup {
  constructor(selector, handleEditClick) {
    super(selector);

    if (!this.element) return;

    this._handleEditClick = handleEditClick;
    this._image = this.element.querySelector(".popup__image");
    this._caption = this.element.querySelector(".popup__title");
    this._description = this.element.querySelector(".popup__description");
    this._editButton = this.element.querySelector(".popup__edit-btn");
  }

  open(cardData, cardElement) {
    if (!this.element) return;

    this._currentCardData = cardData;
    this._currentCardElement = cardElement;

    if (this._image) {
      this._image.src = cardData.link;
      this._image.alt = cardData.title;
    }

    if (this._caption) {
      this._caption.textContent = cardData.title;
    }

    if (this._description) {
      this._description.textContent = cardData.description || "Sin descripción";
    }

    this.element.classList.add("popup_open");
  }

  setEventListeners() {
    super.setEventListeners();

    if (this._editButton && this._handleEditClick) {
      this._editButton.addEventListener("click", () => {
        this.close();
        this._handleEditClick(this._currentCardData, this._currentCardElement);
      });
    }
  }
}

export default PopupWithImage;
