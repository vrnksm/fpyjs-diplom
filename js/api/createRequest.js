/**
 * Основная функция для совершения запросов по Yandex API.
 * callback вызывается как callback(err, response)
 * */
const createRequest = (options = {}) => {
  const {
    method = 'GET',
    url,
    headers = {},
    data = {},
    callback = () => {},
  } = options;

  const xhr = new XMLHttpRequest();
  xhr.responseType = 'json';

  // параметры уходят в строку запроса
  const params = new URLSearchParams(data).toString();
  const requestUrl = params ? `${url}${url.includes('?') ? '&' : '?'}${params}` : url;

  xhr.open(method, requestUrl);
  Object.entries(headers).forEach(([name, value]) => xhr.setRequestHeader(name, value));

  xhr.onload = () => callback(null, xhr.response);
  xhr.onerror = () => callback(new Error('Ошибка сети'), null);

  xhr.send();
};
