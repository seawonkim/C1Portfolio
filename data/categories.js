// The work categories in the header menu. Each lists project slugs from data/work.js, in order;
// a project can sit in more than one category.
export const categories = [
  {
    slug: "3d",
    label: "3D",
    color: "#7ce0c3",
    blurb: "3D animation, sculpting, printing and spaces — from a melting-marshmallow film to toy figures and a full exhibition model.",
    projects: ["lg-wonder-box", "itp-camp", "experience-in-space"],
  },
  {
    slug: "game",
    label: "Game",
    color: "#ff9fd0",
    blurb: "Game art and game design: concept art, pixel art, game jams and an AI puzzle game.",
    projects: ["saligia", "memory-bubble-store", "project-jam-plant", "eva-terminal"],
  },
  {
    slug: "branding",
    label: "Branding",
    color: "#ffd84d",
    blurb: "Identities, packaging and print — brand systems that work on a shelf, a screen and a gallery wall.",
    projects: ["ratronics", "experience-in-space"],
  },
  {
    slug: "illustration",
    label: "Illustration",
    color: "#a9b8ff",
    blurb: "Digital paintings, picture books, prints and game concept art.",
    projects: ["illustration", "saligia"],
  },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
