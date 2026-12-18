class PreviewModal extends BaseModal {
  constructor(element) {
    super(element);
    this.contentBlock = this.domElement.querySelector('.content');
    this.registerEvents();
  }

  registerEvents() {
    const closeIcon = this.domElement.querySelector('.header .x.icon');
    closeIcon.addEventListener('click', () => this.close());

    this.contentBlock.addEventListener('click', (event) => {
      const deleteButton = event.target.closest('.delete');
      const downloadButton = event.target.closest('.download');

      if (deleteButton) {
        const icon = deleteButton.querySelector('i');
        icon.className = 'icon spinner loading';
        deleteButton.classList.add('disabled');

        Yandex.removeFile(deleteButton.dataset.path, (err, response) => {
          // успех: ответ null
          if (!err && response === null) {
            deleteButton.closest('.image-preview-container').remove();
          } else {
            icon.className = 'trash icon';
            deleteButton.classList.remove('disabled');
          }
        });
        return;
      }

      if (downloadButton) {
        Yandex.downloadFileByUrl(downloadButton.dataset.file);
      }
    });
  }

  /** Показывает информацию обо всех загруженных изображениях */
  showImages(data) {
    this.contentBlock.innerHTML = [...data]
      .reverse()
      .map((item) => this.getImageInfo(item))
      .join('');
  }

  /** ISO-дата → «30 декабря 2021 г. в 23:40» */
  formatDate(date) {
    const d = new Date(date);
    const day = d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const time = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    return `${day} в ${time}`;
  }

  getImageInfo(item) {
    const sizeKb = Math.round(item.size / 1024);
    return `
      <div class="image-preview-container">
        <img src='${item.file}' />
        <table class="ui celled table">
          <thead>
            <tr><th>Имя</th><th>Создано</th><th>Размер</th></tr>
          </thead>
          <tbody>
            <tr><td>${item.name}</td><td>${this.formatDate(item.created)}</td><td>${sizeKb}Кб</td></tr>
          </tbody>
        </table>
        <div class="buttons-wrapper">
          <button class="ui labeled icon red basic button delete" data-path='${item.path}'>
            Удалить
            <i class="trash icon"></i>
          </button>
          <button class="ui labeled icon violet basic button download" data-file='${item.file}'>
            Скачать
            <i class="download icon"></i>
          </button>
        </div>
      </div>`;
  }
}