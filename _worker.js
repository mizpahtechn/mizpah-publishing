export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const legacyRoutes = {
      "/products.html": "/digital-library.html",
      "/services.html": "/academy.html",
      "/blog.html": "/index.html",
      "/knowledge-centre.html": "/index.html",
      "/account.html": "/knowledge-library.html"
    };
    if (legacyRoutes[url.pathname]) {
      return Response.redirect(new URL(legacyRoutes[url.pathname], url), 301);
    }
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    const nav = `
      <a href="/index.html">Home</a>
      <a href="/digital-library.html">Books &amp; Guides</a>
      <a href="/poultry-hatchery-knowledge-series.html">Poultry Series</a>
      <a href="/academy.html">Academy</a>
      <a href="/knowledge-library.html">My Library</a>
    `;

    const path = new URL(request.url).pathname;
    const titles = {
      "/index.html": "Mizpah Publishing | Practical Books & Courses",
      "/digital-library.html": "Books & Digital Guides | Mizpah Publishing",
      "/poultry-hatchery-knowledge-series.html": "Poultry & Hatchery Knowledge Series | Mizpah Publishing",
      "/academy.html": "Mizpah Academy | Mizpah Publishing",
      "/knowledge-library.html": "My Knowledge Library | Mizpah Publishing",
      "/knowledge-product.html": "Digital Publication | Mizpah Publishing",
      "/knowledge-checkout.html": "Payment Confirmation | Mizpah Publishing"
    };
    const pageTitle = titles[path] || "Mizpah Publishing | Books, Guides & Courses";

    return new HTMLRewriter()
      .on("header.nav .brand", {
        element(element) {
          element.remove();
        }
      })
      .on("header.nav:not(.hm-masthead) nav", {
        element(element) {
          element.setInnerContent(nav, { html: true });
          element.setAttribute("aria-label", "Mizpah Publishing navigation");
        }
      })
      .on(".top .wrap span:first-child", {
        element(element) {
          element.setInnerContent("Practical Knowledge | Better Business");
        }
      })
      .on("title", {
        element(element) {
          element.setInnerContent(pageTitle);
        }
      })
      .on('meta[property="og:image"]', {
        element(element) {
          const value = element.getAttribute("content") || "";
          element.setAttribute("content", value.replace("https://mizpahtechnology.com.ng", ""));
        }
      })
      .on('link[rel="canonical"]', {
        element(element) { element.remove(); }
      })
      .on('meta[property="og:url"]', {
        element(element) { element.remove(); }
      })
      .transform(response);
  }
};