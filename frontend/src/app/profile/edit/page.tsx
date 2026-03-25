import { EditProfileContent } from '@/features/profile'

export default function EditProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <EditProfileContent />
      </div>
    </div>
  )
}
