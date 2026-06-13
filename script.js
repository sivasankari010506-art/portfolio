document.addEventListener("DOMContentLoaded", () => {
    /* ==========================
       WHITEBOARD CARD ANIMATION
    ========================== */

    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";
            card.style.boxShadow = "10px 10px 0 rgba(0,0,0,0.2)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";
            card.style.boxShadow = "6px 6px 0 rgba(0,0,0,0.15)";

        });

    });


    /* ==========================
       FEATURED PROJECT EFFECT
    ========================== */

    const project = document.querySelector(".featured-project");

    if (project) {

        project.addEventListener("mouseenter", () => {

            project.style.transform = "scale(1.03)";

        });

        project.addEventListener("mouseleave", () => {

            project.style.transform = "scale(1)";

        });

    }


    /* ==========================
       TYPING EFFECT
    ========================== */

    const title = document.querySelector(".title-box p");

    if (title) {

        const text =
            "Engineering Ideas • Building Solutions • Creating Impact";

        let i = 0;

        title.textContent = "";

        function typeWriter() {

            if (i < text.length) {

                title.textContent += text.charAt(i);

                i++;

                setTimeout(typeWriter, 60);

            }

        }

        typeWriter();

    }


    /* ==========================
       SCROLL REVEAL ANIMATION
    ========================== */

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach((card) => {

        observer.observe(card);

    });

    if (project) {

        observer.observe(project);

    }

});
```
