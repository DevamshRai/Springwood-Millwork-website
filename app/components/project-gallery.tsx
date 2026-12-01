import "./project-gallery.css";

export type PublishedProject = {
  title: string;
  category: string;
  location?: string;
  href?: string;
  image: {
    src: string;
    srcSet?: string;
    width: number;
    height: number;
    alt: string;
  };
};

export function ProjectGallery({ projects }: { projects: readonly PublishedProject[] }) {
  if (projects.length === 0) {
    return <p className="project-gallery-empty">Project photos and details are pending approval.</p>;
  }

  return (
    <ul className="project-gallery" role="list">
      {projects.map(({ title, category, location, href, image }) => (
        <li key={image.src}>
          <figure>
            <img {...image} loading="lazy" sizes="(max-width: 640px) 100vw, 55vw" />
            <figcaption>
              <p>{location ? `${category} · ${location}` : category}</p>
              <h3>{href ? <a href={href}>{title} <span aria-hidden="true">↗</span></a> : title}</h3>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
