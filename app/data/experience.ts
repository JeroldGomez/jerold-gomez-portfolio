export type Experience = {
    date: string;
    startDate: string;
    endDate: string | null;
    inclusive?: boolean;
    logo: string;
    alt: string;
    role: string;
    company: string;
    companyLink?: string;
    description: string;
    location: string;
    locationType: "office" | "remote";
    skills?: string[];
};

export const workExperience: Experience[] = [
    {
        date: "Oct 2025 — Present",
        startDate: "2025-10",
        endDate: null,
        logo: "/zuellig_svg.svg",
        alt: "Zuellig Pharma Logo",
        role: "CRM & Sales Data Analyst",
        company: "Zuellig Pharma",
        companyLink: "",
        description: ``,
        location: "Taguig, National Capital Region, Philippines",
        locationType: "office",
        skills: ["Python","Polars","Salesforce","Business Intelligence (BI)","KPI Analytics", "Sales Operations", "Data Wrangling", "Data Modeling","Data Analysis"],
    },
    {
        date: "Aug — Sep 2024",
        startDate: "2024-08",
        endDate: "2024-09",
        inclusive: true,
        logo: "/cct_logo_t_main.svg",
        alt: "City College of Tagaytay Logo",
        role: "Data Analyst Intern",
        company: "City College of Tagaytay",
        companyLink: "",
        description: ``,
        location: "Tagaytay City, Cavite",
        locationType: "office",
        skills: ["Power Query", "Power BI", "ETL", "Excel", "Statistical Analysis"],
    },
];
