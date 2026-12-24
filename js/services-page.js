
/* =================================
   RUKN ANALYTICS
   SERVICES PAGE CONTROLLER
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("services-catalog");

    if (!container) return;

    const services = window.RuknData?.services || [];

    const categories = [
        {
            id: "data-analytics",
            name: "Data Analytics",
            description: "Organize, evaluate, and visualize your business information.",
            filter: "Data Analytics"
        },
        {
            id: "digital-development",
            name: "Digital Development",
            description: "Professional digital experiences built around your objectives.",
            filter: "Digital Development"
        },
        {
            id: "business-automation",
            name: "Business Automation",
            description: "Improve workflows and reduce repetitive operational tasks.",
            filter: "Business Automation"
        }
    ];

    container.innerHTML = categories.map(category => {

        const matchingServices = services.filter(
            service => service.category === category.filter
        );

        if (!matchingServices.length) return "";

        return `
            <section class="catalog-category" id="${category.id}">

                <div class="catalog-heading">
                    <div>
                        <span class="eyebrow">SERVICE CATEGORY</span>
                        <h2>${category.name}</h2>
                        <p>${category.description}</p>
                    </div>
                </div>

                <div class="service-grid">

                    ${matchingServices.map(service => `

                        <article class="service-card" id="${service.id}">

                            <span class="service-number">
                                ${String(services.indexOf(service) + 1).padStart(2, "0")}
                            </span>

                            <h3>${service.name}</h3>

                            <p>${service.description}</p>

                            <div class="service-price">
                                ${service.priceLabel}
                            </div>

                            <div class="deliverables">

                                <h4>Included Deliverables</h4>

                                <ul>
                                    ${service.deliverables.map(item => `
                                        <li>${item}</li>
                                    `).join("")}
                                </ul>

                            </div>

                            <a href="client-intake.html?service=${encodeURIComponent(service.id)}"
                               class="btn btn-outline service-inquiry">
                                Inquire About This Service
                            </a>

                        </article>

                    `).join("")}

                </div>

            </section>
        `;

    }).join("");

});
