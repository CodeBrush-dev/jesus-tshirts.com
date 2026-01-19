// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.jesus-tshirts.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.jesus-tshirts.com/","title_tag":"Jesus T-Shirts & Christian Apparel | JESUS-TSHIRTS.COM","meta_description":"Shop Jesus t-shirts, faith-based clothing and unique t-shirt designs with bold gospel messages. USA Christian clothing with free shipping from a Christian t-shirt retailer focused on Jesus."},{"page_url":"https://www.jesus-tshirts.com/contact","title_tag":"Contact Jesus T-Shirts | JESUS-TSHIRTS.COM","meta_description":"Contact us about orders, sizing or custom printed shirts. Email info@jesus-tshirts.com or use the form for support on Christian apparel and Jesus t-shirts — replies within 24 hours."},{"page_url":"https://www.jesus-tshirts.com/faq","title_tag":"FAQ - Christian Apparel & Jesus T-Shirts | JESUS-TSHIRTS.COM","meta_description":"Find answers on shipping, returns, product care and custom printed shirts for our faith-based clothing. Learn how to care for and size your Jesus t-shirts."},{"page_url":"https://www.jesus-tshirts.com/product-page/surprise","title_tag":"Surprise! Jesus T-Shirt | JESUS-TSHIRTS.COM","meta_description":"Bold 'Surprise!' Jesus t-shirt with a striking gospel message. High-quality, faith-based clothing and unique t-shirt design with free shipping from a USA Christian clothing retailer."},{"page_url":"https://www.jesus-tshirts.com/product-page/love-me-or-love-your-sin","title_tag":"Love Me or Love Your Sin T-Shirt | JESUS-TSHIRTS.COM","meta_description":"Love Me or Love Your Sin Jesus t-shirt — a conversation-starting Christian apparel design. Premium print, faith-based clothing, free shipping and care tips included."},{"page_url":"https://www.jesus-tshirts.com/product-page/eternal-life","title_tag":"Eternal Life Jesus T-Shirt | JESUS-TSHIRTS.COM","meta_description":"Eternal Life Jesus t-shirt with a concise gospel message. Shop inspirational shirts and unique t-shirt designs from a Christian t-shirt retailer in the USA."},{"page_url":"https://www.jesus-tshirts.com/product-page/blessed-beyond-belief","title_tag":"Blessed Beyond Belief T-Shirt | JESUS-TSHIRTS.COM","meta_description":"Blessed Beyond Belief Jesus t-shirt: inspirational shirts and faith-based clothing that share gospel messages. High-quality tees, free shipping, USA Christian clothing."},{"page_url":"https://www.jesus-tshirts.com/product-page/a-bible-app-for-that","title_tag":"A Bible App For That T-Shirt | JESUS-TSHIRTS.COM","meta_description":"A Bible App For That Jesus t-shirt — witty Christian apparel and unique t-shirt designs. Shop Jesus t-shirts with free shipping from a Christian t-shirt retailer."},{"page_url":"https://www.jesus-tshirts.com/product-page/good-people-don't-enter-heaven","title_tag":"Good People Don't Enter Heaven T-Shirt | JESUS-TSHIRTS.COM","meta_description":"Good People Don't Enter Heaven Jesus t-shirt — bold gospel message on premium faith-based clothing. Unique t-shirt design with free shipping from a USA Christian clothing retailer."}],"keywords":["jesus t-shirts","christian apparel","faith-based clothing","gospel messages","unique t-shirt designs","christian t-shirt retailer","t-shirts about jesus","inspirational shirts","custom printed shirts","usa christian clothing"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "name": "JESUS-TSHIRTS.COM",
  "url": "https://www.jesus-tshirts.com/",
  "description": "All of our high-quality t-shirts focus on Jesus, our Lord and Savior, and include His name in large, bold letters on each shirt. Our designs represent faith-based clothing that resonates with the values of Christians in the United States. These t-shirts feature concise and impactful phrases that could spark meaningful conversations about the Gospel.",
  "logo": "https://static.wixstatic.com/media/a613d3_25ac8316a67844a8ba68ec2b77820e4e%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/a613d3_25ac8316a67844a8ba68ec2b77820e4e%7Emv2.jpg",
  "email": "info@jesus-tshirts.com",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "All Products",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Surprise!",
          "url": "https://www.jesus-tshirts.com/product-page/surprise",
          "description": "When you wear this high quality Jesus t-shirt, you will definitely make a bold statement while also conveying a message that many people will stop and take notice, especially unbelievers: \"FACT: Good people don't enter heaven unless they trust ME before they die\" and shipping is FREE!"
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/surprise"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Love Me or Love Your Sin",
          "url": "https://www.jesus-tshirts.com/product-page/love-me-or-love-your-sin",
          "description": "When you wear this high quality Jesus t-shirt, you will definitely make a bold statement while also conveying a message that many people will stop and take notice, especially unbelievers. Shipping is FREE."
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/love-me-or-love-your-sin"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Eternal Life",
          "url": "https://www.jesus-tshirts.com/product-page/eternal-life",
          "description": "High quality Jesus t-shirt intended to convey an impactful faith-based message. Shipping is FREE."
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/eternal-life"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Blessed Beyond Belief",
          "url": "https://www.jesus-tshirts.com/product-page/blessed-beyond-belief",
          "description": "High quality Jesus t-shirt intended to convey an impactful faith-based message. Shipping is FREE."
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/blessed-beyond-belief"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "A Bible App For That",
          "url": "https://www.jesus-tshirts.com/product-page/a-bible-app-for-that",
          "description": "High quality Jesus t-shirt intended to convey an impactful faith-based message. Shipping is FREE."
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/a-bible-app-for-that"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Good People Don't Enter Heaven",
          "url": "https://www.jesus-tshirts.com/product-page/good-people-don-t-enter-heaven",
          "description": "When you wear this high quality Jesus t-shirt, you will definitely make a bold statement while also conveying a message that many people will stop and take notice, especially unbelievers. Shipping is FREE."
        },
        "price": "22.00",
        "priceCurrency": "USD",
        "url": "https://www.jesus-tshirts.com/product-page/good-people-don-t-enter-heaven"
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
