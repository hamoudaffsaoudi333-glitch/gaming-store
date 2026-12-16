
// NEXORA - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("NEXORA initialized successfully!");

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Product interaction
    document.querySelectorAll(".card button").forEach(button => {
        button.textContent = "View details";

        button.addEventListener("click", () => {
            const card = button.closest(".card");
            const product = card.querySelector("h3");

            alert(
                product.textContent +
                " — More information coming soon!"
            );
        });
    });
});
