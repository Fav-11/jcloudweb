export default {
  async fetch(request, env, ctx) {
    return new Response("Hello from J-Cloud!", {
      headers: { "content-type": "text/plain" }
    });
  }
};