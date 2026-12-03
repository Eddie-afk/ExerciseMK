class Api {
  constructor(baseUrl, usersBaseUrl = baseUrl) {
    this._baseUrl = baseUrl;
    this._usersBaseUrl = usersBaseUrl;
  }

  _checkResponse(res) {
    if (!res.ok) {
      return Promise.reject(`Error: ${res.status}`);
    }
    return res.json();
  }

  // =========================
  // MÉTODOS DE USUARIO (SEGUNDO ENDPOINT)
  // =========================
  getUserInfo() {
    return fetch(`${this._usersBaseUrl}/users`).then(this._checkResponse);
  }

  createUserInfo(data) {
    return fetch(`${this._usersBaseUrl}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then(this._checkResponse);
  }

  updateUserInfo(userId, data) {
    return fetch(`${this._usersBaseUrl}/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then(this._checkResponse);
  }

  // =========================
  // MÉTODOS DE TARJETAS (ENDPOINT PRINCIPAL)
  // =========================
  getCards() {
    return fetch(`${this._baseUrl}/cards`).then(this._checkResponse);
  }

  addCard(data) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then(this._checkResponse);
  }

  updateCard(cardId, data) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then(this._checkResponse);
  }

  deleteCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
    }).then(this._checkResponse);
  }

  updateLikes(cardId, likes, dislikes) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ likes, dislikes }),
    }).then(this._checkResponse);
  }
}

export default Api;
