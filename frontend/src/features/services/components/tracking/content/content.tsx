import { ServiceTrackingContentTitle } from './title'
import { ServiceTrackingProgressBar } from './progress-bar'
import { useCallback, useEffect, useState } from 'react'
import { ServiceRole, StatusType } from '../../../enums'
import { Service } from '../../../types'
import { ServiceTrackingContentServiceInfoCard } from './service-info-card'
import { progressBarSteps } from '../../../constants'
import { ServiceTrackingContentActionButtons } from './action-buttons'
import { TrackingContentInfoService } from './info-service'
import { servicesApi } from '../../../api/services.client'
import { toast } from 'sonner'
import { CheckCircleIcon, Clock } from 'lucide-react'
import { Card, CardContent } from '@/shared/components/ui/card'
import { CompletionCelebration } from './completion-celebration'
import {
  ReviewModal,
  ReviewBanner,
  ReviewCard
} from '@/features/reviews/components'
import {
  useMyServiceReview,
  useReceivedServiceReview
} from '@/features/reviews'
import { playSuccessSound } from '@/shared/lib'

type ServiceTrackingContentProps = {
  service: Service
  role: ServiceRole
}

export function ServiceTrackingContent(props: ServiceTrackingContentProps) {
  const { service: serviceProp, role } = props

  const [service, setService] = useState<Service>(serviceProp)
  const [showCompletionCelebration, setShowCompletionCelebration] =
    useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const {
    review: existingReview,
    loading: reviewLoading,
    refetch: refetchReview
  } = useMyServiceReview(serviceProp.id)
  const { review: receivedReview, loading: receivedLoading } =
    useReceivedServiceReview(serviceProp.id)

  useEffect(() => {
    setService(serviceProp)
  }, [serviceProp])

  const openReviewModalAfterCelebration = useCallback(() => {
    setShowCompletionCelebration(false)
    setShowReviewModal(true)
  }, [])

  const currentStatus = service.status

  const currentStepIndex = progressBarSteps.findIndex(
    (step) => step.status === currentStatus
  )

  const handleMarkAsCompleted = async () => {
    try {
      const updated = await servicesApi.confirmFinishService(service.id)
      setService(updated)
      playSuccessSound()
      toast.success('Serviço marcado como concluído.', {
        description: 'O contratante foi notificado e irá revisar o trabalho.',
        icon: <CheckCircleIcon className="w-4 h-4" />
      })
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Erro ao marcar como concluído'
      )
      console.error(error)
    }
  }

  const handleConfirmCompletion = async () => {
    try {
      const updated = await servicesApi.confirmFinishService(service.id)
      setService(updated)
      toast.success('Serviço finalizado!', {
        description: 'O pagamento será liberado em até 24 horas.',
        icon: <CheckCircleIcon className="w-4 h-4" />
      })
      setShowCompletionCelebration(true)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Erro ao confirmar conclusão'
      )
      console.error(error)
    }
  }

  return (
    <>
      {showCompletionCelebration && (
        <CompletionCelebration onComplete={openReviewModalAfterCelebration} />
      )}

      {!existingReview && (
        <ReviewModal
          open={showReviewModal}
          onOpenChange={setShowReviewModal}
          role={role}
          serviceId={service.id}
          onSuccess={refetchReview}
        />
      )}

      <ServiceTrackingContentTitle />

      <ServiceTrackingProgressBar currentStepIndex={currentStepIndex} />
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <ServiceTrackingContentServiceInfoCard service={service} />

          <ServiceTrackingContentActionButtons
            currentStatus={currentStatus}
            role={role}
            onMarkAsCompleted={handleMarkAsCompleted}
            onConfirmCompletion={handleConfirmCompletion}
            service={service}
          />

          {service.status === StatusType.COMPLETED &&
            !reviewLoading &&
            (existingReview ? (
              <ReviewCard
                title="Sua avaliação"
                stars={existingReview.stars}
                date={existingReview.createdAt}
                tags={existingReview.tags}
              />
            ) : (
              <ReviewBanner
                role={role}
                onReview={() => setShowReviewModal(true)}
              />
            ))}

          {service.status === StatusType.COMPLETED &&
            !receivedLoading &&
            (receivedReview ? (
              <ReviewCard
                title="Avaliação recebida"
                stars={receivedReview.stars}
                date={receivedReview.createdAt}
                tags={receivedReview.tags}
                reviewerName={receivedReview.reviewer.name}
              />
            ) : (
              <Card className="overflow-hidden border-dashed">
                <CardContent className="p-6 flex items-center gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-foreground">
                      Avaliação recebida
                    </p>
                    <p className="text-sm">
                      O outro participante ainda não avaliou este serviço.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        <div className="lg:col-span-3">
          <TrackingContentInfoService service={service} />
        </div>
      </div>
    </>
  )
}
