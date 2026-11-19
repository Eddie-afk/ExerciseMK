import PopupWithForm from "./Components/PopupWithForm.js";
import Card from "./Components/Card.js";
import Api from "../utils/Api.js";

// =========================
// ELEMENTOS DEL HTML
// =========================
const api = new Api("https://6aec8855fc3b911e6fd54908.mockapi.io/api/v1");

const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".top_button button");

const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");

// =========================
// PERSONAJES PREDETERMINADOS
// =========================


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
// CARGAR PERFIL GUARDADO
// =========================
try {
  const perfilGuardado = JSON.parse(
    localStorage.getItem("mortalKombatProfile"),
  );

  if (perfilGuardado) {
    userInfoName.textContent = perfilGuardado.name;
    userInfoDescription.textContent = perfilGuardado.description;
  }
} catch (error) {
  console.log("No se pudo cargar el perfil guardado");
}

// =========================
// FUNCIÓN PARA INSTANCIAR TARJETAS
// =========================
const renderCard = (personaje) => {
  const card = new Card(personaje, "#card_template", {
    handleLikeClick: (cardData) => {
      if (cardData.isLocal) {
        saveCards();
      } else {
        api
          .updateLikes(cardData.id, cardData.likes)
          .catch((err) => console.error("Error al actualizar like:", err));
      }
    },
    handleDeleteClick: (cardData, cardElement) => {
      if (cardData.isLocal) {
        personajes = personajes.filter((item) => item.id !== cardData.id);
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
  });

  card.render();
};

// =========================
// MOSTRAR TARJETAS (LOCAL + API)
// =========================
personajes.forEach((personaje) => {
  renderCard(personaje);
});

api
  .getCards()
  .then((cardsFromApi) => {
    cardsFromApi.forEach((personaje) => {
      renderCard(personaje);
    });
  })
  .catch((err) => console.error("Error al cargar tarjetas de la API:", err));

// =========================
// CREAR POPUP EDITAR USUARIO
// =========================
const popupUser = new PopupWithForm("#popup_user", (data) => {
  userInfoName.textContent = data.name;
  userInfoDescription.textContent = data.description;

  const perfil = {
    name: data.name,
    description: data.description,
  };

  localStorage.setItem("mortalKombatProfile", JSON.stringify(perfil));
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
  };

  api
    .addCard(nuevoPersonaje)
    .then((cardCreada) => {
      renderCard(cardCreada);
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
      renderCard(personajeLocal);
    });
});

// =========================
// CONFIGURAR EVENTOS
// =========================
popupUser.setEventListeners();
popupNewCard.setEventListeners();

// =========================
// ABRIR POPUP EDITAR USUARIO
// =========================
userInfoEdit.addEventListener("click", () => {
  popupUser.setInputValues({
    name: userInfoName.textContent,
    description: userInfoDescription.textContent,
  });

  popupUser.open("Editar usuario");
});

// =========================
// ABRIR POPUP AGREGAR TARJETA
// =========================
cardInfoEdit.addEventListener("click", () => {
  popupNewCard.open("Agregar tarjeta");
});
