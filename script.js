(function () {
  "use strict";

  // Only allow http(s) links so content typos can't create unsafe hrefs.
  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      var url = new URL(value.trim(), window.location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderCard(project) {
    var href = safeUrl(project.url);
    var card = href ? el("a", "card") : el("article", "card");
    if (href) {
      card.href = href;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }

    if (project.image) {
      var img = el("img");
      img.src = project.image;
      img.alt = project.imageAlt || "";
      img.loading = "lazy";
      card.appendChild(img);
    }

    var body = el("div", "card-body");
    body.appendChild(el("h3", "", project.title || "Untitled project"));
    if (project.role) body.appendChild(el("p", "role", project.role));
    if (project.description) body.appendChild(el("p", "", project.description));
    if (project.tools && project.tools.length) {
      body.appendChild(el("p", "tools", project.tools.join(", ")));
    }
    card.appendChild(body);
    return card;
  }

  function renderWork() {
    var list = document.getElementById("work-list");
    var projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    if (!list || projects.length === 0) return; // keep "Projects coming soon."

    list.textContent = "";
    projects.forEach(function (project) {
      list.appendChild(renderCard(project));
    });
  }

  function renderContact() {
    var body = document.getElementById("contact-body");
    var contact = window.CONTACT || {};
    var url = safeUrl(contact.discordUrl);
    var handle = (contact.discordHandle || "").trim();
    if (!body || (!url && !handle)) return; // keep the pending notice

    body.textContent = "";
    var line = el("p", "contact-line", "The best way to reach Speculare is on Discord.");
    body.appendChild(line);

    if (handle) {
      var h = el("p", "");
      h.appendChild(document.createTextNode("Discord: "));
      h.appendChild(el("span", "contact-handle", handle));
      body.appendChild(h);
    }
    if (url) {
      var link = el("a", "button primary", "Message on Discord");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.appendChild(link);
    }
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  renderWork();
  renderContact();
})();
