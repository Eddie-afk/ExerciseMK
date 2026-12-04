class FormValidator {
  constructor(settings, formElement) {
    this._settings = settings;
    this._formElement = formElement;
    this._inputList = Array.from(
      this._formElement.querySelectorAll(this._settings.inputSelector),
    );
    this._buttonElement = this._formElement.querySelector(
      this._settings.submitButtonSelector,
    );
    this._imageValidityCache = new Map();
  }

  _showInputError(inputElement, errorMessage) {
    const errorElement = this._formElement.querySelector(
      `.${inputElement.id}-error`,
    );
    inputElement.classList.add(this._settings.inputErrorClass);
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.add(this._settings.errorClass);
    }
  }

  _hideInputError(inputElement) {
    const errorElement = this._formElement.querySelector(
      `.${inputElement.id}-error`,
    );
    inputElement.classList.remove(this._settings.inputErrorClass);
    if (errorElement) {
      errorElement.classList.remove(this._settings.errorClass);
      errorElement.textContent = "";
    }
  }

  _hasImageExtension(url) {
    return /\.(jpg|jpeg|png|webp|gif|avif|svg)(\?.*|#.*)?$/i.test(url.trim());
  }

  _verifyImageLoad(inputElement, url) {
    const cleanUrl = url.trim();

    if (this._imageValidityCache.has(cleanUrl)) {
      const isValid = this._imageValidityCache.get(cleanUrl);
      if (!isValid) {
        this._showInputError(
          inputElement,
          "El enlace no corresponde a una imagen válida.",
        );
      } else {
        this._hideInputError(inputElement);
      }
      this._toggleButtonState();
      return;
    }

    // Bloquea el botón mientras comprueba si el enlace carga una imagen
    this._buttonElement.classList.add(this._settings.inactiveButtonClass);
    this._buttonElement.disabled = true;

    const img = new Image();

    img.onload = () => {
      this._imageValidityCache.set(cleanUrl, true);
      if (inputElement.value.trim() === cleanUrl) {
        this._hideInputError(inputElement);
        this._toggleButtonState();
      }
    };

    img.onerror = () => {
      this._imageValidityCache.set(cleanUrl, false);
      if (inputElement.value.trim() === cleanUrl) {
        this._showInputError(
          inputElement,
          "El enlace no corresponde a una imagen válida.",
        );
        this._toggleButtonState();
      }
    };

    img.src = cleanUrl;
  }

  _checkInputValidity(inputElement) {
    if (!inputElement.validity.valid) {
      this._showInputError(inputElement, inputElement.validationMessage);
      return;
    }

    if (inputElement.type === "url") {
      const url = inputElement.value.trim();

      if (this._hasImageExtension(url)) {
        this._imageValidityCache.set(url, true);
        this._hideInputError(inputElement);
        return;
      }

      this._verifyImageLoad(inputElement, url);
      return;
    }

    this._hideInputError(inputElement);
  }

  _hasInvalidInput() {
    return this._inputList.some((inputElement) => {
      if (!inputElement.validity.valid) return true;

      if (inputElement.type === "url") {
        const url = inputElement.value.trim();
        if (this._hasImageExtension(url)) return false;
        return this._imageValidityCache.get(url) !== true;
      }

      return false;
    });
  }

  _toggleButtonState() {
    if (this._hasInvalidInput()) {
      this._buttonElement.classList.add(this._settings.inactiveButtonClass);
      this._buttonElement.disabled = true;
    } else {
      this._buttonElement.classList.remove(this._settings.inactiveButtonClass);
      this._buttonElement.disabled = false;
    }
  }

  _setEventListeners() {
    this._toggleButtonState();

    this._inputList.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        this._checkInputValidity(inputElement);
        this._toggleButtonState();
      });
    });
  }

  resetValidation() {
    this._inputList.forEach((inputElement) => {
      this._hideInputError(inputElement);
      if (inputElement.type === "url" && inputElement.value.trim() !== "") {
        this._checkInputValidity(inputElement);
      }
    });
    this._toggleButtonState();
  }

  enableValidation() {
    this._setEventListeners();
  }
}

export default FormValidator;
