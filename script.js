const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const projectGrid = document.querySelector("#project-grid");
const projectStatus = document.querySelector("#project-status");

function isProject(project) {
  return project !== null
    && typeof project === "object"
    && typeof project.image === "string"
    && project.image.trim() !== ""
    && typeof project.title === "string"
    && project.title.trim() !== ""
    && typeof project.desc === "string"
    && project.desc.trim() !== "";
}

function renderProject(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const image = document.createElement("img");
  image.className = "project-image";
  image.src = project.image;
  image.alt = project.title;
  image.loading = "lazy";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.desc;

  card.append(image, title, description);
  projectGrid.append(card);
}

async function loadProjects() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) {
      throw new Error(`Could not load projects.json (${response.status}).`);
    }

    const projects = await response.json();
    if (!Array.isArray(projects) || !projects.every(isProject)) {
      throw new Error("projects.json must be an array of projects with image, title, and desc strings.");
    }

    projects.forEach(renderProject);
    projectStatus.textContent = projects.length
      ? ""
      : "No projects yet. Add one to projects.json to show it here.";
    projectStatus.hidden = projects.length > 0;
  } catch (error) {
    projectStatus.hidden = false;
    projectStatus.textContent = "Projects could not be loaded. Check projects.json and try again.";
    console.error(error);
  }
}

loadProjects();
