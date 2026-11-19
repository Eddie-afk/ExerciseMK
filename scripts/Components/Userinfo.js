class Userinfo {
  constructor(selector) {
    this.selector = selector;
    this.element = document.querySelector(this.selector);
    this.name = this.element.querySelector(".profile_name");
    this.descripcion = this.element.querySelector(".profile_description");
  }

  setname(name, description) {
    this.name.textContent = name;
    this.descripcion.textContent = description;
  }

  getname() {
    const name = this.name.textContent;
    const description = this.description.textContent;
    return { name, description };
  }
}

export default Userinfo;

/*  <div class="top-left">
            <h2 class="profile_name">Scorpion</h2>
            <h3 class="profile_description">Espectro del infierno</h3>

            <br />

            <button class="user_info_edit">Editar usuario</button>
          </div> seria en base de este pequeño codigo 
*/
