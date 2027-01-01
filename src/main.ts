interface Skill {
  name: string;
}

interface Project {
  title: string;
  description: string;
  link: string;
}

const skills: Skill[] = [
  { name: "TypeScript" },
  { name: "HTML & CSS" },
  { name: "JavaScript" },
  { name: "Git" },
];

const projects: Project[] = [
  {
    title: "Todo App",
    description: "A small todo list built with TypeScript and the DOM API.",
    link: "#",
  },
  {
    title: "This Portfolio",
    description:
      "The page you're looking at right now — built while learning TypeScript.",
    link: "#",
  },
];

function renderSkills(): void {
  const container = document.querySelector<HTMLDivElement>("#skillsList");
  if (!container) return;

  for (const skill of skills) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = skill.name;
    container.appendChild(tag);
  }
}

function renderProjects(): void {
  const container = document.querySelector<HTMLDivElement>("#projectsList");
  if (!container) return;

  for (const project of projects) {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "View project →";

    card.append(title, desc, link);
    container.appendChild(card);
  }
}

function applyTheme(isDark: boolean): void {
  document.body.classList.toggle("dark", isDark);
  const button = document.querySelector<HTMLButtonElement>("#themeToggle");
  if (button) {
    button.textContent = isDark ? "☀️" : "🌙";
  }
}

function getInitialTheme(): boolean {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function setupThemeToggle(): void {
  const isDark = getInitialTheme();
  applyTheme(isDark);

  const button = document.querySelector<HTMLButtonElement>("#themeToggle");
  button?.addEventListener("click", () => {
    const nowDark = !document.body.classList.contains("dark");
    applyTheme(nowDark);
    localStorage.setItem("theme", nowDark ? "dark" : "light");
  });
}

function setFooter(): void {
  const footer = document.querySelector<HTMLParagraphElement>("#footerText");
  if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = `© ${year} Yagami Light Built with TypeScript.`;
  }
}

renderSkills();
renderProjects();
setupThemeToggle();
setFooter();
