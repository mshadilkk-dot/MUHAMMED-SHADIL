/**
 * ============================================================================
 * MUHAMMED SHADIL — PORTFOLIO INTERACTIVITY & DYNAMIC RENDERER
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let activeCategory = "All";
  let revealObserver = null;

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function observeReveal(target) {
    if (!revealObserver) return;
    revealObserver.observe(target);
  }

  function setupScrollReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".reveal-up");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((node) => revealObserver.observe(node));
  }

  /* --------------------------------------------------------------------------
     HYDRATE HERO & ABOUT
     -------------------------------------------------------------------------- */
  function renderIdentityAndAbout() {
    const { identity, about, services, projects } = data;

    const navBrand = document.getElementById("navBrand");
    const navWorkCount = document.getElementById("navWorkCount");
    const navServiceCount = document.getElementById("navServiceCount");
    const heroWatermark = document.getElementById("heroWatermark");
    const heroBrandIdentity = document.getElementById("heroBrandIdentity");
    const heroQuote = document.getElementById("heroQuote");
    const heroYear = document.getElementById("heroYear");
    const heroProfession = document.getElementById("heroProfession");
    const heroName = document.getElementById("heroName");
    const heroPortrait = document.getElementById("heroPortrait");
    const heroMiniAvatar = document.getElementById("heroMiniAvatar");
    const heroFeaturedImg = document.getElementById("heroFeaturedImg");
    const heroFeaturedTag = document.getElementById("heroFeaturedTag");
    const heroFeaturedLabel = document.getElementById("heroFeaturedLabel");

    if (navBrand) navBrand.textContent = identity.brandMark;
    if (navWorkCount) navWorkCount.textContent = `(${String(projects.length).padStart(2, "0")})`;
    if (navServiceCount) navServiceCount.textContent = `(${String(services.length).padStart(2, "0")})`;
    if (heroWatermark) heroWatermark.textContent = identity.shortName;
    if (heroBrandIdentity) heroBrandIdentity.textContent = identity.brandIdentity;
    if (heroQuote) heroQuote.textContent = `“${identity.tagline.toUpperCase()}”`;
    if (heroYear) heroYear.textContent = identity.year;
    if (heroProfession) heroProfession.textContent = identity.profession;
    if (heroName) {
      const parts = identity.name.split(" ");
      heroName.innerHTML = parts.length > 1
        ? `${parts.slice(0, -1).join(" ")}<br />${parts[parts.length - 1]}`
        : identity.name;
    }

    if (heroPortrait) {
      heroPortrait.src = identity.portraitImage;
      heroPortrait.alt = identity.portraitAlt;
    }
    if (heroMiniAvatar) heroMiniAvatar.src = identity.portraitImage;
    if (heroFeaturedImg && identity.featuredPreview) {
      heroFeaturedImg.src = identity.featuredPreview.image;
      if (heroFeaturedTag) heroFeaturedTag.textContent = identity.featuredPreview.tag;
      if (heroFeaturedLabel) heroFeaturedLabel.textContent = identity.featuredPreview.label;
    }

    // About section
    const aboutEyebrow = document.getElementById("aboutEyebrow");
    const aboutHeadlineStart = document.getElementById("aboutHeadlineStart");
    const aboutHeadlineMuted = document.getElementById("aboutHeadlineMuted");
    const aboutPillars = document.getElementById("aboutPillars");
    const aboutStory = document.getElementById("aboutStory");

    if (aboutEyebrow) aboutEyebrow.textContent = about.eyebrow;
    if (aboutHeadlineStart) aboutHeadlineStart.textContent = about.headlineStart;
    if (aboutHeadlineMuted) aboutHeadlineMuted.textContent = about.headlineMuted;

    if (aboutPillars) {
      aboutPillars.innerHTML = "";
      about.pillars.forEach((pillar) => {
        const card = el("article", "pillar-card reveal-up");
        const top = el("div", "pillar-card__top");
        top.appendChild(el("span", "mono-label", pillar.label));
        top.appendChild(el("span", "pillar-card__code", pillar.code));

        card.appendChild(top);
        card.appendChild(el("h3", "pillar-card__title", pillar.title));
        card.appendChild(el("p", "pillar-card__desc", pillar.description));
        aboutPillars.appendChild(card);
        observeReveal(card);
      });
    }

    if (aboutStory) {
      aboutStory.innerHTML = "";
      about.paragraphs.forEach((text) => {
        aboutStory.appendChild(el("p", "", text));
      });
    }
  }

  /* --------------------------------------------------------------------------
     RENDER SERVICES
     -------------------------------------------------------------------------- */
  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    grid.innerHTML = "";
    data.services.forEach((service) => {
      const card = el("article", "service-card reveal-up");
      const head = el("div", "service-card__head");
      head.appendChild(el("span", "service-card__num", service.number));
      head.appendChild(el("span", "service-card__cat", service.category));

      const body = el("div", "service-card__body");
      body.appendChild(el("h3", "service-card__title", service.title));
      body.appendChild(el("p", "service-card__desc", service.description));

      card.appendChild(head);
      card.appendChild(body);
      grid.appendChild(card);
      observeReveal(card);
    });
  }

  /* --------------------------------------------------------------------------
     RENDER SELECTED WORKS & FILTERING
     -------------------------------------------------------------------------- */
  function renderWorkFilters() {
    const filterContainer = document.getElementById("workFilters");
    if (!filterContainer) return;

    filterContainer.innerHTML = "";
    data.workCategories.forEach((category) => {
      const btn = el("button", "filter-btn", category);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));
      if (category === activeCategory) btn.classList.add("is-active");

      btn.addEventListener("click", () => {
        if (activeCategory === category) return;
        activeCategory = category;
        renderWorkFilters();
        renderWorksGrid();
      });

      filterContainer.appendChild(btn);
    });
  }

  function renderWorksGrid() {
    const grid = document.getElementById("worksGrid");
    if (!grid) return;

    const filtered = activeCategory === "All"
      ? data.projects
      : data.projects.filter((item) => item.category === activeCategory);

    grid.innerHTML = "";
    filtered.forEach((project) => {
      const card = el("article", "work-card reveal-up");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect ${project.title}`);

      const media = el("div", "work-card__media");
      const img = el("img");
      img.src = project.image;
      img.alt = `${project.title} — ${project.category}`;
      img.loading = "lazy";

      const overlay = el("div", "work-card__overlay");
      overlay.appendChild(el("span", "work-card__badge", project.category));
      overlay.appendChild(el("span", "work-card__open", "↗"));

      media.appendChild(img);
      media.appendChild(overlay);

      const body = el("div", "work-card__body");
      const meta = el("div", "work-card__meta");
      meta.appendChild(el("span", "work-card__cat", project.category));
      meta.appendChild(el("span", "work-card__year", project.year));

      body.appendChild(meta);
      body.appendChild(el("h3", "work-card__title", project.title));
      body.appendChild(el("p", "work-card__summary", project.summary));

      card.appendChild(media);
      card.appendChild(body);

      const openHandler = () => openProjectModal(project);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(card);
      observeReveal(card);
    });
  }

  /* --------------------------------------------------------------------------
     PROJECT LIGHTBOX MODAL
     -------------------------------------------------------------------------- */
  function openProjectModal(project) {
    const modal = document.getElementById("projectModal");
    const media = document.getElementById("modalMedia");
    const category = document.getElementById("modalCategory");
    const year = document.getElementById("modalYear");
    const title = document.getElementById("modalTitle");
    const summary = document.getElementById("modalSummary");
    const tags = document.getElementById("modalDeliverables");
    const actions = document.getElementById("modalActions");

    if (!modal || !media) return;

    media.innerHTML = "";
    const img = el("img");
    img.src = project.image;
    img.alt = project.title;
    media.appendChild(img);

    if (category) category.textContent = project.category;
    if (year) year.textContent = project.year;
    if (title) title.textContent = project.title;
    if (summary) summary.textContent = project.summary;

    if (tags) {
      tags.innerHTML = "";
      (project.deliverables || []).forEach((item) => {
        tags.appendChild(el("span", "tag-chip", item));
      });
    }

    if (actions) {
      actions.innerHTML = "";
      if (project.videoUrl) {
        const videoLink = el("a", "btn btn--dark", "Watch Video Edit ↗");
        videoLink.href = project.videoUrl;
        videoLink.target = "_blank";
        videoLink.rel = "noopener noreferrer";
        actions.appendChild(videoLink);
      }
      const inquireBtn = el("a", "btn btn--primary", "Request Similar Project →");
      inquireBtn.href = "#contact";
      inquireBtn.addEventListener("click", () => closeProjectModal());
      actions.appendChild(inquireBtn);
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupModalEvents() {
    document.querySelectorAll("[data-close-modal]").forEach((trigger) => {
      trigger.addEventListener("click", closeProjectModal);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     RENDER SKILLS & CAPABILITIES (NO INVENTED PERCENTAGES OR SOFTWARE)
     -------------------------------------------------------------------------- */
  function renderSkills() {
    const { skills } = data;
    const designList = document.getElementById("designSkillsList");
    const videoList = document.getElementById("videoSkillsList");
    const toolsWrap = document.getElementById("customToolsWrap");
    const toolsList = document.getElementById("customToolsList");

    const buildList = (container, items) => {
      if (!container) return;
      container.innerHTML = "";
      items.forEach((item) => {
        const li = el("li", "skill-item");
        li.appendChild(el("span", "skill-item__dot", "✳"));

        const copy = el("div");
        copy.appendChild(el("div", "skill-item__name", item.name));
        copy.appendChild(el("div", "skill-item__note", item.note));
        li.appendChild(copy);
        container.appendChild(li);
      });
    };

    buildList(designList, skills.designCapabilities);
    buildList(videoList, skills.videoCapabilities);

    if (toolsWrap && toolsList && Array.isArray(skills.customTools) && skills.customTools.length > 0) {
      toolsWrap.hidden = false;
      toolsList.innerHTML = "";
      skills.customTools.forEach((toolName) => {
        toolsList.appendChild(el("span", "tool-pill", toolName));
      });
    }
  }

  /* --------------------------------------------------------------------------
     RENDER CONTACT CHANNELS & FORM
     -------------------------------------------------------------------------- */
  function renderContact() {
    const { contact } = data;
    const eyebrow = document.getElementById("contactEyebrow");
    const headline = document.getElementById("contactHeadline");
    const subtext = document.getElementById("contactSubtext");
    const channelsEl = document.getElementById("contactChannels");

    if (eyebrow) eyebrow.textContent = contact.eyebrow;
    if (headline) headline.textContent = contact.headline;
    if (subtext) subtext.textContent = contact.subtext;

    if (channelsEl) {
      channelsEl.innerHTML = "";
      contact.channels.forEach((channel) => {
        const hasUrl = Boolean(channel.url && channel.url.trim());
        const card = el(hasUrl ? "a" : "button", "channel-card");

        if (hasUrl) {
          card.href = channel.url;
          if (!channel.url.startsWith("mailto:")) {
            card.target = "_blank";
            card.rel = "noopener noreferrer";
          }
        } else {
          card.type = "button";
          card.addEventListener("click", () => {
            const feedback = document.getElementById("formFeedback");
            const nameInput = document.getElementById("senderName");
            if (feedback) {
              feedback.textContent = `${channel.platform} link can be set in js/portfolio-data.js — or send an inquiry using the form.`;
            }
            if (nameInput) nameInput.focus();
          });
        }

        const left = el("div");
        left.appendChild(el("span", "channel-card__label", channel.label));
        left.appendChild(el("span", "channel-card__value", channel.displayValue));

        card.appendChild(left);
        card.appendChild(el("span", "channel-card__arrow", "↗"));
        channelsEl.appendChild(card);
      });
    }
  }

  function setupContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const scope = document.getElementById("projectScope").value;
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        feedback.textContent = "Please complete your name, email address, and project message.";
        return;
      }

      const targetEmail = (data.contact.emailAddress || "").trim();
      if (targetEmail) {
        const subject = encodeURIComponent(`[Portfolio Inquiry] ${scope} — ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nDiscipline: ${scope}\n\n${message}`);
        window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
        feedback.textContent = "Opening your email client with your project inquiry...";
      } else {
        feedback.textContent = `Thank you, ${name}. Your inquiry is ready — configure your email address in js/portfolio-data.js to enable direct mailto delivery.`;
      }

      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     NAVIGATION DRAWER & SMOOTH ACTIVE STATES
     -------------------------------------------------------------------------- */
  function openDrawer() {
    const drawer = document.getElementById("navDrawer");
    const toggle = document.getElementById("menuToggle");
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    const drawer = document.getElementById("navDrawer");
    const toggle = document.getElementById("menuToggle");
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function setupNavigation() {
    const toggle = document.getElementById("menuToggle");
    if (toggle) {
      toggle.addEventListener("click", openDrawer);
    }
    document.querySelectorAll("[data-close-drawer]").forEach((elItem) => {
      elItem.addEventListener("click", closeDrawer);
    });
  }

  /* --------------------------------------------------------------------------
     INIT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    setupScrollReveal();
    renderIdentityAndAbout();
    renderServices();
    renderWorkFilters();
    renderWorksGrid();
    renderSkills();
    renderContact();
    setupContactForm();
    setupModalEvents();
    setupNavigation();
  });
})();
