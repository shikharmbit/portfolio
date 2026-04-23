const sectionIds = ["top", "about", "experience", "projects", "contact"];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const navLinks = Array.from(document.querySelectorAll("[data-section-link]"));

const setActiveLink = (activeId) => {
  navLinks.forEach((link) => {
    const isActive = link.dataset.sectionLink === activeId;
    link.classList.toggle("active", isActive);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    const visibleEntries = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleEntries.length > 0) {
      setActiveLink(visibleEntries[0].target.id);
    }
  },
  {
    rootMargin: "-30% 0px -45% 0px",
    threshold: [0.2, 0.4, 0.6]
  }
);

sections.forEach((section) => observer.observe(section));

window.addEventListener("load", () => {
  document.body.classList.add("page-ready");
});
