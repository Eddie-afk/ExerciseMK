class Card {
  constructor(data, selector, { handleLikeClick, handleDeleteClick } = {}) {
    this._element = document.querySelector(selector);
    this._data = data;
    this._handleLikeClick = handleLikeClick;
    this._handleDeleteClick = handleDeleteClick;
  }

  _setEventListeners() {
    if (this._cardButton) {
      this._cardButton.addEventListener("click", () => {
        this._data.likes = (this._data.likes || 0) + 1;
        this._cardButton.textContent = `♥ ${this._data.likes}`;

        if (this._handleLikeClick) {
          this._handleLikeClick(this._data);
        }
      });
    }

    if (this._cardDelete) {
      this._cardDelete.addEventListener("click", () => {
        if (this._handleDeleteClick) {
          this._handleDeleteClick(this._data, this._card);
        } else {
          this._card.remove();
        }
      });
    }
  }

  generateCard() {
    this._card = this._element.content.querySelector(".card").cloneNode(true);

    this._title = this._card.querySelector(".card_title");
    this._cardImage = this._card.querySelector(".card_image");
    this._cardDescription = this._card.querySelector(".card_description");
    this._cardButton = this._card.querySelector(".card__button");
    this._cardDelete = this._card.querySelector(".card__delete");

    this._title.textContent = this._data.title;
    this._cardImage.src = this._data.link;
    this._cardImage.alt = this._data.title;
    this._cardDescription.textContent = this._data.description || "";

    if (this._cardButton) {
      this._cardButton.textContent = `♥ ${this._data.likes || 0}`;
    }

    this._setEventListeners();

    return this._card;
  }

  render() {
    const container = document.querySelector(".card_container");
    const card = this.generateCard();
    container.prepend(card);
  }
}

export default Card;
