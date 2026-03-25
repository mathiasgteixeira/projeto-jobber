type DescriptionProps = {
  description: string
}

export function Description({ description }: DescriptionProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold mb-4 text-[#0d4a5f] flex items-center gap-2">
        Detalhes do projeto
      </h2>
      <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
        {description}
      </div>
    </div>
  )
}
