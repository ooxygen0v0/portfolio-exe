function ProjectIllustration({ src, copy }) {
  if (!src || !copy) return null

  return (
    <figure className="mt-4">
      <img
        src={`${import.meta.env.BASE_URL}${src}`}
        alt={copy.alt}
        width={960}
        height={540}
        loading="lazy"
        className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700"
      />
      <figcaption className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {copy.caption}
      </figcaption>
    </figure>
  )
}

export default ProjectIllustration
