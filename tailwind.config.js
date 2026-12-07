/** @type {import('tailwindcss').Config} */
// Charte L'Institut Digital, la même que la page de vente :
// fond #0a0a0a, cartes #101010 / #141414, accent violet #a855f7 (le dégradé
// violet → magenta vit dans --grad, src/index.css).
// Space Grotesk pour les titres, Inter pour le reste.
// Les valeurs vivent dans les variables CSS de src/index.css (:root) ; ici,
// on ne fait que les nommer. Les noms sont ceux de l'espace d'origine
// (navy = titres, ink = texte…) : les écrans n'ont pas à changer.
const v = (nom) => `rgb(var(${nom}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: v('--rgb-text'),          // titres et texte fort  #f5f5f5
        ink: v('--rgb-text-2'),         // texte courant         #d4d4d4
        muted: v('--rgb-text-3'),       // texte secondaire      #9a9a9a
        line: 'var(--color-line)',      // #262626
        'line-strong': 'var(--color-line-2)', // #333333
        accent: v('--rgb-accent'),      // violet, seul accent
        'accent-light': v('--rgb-accent-hover'),
        'accent-pastel': 'var(--color-accent-soft)',
        'on-accent': v('--rgb-on-accent'), // texte posé sur l'accent (blanc)
        canvas: v('--rgb-bg'),          // fond de page
        surface: v('--rgb-surface'),    // cartes
        panel: v('--rgb-surface-2'),    // bloc dans une carte
        // Une seule couleur d'accent : ce qui est « fait » se dit en violet.
        success: v('--rgb-accent'),
        'success-bg': 'var(--color-accent-soft)',
        // Les erreurs, et elles seules : #f87171.
        red: {
          50: 'rgba(255,163,163,.08)',
          100: 'rgba(255,163,163,.14)',
          200: 'rgba(255,163,163,.32)',
          600: v('--rgb-error'),
          700: v('--rgb-error'),
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        title: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        grad: 'var(--grad)', // le dégradé violet → magenta de la page de vente
      },
      boxShadow: {
        card: 'none',
        lift: '0 18px 40px rgba(0,0,0,.5)',
      },
    },
  },
  plugins: [],
}
