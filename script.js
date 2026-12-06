document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Role Typing Effect in Hero
  const heroSubtitle = document.querySelector(".hero p");
  if (heroSubtitle) {
    const roles = [
      "Full-stack software developer specializing in clean, fast, and accessible web applications.",
      "Building scalable backend APIs and responsive user interfaces.",
      "Turning complex problems into simple, maintainable code."
    ];
    let roleIndex = 0;

    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      heroSubtitle.style.opacity = 0;
      setTimeout(() => {
        heroSubtitle.textContent = roles[roleIndex];
        heroSubtitle.style.transition = "opacity 0.5s ease";
        heroSubtitle.style.opacity = 1;
      }, 300);
    }, 4500);
  }

  // 2. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.style.color = "";
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.style.color = "var(--accent)";
      }
    });
  });

  // 3. Scroll Reveal Animation for Cards & Sections
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".card, .skills-list").forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // 4. Click-to-Copy Email Address
  const emailLink = document.querySelector('a[href^="mailto:"]');
  if (emailLink) {
    emailLink.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailLink.getAttribute("href").replace("mailto:", "");
      navigator.clipboard.writeText(email).then(() => {
        const originalText = emailLink.textContent;
        emailLink.textContent = "Copied to clipboard!";
        emailLink.style.color = "var(--accent)";
        setTimeout(() => {
          emailLink.textContent = originalText;
          emailLink.style.color = "";
        }, 2000);
      });
    });
  }
});
