class BaseModal {
  constructor(element) {
    this.element = element;        // семантик-элемент (jQuery)
    this.domElement = element[0];  // обычный DOM-элемент
  }

  open() {
    this.element.modal('show');
  }

  close() {
    this.element.modal('hide');
  }
}