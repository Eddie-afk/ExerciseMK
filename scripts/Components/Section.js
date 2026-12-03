class Section {
  constructor({ items, renderer }, containerSelector) {
    this._items = items;
    this._renderer = renderer;
    this._container = document.querySelector(containerSelector);
  }
  renderItems() {
    //ESTO SOLO CUANDO SE RECIVE UN ARREGLO
    this._items.forEach((item) => {
      this._renderer(item); //renderizar el item, COMO VAMOS A TRABAJAR CON ESA INFO
    });
  }

  addItem(element) {
    //para cuando solo queremos renderizar 1, OJO EN SI SIEMPRE ES DE 1 EN 1
    this._container.prepend(element);
  }
}

//responsibildades
//agregar al dom un monton de cartas al iniciar la aplicacion
//agregar al DOM una unica carta cada vez que creamos una usando el API
export default Section;
