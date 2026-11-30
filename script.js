document.addEventListener("DOMContentLoaded", () => {
    // Destaque suave no link de navegação conforme a seção visível
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        navLinks.forEach((link) => {
                            const isActive = link.getAttribute("href") === `#${id}`;
                            link.style.color = isActive ? "#0d5be3" : "";
                            link.style.fontWeight = isActive ? "700" : "";
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -50% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
    }

    // Efeito sutil de digitação no terminal do hero
    const terminalLine = document.querySelector(".terminal-line");
    if (terminalLine) {
        const phrases = [
            "> aprendendo a cada projeto_",
            "> construindo base em TI_",
            "> foco em estágio e evolução_"
        ];
        let phraseIndex = 0;

        setInterval(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            terminalLine.textContent = phrases[phraseIndex];
        }, 3500);
    }
});