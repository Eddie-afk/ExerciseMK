class Card {
  constructor(
    data,
    selector,
    {
      handleLikeClick,
      handleDislikeClick,
      handleDeleteClick,
      handleCardClick,
    } = {},
  ) {
    this._element = document.querySelector(selector);
    this._data = data;
    this._handleLikeClick = handleLikeClick;
    this._handleDislikeClick = handleDislikeClick;
    this._handleDeleteClick = handleDeleteClick;
    this._handleCardClick = handleCardClick;
  }

  updateData(newData) {
    this._data.title = newData.title;
    this._data.link = newData.link;
    this._data.description = newData.description;

    this._title.textContent = this._data.title;
    this._cardImage.src = this._data.link;
    this._cardImage.alt = this._data.title;
    this._cardDescription.textContent = this._data.description || "";
  }

  _setEventListeners() {
    if (this._cardButton) {
      this._cardButton.addEventListener("click", (evt) => {
        evt.stopPropagation();
        this._data.likes = (this._data.likes || 0) + 1;
        this._cardButton.textContent = `♥ ${this._data.likes}`;

        if (this._handleLikeClick) {
          this._handleLikeClick(this._data);
        }
      });
    }

    if (this._cardDislike) {
      this._cardDislike.addEventListener("click", (evt) => {
        evt.stopPropagation();
        this._data.dislikes = (this._data.dislikes || 0) + 1;
        this._cardDislike.textContent = `👎 ${this._data.dislikes}`;

        if (this._handleDislikeClick) {
          this._handleDislikeClick(this._data);
        }
      });
    }

    if (this._cardDelete) {
      this._cardDelete.addEventListener("click", (evt) => {
        evt.stopPropagation();
        if (this._handleDeleteClick) {
          this._handleDeleteClick(this._data, this._card);
        } else {
          this._card.remove();
        }
      });
    }

    if (this._card && this._handleCardClick) {
      this._card.addEventListener("click", () => {
        this._handleCardClick(this._data, this);
      });
    }
  }

  generateCard() {
    this._card = this._element.content.querySelector(".card").cloneNode(true);

    this._title = this._card.querySelector(".card_title");
    this._cardImage = this._card.querySelector(".card_image");
    this._cardDescription = this._card.querySelector(".card_description");
    this._cardButton = this._card.querySelector(".card__button");
    this._cardDislike = this._card.querySelector(".card__dislike");
    this._cardDelete = this._card.querySelector(".card__delete");

    this._title.textContent = this._data.title;
    this._cardImage.src = this._data.link;
    this._cardImage.alt = this._data.title;
    this._cardDescription.textContent = this._data.description || "";

    if (this._cardButton) {
      this._cardButton.textContent = `♥ ${this._data.likes || 0}`;
    }

    if (this._cardDislike) {
      this._cardDislike.textContent = `👎 ${this._data.dislikes || 0}`;
    }

    this._setEventListeners();

    return this._card;
  }
}

export default Card;
