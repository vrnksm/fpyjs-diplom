class VK {
  static lastCallback = () => {};

  static getToken() {
    let token = localStorage.getItem('vkToken');
    if (!token) {
      token = prompt('Введите токен VK');
      if (token) localStorage.setItem('vkToken', token);
    }
    return token;
  }

  static get(id = '', callback) {
    // 1. сохраняем колбек
    VK.lastCallback = callback;

    // 2-3. создаём тег script с запросом
    const script = document.createElement('script');
    script.id = 'vk-jsonp-script';
    script.src =
      'https://api.vk.com/method/photos.get' +
      `?owner_id=${encodeURIComponent(id)}` +
      '&album_id=profile' +
      '&photo_sizes=1' +
      '&count=200' +
      `&access_token=${VK.getToken()}` +
      '&v=5.131' +
      '&callback=VK.processData';

    // 4. добавляем в документ, запрос выполняется
    document.body.appendChild(script);
  }

  static processData(result) {
    // 1. удаляем тег script
    document.getElementById('vk-jsonp-script')?.remove();

    // 2. ошибка: выводим и выходим
    if (result.error) {
      alert(result.error.error_msg);
      return;
    }

    // 3. самые большие изображения
    const urls = result.response.items.map((item) => {
      const biggest = item.sizes.reduce((a, b) =>
        a.width * a.height >= b.width * b.height ? a : b
      );
      return biggest.url;
    });
    VK.lastCallback(urls);

    // 4. сбрасываем колбек
    VK.lastCallback = () => {};
  }
}