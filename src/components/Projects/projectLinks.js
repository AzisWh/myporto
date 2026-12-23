export function getValidDemoLinks(project) {
  if (!project) {
    return [];
  }

  if (Array.isArray(project.demoLinks)) {
    return project.demoLinks
      .filter((item) => item && item.url && item.url.trim() && item.url !== "#")
      .map((item) => ({
        label: item.label || "Live Demo",
        url: item.url.trim(),
      }));
  }

  if (project.demoLink && project.demoLink.trim() && project.demoLink !== "#") {
    return [{ label: "Live Demo", url: project.demoLink.trim() }];
  }

  return [];
}

export function getValidGithubLink(project) {
  if (!project || !project.ghLink) {
    return "";
  }
  const trimmed = project.ghLink.trim();
  return trimmed && trimmed !== "#" ? trimmed : "";
}
