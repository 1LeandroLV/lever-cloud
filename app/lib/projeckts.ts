export type ProjectStatus = "live" | "building";

export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  status: ProjectStatus;
  statusText: string;
  tech: string[];
  website?: string;
};

export const projects: Project[] = [
  {
    slug: "k-golv-stadservice",
    title: "K Golv & Städservice",
    category: "Bokningssystem & företagsplattform",
    image: "/kgolv-preview.png",
    description:
      "Komplett digital plattform för ett riktigt serviceföretag med premium hemsida, kundbokning, betalningar, adminpanel och personalsystem.",
    status: "live",
    statusText: "Live kundprojekt",
    tech: ["Next.js", "TypeScript", "Supabase", "Stripe"],
    website: "https://www.kgolvstadservice.se",
  },

  {
    slug: "nytt-projekt",
    title: "Nytt projekt",
    category: "Digital plattform",
    image: "/project-placeholder.png",
    description:
      "Ett större digitalt projekt som just nu utvecklas. Fullständig case study publiceras när projektet är färdigställt.",
    status: "building",
    statusText: "Under utveckling",
    tech: ["Next.js", "TypeScript", "Cloud"],
  },
];