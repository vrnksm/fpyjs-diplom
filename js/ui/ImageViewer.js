/**
 * Класс ImageViewer
 * Используется для взаимодействием блоком изображений
 * */
class ImageViewer {
  constructor(element) {
    this.element = element;
    // блок предпросмотра (большая картинка справа)
    this.previewBlock = element.querySelector('.six.wide img');
    // блок, в котором отрисовываются все изображения (первая пустая строка слева)
    this.imagesBlock = element.querySelector('.images-list .row');
    this.registerEvents();
  }

  /** Все отрисованные изображения */
  get images() {
    return [...this.imagesBlock.querySelectorAll('img')];
  }

  registerEvents() {
    const selectAllButton = this.element.querySelector('.select-all');
    const sendButton = this.element.querySelector('.send');
    const showUploadedButton = this.element.querySelector('.show-uploaded-files');

    // Двойной клик по изображению: показать в предпросмотре
    this.imagesBlock.addEventListener('dblclick', (event) => {
      if (event.target.tagName !== 'IMG') return;
      this.previewBlock.src = event.target.src;
    });

    // Одиночный клик по изображению: выделить / снять выделение
    this.imagesBlock.addEventListener('click', (event) => {
      if (event.target.tagName !== 'IMG') return;
      event.target.classList.toggle('selected');
      this.checkButtonText();
    });

    // «Выбрать всё» / «Снять выделение»
    selectAllButton.addEventListener('click', () => {
      const images = this.images;
      const hasSelected = images.some((img) => img.classList.contains('selected'));
      // если есть хоть одно выделенное: снимаем у всех, иначе выделяем все
      images.forEach((img) => img.classList.toggle('selected', !hasSelected));
      this.checkButtonText();
    });

    // «Посмотреть загруженные файлы»
    showUploadedButton.addEventListener('click', () => {
      const modal = App.getModal('filePreviewer');
      modal.contentBlock.innerHTML = '<i class="asterisk loading icon massive"></i>';
      modal.open();

      Yandex.getUploadedFiles((err, response) => {
        if (err || !response || response.error) {
          alert((response && response.message) || 'Не удалось получить список файлов');
          modal.close();
          return;
        }
        modal.showImages(response.items);
      });
    });

    // «Отправить на диск»
    sendButton.addEventListener('click', () => {
      const modal = App.getModal('fileUploader');
      const selected = this.images
        .filter((img) => img.classList.contains('selected'))
        .map((img) => img.src);

      modal.open();
      modal.showImages(selected);
    });
  }

  /** Очищает отрисованные изображения */
  clear() {
    this.imagesBlock.innerHTML = '';
    this.checkButtonText();
  }

  /** Отрисовывает изображения */
  drawImages(images) {
    const selectAllButton = this.element.querySelector('.select-all');
    selectAllButton.classList.toggle('disabled', images.length === 0);

    const html = images
      .map((src) => `<div class='four wide column ui medium image-wrapper'><img src='${src}' /></div>`)
      .join('');
    this.imagesBlock.insertAdjacentHTML('beforeend', html);

    this.checkButtonText();
  }

  /** Контролирует кнопки «Выбрать всё» и «Отправить на диск» */
  checkButtonText() {
    const images = this.images;
    const selectAllButton = this.element.querySelector('.select-all');
    const sendButton = this.element.querySelector('.send');

    const allSelected =
      images.length > 0 && images.every((img) => img.classList.contains('selected'));
    selectAllButton.textContent = allSelected ? 'Снять выделение' : 'Выбрать всё';

    const anySelected = images.some((img) => img.classList.contains('selected'));
    sendButton.classList.toggle('disabled', !anySelected);
  }
}