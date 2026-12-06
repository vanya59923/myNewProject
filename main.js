export default {
  async fetch(request, env, ctx) {
    // 1. Быстрая проверка, что воркер жив (открой URL в браузере — увидишь ответ)
    if (request.method === 'GET') {
      return new Response('Echo worker is alive. Send a POST request.', {
        status: 200,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }

    // 2. Принимаем только POST
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed. Use POST.', { status: 405 });
    }

    try {
      // 3. Читаем тело запроса как СЫРЫЕ БАЙТЫ (ArrayBuffer).
      // Это критично: если читать как text(), бинарные данные могут побиться.
      // Метод arrayBuffer() гарантирует, что мы получили всё тело целиком.
      const body = await request.arrayBuffer();

      // 4. Возвращаем те же самые байты обратно.
      // Content-Type копируем из запроса, чтобы клиент знал, как это интерпретировать.
      const contentType = request.headers.get('content-type') || 'application/octet-stream';

      return new Response(body, {
        status: 200,
        headers: {
          'content-type': contentType,
          // Полезно для отладки на клиенте: проверить, что размер совпал
          'x-received-bytes': String(body.byteLength),
          // Разрешаем CORS на всякий случай (не обязательно для десктопного клиента)
          'access-control-allow-origin': '*',
        },
      });
    } catch (err) {
      return new Response(`Error reading body: ${err.message}`, { status: 500 });
    }
  },
};
