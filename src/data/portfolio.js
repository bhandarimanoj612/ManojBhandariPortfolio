export const profile = {
  name: "Manoj Bhandari",
  role: "Full-Stack Developer",
  location: "Scotland, United Kingdom",
  intro: "I build thoughtful web and mobile products, from polished React interfaces to Java-powered backend systems.",
  education: "MSc Information Technology with Web Development",
  university: "University of the West of Scotland",
  github: "https://github.com/bhandarimanoj612",
  linkedin: "https://linkedin.com/in/manoj-bhandari-532864276/",
  portfolio: "https://manojbhandari.vercel.app/",
  email: "bhandarimanoj612@gmail.com",
  cv: "https://drive.google.com/file/d/1VzovtgFOG89xgrv4dOZkyh-L9pcNCJ63/view"
};

export const experience = [
  {
    role: "Frontend Developer",
    company: "Sitoula Tech Solution",
    period: "September 2023 — May 2025",
    detail: "Contributed to restaurant-management software and customer-facing product interfaces using React, React Native and TypeScript."
  },
  {
    role: "Frontend Developer Intern",
    company: "PL Multimedia",
    period: "June 2023 — August 2023",
    detail: "Built and refined responsive frontend features for a digital news platform."
  }
];

export const skills = [
  { name: "JavaScript", group: "Core language", level: "Primary" },
  { name: "Java", group: "Core language", level: "Primary" },
  { name: "React", group: "Web", level: "Core" },
  { name: "Spring Boot", group: "Backend", level: "Core" },
  { name: "React Native", group: "Mobile", level: "Core" },
  { name: "TypeScript", group: "Language", level: "Working" },
  { name: "PostgreSQL", group: "Database", level: "Working" },
  { name: "REST APIs", group: "Backend", level: "Working" },
  { name: "Expo", group: "Mobile", level: "Working" },
  { name: "Tailwind CSS", group: "Frontend", level: "Working" },
  { name: "Zustand", group: "State", level: "Working" },
  { name: "Git & GitHub", group: "Tools", level: "Working" }
];

export const projects = [
  {
    number: "01",
    image: "/images/sajilo-cover.svg",
    name: "Sajilo Tayaar",
    type: "MSc Dissertation · SaaS Platform",
    summary: "A multi-tenant repair-service management platform connecting electronics shops, customers and technicians.",
    details: "Features include repair requests, appointments, estimates, repair-status tracking, invoicing and stock workflows.",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
    link: "https://github.com/bhandarimanoj612/sajilo-backend",
    linkLabel: "Backend repository",
    relatedLinks: [{ label: "Frontend", url: "https://github.com/bhandarimanoj612/sajilo-frontend" }]
  },
  {
    number: "02",
    image: "/images/gym-udaan-cover.svg",
    name: "Gym Udaan",
    type: "Mobile App · Product Contribution",
    summary: "Contributed to a React Native and Expo mobile application for a gym-management platform used by 25+ gyms.",
    details: "Focused on mobile application workflows and reusable interface components for the wider gym platform.",
    stack: ["JavaScript", "React Native", "Expo", "Zustand"],
    link: "https://udaantechsolution.com/",
    linkLabel: "Udaan Tech Solution"
  },
  {
    number: "03",
    image: "/images/sitoula-cover.svg",
    name: "Sitoula Restaurant Software",
    type: "Professional Experience · 2023–2025",
    summary: "Frontend development contributions to restaurant-management software and customer-facing interfaces.",
    details: "Professional experience at Sitoula Tech Solution, working with modern JavaScript frontend technologies.",
    stack: ["JavaScript", "React", "React Native", "TypeScript"],
    link: "https://github.com/bhandarimanoj612/SitualaTech-ResturantApp",
    linkLabel: "Restaurant app repository"
  },
  {
    number: "04",
    image: "/images/sahaj-yatri-cover.svg",
    name: "Sahaj Yatri",
    type: "Final Year Project · Academic · 2023",
    summary: "A travel companion app designed to help people discover destinations and organise their journeys in one place.",
    details: "Includes destination discovery, travel bookings, trip budgets and expense tracking, location-based maps, chat and payment workflows.",
    stack: ["React Native", "Expo", "ASP.NET Core", "SignalR", "Redux Toolkit"],
    link: "https://github.com/bhandarimanoj612/SahajYatri-complete-fyp",
    linkLabel: "Mobile app repository",
    relatedLinks: [{ label: "Backend", url: "https://github.com/bhandarimanoj612/Sahaj-Yatri-Backend" }]
  },
  {
    number: "05",
    image: "/images/bislerium-cafe-cover.svg",
    name: "Bislerium Cafe",
    type: "Academic Project · C# / .NET",
    summary: "A cross-platform café ordering application built to present a simple digital menu and ordering experience.",
    details: "Customers can browse coffee options, view item details and customise an order with add-ins. The app also includes login, dashboard and settings screens.",
    stack: ["C#", ".NET MAUI", "XAML", "CommunityToolkit.Maui"],
    link: "https://github.com/bhandarimanoj612/BisleriumCafe",
    linkLabel: "Project repository"
  },
  {
    number: "06",
    image: "/images/yetai-eats-cover.svg",
    name: "Yetai Eats",
    type: "Academic Assignment · 2023",
    summary: "A food-ordering platform connecting customers with restaurants and delivery riders.",
    details: "The project includes a customer ordering flow with cart and payment features, plus rider workflows to accept delivery requests and update order status.",
    stack: ["React Native", "ASP.NET Core", "Entity Framework Core", "SQL Server", "Stripe"],
    link: "https://github.com/bhandarimanoj612/Yetai-Eats-WebAPi_Dotnet7-MVC",
    linkLabel: "API repository",
    relatedLinks: [
      { label: "Customer app", url: "https://github.com/bhandarimanoj612/YetaiEats-Frontend-React-Native-customer" },
      { label: "Rider app", url: "https://github.com/bhandarimanoj612/YetaiEats-DiliveryRIder-FrontendReact-native" }
    ]
  }
];
