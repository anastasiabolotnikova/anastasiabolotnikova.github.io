(() => {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll('nav a[href^="#"]');

  if (!sections.length || !links.length || !("IntersectionObserver" in window)) {
    return;
  }

  const linkFor = (id) =>
    [...links].find((link) => link.getAttribute("href") === `#${id}`);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const link = linkFor(entry.target.id);
        if (!link) return;
        links.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
})();
