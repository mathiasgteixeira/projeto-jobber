import {
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@/shared/components/ui/dialog'
import { FileText, Loader2 } from 'lucide-react'

export function ExportModalLoadingState() {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl text-[#0d4a5f] text-center">
          Gerando seu currículo...
        </DialogTitle>
        <DialogDescription className="text-center">
          Estamos organizando suas informações e criando um currículo
          profissional para você.
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col items-center justify-center py-8">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-[#f7be16] animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <FileText className="w-8 h-8 text-[#0d4a5f]" />
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Isso pode levar alguns segundos...
        </p>
      </div>
    </>
  )
}
