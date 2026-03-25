import { ServiceRole, StatusType } from '@/features/services/enums'
import {
  ActionButtonJobberAwaitingPayment,
  ActionButtonJobberInProgress
} from './role/jobber'
import { ActionButtonContractorAwaitingApproval } from './role/contractor'
import { CompletedServiceActionButtons } from './completed-service'
import { Service } from '@/features/services/types/service.types'

type ServiceTrackingContentActionButtonsProps = {
  currentStatus: StatusType
  role: ServiceRole
  onMarkAsCompleted: () => void
  onConfirmCompletion: () => void
  service: Service
}

export function ServiceTrackingContentActionButtons({
  currentStatus,
  role,
  onMarkAsCompleted,
  onConfirmCompletion,
  service
}: ServiceTrackingContentActionButtonsProps) {
  const isJobber = role === ServiceRole.JOBBER
  const isContractor = role === ServiceRole.CREATOR

  const isInProgress = currentStatus === StatusType.IN_PROGRESS
  const isCompleted = currentStatus === StatusType.COMPLETED
  const isWaitingApproval = currentStatus === StatusType.WAITING_APPROVAL

  if (isInProgress && isJobber)
    return (
      <ActionButtonJobberInProgress onMarkAsCompleted={onMarkAsCompleted} />
    )

  if (isWaitingApproval && isContractor)
    return (
      <ActionButtonContractorAwaitingApproval
        onConfirmCompletion={onConfirmCompletion}
      />
    )

  if (isWaitingApproval && isJobber)
    return <ActionButtonJobberAwaitingPayment />

  if (isCompleted)
    return (
      <CompletedServiceActionButtons
        role={role}
        completedAt={service?.completedAt || ''}
      />
    )

  return null
}
