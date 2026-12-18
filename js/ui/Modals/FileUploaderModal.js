class FileUploaderModal extends BaseModal {
  constructor(element) {
    super(element);
    this.contentBlock = this.domElement.querySelector('.content');
    this.registerEvents();
  }

  registerEvents() {
    const closeIcon = this.domElement.querySelector('.header .x.icon');
    const closeButton = this.domElement.querySelector('.actions .close');
    const sendAllButton = this.domElement.querySelector('.actions .send-all');

    closeIcon.addEventListener('click', () => this.close());
    closeButton.addEventListener('click', () => this.close());
    sendAllButton.addEventListener('click', () => this.sendAllImages());

    // один обработчик на весь блок содержимого
    this.contentBlock.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (button) {
        this.sendImage(button.closest('.image-preview-container'));
        return;
      }
      const inputBlock = event.target.closest('.input');
      if (inputBlock) {
        inputBlock.classList.remove('error');
      }
    });
  }

  /** Показывает выбранные изображения в обратном порядке */
  showImages(images) {
    this.contentBlock.innerHTML = [...images]
      .reverse()
      .map((src) => this.getImageHTML(src))
      .join('');
  }

  getImageHTML(item) {
    return `
      <div class="image-preview-container">
        <img src='${item}' />
        <div class="ui action input">
          <input type="text" placeholder="Путь к файлу">
          <button class="ui button"><i class="upload icon"></i></button>
        </div>
      </div>`;
  }

  /** Отправляет все изображения */
  sendAllImages() {
    this.contentBlock
      .querySelectorAll('.image-preview-container')
      .forEach((container) => this.sendImage(container));
  }

  /** Отправляет одно изображение на Яндекс.Диск */
  sendImage(imageContainer) {
    const inputBlock = imageContainer.querySelector('.input');
    const path = inputBlock.querySelector('input').value.trim();

    // пустой путь: подсвечиваем ошибку и выходим
    if (!path) {
      inputBlock.classList.add('error');
      return;
    }

    inputBlock.classList.add('disabled');
    const url = imageContainer.querySelector('img').src;

    Yandex.uploadFile(path, url, (err, response) => {
      if (err || (response && response.error)) {
        alert((response && response.message) || 'Не удалось загрузить файл');
        inputBlock.classList.remove('disabled');
        return;
      }

      imageContainer.remove();
      // если изображений не осталось, закрываем окно
      if (!this.contentBlock.querySelector('.image-preview-container')) {
        this.close();
      }
    });
  }
}