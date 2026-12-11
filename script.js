document.documentElement.classList.add("js-anim");

document.addEventListener("DOMContentLoaded", () => {
    // 1. Modo Escuro (Azul -> Roxo) com salvamento no navegador
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;
    const root = document.documentElement;

    const applyTheme = (theme) => {
        if (theme === "dark") {
            root.setAttribute("data-theme", "dark");
            if (themeIcon) themeIcon.textContent = "☀️";
        } else {
            root.removeAttribute("data-theme");
            if (themeIcon) themeIcon.textContent = "🌙";
        }
    };

    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme) {
        applyTheme(savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = root.getAttribute("data-theme") === "dark";
            const nextTheme = isDark ? "light" : "dark";
            applyTheme(nextTheme);
            localStorage.setItem("portfolio-theme", nextTheme);
        });
    }

    // 2. Animação de entrada dos elementos ao rolar a página (Scroll Reveal)
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    // 3. Destaque no link de navegação conforme a seção visível
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        navLinks.forEach((link) => {
                            const isActive = link.getAttribute("href") === `#${id}`;
                            link.classList.toggle("active", isActive);
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -50% 0px" }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    // 4. Efeito de máquina de escrever no terminal do hero
    const terminalLine = document.querySelector(".terminal-line");
    if (terminalLine) {
        const phrases = [
            "aprendendo a cada projeto",
            "construindo base em TI",
            "foco em estágio e evolução",
            "Next.js · Spotify API · Gemini AI"
        ];
        let phraseIndex = 0;
        let charIndex = phrases[0].length;
        let isDeleting = true;

        const typeLoop = () => {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            terminalLine.innerHTML = `&gt; ${currentPhrase.substring(0, charIndex)}<span class="cursor">_</span>`;

            let speed = isDeleting ? 40 : 75;

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                speed = 2200;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                speed = 350;
            }

            setTimeout(typeLoop, speed);
        };

        setTimeout(typeLoop, 2500);
    }

    // 5. Botão de copiar e-mail com feedback visual
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText("nicolasss1604@gmail.com");
                copyEmailBtn.textContent = "E-mail copiado! ✓";
                setTimeout(() => {
                    copyEmailBtn.textContent = "Copiar e-mail";
                }, 2500);
            } catch {
                copyEmailBtn.textContent = "nicolasss1604@gmail.com";
            }
        });
    }
});