const base = import.meta.env.BASE_URL;

export const foldersUrl = `${base}?dossiers=1`;

export function projectUrl(slug) {
  return `${base}?${new URLSearchParams({ projet: slug })}`;
}
