import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { enAnglais, tr } from './langue.js'

/** Le fuseau de l'élève, pour que ses jours s'ouvrent à minuit chez lui. */
function fuseauNavigateur() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null
  } catch {
    return null
  }
}

/** Où vit chaque prompt d'un jour dans `mon_workshop`. */
export const COLONNES = {
  PROMPT_J1: [1, 'prompt'],
  PROMPT_J2: [2, 'prompt'],
  PROMPT_J2_COACH: [2, 'prompt_2'],
  PROMPT_J3: [3, 'prompt'],
  PROMPT_J4: [4, 'prompt'],
  PROMPT_J5: [5, 'prompt'],
  PROMPT_J6: [6, 'prompt'],
  PROMPT_J7: [7, 'prompt'],
}

/**
 * Le texte exact d'un prompt, sans aucune retouche : ce qui sort d'ici est ce
 * que l'élève colle dans son app Base44. Le jour 0 et les secours sont ouverts à tous ;
 * un jour à venir revient vide de la base, c'est elle qui décide.
 */
export function textePrompt(id, jours, reglages) {
  // Un élève en anglais reçoit la version de la colonne `en` quand elle
  // existe ; sinon le prompt français, plutôt que rien.
  if (id === 'PROMPT_J0') return tr(reglages, 'prompt_j0') || null
  if (id.startsWith('SOS_')) {
    const sos = (enAnglais() && reglages?.en?.prompts_sos?.[id]) || reglages?.prompts_sos?.[id]
    return sos || null
  }
  const [jour, colonne] = COLONNES[id] || []
  return tr(jours?.find((j) => j.jour === jour), colonne) || null
}

/** Les sept jours tels que la base les ouvre, et les réglages du workshop. */
export function useWorkshop() {
  const [jours, setJours] = useState(null)
  const [reglages, setReglages] = useState(null)

  const recharger = useCallback(
    () => supabase.rpc('mon_workshop').then(({ data }) => setJours(data || [])),
    [],
  )

  useEffect(() => {
    // Les jours partent de l'inscription : `workshop_demarrer` ne fait que
    // relever le fuseau, pour que minuit soit celui de l'élève.
    supabase.rpc('workshop_demarrer', { p_fuseau: fuseauNavigateur() }).then(() => recharger())
    supabase
      .from('workshop_reglages')
      .select('*')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => setReglages(data || {}))
  }, [recharger])

  return { jours, reglages, recharger }
}
