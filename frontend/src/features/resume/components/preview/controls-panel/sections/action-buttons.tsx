import { Save, X, Sparkles, Download, Edit, Loader2 } from 'lucide-react'
import { Button } from '@/shared/components/ui'
import { useResumePreviewContext } from '../../../../context'

export function ActionButtons() {
  const {
    isEditMode,
    isRegenerating,
    handleSaveChanges,
    handleCancelEdit,
    handleRegenerateAI,
    handleDownload,
    handleEnterEditMode
  } = useResumePreviewContext()

  const baseBtn = 'w-full py-6 text-base'
  const primaryBtn = `${baseBtn} bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold shadow-md`
  const outlineBtn = `${baseBtn} !border-2 !border-gray-200 !bg-white hover:!bg-accent hover:!text-accent-foreground hover:!border-accent text-foreground`
  const aiBtn = `${baseBtn} !border-2 !border-[#e9d5ff] !bg-white text-[#7e22ce] hover:!bg-[#faf5ff] hover:!text-[#7e22ce]`
  const disabledBtn = `${baseBtn} opacity-50 cursor-not-allowed`

  const regenerateButton = {
    label: isRegenerating ? 'Regenerando...' : 'Regenerar resumo com IA',
    icon: isRegenerating ? Loader2 : Sparkles,
    onClick: handleRegenerateAI,
    className: isRegenerating ? `${aiBtn} ${disabledBtn}` : aiBtn,
    variant: 'outline' as const,
    disabled: isRegenerating,
    iconClassName: isRegenerating ? 'w-5 h-5 mr-2 animate-spin' : 'w-5 h-5 mr-2'
  }

  const editModeActions = [
    {
      label: 'Salvar alterações',
      icon: Save,
      onClick: handleSaveChanges,
      className: primaryBtn,
      variant: 'default' as const,
      disabled: isRegenerating,
      iconClassName: 'w-5 h-5 mr-2'
    },
    {
      label: 'Cancelar',
      icon: X,
      onClick: handleCancelEdit,
      className: outlineBtn,
      variant: 'outline' as const,
      disabled: isRegenerating,
      iconClassName: 'w-5 h-5 mr-2'
    },
    regenerateButton
  ]

  const defaultActions = [
    {
      label: 'Baixar PDF',
      icon: Download,
      onClick: handleDownload,
      className: primaryBtn,
      variant: 'default' as const,
      disabled: isRegenerating,
      iconClassName: 'w-5 h-5 mr-2'
    },
    {
      label: 'Editar informações',
      icon: Edit,
      onClick: handleEnterEditMode,
      className: outlineBtn,
      variant: 'outline' as const,
      disabled: isRegenerating,
      iconClassName: 'w-5 h-5 mr-2'
    },
    regenerateButton
  ]

  const actions = isEditMode ? editModeActions : defaultActions

  return (
    <div className="space-y-3">
      {actions.map(
        ({
          label,
          icon: Icon,
          onClick,
          className,
          variant,
          disabled,
          iconClassName
        }) => (
          <Button
            key={label}
            onClick={onClick}
            variant={variant}
            className={className}
            disabled={disabled}
          >
            <Icon className={iconClassName} />
            {label}
          </Button>
        )
      )}
    </div>
  )
}
