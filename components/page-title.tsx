interface PageTitleProps {
  title: string
  description?: string
}

export function PageTitle({ title, description }: PageTitleProps) {
  return (
    <div className="mb-12 text-center">
      <h1 className="text-4xl font-bold text-white mb-4">{title}</h1>
      {description && <p className="text-xl text-white/70 max-w-2xl mx-auto">{description}</p>}
    </div>
  )
}
