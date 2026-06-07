export default function SkillItem({ name, years }) {
  return (
    <div className="flex items-center py-2.5 border-b border-glass-border/50 last:border-0">
      <span className="text-body-text text-sm">{name}</span>
    </div>
  )
}

