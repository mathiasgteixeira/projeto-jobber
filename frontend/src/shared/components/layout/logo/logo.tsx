import Image from 'next/image'

export function JobberLogo({ size = 12 }: { size?: number }) {
  return (
    <Image
      src="/logo-jobber.png"
      alt="Logotipo circular do Jobber em cor verde escuro"
      width={size * 4}
      height={size * 4}
      priority
    />
  )
}
