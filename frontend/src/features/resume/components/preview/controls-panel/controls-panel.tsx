import { Card, CardContent } from '@/shared/components/ui'
import { Separator } from '@/shared/components/ui'
import { useResumePreviewContext } from '../../../context'
import {
  ActionButtons,
  PreviewStats,
  CurriculumControlsPanelTitle,
  CurriculumControlsPanelTip
} from './sections'

const CONTENT = {
  edit: {
    title: 'Editando currículo',
    description: 'Faça as alterações desejadas e clique em "Salvar alterações".'
  },
  preview: {
    title: 'Pré-visualização do currículo',
    description: 'Este currículo será exportado em formato PDF profissional.'
  }
}

export function PreviewControlsPanel() {
  const { isEditMode } = useResumePreviewContext()
  const { title, description } = isEditMode ? CONTENT.edit : CONTENT.preview

  return (
    <div className="w-80 shrink-0">
      <div className="sticky top-24">
        <Card className="shadow-lg border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <CurriculumControlsPanelTitle
              title={title}
              description={description}
            />

            <Separator />

            <PreviewStats />

            <Separator />

            <ActionButtons />

            <CurriculumControlsPanelTip />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
