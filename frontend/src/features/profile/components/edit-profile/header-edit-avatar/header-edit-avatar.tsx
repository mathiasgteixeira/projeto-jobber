import { UserAvatar } from '@/shared/components/ui/user-avatar'
import { Camera } from 'lucide-react'

type HeaderEditAvatarProps = {
  avatarUrl: string
  name: string
  fileInputRef: React.RefObject<HTMLInputElement | null>
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
}

export function HeaderEditAvatar(props: HeaderEditAvatarProps) {
  const { avatarUrl, name, fileInputRef, handleFileChange } = props

  return (
    <>
      <HeaderText />
      <AvatarSection
        avatarUrl={avatarUrl}
        name={name}
        fileInputRef={fileInputRef}
        handleFileChange={handleFileChange}
      />
    </>
  )
}

function HeaderText() {
  return (
    <div className="bg-gradient-to-r from-primary to-[#0a3a4a] p-8 pb-12 text-center relative">
      <h1 className="text-2xl font-bold text-white mb-1">Editar Perfil</h1>
      <p className="text-white/80">Atualize suas informações pessoais</p>
    </div>
  )
}

function AvatarSection(props: HeaderEditAvatarProps) {
  const { avatarUrl, name, fileInputRef, handleFileChange, disabled } = props

  return (
    <div className="relative -mt-10 mb-6 flex justify-center">
      <div className="relative group">
        <UserAvatar
          name={name}
          src={avatarUrl}
          useInitials
          className="w-28 h-28 border-4 border-white shadow-lg"
          fallbackClassName="bg-primary text-white text-3xl font-bold"
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-0 right-0 bg-[#f7be16] hover:bg-[#d9a613] text-primary p-2 rounded-full shadow-md transition-colors disabled:opacity-50 disabled:pointer-events-none"
          title="Alterar foto"
        >
          <Camera className="w-5 h-5" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  )
}
