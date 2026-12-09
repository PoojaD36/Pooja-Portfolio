
export interface Project {
  title: string;
  type: "Professional" | "Personal";
  description: string;
  technologies: string[];
  category: string;
}

export const projects: Project[] = [
  {
    title: "HRMS Platform",
    type: "Professional",
    category: "Human Resource Management",
    description:
      "Worked on backend modules covering employee management, attendance, timesheets, recruitment, payroll workflows, document management and reporting.",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "REST APIs",
      "Eloquent ORM",
    ],
  },
  {
    title: "Healthcare / DME Application",
    type: "Professional",
    category: "Healthcare",
    description:
      "Contributed to backend API development and business workflows for a healthcare and durable medical equipment application.",
    technologies: [
      "PHP",
      "Laravel",
      "Database Management",
      "REST APIs",
    ],
  },
  {
    title: "Restaurant & Food Ordering System",
    type: "Personal",
    category: "Restaurant Management",
    description:
      "Developed a backend system for restaurant management and online food ordering, including menu management, multi-restaurant browsing, cart workflows and order processing.",
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    title: "UCruise",
    type: "Professional",
    category: "Cab Scheduling",
    description:
      "Worked on backend development for cab scheduling and related operational workflows.",
    technologies: [
      "PHP",
      "Laravel",
      "REST APIs",
    ],
  },
  {
    title: "ShiftCare",
    type: "Professional",
    category: "Scheduling & Invoicing",
    description:
      "Contributed to scheduling and invoice-related backend functionality and business workflows.",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "REST APIs",
    ],
  },
];
