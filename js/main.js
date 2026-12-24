
/* =================================
   RUKN ANALYTICS
   GLOBAL JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Copyright year

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Render homepage services

    const serviceContainer = document.getElementById("homepage-services");

    const services = window.RuknData?.services || [];

    if (serviceContainer) {

        serviceContainer.innerHTML = services.map((service, index) => `

            <article class="service-card">

                <span class="service-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <p class="service-category">
                    ${service.category}
                </p>

                <h3>${service.name}</h3>

                <p>${service.description}</p>

                <div class="service-price">
                    ${service.priceLabel}
                </div>

                <a href="pages/services.html#${service.id}">
                    Explore Service →
                </a>

            </article>

        `).join("");

    }

});
