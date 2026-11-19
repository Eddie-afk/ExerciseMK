import Popup from "./Popup.js";

class PopupWithForm extends Popup {
  constructor(selector, handleSubmit) {
    super(selector);

    if (!this.element) return;

    this._handleSubmit = handleSubmit;
    this._form = this.element.querySelector(".form");
    this._inputs = this.element.querySelectorAll(".form__input");
  }

  getInputValues() {
    const values = {};

    this._inputs.forEach((input) => {
      values[input.name] = input.value;
    });

    return values;
  }

  setInputValues(data) {
    this._inputs.forEach((input) => {
      input.value = data[input.name] || "";
    });
  }

  showTheArray() {
    const values = this.getInputValues();

    console.log(this._inputs);
    console.log(values);
  }

  setEventListeners() {
    if (!this.element) return;

    super.setEventListeners();

    if (!this._form) return;

    this._form.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const inputValues = this.getInputValues();

      this._handleSubmit(inputValues);

      this._form.reset();
      this.close();
    });
  }
}

export default PopupWithForm;
