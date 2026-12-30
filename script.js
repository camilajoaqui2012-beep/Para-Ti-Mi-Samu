document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTOS DE LA PÁGINA
    // =====================================

    const cover = document.getElementById("cover");
    const envelope = document.getElementById("envelope");
    const openButton = document.getElementById("openLetter");
    const letterSection = document.getElementById("letterSection");
    const backButton = document.getElementById("backToCover");

    let letterOpened = false;

    // =====================================
    // CREAR ESTRELLAS
    // =====================================

    const starsContainer = document.getElementById("stars");

    if (starsContainer) {
        for (let i = 0; i < 100; i++) {
            const star = document.createElement("span");

            star.className = "star";

            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            const size = Math.random() * 2 + 1;

            star.style.width = size + "px";
            star.style.height = size + "px";

            star.style.animationDelay = Math.random() * 4 + "s";
            star.style.animationDuration = (Math.random() * 3 + 2) + "s";

            starsContainer.appendChild(star);
        }
    }

    // =====================================
    // CREAR DESTELLOS
    // =====================================

    const sparklesContainer = document.getElementById("sparkles");

    if (sparklesContainer) {
        const symbols = ["✦", "✧", "⋆", "✧", "✦"];

        for (let i = 0; i < 25; i++) {
            const sparkle = document.createElement("span");

            sparkle.className = "sparkle";
            sparkle.textContent = symbols[
                Math.floor(Math.random() * symbols.length)
            ];

            sparkle.style.left = Math.random() * 100 + "%";
            sparkle.style.top = Math.random() * 100 + "%";
            sparkle.style.animationDelay = Math.random() * 5 + "s";
            sparkle.style.fontSize = (Math.random() * 10 + 8) + "px";

            sparklesContainer.appendChild(sparkle);
        }
    }

    // =====================================
    // ABRIR LA CARTA
    // =====================================

    function showLetter() {

        if (letterOpened) return;

        letterOpened = true;

        if (envelope) {
            envelope.classList.add("opened");
        }

        if (openButton) {
            openButton.disabled = true;
            openButton.textContent = "Abriendo...";
        }

        setTimeout(() => {

            cover.style.opacity = "0";
            cover.style.transform = "scale(1.04)";

            setTimeout(() => {

                cover.classList.add("hidden");

                letterSection.classList.remove("hidden");
                letterSection.removeAttribute("inert");
                letterSection.setAttribute("aria-hidden", "false");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 700);

        }, 700);
    }

    if (openButton) {
        openButton.addEventListener("click", showLetter);
    }

    if (envelope) {

        envelope.addEventListener("click", showLetter);

        envelope.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                showLetter();
            }

        });
    }

    // =====================================
    // VOLVER A LA PORTADA
    // =====================================

    if (backButton) {

        backButton.addEventListener("click", () => {

            letterSection.classList.add("hidden");
            letterSection.setAttribute("inert", "");
            letterSection.setAttribute("aria-hidden", "true");

            cover.classList.remove("hidden");

            cover.style.opacity = "0";
            cover.style.transform = "scale(.98)";

            setTimeout(() => {

                cover.style.opacity = "1";
                cover.style.transform = "scale(1)";

            }, 50);

            if (envelope) {
                envelope.classList.remove("opened");
            }

            if (openButton) {
                openButton.disabled = false;
                openButton.textContent = "Abrir mi carta";
            }

            letterOpened = false;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    // =====================================
    // CONTADOR DESDE EL 28 DE ABRIL DE 2023
    // =====================================

    const startDate = new Date(2023, 3, 28, 0, 0, 0);

    function updateCounter() {

        const now = new Date();

        if (now < startDate) return;

        let years = now.getFullYear() - startDate.getFullYear();

        let cursor = new Date(startDate);
        cursor.setFullYear(startDate.getFullYear() + years);

        if (cursor > now) {
            years--;
        }

        cursor = new Date(startDate);
        cursor.setFullYear(startDate.getFullYear() + years);

        let months =
            (now.getFullYear() - cursor.getFullYear()) * 12 +
            now.getMonth() - cursor.getMonth();

        let monthDate = new Date(cursor);
        monthDate.setMonth(cursor.getMonth() + months);

        if (monthDate > now) {
            months--;
        }

        cursor = new Date(startDate);
        cursor.setFullYear(startDate.getFullYear() + years);
        cursor.setMonth(cursor.getMonth() + months);

        const difference = now.getTime() - cursor.getTime();

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        // ACTUALIZAR LOS NÚMEROS

        document.getElementById("years").textContent = years;

        document.getElementById("months").textContent = months;

        document.getElementById("days").textContent = days;

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");
    }

    updateCounter();

    setInterval(updateCounter, 1000);

});
