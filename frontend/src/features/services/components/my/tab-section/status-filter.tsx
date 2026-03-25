'use client'

import {
  type ServiceStatusFilter,
  SERVICE_STATUS_FILTER_OPTIONS,
  ServiceStatusFilterLabel
} from './constants'

export { ServiceStatusFilter }

type StatusFilterProps = {
  value: ServiceStatusFilter
  onChange: (status: ServiceStatusFilter) => void
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground mr-1">Status:</span>
      {SERVICE_STATUS_FILTER_OPTIONS.map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => onChange(status)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
            value === status
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-background hover:bg-muted border-border text-muted-foreground'
          }`}
        >
          {ServiceStatusFilterLabel[status]}
        </button>
      ))}
    </div>
  )
}
