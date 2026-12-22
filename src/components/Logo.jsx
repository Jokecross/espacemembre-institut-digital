import { t } from '../lib/langue.js'

/** Le logo de L'Institut Digital, en texte, comme sur la page de vente :
 *  « L'INSTITUT DIGITAL » en Space Grotesk, « ACADÉMIE DU E-COMMERCE »
 *  dessous, et le monogramme ID sur le dégradé.
 *  `compact` : la version de l'en-tête du téléphone, sans la ligne du bas. */
export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`flex flex-none items-center gap-2.5 ${className}`} aria-label="L'Institut Digital">
      <span
        aria-hidden="true"
        className={`grid flex-none place-items-center rounded-[9px] bg-grad font-display font-bold text-white ${
          compact ? 'h-7 w-7 text-[12px]' : 'h-9 w-9 text-[14px]'
        }`}
        style={{ letterSpacing: '-.04em' }}
      >
        ID
      </span>
      <span aria-hidden="true" className="leading-none">
        <b className={`block whitespace-nowrap font-display font-bold tracking-[.08em] text-navy ${compact ? 'text-[13px]' : 'text-[14.5px]'}`}>
          L'INSTITUT DIGITAL
        </b>
        {!compact && (
          <small className="mt-1 block whitespace-nowrap text-[9px] font-medium tracking-[.16em] text-muted">{t('ACADÉMIE DU E-COMMERCE', 'E-COMMERCE ACADEMY')}</small>
        )}
      </span>
    </span>
  )
}
