const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open", !open);
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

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
