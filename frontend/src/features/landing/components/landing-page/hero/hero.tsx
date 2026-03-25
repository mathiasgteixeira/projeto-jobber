import { Briefcase } from 'lucide-react'

type HeroProps = {
  handleClick: () => void
}

export function Hero({ handleClick }: HeroProps) {
  return (
    <section className="bg-[#0D4A5F] text-white pt-20 pb-24 px-4 flex flex-col items-center text-center">
      <h1 className="text-4xl md:text-[60px] font-bold leading-tight max-w-4xl mb-6">
        Encontre serviços ou profissionais prontos para trabalhar hoje
      </h1>

      <p className="text-[#ABABAB] text-[18px] md:text-[24px] leading-[32px] font-normal max-w-[800px] mb-8">
        A plataforma que conecta quem precisa com quem faz acontecer.
      </p>

      <button
        className="bg-yellow-500 hover:bg-yellow-600 text-secondary-foreground  py-3 px-8 rounded-md transition duration-300 flex items-center gap-2"
        onClick={handleClick}
      >
        <Briefcase className="w-5 h-5" />
        <span>Quero participar</span>
      </button>
    </section>
  )
}
