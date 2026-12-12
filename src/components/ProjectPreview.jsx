/*
 * Project screenshots live in src/assets/projects/; a project's `image` names the file.
 * Vite bundles every file in that folder, so adding a screenshot needs no import here.
 */
const screenshots = import.meta.glob('../assets/projects/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});

export default function ProjectPreview({ project, className = '' }) {
  const src = project.image ? screenshots[`../assets/projects/${project.image}`] : null;

  if (!src) {
    // no screenshot yet: a quiet, branded placeholder
    return (
      <div
        className={`grid aspect-16/10 w-full place-items-center bg-paper-light font-display text-2xl font-bold text-ink-soft ${className}`}
      >
        {project.title}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${project.title} — screenshot of the live site`}
      width="1440"
      height="900"
      loading="lazy"
      decoding="async"
      className={`block aspect-16/10 w-full object-cover object-left-top ${className}`}
    />
  );
}
