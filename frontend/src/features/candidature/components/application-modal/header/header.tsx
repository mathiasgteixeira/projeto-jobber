import {
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/shared/components/ui/dialog'
import { APPLICATION_MODAL_LABELS } from '../constants'

type ApplicationModalHeaderProps = {
  isEditMode?: boolean
}

export function ApplicationModalHeader(props: ApplicationModalHeaderProps) {
  const { isEditMode } = props

  const getHeaderTexts = () => {
    if (isEditMode)
      return {
        title: APPLICATION_MODAL_LABELS.title.edit,
        description: APPLICATION_MODAL_LABELS.description.edit
      }

    return {
      title: APPLICATION_MODAL_LABELS.title.create,
      description: APPLICATION_MODAL_LABELS.description.create
    }
  }

  const { title, description } = getHeaderTexts()

  return (
    <DialogHeader>
      <DialogTitle className="text-2xl text-[#0d4a5f]">{title}</DialogTitle>

      <DialogDescription className="text-base pt-2">
        {description}
      </DialogDescription>
    </DialogHeader>
  )
}
