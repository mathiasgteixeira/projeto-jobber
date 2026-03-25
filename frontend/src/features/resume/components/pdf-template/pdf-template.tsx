import { Separator } from '@/shared/components/ui'
import { useResumePreviewContext } from '../../context'
import { ResumePdfTemplateHeader } from './sections'
import {
  ResumePdfTemplateSummary,
  ResumePdfTemplateSkills,
  ResumePdfTemplateExperiences,
  ResumePdfTemplateFooterNote
} from './sections'

export function ResumePdfTemplate() {
  const { data } = useResumePreviewContext()

  return (
    <div
      className="bg-white shadow-2xl mx-auto"
      style={{ width: '210mm', minHeight: '297mm', maxWidth: '100%' }}
    >
      <div className="p-12 space-y-6">
        <ResumePdfTemplateHeader />

        <ResumePdfTemplateSummary />

        <Separator className="my-4" />

        <ResumePdfTemplateSkills />

        <Separator className="my-4" />

        <ResumePdfTemplateExperiences />

        {data.experiences.length > 0 && <ResumePdfTemplateFooterNote />}
      </div>
    </div>
  )
}
