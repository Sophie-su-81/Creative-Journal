// Only legacy article entry routes are redirected. Media URLs remain valid.
const legacy = new Map([["001-yiyan-wannian", "001"], ["002-bici-xuyao", "002"]]);
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" || request.method === "HEAD") {
      const hit = url.pathname.match(/^\/stories\/([^/]+)(?:\/index\.html|\/)?$/);
      if (hit && legacy.has(hit[1])) {
        url.pathname = "/stories/" + legacy.get(hit[1]);
        return Response.redirect(url.toString(), 301);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
