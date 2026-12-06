export default {
  async fetch(request, env, ctx) {
    return new Response("Worker работает!", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
