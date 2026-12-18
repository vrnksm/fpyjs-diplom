/**
 * Класс SearchBlock
 * Используется для взаимодействием со строкой ввода и поиска изображений
 * */
class SearchBlock {
  constructor(element) {
    this.element = element;
    this.registerEvents();
  }

  registerEvents() {
    const input = this.element.querySelector('input[type="text"]');
    const replaceButton = this.element.querySelector('.replace');
    const addButton = this.element.querySelector('.add');

    const search = (needClear) => {
      const id = input.value.trim();
      if (!id) return; // пустое поле: запрос не нужен

      VK.get(id, (images) => {
        if (needClear) {
          App.imageViewer.clear();
        }
        App.imageViewer.drawImages(images);
      });
    };

    replaceButton.addEventListener('click', () => search(true));
    addButton.addEventListener('click', () => search(false));
  }
}