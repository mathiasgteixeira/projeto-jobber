'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { formatDeadline, formatCreatedAtAgo } from '@/shared/lib'
import {
  StatusTypeLabel,
  BackButton,
  Header,
  Description,
  Candidates,
  PriceCard,
  ContractorInfo,
  SafetyTips,
  StatusType,
  CandidatureStatus,
  CreateServiceModal,
  ServiceRole
} from '@/features/services'
import { ModalMode, ServiceCandidature } from '@/features/services/types'
import { WITHOUT_DEADLINE_TEXT } from '@/shared/lib'
import {
  REMOTE_TEXT,
  NO_LOCATION_TEXT,
  NO_CANDIDATES_MESSAGE
} from './constants'
import { useAuthContext } from '@/features/auth'
import { toast } from 'sonner'
import {
  ApplicationModal,
  candidatureApi,
  type EditingCandidature
} from '@/features/candidature'
import {
  ProfessionalInfo,
  ConfirmCandidateModal
} from '@/features/services/components'
import { ApplicationCard } from '@/features/services/components/detail/application-card/application-card'
import { CheckCircle2 } from 'lucide-react'
import { useServiceDetail } from '@/features/services/hooks/use-service-detail'
import { useHiredJobber } from '@/features/services/hooks/use-hired-jobber'

export default function ServicesDetail() {
  const { id } = useParams()
  const router = useRouter()
  const { user } = useAuthContext()

  const { service, serviceLoading, serviceError, reloadService } =
    useServiceDetail(id as string)

  const hiredJobber = useHiredJobber(service, user?.id)

  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [editingCandidature, setEditingCandidature] =
    useState<EditingCandidature | null>(null)
  const [
    isConfirmSelectedCandidateModalOpen,
    setIsConfirmSelectedCandidateModalOpen
  ] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [selectedCandidate, setSelectedCandidate] =
    useState<ServiceCandidature | null>(null)

  if (serviceLoading) return null
  if (serviceError) return <div>Error: {serviceError}</div>
  if (!service) return null

  const candidatures = service.candidatures ?? []
  const userCandidature = candidatures.find((c) => c.userId === user?.id)

  const hasApplied = Boolean(userCandidature)
  const isRejected = userCandidature?.status === CandidatureStatus.REJECTED
  const isOwner = service.creatorId === user?.id
  const isOpen = service.status !== StatusType.COMPLETED

  const formattedCreatedAt = formatCreatedAtAgo(service.createdAt || '')
  const formattedDeadline = service.endDate
    ? formatDeadline(service.endDate)
    : WITHOUT_DEADLINE_TEXT
  const statusLabel = StatusTypeLabel[service.status]

  const getLocationText = () => {
    if (service.isRemote) return REMOTE_TEXT

    if (service.address?.city && service.address?.state)
      return `${service.address.city} - ${service.address.state}`

    if (service.address?.city) return service.address.city
    if (service.address?.state) return service.address.state

    return NO_LOCATION_TEXT
  }

  const locationText = getLocationText()

  const proposedPrice = userCandidature?.proposedPrice ?? null
  const proposedDeadline = userCandidature?.proposedCompletionDate ?? ''

  const handleSelectCandidate = (candidate: ServiceCandidature) => {
    setSelectedCandidate(candidate)
    setIsConfirmSelectedCandidateModalOpen(true)
  }

  const handleConfirmSelectedCandidate = () => {
    if (!selectedCandidate?.userId) return

    setIsConfirmSelectedCandidateModalOpen(false)

    toast.success(
      'Você selecionou o candidato! Redirecionando para o checkout...'
    )

    router.push(`/checkout/${selectedCandidate.userId}?serviceId=${service.id}`)
  }

  const handleApply = () => {
    setEditingCandidature(null)
    setIsApplyModalOpen(true)
  }

  const handleEditProposal = () => {
    if (!userCandidature) return

    setEditingCandidature({
      id: userCandidature.id,
      proposedPrice: userCandidature.proposedPrice,
      proposedCompletionDate: userCandidature.proposedCompletionDate ?? null
    })

    setIsApplyModalOpen(true)
  }

  const onViewProfile = (profileId: string) => {
    router.push(`/profile/${profileId}`)
  }

  const handleEditService = () => {
    setIsEditModalOpen(true)
  }

  const handleServiceUpdated = async () => {
    await reloadService()
  }

  const handleCandidatureSuccess = async () => {
    await reloadService()
  }

  const handleCancelApplication = async () => {
    if (!userCandidature?.id) return

    setIsCancelling(true)

    try {
      await candidatureApi.cancelCandidature(userCandidature.id)

      toast.success('Candidatura cancelada com sucesso!', {
        icon: <CheckCircle2 className="w-4 h-4" />
      })

      await reloadService()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <main className="container mx-auto px-4 py-6 max-w-6xl animate-in fade-in slide-in-from-bottom-4 duration-500">
        <BackButton />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Header
              title={service.title ?? ''}
              categoryLabel={service.typeService?.label ?? ''}
              statusLabel={statusLabel}
              status={service.status}
              publishedAt={formattedCreatedAt}
              location={locationText}
              deadline={formattedDeadline}
              completedAt={service.completedAt}
              isRejected={isRejected}
            />

            <Description description={service.description ?? ''} />

            {isOwner && isOpen && (
              <Candidates
                candidatures={candidatures}
                noCandidatesMessage={NO_CANDIDATES_MESSAGE}
                onSelectCandidate={handleSelectCandidate}
                onViewProfile={onViewProfile}
              />
            )}

            {!isOpen && hiredJobber && (isOwner || !isRejected) && (
              <ProfessionalInfo
                hiredJobber={hiredJobber}
                finalPrice={Number(service.price)}
                completedDate={service.completedAt ?? ''}
                onViewProfile={onViewProfile}
                serviceId={service.id}
                role={isOwner ? ServiceRole.CREATOR : ServiceRole.JOBBER}
              />
            )}
          </div>

          <div className="space-y-6">
            <PriceCard
              price={Number(service.price)}
              proposedPrice={proposedPrice}
              isOwner={isOwner}
              hasApplied={hasApplied}
              isRejected={isRejected}
              handleApply={handleApply}
              onEditService={handleEditService}
              status={service.status}
            />

            {userCandidature && (
              <ApplicationCard
                status={userCandidature.status ?? CandidatureStatus.PENDING}
                proposedPrice={proposedPrice ?? 0}
                proposedDeadline={proposedDeadline}
                onEditProposal={handleEditProposal}
                onCancelApplication={handleCancelApplication}
                isCancelling={isCancelling}
              />
            )}

            {service.creator && <ContractorInfo contractor={service.creator} />}

            <SafetyTips />
          </div>
        </div>
      </main>

      <CreateServiceModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        editingService={service}
        mode={ModalMode.EDIT}
        onServiceUpdated={handleServiceUpdated}
      />

      <ConfirmCandidateModal
        isOpen={isConfirmSelectedCandidateModalOpen}
        onClose={() => setIsConfirmSelectedCandidateModalOpen(false)}
        onConfirm={handleConfirmSelectedCandidate}
      />

      <ApplicationModal
        isOpen={isApplyModalOpen}
        onClose={() => {
          setEditingCandidature(null)
          setIsApplyModalOpen(false)
        }}
        serviceId={service.id}
        serviceData={{
          startDate: service.startDate ?? '',
          endDate: service.endDate ?? undefined,
          price: service.price ?? ''
        }}
        onSuccess={handleCandidatureSuccess}
        editingCandidature={editingCandidature}
      />
    </div>
  )
}
