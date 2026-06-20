export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-20 text-center relative">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle mx-auto">{subtitle}</p>}
      <div className="mt-8 flex justify-center gap-1">
        <div className="w-12 h-[1px] bg-brand-500/30" />
        <div className="w-1 h-[1px] bg-brand-500" />
        <div className="w-12 h-[1px] bg-brand-500/30" />
      </div>
    </div>
  )
}
