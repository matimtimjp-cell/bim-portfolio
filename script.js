const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("open", !open);
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll(".project");
const projectGroupHeadings = document.querySelectorAll("[data-filter-group]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projects.forEach((project) => {
      project.classList.toggle("hidden", filter !== "all" && project.dataset.category !== filter);
    });
    projectGroupHeadings.forEach((heading) => {
      const categories = heading.dataset.filterGroup.split(/\s+/);
      heading.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const projectDialog = document.querySelector("#project-dialog");

if (projectDialog instanceof HTMLDialogElement) {
  const dialogImage = projectDialog.querySelector(".dialog-image");
  const dialogCategory = projectDialog.querySelector(".dialog-category");
  const dialogTitle = projectDialog.querySelector("#dialog-title");
  const dialogDescription = projectDialog.querySelector(".dialog-description");
  const dialogTasks = projectDialog.querySelector(".dialog-tasks");
  const dialogLink = projectDialog.querySelector(".dialog-link");
  const galleryCount = projectDialog.querySelector(".gallery-count");
  const previousButton = projectDialog.querySelector(".gallery-previous");
  const nextButton = projectDialog.querySelector(".gallery-next");
  let currentGallery = [];
  let currentImage = 0;
  let previousFocus;

  const showImage = (index) => {
    currentImage = (index + currentGallery.length) % currentGallery.length;
    const image = currentGallery[currentImage];
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    galleryCount.textContent = `${currentImage + 1} / ${currentGallery.length}`;
  };

  const openProject = (project, trigger) => {
    const title = project.querySelector(".project-meta h3")?.textContent?.trim();
    const subtitle = project.querySelector(".project-meta p")?.textContent?.trim();
    if (!title) return;

    previousFocus = trigger;
    dialogTitle.textContent = title;
    const category = (project.dataset.category ?? "Project").replace(/\b\w/g, (letter) => letter.toUpperCase());
    dialogCategory.replaceChildren(document.createElement("span"), document.createTextNode(` ${category}`));
    dialogDescription.textContent = project.dataset.description || subtitle || "Selected portfolio project.";
    dialogTasks.replaceChildren();
    project.querySelectorAll(".project-tasks li").forEach((item) => {
      const task = document.createElement("li");
      task.textContent = item.textContent;
      dialogTasks.append(task);
    });
    dialogTasks.hidden = dialogTasks.children.length === 0;

    currentGallery = [
      ...Array.from(project.querySelectorAll(".project-image img"), (image) => ({
        src: image.currentSrc || image.src,
        alt: image.alt || title,
      })),
      ...(project.dataset.gallery || "").trim().split(/\s+/).filter(Boolean).map((src) => ({ src, alt: title })),
    ];
    if (currentGallery.length === 0) return;
    previousButton.hidden = currentGallery.length < 2;
    nextButton.hidden = currentGallery.length < 2;
    showImage(0);

    const presentationLink = project.querySelector(".project-deck-link");
    dialogLink.href = presentationLink?.href || "#contact";
    dialogLink.textContent = presentationLink ? "Open full presentation ↗" : "Ask about this project ↗";
    projectDialog.showModal();
  };

  document.querySelectorAll(".project").forEach((project) => {
    const button = document.createElement("button");
    button.className = "view-project-button";
    button.type = "button";
    button.textContent = "Explore project";
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => openProject(project, button));
    project.append(button);
  });

  projectDialog.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
  previousButton.addEventListener("click", () => showImage(currentImage - 1));
  nextButton.addEventListener("click", () => showImage(currentImage + 1));
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
  projectDialog.addEventListener("close", () => previousFocus?.focus());
  projectDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showImage(currentImage - 1);
    if (event.key === "ArrowRight") showImage(currentImage + 1);
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion && "IntersectionObserver" in window) {
  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  document.querySelectorAll(".hero-copy, .hero-visual, .stats div, .section-header, .project-group-heading, .project, .profile-intro, .profile-content, .contact > *").forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
    revealObserver.observe(element);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks?.classList.contains("open")) {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});
