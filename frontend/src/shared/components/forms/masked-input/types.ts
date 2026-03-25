export type MaskHook = (
  initialValue?: string,
  onAccept?: (value: string) => void
) => {
  ref: React.MutableRefObject<HTMLInputElement | null>
  value: string
  setValue: (value: string) => void
  unmaskedValue: string
  setUnmaskedValue: (value: string) => void
}

export type ModalDataProps = {
  title: string
  label: string
  mask: MaskHook
  validateInput?: (value: string) => true | string
}
