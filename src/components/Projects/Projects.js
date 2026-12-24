import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectImageModal from "./ProjectImageModal";
import flutter from "../../Assets/Projects/apiflutter.png";
import Particle from "../Particle";
import punggur from "../../Assets/Projects/punggur.png";
import absensi from "../../Assets/Projects/absensi.png";
import inraga from "../../Assets/Projects/inraga.jpeg";
import labmatics from "../../Assets/Projects/labmatics.png";
import digitalist from "../../Assets/Projects/digitalist.png";
import expoapp from "../../Assets/Projects/expoapp.png";
import poliklinik from "../../Assets/Projects/poliklinik.png";
import pungguux from "../../Assets/Projects/punggurux.png";
import equalhub from "../../Assets/Projects/equalhub.png";
import shibals from "../../Assets/Projects/shibals.png";
import choolifah from "../../Assets/Projects/choolifah.png";
import megamall from "../../Assets/Projects/megamall.jpeg";
import inosustain from "../../Assets/Projects/inosustain.png";
import ken from "../../Assets/Projects/ken.png";
import fazzress from "../../Assets/Projects/fazzress.png";
import mkm from "../../Assets/Projects/mkm.png";
import liriq from "../../Assets/Projects/liriq.png";
import zsmart from "../../Assets/Projects/zsmart.png";
import playon from "../../Assets/Projects/playon.jpg";

const ProffesionalProjectsData = [
  {
    imgPath: ken,
    title: "Pukado ERP System",
    subtitle: "Enterprise Resource Planning System",
    role: "Programmer at Ken Solusindo",
    shortDescription:
      "Enterprise ERP web system built with Webix, CodeIgniter 4, and PostgreSQL for core business modules and operational workflows.",
    description:
      "Developed at Ken Solusindo using Webix on the frontend, CodeIgniter 4 on the backend, and PostgreSQL as the database. My responsibilities cover building core ERP modules, optimizing system workflows, and connecting processes across business departments.",
    keyFeatures: [
      "Core ERP business operation modules",
      "Cross-department workflow optimization",
      "Webix frontend connected to CodeIgniter 4 backend",
      "PostgreSQL relational database layer",
    ],
    tags: [
      { name: "Webix", color: "primary" },
      { name: "CodeIgniter 4", color: "success" },
      { name: "PostgreSQL", color: "info" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "",
  },
  {
    imgPath: zsmart,
    title: "Zurich Agent Pro Mobile",
    subtitle: "Insurance Agent Field Application",
    role: "Mobile Developer",
    shortDescription:
      "Cross-platform React Native app for insurance agents to manage leads, calculate illustrations, and submit digital SPAJ applications.",
    description:
      "Cross-platform mobile application built with React Native and TypeScript to help insurance agents manage leads, prepare insurance illustrations, and submit digital policy applications (SPAJ) in the field with offline support.",
    keyFeatures: [
      "Lead tracking and digital policy submission (SPAJ)",
      "Dynamic forms with premium and rider calculations",
      "Document capture with OCR",
      "Offline local sync with OTP, PIN, and biometric authentication",
    ],
    tags: [
      { name: "React Native", color: "primary" },
      { name: "TypeScript", color: "success" },
      { name: "Offline Mode", color: "info" },
      { name: "Sentry", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "",
  },
  {
    imgPath: mkm,
    title: "MKM E-Delivery Note",
    subtitle: "Digital Delivery & Driver Tracking App",
    role: "Mobile Developer",
    shortDescription:
      "React Native app for MKM's E-Delivery Note workflow with approvals, photo proof, digital signatures, and live driver tracking.",
    description:
      "React Native mobile application supporting MKM's E-Delivery Note (E-DN) workflow from dispatch to recipient confirmation. Integrated with MKM APIs, Firebase Realtime Database, and Sentry for production error monitoring.",
    keyFeatures: [
      "Digital delivery note approval workflow",
      "Photo evidence and digital signature capture",
      "Real-time driver location tracking",
      "MKM API, Firebase Realtime Database, and Sentry integration",
    ],
    tags: [
      { name: "React Native", color: "primary" },
      { name: "TypeScript", color: "secondary" },
      { name: "Firebase", color: "info" },
      { name: "Sentry", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "",
  },
  {
    imgPath: liriq,
    title: "LIRIQ Mobile App",
    subtitle: "RFID & Barcode Inventory System",
    role: "Mobile Developer",
    shortDescription:
      "React Native and TypeScript inventory app with C72 RFID and barcode scanning for MapTag, inbound, and outbound field jobs.",
    description:
      "Inventory management mobile application built with React Native and TypeScript for C72 scanning hardware. Supports field workflows for MapTag, inbound and outbound operations, item verification, tag remapping, and offline sync.",
    keyFeatures: [
      "RFID (C72 handheld device) and barcode scanning",
      "MapTag, inbound, and outbound job workflows",
      "Item verification and tag remapping",
      "Work Queue integration and offline data synchronization",
    ],
    tags: [
      { name: "React Native", color: "primary" },
      { name: "C72 Device", color: "info" },
      { name: "TypeScript", color: "secondary" },
      { name: "Offline Mode", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "",
  },
];

const WebsiteProjectsData = [
  {
    imgPath: fazzress,
    title: "Fazzress AI Agent",
    subtitle: "Customer Service & In-Chat Commerce Platform",
    role: "Frontend Developer",
    shortDescription:
      "Admin and client dashboards in React (Vite) for an AI customer service platform covering chat through in-chat payment.",
    description:
      "Developed the frontend of Fazzress, an AI customer service agent platform for businesses in Indonesia that handles the customer journey from initial chat to payment. Built admin and client dashboards in React (Vite) connected to AI, chat, admin, and billing microservices.",
    keyFeatures: [
      "Admin and client dashboards in React (Vite)",
      "Reusable component architecture and custom hooks",
      "Integration with AI, chat, admin, and billing microservices",
      "Real-time responses, automated follow-ups, and in-chat payments",
    ],
    tags: [{ name: "ReactJs", color: "primary" }],
    ghLink: "",
    category: "freelance",
    demoLink: "",
  },
  {
    imgPath: inosustain,
    title: "Inosustain Company Profile",
    subtitle: "Full-Stack Company Website",
    role: "Full-Stack Developer",
    shortDescription:
      "Company profile web application pairing a Laravel 10 JWT API and MySQL backend with a React Vite, Redux, and Tailwind CSS frontend.",
    description:
      "Developed both frontend and backend features for the Inosustain company profile website. Implemented MVC architecture, JWT authentication, and CRUD APIs using Laravel 10 and MySQL, paired with a React Vite frontend styled with Tailwind CSS and managed with Redux.",
    keyFeatures: [
      "Laravel 10 MVC backend with MySQL database",
      "JWT authentication and CRUD content APIs",
      "React Vite interface styled with Tailwind CSS",
      "Redux state management and API integration",
    ],
    tags: [
      { name: "ReactJs", color: "primary" },
      { name: "Laravel", color: "success" },
      { name: "TailwindCss", color: "info" },
      { name: "MySql", color: "warning" },
    ],
    category: "freelance",
    ghLink: "",
    demoLink: "",
  },
  {
    imgPath: absensi,
    title: "Online Presence Website",
    subtitle: "Selfie & GPS Attendance System",
    role: "Full-Stack Developer",
    shortDescription:
      "Attendance system for Duds Space Cafe Semarang with selfie check-ins, real-time GPS verification, and an admin reporting dashboard.",
    description:
      "Built a workforce attendance management system for Duds Space Cafe Semarang using Laravel 10, MySQL, and Bootstrap. Combines selfie check-ins with live GPS validation alongside attendance recaps, overtime, and leave management.",
    keyFeatures: [
      "Selfie-based attendance with live GPS location tracking",
      "Attendance recaps and overtime tracking",
      "Leave and permission request workflows",
      "Admin dashboard for workforce management and reporting",
    ],
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
      { name: "Geo Location", color: "info" },
    ],
    category: "freelance",
    ghLink: "https://github.com/AzisWh/duds-absensi",
    demoLink: "",
  },
  {
    imgPath: choolifah,
    title: "Choolifah Open Course - Intern Project",
    subtitle: "Online Course Platform",
    role: "Full-Stack Intern",
    shortDescription:
      "Full-stack course platform built with React, Redux, Tailwind CSS, Express.js, and PostgreSQL during an internship project.",
    description:
      "Developed frontend and backend features for the Choolifah Open Course platform using PostgreSQL as the database. Implemented controllers, repositories, services, migrations, and seeders with Express.js, alongside a React, Redux, and Tailwind CSS frontend.",
    keyFeatures: [
      "Express.js backend with controller, repository, and service layers",
      "PostgreSQL database migrations and seeders",
      "React pages and reusable components with Tailwind CSS",
      "Redux state management and API integration",
    ],
    tags: [
      { name: "ReactJs", color: "primary" },
      { name: "ExpressJs", color: "success" },
      { name: "TailwindCss", color: "danger" },
      { name: "PostgreSQL", color: "info" },
    ],
    category: "professional",
    ghLink: "https://github.com/AzisWh/Choolifah-Intern-Course",
    demoLink: "",
  },
  {
    imgPath: inraga,
    title: "Inraga Website",
    subtitle: "Sports Venue & Matchmaking Platform",
    role: "Full-Stack Developer",
    shortDescription:
      "P2MW web platform for sports venue rentals and match-finding with Xendit online payment integration.",
    description:
      "Web platform built for the P2MW (Program Pembinaan Mahasiswa Wirausaha) program using Laravel, MySQL, and Bootstrap. Supports sports venue booking, match-finding, and online payment processing via Xendit.",
    keyFeatures: [
      "Sports venue rental booking flow",
      "Opponent matchmaking (looking for battle)",
      "Xendit payment gateway integration",
    ],
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    ghLink: "",
    category: "freelance",
    demoLink: "https://inraga.id/",
  },
  {
    imgPath: labmatics,
    title: "Lab Matics Profile Website",
    subtitle: "University Lab Profile & CMS",
    role: "Full-Stack Developer",
    shortDescription:
      "Profile website for the Udinus Matics laboratory with admin tools to manage content on every page.",
    description:
      "Built the profile website for the Udinus Matics laboratory using Laravel, MySQL, and Bootstrap, equipped with admin features to update and manage content across each page.",
    keyFeatures: [
      "Public laboratory profile pages",
      "Admin dashboard to manage per-page website content",
    ],
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    category: "freelance",
    ghLink: "https://github.com/AzisWh/matics_profile",
    demoLink: "",
  },
  {
    imgPath: digitalist,
    title: "Digitalist Company Profile",
    subtitle: "Headless CMS Company Website",
    role: "Frontend Contributor",
    shortDescription:
      "Company profile website built with Next.js, Tailwind CSS, and Prismic Slice Machine.",
    description:
      "Contributed to building the Digitalist company profile website using Next.js, Tailwind CSS, and Prismic Slice Machine for CMS-driven page sections.",
    keyFeatures: [
      "Next.js frontend styled with Tailwind CSS",
      "Modular CMS content slices via Prismic Slice Machine",
    ],
    tags: [
      { name: "NextJs", color: "primary" },
      { name: "Tailwind", color: "success" },
      { name: "Prismic", color: "danger" },
    ],
    ghLink: "https://github.com/raihanfaiq/digitalist",
    category: "freelance",
    demoLink: "https://digitalist.vercel.app/",
  },
  {
    imgPath: punggur,
    title: "Punggur Besar Profile Website",
    subtitle: "Community Profile Website",
    role: "Frontend Contributor",
    shortDescription:
      "Profile website for Punggur Besar developed collaboratively with Next.js and deployed on Vercel.",
    description:
      "Contributed to building the Punggur Besar public profile website using Next.js and deploying it on Vercel.",
    keyFeatures: [
      "Next.js public profile pages",
      "Production deployment on Vercel",
    ],
    tags: [
      { name: "NextJs", color: "info" },
      { name: "Vercel", color: "success" },
    ],
    category: "freelance",
    ghLink: "https://github.com/raihanfaiq/punggurbesar",
    demoLink: "https://punggurbesar-web.vercel.app/",
  },
  {
    imgPath: poliklinik,
    title: "Polyclinic Website",
    subtitle: "Clinic Consultation & Check-Up System",
    role: "Full-Stack Developer",
    shortDescription:
      "Multi-role clinic web app with separate authentication for admin, doctor, and patient consultation workflows.",
    description:
      "Career guidance final project built with Laravel, MySQL, and Bootstrap. Implements three authentication roles for admin, doctor, and patient accounts to book check-ups, submit medical examinations, and manage clinic records.",
    keyFeatures: [
      "3-role authentication for admin, doctor, and patient",
      "Patient check-up booking with doctors",
      "Doctor examination submission to patients",
      "Central admin management for clinic data",
    ],
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    category: "freelance",
    ghLink: "https://github.com/AzisWh/poliklinik",
    demoLink: "",
  },
];

const MobileAppProjects = [
  {
    imgPath: playon,
    imgWidth: 628,
    imgHeight: 1300,
    title: "Playon App",
    subtitle: "Running Community & GPS Tracking Ecosystem",
    role: "Full-Stack & Mobile Developer",
    shortDescription:
      "3-client running community and GPS tracking platform built on .NET 10, Vue 3, and React Native (Expo SDK 58) with a $0 stack.",
    description:
      "Multi-platform running community management and GPS activity-tracking ecosystem migrated from a monolithic Laravel prototype into a decoupled 3-client architecture on a $0 infrastructure stack. Combines an ASP.NET Core (.NET 10, C#), EF Core 10, and MySQL API deployed on MonsterASP.NET, a Vue 3 and TypeScript operations dashboard for community owners and admins, and a React Native (Expo SDK 58) runner app tested live outdoors on iPhone 16.",
    keyFeatures: [
      "Multi-tenant RBAC with JWT refresh-token rotation and strict web/mobile role separation",
      "Automated 30-day recurring run schedules via .NET BackgroundService with timezone support",
      "Event lifecycle, authenticated poster uploads, mobile RSVP, and race-day admin check-in",
      "Live foreground and iOS background GPS tracking with OpenFreeMap and MapLibre GL JS vector routes",
      "Server-side Haversine distance, < 2m jitter filtering, route downsampling, and .gpx 1.0/1.1 import",
      "Community distance/pace leaderboards (Week, Month, All time) and iOS 26 Liquid Glass telemetry HUD",
    ],
    tags: [
      { name: ".NET 10", color: "primary" },
      { name: "EF Core 10", color: "secondary" },
      { name: "MySQL", color: "warning" },
      { name: "Vue 3", color: "success" },
      { name: "React Native", color: "info" },
      { name: "TypeScript", color: "secondary" },
      { name: "MapLibre GL JS", color: "info" },
    ],
    category: "personal",
    ghLink: "https://github.com/AzisWh/Awurmlayu",
    demoLinks: [
      { label: "Admin Web Demo", url: "https://awurmlayu.vercel.app/login" },
      {
        label: "Download Mobile App",
        url: "https://drive.google.com/drive/folders/1PtclBZPKmk9-auVyHd_Mrgvdlf0Ypt8j?usp=drive_link",
      },
    ],
  },
  {
    imgPath: flutter,
    title: "Integrating API On Flutter",
    subtitle: "Flutter REST API Practice App",
    role: "Mobile Developer",
    shortDescription:
      "Flutter and Dart practice app focused on fetching and displaying REST API endpoints tested with Postman.",
    description:
      "Personal practice project built with Flutter and Dart to learn mobile application development and integrate REST API responses verified with Postman.",
    keyFeatures: [
      "Flutter and Dart mobile screen implementation",
      "REST API fetching and integration tested in Postman",
    ],
    tags: [
      { name: "Dart", color: "info" },
      { name: "Postman", color: "success" },
    ],
    category: "personal",
    ghLink: "https://github.com/AzisWh/fetchapi-flutter",
    demoLink: "",
  },
  {
    imgPath: megamall,
    title: "Mega Mall React Native UI",
    subtitle: "E-Commerce Mobile UI Practice",
    role: "Mobile Developer",
    shortDescription:
      "React Native and TypeScript practice project focused on implementing mobile e-commerce UI layouts.",
    description:
      "Learning project focused on building structured mobile shopping interface screens using React Native and TypeScript (.tsx).",
    keyFeatures: [
      "E-commerce mobile interface layouts in React Native",
      "Typed UI components with TypeScript (.tsx)",
    ],
    tags: [
      { name: "React Native", color: "info" },
      { name: "TypeScript", color: "success" },
    ],
    category: "personal",
    ghLink: "https://github.com/AzisWh/Expo-Go-Courses",
    demoLink: "",
  },
  {
    imgPath: expoapp,
    title: "React Native Mobile App",
    subtitle: "Expo & Firebase Mobile App",
    role: "Mobile Developer",
    shortDescription:
      "React Native and TypeScript mobile app connected to Firebase APIs.",
    description:
      "Mobile application built with React Native and TypeScript, focusing on building app screens and integrating backend data through Firebase.",
    keyFeatures: [
      "React Native and TypeScript mobile app screens",
      "Firebase API integration",
    ],
    tags: [
      { name: "React Native", color: "info" },
      { name: "TypeScript", color: "success" },
      { name: "Firebase", color: "danger" },
    ],
    category: "personal",
    ghLink: "https://github.com/AzisWh/expo-app-fimabeauty",
    demoLink: "",
  },
];

const UIUXProjectsData = [
  {
    imgPath: pungguux,
    title: "Punggur Besar Profile UI/UX Design",
    subtitle: "Website UI/UX Design",
    role: "UI/UX Designer",
    shortDescription:
      "Collaborative website UI/UX design created in Figma for the Punggur Besar profile project.",
    description:
      "Designed the Punggur Besar profile website interface collaboratively with the team in Figma.",
    keyFeatures: ["Collaborative Figma website layout and interface design"],
    category: "uiux",
    tags: [{ name: "Figma", color: "info" }],
    ghLink: "",
    demoLink:
      "https://www.figma.com/design/w3MkSPRrNj1doLaO0ujJLN/desa-punggur-besar?node-id=0-1&t=801qPtDLhTi55sj8-1",
  },
  {
    imgPath: shibals,
    title: "ShibaLibs Mobile App UI Prototyping",
    subtitle: "Mobile App UI Prototype",
    role: "UI/UX Designer",
    shortDescription:
      "Interactive mobile application UI prototype created in Figma for ShibaLibs.",
    description:
      "Interactive mobile app UI prototype designed in Figma for ShibaLibs.",
    keyFeatures: [],
    tags: [{ name: "Figma", color: "info" }],
    category: "uiux",
    ghLink: "",
    demoLink:
      "https://www.figma.com/design/PwZVoFX1g2wc73NHcfyTMR/ShibaLibs?node-id=0-1&t=K4aijjWobCbNf5gT-1",
  },
  {
    imgPath: equalhub,
    title: "EqualHub UI Prototyping",
    subtitle: "Interactive UI Prototype",
    role: "UI/UX Designer",
    shortDescription:
      "Interactive interface prototype created in Figma for EqualHub.",
    description:
      "User interface prototype designed in Figma for EqualHub.",
    keyFeatures: [],
    tags: [{ name: "Figma", color: "info" }],
    category: "uiux",
    ghLink: "",
    demoLink:
      "https://www.figma.com/design/MQBx4a7xj3XpjlSSGNCJ31/EqualHub-prototype?node-id=0-1&t=GQ4GJLMwr7Oxn68L-1",
  },
];

const allProjects = [
  ...ProffesionalProjectsData,
  ...WebsiteProjectsData,
  ...MobileAppProjects,
  ...UIUXProjectsData,
];

const projectGroups = [
  { title: "Professional Projects", category: "professional" },
  { title: "Freelance Projects", category: "freelance" },
  { title: "Personal & Learning Projects", category: "personal" },
  { title: "UI/UX Projects", category: "uiux" },
].map((group) => ({
  ...group,
  projects: allProjects
    .filter((project) => project.category === group.category)
    .map((project, index) => ({
      ...project,
      projectNumber: index + 1,
    })),
}));

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <p style={{ color: "white" }}>Projects I have worked on.</p>
      </Container>
      {projectGroups.map((group) => (
        <Container key={group.category}>
          <h1 className="project-heading">{group.title}</h1>
          {group.projects.length ? (
            <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
              {group.projects.map((project) => (
                <Col key={project.title} md={6} className="project-card">
                  <ProjectCard
                    {...project}
                    onViewDetail={() => setSelectedProject(project)}
                    onPreviewImage={() => setPreviewProject(project)}
                  />
                </Col>
              ))}
            </Row>
          ) : (
            <p className="project-classification-note">
              No projects are currently marked in this group.
            </p>
          )}
        </Container>
      ))}
      <ProjectDetailModal
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
        project={selectedProject}
      />
      <ProjectImageModal
        show={Boolean(previewProject)}
        onHide={() => setPreviewProject(null)}
        project={previewProject}
      />
    </Container>
  );
}

export default Projects;
