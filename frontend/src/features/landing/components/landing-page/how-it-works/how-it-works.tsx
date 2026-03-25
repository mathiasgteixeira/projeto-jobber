export function HowItWorks() {
  return (
    <section className=" bg-[#FAFAFA] w-full py-20 px-4 mt-10 flex justify-center">
      <div className=" bg-[#ECECF0]/20 w-full max-w-5x2 px-32 flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-[#1A1A1A] text-2xl md:text-4xl font-bold mb-4">
            Como funciona o Jobber
          </h2>
          <p className="text-gray-500 font-normal text-lg">
            Simples, rápido e seguro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#0D4A5F] text-white text-2xl font-bold rounded flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              1
            </div>
            <h3 className="text-[#1A1A1A] font-bold text-xl mb-4">
              Cadastre-se gratuitamente
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Crie sua conta em minutos e comece a explorar oportunidades ou
              encontrar profissionais
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#F7BE16] text-[#1A1A1A] text-2xl font-bold rounded flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              2
            </div>
            <h3 className="text-[#1A1A1A] font-bold text-xl mb-4">
              Busque ou publique
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Encontre serviços que combinam com você ou publique seu projeto
              para receber propostas
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#10B981] text-white text-2xl font-bold rounded flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              3
            </div>
            <h3 className="text-[#1A1A1A] font-bold text-xl mb-4">
              Trabalhe e seja pago
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Execute o trabalho com qualidade e receba seu pagamento de forma
              segura e rápida
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
