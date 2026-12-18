class Yandex {
  static HOST = 'https://cloud-api.yandex.net/v1/disk';

  static getToken() {
    let token = localStorage.getItem('yandexToken');
    if (!token) {
      token = prompt('Введите OAuth-токен Яндекс.Диска');
      if (token) localStorage.setItem('yandexToken', token);
    }
    return token;
  }

  static headers() {
    return { Authorization: `OAuth ${Yandex.getToken()}` };
  }

  /** Загрузка файла на диск по ссылке */
  static uploadFile(path, url, callback) {
    createRequest({
      method: 'POST',
      url: `${Yandex.HOST}/resources/upload`,
      headers: Yandex.headers(),
      data: { path, url },
      callback,
    });
  }

  /** Удаление файла с диска */
  static removeFile(path, callback) {
    createRequest({
      method: 'DELETE',
      url: `${Yandex.HOST}/resources`,
      headers: Yandex.headers(),
      data: { path },
      callback,
    });
  }

  /** Список загруженных изображений (в ответе массив items) */
  static getUploadedFiles(callback) {
    createRequest({
      method: 'GET',
      url: `${Yandex.HOST}/resources/files`,
      headers: Yandex.headers(),
      data: { media_type: 'image', limit: 100 },
      callback,
    });
  }

  /** Скачивание файла на устройство */
  static downloadFileByUrl(url) {
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}