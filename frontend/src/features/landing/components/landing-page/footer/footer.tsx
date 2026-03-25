type FooterProps = {
  onStartNow: () => void
}

export function Footer({ onStartNow }: FooterProps) {
  return (
    <footer className="w-full bg-gradient-to-br from-[#0D4A5F] mt-8 to-[#10B981] h-[392px] px-4 flex justify-center items-center">
      <div className="w-full max-w-6xl flex flex-col items-center text-center">
        <h2 className="text-white text-[36px] font-bold leading-[40px] tracking-[-0.37px] mb-4">
          Pronto para começar?
        </h2>

        <p className="text-[#ABABAB] text-base md:text-lg font-normal mb-8 max-w-2xl">
          Junte-se a milhares de profissionais e empresas que já estão usando o
          Jobber
        </p>

        <button
          className="bg-white text-[#0D4A5F] font-semibold px-8 py-3 rounded-lg hover:bg-white/90 transition-colors duration-300"
          onClick={onStartNow}
        >
          Começar agora
        </button>
      </div>
    </footer>
  )
}
