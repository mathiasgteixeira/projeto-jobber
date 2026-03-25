import { LucideIcon } from 'lucide-react'

export function CategoryIcon({ IconMapped }: { IconMapped: LucideIcon }) {
  return (
    <div className="absolute top-4 right-4 pointer-events-none">
      <IconMapped
        className="h-16 w-16 text-[#E6EDEF] opacity-70"
        strokeWidth={1.5}
      />
    </div>
  )
}
