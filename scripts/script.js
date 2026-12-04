import PopupWithForm from "./Components/PopupWithForm.js";
import PopupWithImage from "./Components/PopupWithImage.js";
import Card from "./Components/Card.js";
import Section from "./Components/Section.js";
import FormValidator from "./Components/FormValidator.js";
import Api from "../utils/Api.js";

// =========================
// ELEMENTOS DEL HTML Y ENDPOINTS
// =========================
const api = new Api(
  "https://6aec8855fc3b911e6fd54908.mockapi.io/api/v1", // Endpoint principal (tarjetas)
  "https://6b1175ed1d9340df4e96f34e.mockapi.io/api/v1", // Segundo endpoint (usuarios)
);
window.api = api;

const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".top_button button");

const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");
const userInfoAvatar = document.querySelector(".top_image");

const formUserElement = document.querySelector("#user-name-popup");
const formCardElement = document.querySelector("#form-characters");
const formEditCardElement = document.querySelector("#form-edit-character");

// =========================
// CONFIGURACIÓN DE VALIDACIÓN
// =========================
const validationConfig = {
  formSelector: ".form",
  inputSelector: ".form__input",
  submitButtonSelector: ".form_button",
  inactiveButtonClass: "form_button_disabled",
  inputErrorClass: "form__input_type_error",
  errorClass: "form__input-error_active",
};

const userFormValidator = new FormValidator(validationConfig, formUserElement);
const cardFormValidator = new FormValidator(validationConfig, formCardElement);
const editCardFormValidator = new FormValidator(
  validationConfig,
  formEditCardElement,
);

userFormValidator.enableValidation();
cardFormValidator.enableValidation();
editCardFormValidator.enableValidation();

// =========================
// PERSONAJES PREDETERMINADOS
// =========================
const data = [
  {
    id: "sub-zero",
    title: "Sub-Zero",
    link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGoaox9AzrBuOXDqSGcmFqLThUpKn52ZFtue3ta_-H0YS1_OKyuJHRpo&s=10",
    description: "Lin-Kuei",
    likes: 0,
    dislikes: 0,
    isLocal: true,
  },
  {
    id: "cyrax",
    title: "Cyrax",
    link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK8KRT7eHuj9C8shPQ_R6TB4DpSqSUD_oOZ0QGKPJicndfjmbUo9sKrE8&s=10",
    description: "Lin-Kuei",
    likes: 0,
    dislikes: 0,
    isLocal: true,
  },
  {
    id: "liu-kang",
    title: "Liu Kang",
    link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa2NOC_Aq5DRYdofU-_Ouy_1g5JQE2GQnHksXFFJcVG2aChWT9H3n0zVV9&s=10",
    description: "Shaolin",
    likes: 0,
    dislikes: 0,
    isLocal: true,
  },
];

// =========================
// LOCAL STORAGE
// =========================
const STORAGE_KEY = "mortalKombatCards";

let personajes;

try {
  const personajesGuardados = JSON.parse(localStorage.getItem(STORAGE_KEY));

  personajes = Array.isArray(personajesGuardados)
    ? personajesGuardados
    : [...data];
} catch (error) {
  personajes = [...data];
}

const saveCards = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(personajes));
};

// =========================
// CARGAR PERFIL (LOCAL STORAGE + SEGUNDO ENDPOINT)
// =========================
let currentUserId = null;

try {
  const perfilGuardado = JSON.parse(
    localStorage.getItem("mortalKombatProfile"),
  );

  if (perfilGuardado) {
    userInfoName.textContent = perfilGuardado.name;
    userInfoDescription.textContent = perfilGuardado.description;
    if (perfilGuardado.avatar) {
      userInfoAvatar.src = perfilGuardado.avatar;
      userInfoAvatar.alt = perfilGuardado.name;
    }
    if (perfilGuardado.id) {
      currentUserId = perfilGuardado.id;
    }
  }
} catch (error) {
  console.log("No se pudo cargar el perfil guardado localmente");
}

api
  .getUserInfo()
  .then((users) => {
    if (Array.isArray(users) && users.length > 0) {
      const userFromApi = users[0];
      currentUserId = userFromApi.id;
      userInfoName.textContent = userFromApi.name;
      userInfoDescription.textContent = userFromApi.description;

      if (userFromApi.avatar) {
        userInfoAvatar.src = userFromApi.avatar;
        userInfoAvatar.alt = userFromApi.name;
      }

      localStorage.setItem(
        "mortalKombatProfile",
        JSON.stringify({
          id: userFromApi.id,
          name: userFromApi.name,
          description: userFromApi.description,
          avatar: userFromApi.avatar || userInfoAvatar.src,
        }),
      );
    }
  })
  .catch((err) => console.error("Error al cargar usuario desde API:", err));

// =========================
// ESTADO DE TARJETA EN EDICIÓN
// =========================
let cardBeingEdited = null;

// =========================
// POPUP EDITAR TARJETA
// =========================
const popupEditCard = new PopupWithForm("#popup_edit_card", (formData) => {
  if (!cardBeingEdited) return;

  const { cardData, cardInstance } = cardBeingEdited;

  const updatedFields = {
    title: formData.name,
    link: formData.link,
    description: formData.description,
  };

  if (cardData.isLocal) {
    cardInstance.updateData(updatedFields);
    saveCards();
    cardBeingEdited = null;
  } else {
    api
      .updateCard(cardData.id, {
        ...updatedFields,
        likes: cardData.likes || 0,
        dislikes: cardData.dislikes || 0,
      })
      .then((updatedFromApi) => {
        cardInstance.updateData(updatedFromApi);
        cardBeingEdited = null;
      })
      .catch((err) => console.error("Error al editar tarjeta:", err));
  }
});

// =========================
// POPUP VER IMAGEN Y DETALLES
// =========================
const popupImage = new PopupWithImage(
  "#popup-image",
  (cardData, cardInstance) => {
    cardBeingEdited = { cardData, cardInstance };

    popupEditCard.setInputValues({
      name: cardData.title,
      link: cardData.link,
      description: cardData.description,
    });

    editCardFormValidator.resetValidation();
    popupEditCard.open("Editar tarjeta");
  },
);

// =========================
// CREAR NODO DE TARJETA
// =========================
const createCardElement = (item) => {
  const card = new Card(item, "#card_template", {
    handleLikeClick: (cardData) => {
      if (cardData.isLocal) {
        saveCards();
      } else {
        api
          .updateLikes(cardData.id, cardData.likes || 0, cardData.dislikes || 0)
          .catch((err) => console.error("Error al actualizar like:", err));
      }
    },
    handleDislikeClick: (cardData) => {
      if (cardData.isLocal) {
        saveCards();
      } else {
        api
          .updateLikes(cardData.id, cardData.likes || 0, cardData.dislikes || 0)
          .catch((err) => console.error("Error al actualizar dislike:", err));
      }
    },
    handleDeleteClick: (cardData, cardElement) => {
      if (cardData.isLocal) {
        personajes = personajes.filter((el) => el.id !== cardData.id);
        saveCards();
        cardElement.remove();
      } else {
        api
          .deleteCard(cardData.id)
          .then(() => {
            cardElement.remove();
          })
          .catch((err) => console.error("Error al eliminar tarjeta:", err));
      }
    },
    handleCardClick: (cardData, cardInstance) => {
      popupImage.open(cardData, cardInstance);
    },
  });

  return card.generateCard();
};

// =========================
// MOSTRAR TARJETAS CON SECTION (LOCAL + ENDPOINT PRINCIPAL)
// =========================
const cardSection = new Section(
  {
    items: personajes,
    renderer: (item) => {
      const cardElement = createCardElement(item);
      cardSection.addItem(cardElement);
    },
  },
  ".card_container",
);

cardSection.renderItems();

api
  .getCards()
  .then((cardsFromApi) => {
    const apiSection = new Section(
      {
        items: cardsFromApi,
        renderer: (item) => {
          const cardElement = createCardElement(item);
          apiSection.addItem(cardElement);
        },
      },
      ".card_container",
    );

    apiSection.renderItems();
  })
  .catch((err) => console.error("Error al cargar tarjetas de la API:", err));

// =========================
// CREAR POPUP EDITAR USUARIO (GUARDAR EN SEGUNDO ENDPOINT + LOCAL)
// =========================
const popupUser = new PopupWithForm("#popup_user", (formData) => {
  const perfil = {
    name: formData.name,
    description: formData.description,
    avatar: formData.avatar,
  };

  userInfoName.textContent = perfil.name;
  userInfoDescription.textContent = perfil.description;
  userInfoAvatar.src = perfil.avatar;
  userInfoAvatar.alt = perfil.name;

  const request = currentUserId
    ? api.updateUserInfo(currentUserId, perfil)
    : api.createUserInfo(perfil);

  request
    .then((userSaved) => {
      currentUserId = userSaved.id;
      localStorage.setItem(
        "mortalKombatProfile",
        JSON.stringify({
          id: userSaved.id,
          name: userSaved.name,
          description: userSaved.description,
          avatar: userSaved.avatar,
        }),
      );
      console.log("Usuario guardado en MockAPI:", userSaved);
    })
    .catch((err) => {
      console.error("Error al guardar usuario en API, guardado local:", err);
      localStorage.setItem("mortalKombatProfile", JSON.stringify(perfil));
    });
});

// =========================
// CREAR POPUP AGREGAR TARJETA
// =========================
const popupNewCard = new PopupWithForm("#popup_card", (data) => {
  const nuevoPersonaje = {
    title: data.name,
    link: data.link,
    description: data.description,
    likes: 0,
    dislikes: 0,
  };

  api
    .addCard(nuevoPersonaje)
    .then((cardCreada) => {
      const cardElement = createCardElement(cardCreada);
      cardSection.addItem(cardElement);
    })
    .catch((err) => {
      console.error("No se pudo guardar en API, guardando localmente:", err);
      const personajeLocal = {
        ...nuevoPersonaje,
        id: Date.now().toString(),
        isLocal: true,
      };
      personajes.push(personajeLocal);
      saveCards();
      const cardElement = createCardElement(personajeLocal);
      cardSection.addItem(cardElement);
    });
});

// =========================
// CONFIGURAR EVENTOS
// =========================
popupUser.setEventListeners();
popupNewCard.setEventListeners();
popupEditCard.setEventListeners();
popupImage.setEventListeners();

// =========================
// ABRIR POPUP EDITAR USUARIO
// =========================
userInfoEdit.addEventListener("click", () => {
  const currentAvatar = userInfoAvatar.src.startsWith("http")
    ? userInfoAvatar.src
    : "";

  popupUser.setInputValues({
    name: userInfoName.textContent,
    description: userInfoDescription.textContent,
    avatar: currentAvatar,
  });
  userFormValidator.resetValidation();
  popupUser.open("Editar usuario");
});

// =========================
// ABRIR POPUP AGREGAR TARJETA
// =========================
cardInfoEdit.addEventListener("click", () => {
  formCardElement.reset();
  cardFormValidator.resetValidation();
  popupNewCard.open("Agregar tarjeta");
});
