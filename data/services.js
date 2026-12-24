
/* =================================
   RUKN ANALYTICS
   CENTRAL SERVICE CATALOG
================================= */

window.RuknData = window.RuknData || {};

window.RuknData.services = [

    {
        id: "data-cleanup",
        category: "Data Analytics",
        name: "Data Cleanup & Organization",
        description: "Transform disorganized datasets into structured, consistent, and usable information.",
        price: 150,
        priceLabel: "Starting at $150",
        billing: "one-time",
        featured: false,
        deliverables: [
            "Data quality assessment",
            "Duplicate identification",
            "Formatting and standardization",
            "Organized final dataset"
        ]
    },

    {
        id: "dashboard-setup",
        category: "Data Analytics",
        name: "Dashboard Setup",
        description: "Turn business data into clear visual dashboards that support informed decisions.",
        price: 400,
        priceLabel: "Starting at $400",
        billing: "one-time",
        featured: true,
        deliverables: [
            "Dashboard planning",
            "Data source organization",
            "KPI visualization",
            "Dashboard delivery"
        ]
    },

    {
        id: "kpi-audit",
        category: "Data Analytics",
        name: "KPI Audit",
        description: "Evaluate existing business performance indicators and identify opportunities for improvement.",
        price: 300,
        priceLabel: "Starting at $300",
        billing: "one-time",
        featured: false,
        deliverables: [
            "KPI review",
            "Performance assessment",
            "Measurement recommendations",
            "Findings report"
        ]
    },

    {
        id: "website-development",
        category: "Digital Development",
        name: "Website Development",
        description: "Create professional, responsive websites designed around business objectives and customer needs.",
        price: 800,
        priceLabel: "Starting at $800",
        billing: "one-time",
        featured: true,
        deliverables: [
            "Website planning",
            "Responsive design",
            "Page development",
            "Testing and deployment"
        ]
    },

    {
        id: "automation",
        category: "Business Automation",
        name: "Automation & Reporting Systems",
        description: "Improve operational efficiency through structured workflows, reporting, and automation.",
        price: null,
        priceLabel: "Custom Quote",
        billing: "custom",
        featured: false,
        deliverables: [
            "Workflow assessment",
            "Automation planning",
            "System implementation",
            "Documentation"
        ]
    }

];
