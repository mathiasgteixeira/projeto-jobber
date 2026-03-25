'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience
} from '@/features/resume/api/experience.client'
import { toDisplayExperience } from '../experience.utils'
import type { ProfessionalExperience, ExperienceFormData } from '../types'
import {
  LOAD_ERROR,
  REFETCH_ERROR,
  DELETE_ERROR,
  SAVE_ERROR_FALLBACK,
  VALIDATION,
  EXPERIENCE_SUCCESS_MESSAGES
} from '../constants'
import { toast } from 'sonner'

const INITIAL_FORM: ExperienceFormData = {
  title: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  description: '',
  isCurrent: false
}

function buildPayload(formData: ExperienceFormData) {
  return {
    company: formData.company.trim(),
    location: formData.location.trim() || null,
    position: formData.title.trim(),
    startDate: formData.startDate,
    isCurrent: formData.isCurrent,
    endDate: formData.isCurrent ? null : formData.endDate || null,
    description: formData.description.trim() || null
  }
}

function validateFormData(formData: ExperienceFormData): string | null {
  if (!formData.company.trim()) return VALIDATION.COMPANY_REQUIRED
  if (!formData.title.trim()) return VALIDATION.TITLE_REQUIRED
  if (!formData.startDate) return VALIDATION.START_DATE_REQUIRED
  if (!formData.isCurrent && !formData.endDate)
    return VALIDATION.END_DATE_OR_CURRENT
  return null
}

export type UseProfessionalExperiencesParams = {
  isPublic: boolean
  propExperiences?: ProfessionalExperience[]
  onExperienceCountChange?: (count: number) => void
}

export function useProfessionalExperiences({
  isPublic,
  propExperiences = [],
  onExperienceCountChange
}: UseProfessionalExperiencesParams) {
  const [experiences, setExperiences] = useState<ProfessionalExperience[]>([])
  const [loading, setLoading] = useState(!isPublic)
  const onCountChangeRef = useRef(onExperienceCountChange)
  onCountChangeRef.current = onExperienceCountChange
  const [hasResolvedOnce, setHasResolvedOnce] = useState(false)
  const [formData, setFormData] = useState<ExperienceFormData>(INITIAL_FORM)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const editingIdRef = useRef<string | null>(null)

  const fetchExperiences = useCallback(() => {
    setLoading(true)
    getExperiences()
      .then((list) => {
        setExperiences(list.map(toDisplayExperience))
        setError(null)
      })
      .catch(() => setError(LOAD_ERROR))
      .finally(() => {
        setLoading(false)
        setHasResolvedOnce(true)
      })
  }, [])

  const refetchExperiences = useCallback(() => {
    getExperiences()
      .then((list) => setExperiences(list.map(toDisplayExperience)))
      .catch(() => setError(REFETCH_ERROR))
  }, [])

  useEffect(() => {
    if (isPublic && propExperiences.length) {
      setExperiences(propExperiences)
    }
  }, [isPublic, propExperiences])

  useEffect(() => {
    if (!isPublic) fetchExperiences()
  }, [isPublic, fetchExperiences])

  useEffect(() => {
    onCountChangeRef.current?.(experiences.length)
  }, [experiences.length])

  const closeForm = useCallback(() => {
    setFormData(INITIAL_FORM)
    setEditingId(null)
    editingIdRef.current = null
    setIsFormVisible(false)
    setError(null)
  }, [])

  const openFormToAdd = useCallback(() => {
    setFormData(INITIAL_FORM)
    setEditingId(null)
    editingIdRef.current = null
    setIsFormVisible(true)
    setError(null)
  }, [])

  const openFormToEdit = useCallback((exp: ProfessionalExperience) => {
    setError(null)
    const start = exp.startDate?.slice(0, 10)
    const end = exp.endDate?.slice(0, 10)
    setFormData({
      title: exp.title,
      company: exp.company,
      location: exp.location ?? '',
      startDate: start || '',
      endDate: end || '',
      description: exp.description ?? '',
      isCurrent: exp.isCurrent ?? false
    })
    setEditingId(exp.id)
    editingIdRef.current = exp.id
    setIsFormVisible(true)
  }, [])

  const submit = useCallback(async () => {
    const validationError = validateFormData(formData)
    if (validationError) {
      setError(validationError)
      return
    }
    setError(null)
    setSubmitting(true)
    const idToUpdate = editingIdRef.current
    const payload = buildPayload(formData)
    try {
      if (idToUpdate) {
        await updateExperience(idToUpdate, payload)
        toast.success(EXPERIENCE_SUCCESS_MESSAGES.UPDATE)
      } else {
        await createExperience(payload)
        toast.success(EXPERIENCE_SUCCESS_MESSAGES.CREATE)
      }
      closeForm()
      refetchExperiences()
    } catch (e) {
      setError(e instanceof Error ? e.message : SAVE_ERROR_FALLBACK)
      toast.error(e instanceof Error ? e.message : SAVE_ERROR_FALLBACK)
    } finally {
      setSubmitting(false)
    }
  }, [formData, closeForm, refetchExperiences])

  const remove = useCallback(
    async (id: string) => {
      setError(null)
      try {
        await deleteExperience(id)
        refetchExperiences()
        toast.success(EXPERIENCE_SUCCESS_MESSAGES.DELETE)
      } catch (e) {
        toast.error(e instanceof Error ? e.message : DELETE_ERROR)
        setError(DELETE_ERROR)
      }
    },
    [refetchExperiences]
  )

  const getList = () => {
    if (isPublic) return propExperiences?.length ? propExperiences : experiences
    return experiences
  }

  const showContent = isPublic || hasResolvedOnce

  return {
    experiences: getList(),
    loading,
    showContent,
    error,
    formData,
    setFormData,
    isFormVisible,
    editingId,
    submitting,
    openFormToAdd,
    openFormToEdit,
    closeForm,
    submit,
    remove
  }
}
