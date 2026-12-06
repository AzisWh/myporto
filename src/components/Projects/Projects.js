import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import flutter from "../../Assets/Projects/apiflutter.png";
import Particle from "../Particle";
import punggur from "../../Assets/Projects/punggur.png";
import absensi from "../../Assets/Projects/absensi.png";
import inraga from "../../Assets/Projects/inraga.jpeg";
import labmatics from "../../Assets/Projects/labmatics.png";
import jwtauth from "../../Assets/Projects/jwtauth.png";
import digitalist from "../../Assets/Projects/digitalist.png";
import expoapp from "../../Assets/Projects/expoapp.png";
import poliklinik from "../../Assets/Projects/poliklinik.png";
import pungguux from "../../Assets/Projects/punggurux.png";
import equalhub from "../../Assets/Projects/equalhub.png";
import shibals from "../../Assets/Projects/shibals.png";
import choolifah from "../../Assets/Projects/choolifah.png";
import postman from "../../Assets/Projects/postman.png";
import megamall from "../../Assets/Projects/megamall.jpeg";
import inosustain from "../../Assets/Projects/inosustain.png";
import ken from "../../Assets/Projects/ken.png";
import fazzress from "../../Assets/Projects/fazzress.png";
import mkm from "../../Assets/Projects/mkm.png";
import liriq from "../../Assets/Projects/liriq.png";
import zsmart from "../../Assets/Projects/zsmart.png";

const ProffesionalProjectsData = [
  {
    imgPath: ken,
    title: "Pukado ERP System",
    description:
      "Working as a programmer at Ken Solusindo, I am developing an ERP system using Webix for the frontend and CodeIgniter 4 as the backend framework, with PostgreSQL as the database. My responsibilities include building core ERP modules, optimizing system workflows, and ensuring seamless integration across different business processes. This role allows me to collaborate in a dynamic team environment to deliver efficient and scalable enterprise solutions.",
    tags: [
      { name: "Webix", color: "primary" },
      { name: "CodeIgniter 4", color: "success" },
      { name: "PostgreSQL", color: "info" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "#",
  },
  {
    imgPath: zsmart,
    title: "Zurich Agent Pro Mobile",
    description:
      "Zurich Agent Pro Mobile is a cross-platform application that helps insurance agents manage leads, prepare insurance illustrations, and submit digital policy applications (SPAJ). The app includes dynamic forms, premium and rider calculations, document capture with OCR, and local data synchronization to support field workflows. Built with React Native, it also provides OTP, PIN, and biometric authentication.",
    tags: [
      { name: "React Native", color: "primary" },
      { name: "TypeScript", color: "success" },
      { name: "Offline Mode", color: "info" },
      { name: "Sentry", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "#",
  },
  {
    imgPath: mkm,
    title: "MKM E-Delivey Note",
    description:
      "Developing a React Native mobile application for MKM's E-Delivery Note (E-DN) workflow. The app supports delivery note approvals, photo evidence, digital signatures, and real-time driver location tracking from dispatch through recipient confirmation. I work on integrating the app with MKM APIs and Firebase Realtime Database, while using Sentry to monitor production errors.",
    tags: [
      { name: "React Native", color: "primary" },
      { name: "TypeScript", color: "secondary" },
      { name: "Firebase", color: "info" },
      { name: "Sentry", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "#",
  },
  {
    imgPath: liriq,
    title: "LIRIQ Mobile App",
    description:
      "Developing Liriq, a React Native and TypeScript inventory management app with RFID and barcode scanning. Building mobile workflows for MapTag and inbound/outbound jobs, including item verification, tag remapping, and Work Queue integration. Also improving offline data handling and synchronization for field operations.",
    tags: [
      { name: "React Native", color: "primary" },
      { name: "C72 Device", color: "info" },
      { name: "TypeScript", color: "secondary" },
      { name: "Offline Mode", color: "warning" },
    ],
    category: "professional",
    ghLink: "",
    demoLink: "#",
  },
];
const WebsiteProjectsData = [
  {
    imgPath: fazzress,
    title: "Fazzress Ai Agent",
    description:
      "Developed the frontend of Fazzress, an AI-powered customer service agent platform for businesses in Indonesia that manages the entire customer journey from initial chat to payment | Built and maintained admin and client dashboards using React.js (Vite) with clean architecture, reusable components, and custom hooks | Integrated multiple microservices (AI, chat, admin, billing) to enable real-time responses, automated follow-ups, and seamless in-chat transactions | Focused on delivering efficient, consistent, and scalable user experiences across the platform.",
    tags: [{ name: "ReactJs", color: "primary" }],
    ghLink: "",
    category: "freelance",
    demoLink: "#",
  },
  {
    imgPath: inosustain,
    title: "Inosustain Company Profile",
    description:
      "I developed both frontend and backend featuresusing MySql as the database | I implemented MVC  Sctructures, JWT Auth, CRUD Function using Laravel 10 the Backend | I worked with React-vite, utilizing component utilities, pages styled with Tailwind CSS, and state managementwith Redux. I also integrated API and libraries.",
    tags: [
      { name: "ReactJs", color: "primary" },
      { name: "Laravel", color: "success" },
    ],
    category: "freelance",
    ghLink: "",
    demoLink: "#",
  },
  {
    imgPath: absensi,
    title: "Online Presence Website",
    description:
      "Developed a comprehensive attendance management system for Duds Space Café Semarang using Laravel 10 and MySQL. The system implements selfie-based attendance with real-time GPS location tracking to ensure accurate and secure check-ins. Additional features include attendance recaps, overtime tracking, leave and permission requests, and an admin dashboard for efficient workforce management and reporting.",
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
      { name: "Geo Location", color: "info" },
    ],
    ghLink: "https://github.com/AzisWh/duds-absensi",
    demoLink: "#",
  },
  {
    imgPath: choolifah,
    title: "Choolifah Open Course - Intern Project",
    description:
      "I developed both frontend and backend featuresusing PostgreSQL as the database | I implemented controllers, repositories, services, migrations, and seeders using Express.jsfor the Backend | I worked with React.js, utilizing component utilities, pages styled with Tailwind CSS, and state managementwith Redux. I also integrated API and libraries.",
    tags: [
      { name: "ReactJs", color: "primary" },
      { name: "ExpressJs", color: "success" },
      { name: "TailwindCss", color: "danger" },
    ],
    category: "professional",
    ghLink: "https://github.com/AzisWh/Choolifah-Intern-Course",
    demoLink: "#",
  },
  {
    imgPath: inraga,
    title: "Inraga Website",
    description:
      "P2MW (Program Pembinaan Mahasiswa Wirausaha) Website, have main features (rent, looking for battle ) with payment integration using xendit.",
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    ghLink: "#",
    category: "freelance",
    demoLink: "https://inraga.id/",
  },
  {
    imgPath: labmatics,
    title: "Lab Matics Profile Website",
    description:
      "Developing a website for the Udinus Matics lab which has admin features to manage the content of each page on the website.",
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    category: "freelance",
    ghLink: "https://github.com/AzisWh/matics_profile",
    demoLink: "#",
  },
  {
    imgPath: digitalist,
    title: "Digitalist Company Profile",
    description:
      "Contributed to the development of the digitalist company profile website using nextjs and prismic slice machine.",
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
    description: "Building Website as a contributor using NextJs and Vercel.",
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
    title: "Polyclinic Website (career guidance final project lectures)",
    description:
      "Develop a polyclinic website, has 3 auth for doctor and patient admins with features to check patients with doctors, submit check-ups to patients and manage all data on the admin.",
    tags: [
      { name: "Laravel", color: "primary" },
      { name: "MySql", color: "success" },
      { name: "Bootstrap", color: "danger" },
    ],
    category: "freelance",
    ghLink: "https://github.com/AzisWh/poliklinik",
    demoLink: "#",
  },
];

const MobileAppProjects = [
  {
    imgPath: flutter,
    title: "Integrating API On Flutter ",
    description:
      "Practicing my skills in developing applications with Dart as well as implementing APIs into the applications created.",
    tags: [
      { name: "Dart", color: "info" },
      { name: "Postman", color: "success" },
    ],
    ghLink: "https://github.com/AzisWh/fetchapi-flutter",
    demoLink: "#",
  },
  {
    imgPath: megamall,
    title: "Mega Mall React Native UI",
    description:
      "Practicing my skills in developing App UI using React Native (tsx).",
    tags: [
      { name: "React Native", color: "info" },
      { name: "TypeScript", color: "success" },
    ],
    ghLink: "https://github.com/AzisWh/Expo-Go-Courses",
    demoLink: "#",
  },
  {
    imgPath: expoapp,
    title: "React Native Mobile App",
    description:
      "Developing applications with React Native and integrating APIs using Firebase.",
    tags: [
      { name: "React Native", color: "info" },
      { name: "TypeScript", color: "success" },
      { name: "Firebase", color: "danger" },
    ],
    ghLink: "https://github.com/AzisWh/expo-app-fimabeauty",
    demoLink: "#",
  },
];

const UIUXProjectsData = [
  {
    imgPath: pungguux,
    title: "Punggur Besar Profile UI/UX Design",
    description: "develop website design with team.",
    category: "uiux",
    tags: [{ name: "Figma", color: "info" }],
    ghLink: "#",
    demoLink:
      "https://www.figma.com/design/w3MkSPRrNj1doLaO0ujJLN/desa-punggur-besar?node-id=0-1&t=801qPtDLhTi55sj8-1",
  },
  {
    imgPath: shibals,
    title: "ShibaLibs Mobile App UI Prototyping",
    description: "",
    tags: [{ name: "Figma", color: "info" }],
    category: "uiux",
    ghLink: "#",
    demoLink:
      "https://www.figma.com/design/PwZVoFX1g2wc73NHcfyTMR/ShibaLibs?node-id=0-1&t=K4aijjWobCbNf5gT-1",
  },
  {
    imgPath: equalhub,
    title: "EqualHub UI Prototyping",
    description: "",
    tags: [{ name: "Figma", color: "info" }],
    ghLink: "#",
    category: "uiux",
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
  { title: "Personal & Learning Projects", category: null },
  { title: "UI/UX Projects", category: "uiux" },
].map((group) => ({
  ...group,
  projects: allProjects.filter((project) =>
    group.category ? project.category === group.category : !project.category,
  ),
}));

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <p style={{ color: "white" }}>Projects I have worked on.</p>
      </Container>
      {projectGroups.map((group) => (
        <Container key={group.category || "unclassified"}>
          <h1 className="project-heading">{group.title}</h1>
          {group.category === null && (
            <p className="project-classification-note">
              Category unclear from the current project information. Assign each
              project to Professional or Freelance in its data.
            </p>
          )}
          {group.projects.length ? (
            <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
              {group.projects.map((project) => (
                <Col key={project.title} md={6} className="project-card">
                  <ProjectCard {...project} />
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
    </Container>
  );
}

export default Projects;
