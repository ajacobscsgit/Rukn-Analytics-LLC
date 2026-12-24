
// =================================
// RUKN ANALYTICS
// CLIENT INTAKE CONTROLLER
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("client-intake-form");
    const status = document.getElementById("form-status");

    if (!form || !status) return;

    // Preselect service when arriving from a service card.

    const params = new URLSearchParams(window.location.search);
    const selectedService = params.get("service");

    if (selectedService) {

        const serviceNames = {
            "data-cleanup": "Data Cleanup & Organization",
            "dashboard-setup": "Dashboard Setup",
            "kpi-audit": "KPI Audit",
            "website-development": "Website Development",
            "automation": "Automation & Reporting Systems"
        };

        const serviceName = serviceNames[selectedService];

        if (serviceName) {

            const checkbox = [...form.querySelectorAll(
                'input[name="services"]'
            )].find(input => input.value === serviceName);

            if (checkbox) checkbox.checked = true;

        }

    }

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const selectedServices = [
            ...form.querySelectorAll('input[name="services"]:checked')
        ];

        if (!selectedServices.length) {

            status.textContent = "Please select at least one service.";
            status.style.color = "#A33A3A";

            return;
        }

        status.textContent =
            "Your inquiry has passed local validation. Submission is not yet connected. Please do not close this page expecting your information to have been sent.";

        status.style.color = "#176B52";

    });

});
