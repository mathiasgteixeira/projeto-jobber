import { ArrowLeft, Loader2, Save } from 'lucide-react'
import { Button } from '@/shared'

type FormActionsProps = {
  onCancel: () => void
  isSubmitting: boolean
}

export function FormActions(props: FormActionsProps) {
  const { onCancel, isSubmitting } = props

  return (
    <div className="pt-4 flex flex-col-reverse sm:flex-row gap-3">
      <Button
        type="button"
        variant="outline"
        className="w-full sm:w-auto"
        onClick={onCancel}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:flex-1 bg-[#0d4a5f] hover:bg-[#0d4a5f]/90"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Save className="w-4 h-4 mr-2" />
        )}
        Salvar alterações
      </Button>
    </div>
  )
}
