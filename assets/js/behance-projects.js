/**
 * Behance Portfolio Gallery
 * ---------------------------------------------------------------------------
 * Behance's public REST API (v2) and native user RSS feeds are deprecated or
 * restricted, so static sites cannot reliably auto-fetch a live profile feed
 * without an unofficial scraper or third-party proxy.
 *
 * To add a new Behance project:
 *   1. Add a new object to the `projects` array below (newest first).
 *   2. Place its cover image in `assets/images/projects/` (or paste a direct
 *      public cover image URL).
 *   3. Save this file — both `index.html` and `projects.html` update
 *      automatically.
 *
 * Supported fields for each project:
 *   - id         {string}  Behance gallery ID (from the project URL)
 *   - title      {string}  Display title on the card
 *   - category   {string}  Optional pill label in the top-right corner
 *   - url        {string}  Full Behance project URL (opens in a new tab)
 *   - coverImage {string}  Local path or public cover image URL
 *   - featured   {boolean} Optional; true spans 2 per row on xl screens
 */
(function () {
    "use strict";

    window.BEHANCE_PORTFOLIO_CONFIG = {
        profileUrl: "https://www.behance.net/lokeshuiuxdesigner",
        projects: [
            {
                id: "249103323",
                title: "JS Insurance Services",
                category: "INSURANCE",
                url: "https://www.behance.net/gallery/249103323/JS-Insurance-Services",
                coverImage: "assets/images/projects/js-insurance.jpg",
                featured: true
            },
            {
                id: "247460375",
                title: "E-commerce",
                category: "E-COMMERCE",
                url: "https://www.behance.net/gallery/247460375/Ecommerce",
                coverImage: "assets/images/projects/ecommerce.jpg",
                featured: true
            },
            {
                id: "247566309",
                title: "NRI Payments",
                category: "FINTECH",
                url: "https://www.behance.net/gallery/247566309/NRI-Payments",
                coverImage: "assets/images/projects/nri-payments.jpg",
                featured: false
            },
            {
                id: "247459937",
                title: "Shrimp",
                category: "WEB DESIGN",
                url: "https://www.behance.net/gallery/247459937/Shrimp",
                coverImage: "assets/images/projects/shrimp.jpg",
                featured: false
            },
            {
                id: "248371935",
                title: "Construction Material",
                category: "WEB DESIGN",
                url: "https://www.behance.net/gallery/248371935/Construction-material",
                coverImage: "assets/images/projects/construction-material.jpg",
                featured: false
            }
        ]
    };

    function getColumnClass(project) {
        return project.featured
            ? "col-md-6 col-xl-6 portfolio-item is-featured"
            : "col-md-6 col-xl-4 portfolio-item";
    }

    function createEmptyState(profileUrl) {
        var col = document.createElement("div");
        col.className = "col-12";

        var state = document.createElement("div");
        state.className = "behance-empty-state";

        var icon = document.createElement("i");
        icon.className = "ri-behance-fill";
        icon.setAttribute("aria-hidden", "true");

        var heading = document.createElement("h3");
        heading.textContent = "Portfolio projects are available on Behance";

        var text = document.createElement("p");
        text.textContent = "Browse all published UI/UX case studies directly on my Behance profile.";

        var link = document.createElement("a");
        link.href = profileUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "theme-btn";
        link.textContent = "Visit Behance Profile ";

        var arrow = document.createElement("i");
        arrow.className = "ri-arrow-right-up-line";
        arrow.setAttribute("aria-hidden", "true");
        link.appendChild(arrow);

        state.appendChild(icon);
        state.appendChild(heading);
        state.appendChild(text);
        state.appendChild(link);
        col.appendChild(state);

        return col;
    }

    function createSkeletonCard(featured) {
        var col = document.createElement("div");
        col.className = featured
            ? "col-md-6 col-xl-6 portfolio-item"
            : "col-md-6 col-xl-4 portfolio-item";

        var box = document.createElement("div");
        box.className = "portfolio-box behance-skeleton";
        box.setAttribute("aria-hidden", "true");

        col.appendChild(box);
        return col;
    }

    function createImageFallback(projectTitle) {
        var fallback = document.createElement("div");
        fallback.className = "behance-image-fallback";

        var icon = document.createElement("i");
        icon.className = "ri-behance-fill";
        icon.setAttribute("aria-hidden", "true");

        var label = document.createElement("span");
        label.textContent = "Cover preview unavailable";

        fallback.appendChild(icon);
        fallback.appendChild(label);
        fallback.setAttribute("aria-label", projectTitle + " cover unavailable");

        return fallback;
    }

    function createProjectCard(project, fallbackUrl) {
        var projectUrl = project.url || fallbackUrl;
        var projectTitle = project.title || "Untitled Project";

        var col = document.createElement("div");
        col.className = getColumnClass(project);

        var link = document.createElement("a");
        link.href = projectUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "behance-project-link";
        link.setAttribute("aria-label", "View " + projectTitle + " on Behance (opens in a new tab)");

        var box = document.createElement("div");
        box.className = "portfolio-box is-loading";

        var img = document.createElement("img");
        img.src = project.coverImage || "";
        img.alt = projectTitle + " — Behance project cover";
        img.loading = "lazy";
        img.decoding = "async";

        var markLoaded = function () {
            box.classList.remove("is-loading");
            box.classList.add("is-loaded");
        };

        var markError = function () {
            if (box.classList.contains("has-image-error")) {
                return;
            }
            box.classList.remove("is-loading");
            box.classList.add("has-image-error");
            box.appendChild(createImageFallback(projectTitle));
        };

        img.addEventListener("load", markLoaded);
        img.addEventListener("error", markError);

        box.appendChild(img);

        if (project.category) {
            var category = document.createElement("span");
            category.className = "portfolio-category";
            category.textContent = project.category;
            box.appendChild(category);
        }

        var caption = document.createElement("div");
        caption.className = "portfolio-caption";

        var title = document.createElement("h3");
        title.textContent = projectTitle;

        var indicator = document.createElement("p");
        indicator.className = "case-study-indicator";
        indicator.textContent = "View on Behance ↗";

        caption.appendChild(title);
        caption.appendChild(indicator);
        box.appendChild(caption);

        link.appendChild(box);
        col.appendChild(link);

        // Handle images that load immediately from browser cache or fail fast
        if (!project.coverImage) {
            markError();
        } else if (img.complete) {
            if (img.naturalWidth > 0) {
                markLoaded();
            } else {
                markError();
            }
        }

        return col;
    }

    function renderBehanceGallery() {
        var grid = document.getElementById("behancePortfolioGrid");
        if (!grid) {
            return;
        }

        var config = window.BEHANCE_PORTFOLIO_CONFIG || {};
        var profileUrl = config.profileUrl || "https://www.behance.net/lokeshuiuxdesigner";
        var projects = Array.isArray(config.projects) ? config.projects : [];

        // Show subtle loading skeleton briefly before populating cards
        grid.innerHTML = "";
        grid.setAttribute("aria-busy", "true");

        if (!projects.length) {
            grid.appendChild(createEmptyState(profileUrl));
            grid.setAttribute("aria-busy", "false");
            return;
        }

        var skeletonCount = Math.min(projects.length, 5);
        for (var i = 0; i < skeletonCount; i++) {
            grid.appendChild(createSkeletonCard(Boolean(projects[i].featured)));
        }

        var mountCards = function () {
            var fragment = document.createDocumentFragment();
            projects.forEach(function (project) {
                fragment.appendChild(createProjectCard(project, profileUrl));
            });

            grid.innerHTML = "";
            grid.appendChild(fragment);
            grid.setAttribute("aria-busy", "false");

            if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
                window.ScrollTrigger.refresh();
            }
        };

        // Render on next animation frame so the skeleton is unobtrusive and fast
        if (window.requestAnimationFrame) {
            window.requestAnimationFrame(mountCards);
        } else {
            mountCards();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderBehanceGallery);
    } else {
        renderBehanceGallery();
    }
})();
