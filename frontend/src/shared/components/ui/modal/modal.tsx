'use client'

import { useEffect } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'
import { cn } from '@/shared/lib'

const modalOverlayVariants = cva(
  'fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200'
)

const modalContentVariants = cva(
  'relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg md:w-full animate-in fade-in modal-zoom-in duration-200',
  {
    variants: {
      size: {
        default: 'max-w-lg',
        sm: 'max-w-sm',
        lg: 'max-w-2xl'
      }
    },
    defaultVariants: {
      size: 'default'
    }
  }
)

type ModalProps = React.ComponentProps<'div'> &
  VariantProps<typeof modalContentVariants> & {
    isOpen: boolean
    onClose: () => void
    title?: string
  }

function Modal({
  isOpen,
  onClose,
  title,
  className,
  children,
  size,
  ...props
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className={modalOverlayVariants()}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        data-slot="modal"
        className={cn(modalContentVariants({ size, className }))}
        {...props}
      >
        <div className="flex flex-col space-y-1.5 text-center sm:text-left mb-2">
          {title && (
            <h2 className="text-lg font-semibold leading-none tracking-tight text-foreground">
              {title}
            </h2>
          )}

          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  )
}

export { Modal, modalContentVariants }
