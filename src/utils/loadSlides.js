
/**
 * Automatically discover all case study images.
 * Supported formats: PNG, JPG, JPEG, WEBP, AVIF.
 */

const imageModules = import.meta.glob(
  "../assets/case-studies/**/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export function loadSlides(projectSlug) {
  const projectFolder = `/case-studies/${projectSlug}/`;

  return Object.entries(imageModules)
    .filter(([path]) => path.includes(projectFolder))

    // Sort slides numerically by filename.
    .sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )

    // Generate the slide array automatically.
    .map(([path, src], index) => ({
      id: `${projectSlug}-${index + 1}`,
      src,
      filename: path.split("/").pop(),
      slideNumber: index + 1,
      alt: `${projectSlug} case study slide ${index + 1}`,
    }));
}

export function getSlideCount(projectSlug) {
  return loadSlides(projectSlug).length;
}

export default loadSlides;
