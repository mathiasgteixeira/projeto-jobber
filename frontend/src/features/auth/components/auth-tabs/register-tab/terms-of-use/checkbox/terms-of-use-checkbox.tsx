type TermsOfUseCheckboxProps = {
  acceptedTerms: boolean
  setAcceptedTerms: React.Dispatch<React.SetStateAction<boolean>>
  hasOpenedTerms: boolean
  handleOpenTerms: React.MouseEventHandler<HTMLButtonElement>
}

export function TermsOfUseCheckbox(props: TermsOfUseCheckboxProps) {
  const { acceptedTerms, setAcceptedTerms, hasOpenedTerms, handleOpenTerms } =
    props

  return (
    <>
      <div className="pt-0.5">
        <input
          type="checkbox"
          id="terms"
          checked={acceptedTerms}
          onChange={(e) => setAcceptedTerms(e.target.checked)}
          disabled={!hasOpenedTerms}
          className="rounded border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        />
      </div>
      <label
        htmlFor="terms"
        className={`flex-1 text-sm font-normal leading-tight ${hasOpenedTerms ? 'cursor-pointer' : 'cursor-not-allowed text-gray-400'}`}
      >
        Li e concordo com os{' '}
        <button
          type="button"
          onClick={handleOpenTerms}
          className="text-primary hover:underline font-medium inline"
        >
          Termos de Uso e Política de Privacidade
        </button>
      </label>
    </>
  )
}
