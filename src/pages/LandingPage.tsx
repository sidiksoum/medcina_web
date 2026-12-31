import { useEffect, useRef, useState, type ReactNode } from 'react'
import logoMedcina from '../assets/medcina-mark.png'

const mobileScreens = [
  {
    src: '/images/mobile/dashboard.jpg',
    alt: 'Accueil mobile Medcina avec objectifs du jour et reprise des révisions',
    tag: 'Tableau de bord',
    label: 'Votre espace personnel',
    description:
      'Suivez vos objectifs quotidiens, votre taux de réussite et reprenez vos révisions exactement où vous vous êtes arrêté.',
  },
  {
    src: '/images/mobile/course.jpg',
    alt: 'Fiche de cours de physiologie cardiaque avec onglets Résumé, Vidéo et QCM',
    tag: 'Cours & Vidéos',
    label: 'Fiches structurées & tracés',
    description:
      'Accédez aux résumés synthétiques, vidéos pédagogiques et illustrations médicales organisés par année et par discipline.',
  },
  {
    src: '/images/mobile/quiz.jpg',
    alt: 'QCM médical de cardiologie avec sélection interactive de la réponse',
    tag: 'Cas & QCM',
    label: 'Entraînement clinique ciblé',
    description:
      'Testez votre raisonnement diagnostique avec des QCM chronométrés et des cas cliniques progressifs.',
  },
  {
    src: '/images/mobile/reward.jpg',
    alt: 'Écran de résultat d’un QCM médical avec score et options de correction',
    tag: 'Progression',
    label: 'Correction & maîtrise',
    description:
      'Analysez chaque réponse grâce aux explications détaillées et visualisez votre progression jusqu’à la spécialisation.',
  },
]

type VitalStatus = 'normal' | 'attention' | 'critique'

interface VitalMetric {
  id: string
  label: string
  shortLabel: string
  value: string
  unit: string
  reference: string
  percent: number
  status: VitalStatus
  note: string
}

interface DiagnosticScenario {
  id: 'normal' | 'febrile' | 'urgence'
  name: string
  subtitle: string
  patient: string
  overallBadge: string
  overallStatus: VitalStatus
  summary: string
  orientation: string[]
  metrics: VitalMetric[]
}

const diagnosticScenarios: DiagnosticScenario[] = [
  {
    id: 'normal',
    name: 'Profil stable',
    subtitle: 'Bilan de référence',
    patient: 'Adulte · 28 ans · Consultation de contrôle',
    overallBadge: 'Constantes dans les normes',
    overallStatus: 'normal',
    summary:
      'L’ensemble des paramètres vitaux se situe dans les plages physiologiques de référence. Aucun signe de détresse aiguë détecté.',
    orientation: [
      'Maintenir la surveillance de routine',
      'Poursuivre l’anamnèse selon le motif de consultation',
      'Comparer avec les valeurs antérieures du patient',
    ],
    metrics: [
      { id: 'ta', label: 'Tension artérielle', shortLabel: 'TA', value: '120/78', unit: 'mmHg', reference: '90–129 / 60–84', percent: 52, status: 'normal', note: 'Optimale' },
      { id: 'temp', label: 'Température', shortLabel: 'T°', value: '36,9', unit: '°C', reference: '36,1 – 37,5 °C', percent: 46, status: 'normal', note: 'Apyrétique' },
      { id: 'fc', label: 'Pouls (FC)', shortLabel: 'FC', value: '72', unit: 'bpm', reference: '60 – 100 bpm', percent: 42, status: 'normal', note: 'Régulier' },
      { id: 'spo2', label: 'Saturation O₂', shortLabel: 'SpO₂', value: '98', unit: '%', reference: '95 – 100 %', percent: 94, status: 'normal', note: 'Normoxie' },
      { id: 'fr', label: 'Fréq. respiratoire', shortLabel: 'FR', value: '15', unit: '/min', reference: '12 – 20 /min', percent: 45, status: 'normal', note: 'Eupnée' },
      { id: 'gly', label: 'Glycémie capillaire', shortLabel: 'Gly', value: '0,94', unit: 'g/L', reference: '0,70 – 1,10 g/L', percent: 50, status: 'normal', note: 'À jeun' },
      { id: 'imc', label: 'Indice IMC', shortLabel: 'IMC', value: '22,4', unit: 'kg/m²', reference: '18,5 – 24,9', percent: 48, status: 'normal', note: 'Corpulence normale' },
      { id: 'gcs', label: 'Score de Glasgow', shortLabel: 'GCS', value: '15', unit: '/15', reference: '15 normal', percent: 100, status: 'normal', note: 'Vigilance intacte' },
    ],
  },
  {
    id: 'febrile',
    name: 'Syndrome fébrile',
    subtitle: 'À surveiller',
    patient: 'Adulte · 34 ans · Frissons & fatigue depuis 48 h',
    overallBadge: 'Surveillance rapprochée',
    overallStatus: 'attention',
    summary:
      'Association fièvre (39,1 °C) + tachycardie réactionnelle modérée (106 bpm) et discrète tachypnée. Rechercher un foyer infectieux et évaluer l’hydratation.',
    orientation: [
      'Auscultation cardio-pulmonaire & examen complet',
      'Calcul du score qSOFA et bilan biologique ciblé',
      'Hydratation & réévaluation thermique rapprochée',
    ],
    metrics: [
      { id: 'ta', label: 'Tension artérielle', shortLabel: 'TA', value: '112/70', unit: 'mmHg', reference: '90–129 / 60–84', percent: 40, status: 'normal', note: 'Conservée' },
      { id: 'temp', label: 'Température', shortLabel: 'T°', value: '39,1', unit: '°C', reference: '36,1 – 37,5 °C', percent: 84, status: 'attention', note: 'Fièvre élevée' },
      { id: 'fc', label: 'Pouls (FC)', shortLabel: 'FC', value: '106', unit: 'bpm', reference: '60 – 100 bpm', percent: 76, status: 'attention', note: 'Tachycardie' },
      { id: 'spo2', label: 'Saturation O₂', shortLabel: 'SpO₂', value: '95', unit: '%', reference: '95 – 100 %', percent: 70, status: 'normal', note: 'Limite basse' },
      { id: 'fr', label: 'Fréq. respiratoire', shortLabel: 'FR', value: '22', unit: '/min', reference: '12 – 20 /min', percent: 72, status: 'attention', note: 'Polypnée légère' },
      { id: 'gly', label: 'Glycémie capillaire', shortLabel: 'Gly', value: '1,24', unit: 'g/L', reference: '0,70 – 1,10 g/L', percent: 68, status: 'attention', note: 'Stress infectieux' },
      { id: 'imc', label: 'Indice IMC', shortLabel: 'IMC', value: '24,1', unit: 'kg/m²', reference: '18,5 – 24,9', percent: 60, status: 'normal', note: 'Normal' },
      { id: 'gcs', label: 'Score de Glasgow', shortLabel: 'GCS', value: '15', unit: '/15', reference: '15 normal', percent: 100, status: 'normal', note: 'Conscient' },
    ],
  },
  {
    id: 'urgence',
    name: 'Alerte cardio-resp.',
    subtitle: 'Cas critique',
    patient: 'Adulte · 62 ans · Dyspnée aiguë & sueurs',
    overallBadge: 'Signaux d’alerte majeurs',
    overallStatus: 'critique',
    summary:
      'Hypoxémie marquée (SpO₂ 89 %), tachycardie importante, poussée tensionnelle et polypnée. Tableau évoquant une détresse cardio-respiratoire nécessitant une prise en charge urgente.',
    orientation: [
      'Alerte médicale immédiate & oxygénothérapie adaptée',
      'Réaliser un ECG 12 dérivations sans délai',
      'Surveillance continue : scope, TA, SpO₂, conscience',
    ],
    metrics: [
      { id: 'ta', label: 'Tension artérielle', shortLabel: 'TA', value: '178/104', unit: 'mmHg', reference: '90–129 / 60–84', percent: 92, status: 'critique', note: 'HTA sévère' },
      { id: 'temp', label: 'Température', shortLabel: 'T°', value: '37,3', unit: '°C', reference: '36,1 – 37,5 °C', percent: 55, status: 'normal', note: 'Subnormale' },
      { id: 'fc', label: 'Pouls (FC)', shortLabel: 'FC', value: '124', unit: 'bpm', reference: '60 – 100 bpm', percent: 92, status: 'critique', note: 'Tachycardie' },
      { id: 'spo2', label: 'Saturation O₂', shortLabel: 'SpO₂', value: '89', unit: '%', reference: '95 – 100 %', percent: 34, status: 'critique', note: 'Hypoxémie' },
      { id: 'fr', label: 'Fréq. respiratoire', shortLabel: 'FR', value: '29', unit: '/min', reference: '12 – 20 /min', percent: 92, status: 'critique', note: 'Détresse resp.' },
      { id: 'gly', label: 'Glycémie capillaire', shortLabel: 'Gly', value: '1,62', unit: 'g/L', reference: '0,70 – 1,10 g/L', percent: 82, status: 'attention', note: 'Hyperglycémie' },
      { id: 'imc', label: 'Indice IMC', shortLabel: 'IMC', value: '28,6', unit: 'kg/m²', reference: '18,5 – 24,9', percent: 76, status: 'attention', note: 'Surpoids' },
      { id: 'gcs', label: 'Score de Glasgow', shortLabel: 'GCS', value: '13', unit: '/15', reference: '15 normal', percent: 82, status: 'attention', note: 'Vigilance altérée' },
    ],
  },
]

interface LandingPageProps {
  onNavigate: (path: string) => void
}

function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right'
}) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform = {
    up: 'translate3d(0, 24px, 0)',
    left: 'translate3d(24px, 0, 0)',
    right: 'translate3d(-24px, 0, 0)',
  }[direction]

  return (
    <div
      ref={elementRef}
      className={`landing-reveal ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function ArrowUpRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

function PulseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}

function StethoscopeIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  )
}

function BookMedIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      <path d="M12 7v6M9 10h6" />
    </svg>
  )
}

function PlayVideoIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TrophyIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  )
}

function ShieldCheckIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function OfflineIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h.01M8.5 16.429a5 5 0 0 1 7 0M5 12.859a10 10 0 0 1 14 0" />
      <path d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

function statusStyles(status: VitalStatus) {
  if (status === 'normal') {
    return {
      pill: 'bg-[#00C2A8]/15 text-[#70DFD0] border-[#00C2A8]/30',
      bar: 'bg-[#00C2A8]',
      dot: 'bg-[#00C2A8]',
      text: 'text-[#4ADAC6]',
    }
  }
  if (status === 'attention') {
    return {
      pill: 'bg-[#F2B84B]/18 text-[#F7CC70] border-[#F2B84B]/35',
      bar: 'bg-[#F2B84B]',
      dot: 'bg-[#F2B84B]',
      text: 'text-[#F2B84B]',
    }
  }
  return {
    pill: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
    bar: 'bg-rose-400',
    dot: 'bg-rose-400',
    text: 'text-rose-300',
  }
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const [activeScreenIndex, setActiveScreenIndex] = useState(0)
  const [activeScenarioId, setActiveScenarioId] = useState<DiagnosticScenario['id']>('normal')

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const intervalId = window.setInterval(() => {
      setActiveScreenIndex((index) => (index + 1) % mobileScreens.length)
    }, 5200)

    return () => window.clearInterval(intervalId)
  }, [])

  const activeScreen = mobileScreens[activeScreenIndex]
  const activeScenario =
    diagnosticScenarios.find((s) => s.id === activeScenarioId) ?? diagnosticScenarios[0]
  const scenarioStyle = statusStyles(activeScenario.overallStatus)

  return (
    <div className="min-h-screen overflow-x-clip bg-brand-mist font-sans text-brand-text selection:bg-brand-teal/25 selection:text-brand-navy">
      <style>{`
        @keyframes medcina-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes medcina-float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes medcina-ecg-dash {
          from { stroke-dashoffset: 620; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes medcina-screen-enter {
          from { opacity: .65; transform: scale(.985) translateY(6px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes medcina-pulse-ring {
          0% { transform: scale(0.95); opacity: 0.7; }
          70% { transform: scale(1.22); opacity: 0; }
          100% { transform: scale(1.22); opacity: 0; }
        }
        .medcina-float { animation: medcina-float 6.5s ease-in-out infinite; }
        .medcina-float-slow { animation: medcina-float-slow 8s ease-in-out infinite; }
        .medcina-ecg-line {
          stroke-dasharray: 620;
          animation: medcina-ecg-dash 3.2s linear infinite;
        }
        .medcina-screen-enter { animation: medcina-screen-enter .42s cubic-bezier(.2,.7,.2,1) both; }
        .medcina-pulse-dot::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 9999px;
          background: currentColor;
          animation: medcina-pulse-ring 2s ease-out infinite;
        }
        .landing-reveal { transition: opacity .68s ease, transform .68s cubic-bezier(.2,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) {
          .medcina-float, .medcina-float-slow, .medcina-ecg-line, .medcina-screen-enter, .medcina-pulse-dot::before { animation: none !important; }
          .landing-reveal { transition: none !important; }
          html { scroll-behavior: auto !important; }
        }
      `}</style>

      {/* HEADER STICKY */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Medcina, accueil">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white p-0.5 shadow-sm ring-1 ring-slate-200/70">
              <img src={logoMedcina} alt="Logo Medcina" className="h-full w-full object-contain" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-lg font-black tracking-tight text-brand-navy">
                MEDCINA
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-wide text-slate-500">
                La connaissance au service de la santé.
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {[
              ['Fonctionnalités', '#fonctionnalites'],
              ['Diagnostic IA', '#diagnostics'],
              ['Cas cliniques', '#clinique'],
              ['L’application', '#apercu'],
              ['Parcours', '#parcours'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-semibold text-slate-600 transition hover:text-brand-navy"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => onNavigate('/politique-confidentialite')}
              className="cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:text-brand-navy"
            >
              Confidentialité
            </button>
            <a
              href="#download"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#134673]"
            >
              Découvrir l’app <ArrowUpRightIcon className="h-3.5 w-3.5 text-brand-teal" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen((open) => !open)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy lg:hidden"
            aria-label={isMobileNavOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileNavOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {isMobileNavOpen && (
          <nav
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-slate-200 bg-white px-5 py-4 shadow-xl lg:hidden"
            aria-label="Navigation mobile"
          >
            {[
              ['Fonctionnalités', '#fonctionnalites'],
              ['Diagnostic intelligent', '#diagnostics'],
              ['Cas cliniques', '#clinique'],
              ['L’application', '#apercu'],
              ['Parcours médical', '#parcours'],
              ['Disponibilité', '#download'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsMobileNavOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-brand-mist"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileNavOpen(false)
                onNavigate('/politique-confidentialite')
              }}
              className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-brand-mist"
            >
              Confidentialité
            </button>
          </nav>
        )}
      </header>

      <main>
        {/* 1. HERO PREMIUM */}
        <section className="relative overflow-hidden bg-[#0B3154] text-white">
          {/* Subtils halos harmonisés avec le logo */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#00C2A8]/18 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#165A8A]/45 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-1/3 h-48 w-48 rounded-full bg-[#F2B84B]/12 blur-3xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-24 lg:pt-16">
            <ScrollReveal direction="right">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-white/90 backdrop-blur-md">
                <span className="relative inline-block h-2 w-2 rounded-full bg-[#00C2A8] text-[#00C2A8] medcina-pulse-dot" />
                Plateforme d’excellence médicale
              </div>

              <h1 className="mt-7 font-heading text-[2.45rem] font-black leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem]">
                Maîtrisez la médecine,{' '}
                <span className="relative inline-block text-[#00C2A8]">
                  de la 1re année
                  <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-[#F2B84B]" />
                </span>{' '}
                à la spécialisation.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-200/90 sm:text-lg sm:leading-8">
                Medcina réunit cours structurés, vidéos éducatives, illustrations médicales, cas cliniques interactifs et module de diagnostic intelligent dans une seule application mobile pensée pour les futurs médecins.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
                <a
                  href="#apercu"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#00C2A8] px-7 text-sm font-extrabold text-[#0B3154] shadow-[0_14px_34px_rgba(0,194,168,.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#19d3ba]"
                >
                  Explorer l’application <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#diagnostics"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl border border-white/20 bg-white/8 px-7 text-sm font-bold text-white backdrop-blur transition hover:border-[#F2B84B]/60 hover:bg-white/14"
                >
                  <PulseIcon className="h-4 w-4 text-[#F2B84B]" />
                  Tester le diagnostic intelligent
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/12 pt-7 sm:grid-cols-3">
                <div>
                  <div className="font-heading text-xl font-black text-white sm:text-2xl">1re → Spé</div>
                  <div className="mt-1 text-xs text-slate-300">Parcours complet progressif</div>
                </div>
                <div>
                  <div className="font-heading text-xl font-black text-[#00C2A8] sm:text-2xl">9+ constantes</div>
                  <div className="mt-1 text-xs text-slate-300">Analyse clinique guidée</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-heading text-xl font-black text-[#F2B84B] sm:text-2xl">100 % Mobile</div>
                  <div className="mt-1 text-xs text-slate-300">Disponible hors-ligne</div>
                </div>
              </div>
            </ScrollReveal>

            {/* Visuel Hero */}
            <ScrollReveal className="relative mx-auto w-full max-w-[590px]" direction="left">
              <div className="relative pb-6 pt-4">
                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#123d66] p-2 shadow-[0_32px_90px_rgba(3,14,26,.55)] sm:rounded-[2.4rem]">
                  <img
                    src="/images/landing/hero-doctor.jpg"
                    alt="Interne en médecine africaine en blouse blanche avec stéthoscope et tablette dans un hôpital moderne"
                    className="aspect-[4/3.8] w-full rounded-[1.6rem] object-cover object-top sm:rounded-[1.95rem]"
                    fetchPriority="high"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 bottom-2 h-28 rounded-b-[1.95rem] bg-gradient-to-t from-[#0B3154]/80 via-[#0B3154]/20 to-transparent" />
                </div>

                {/* Carte flottante haute : ECG live */}
                <div className="medcina-float-slow absolute -left-2 top-8 z-20 hidden rounded-2xl border border-white/15 bg-[#0B3154]/92 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00C2A8]/20 text-[#00C2A8]">
                      <PulseIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Monitoring clinique</p>
                      <p className="font-heading text-sm font-bold text-white">74 bpm · SpO₂ 98 %</p>
                    </div>
                  </div>
                </div>

                {/* Carte flottante basse gauche : Diagnostic intelligent */}
                <div className="absolute bottom-2 left-3 z-20 max-w-[210px] rounded-2xl border border-white/80 bg-white/95 p-4 text-brand-navy shadow-2xl backdrop-blur sm:bottom-0 sm:-left-6 sm:max-w-[235px]">
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#008c79]">
                    <span className="h-2 w-2 rounded-full bg-[#00C2A8]" />
                    Apprendre • Progresser
                  </div>
                  <p className="mt-1.5 font-heading text-sm font-bold leading-snug text-brand-navy">
                    TA, Pouls, Température, SpO₂ & raisonnement clinique.
                  </p>
                </div>

                {/* Mockup mobile flottant */}
                <div className="medcina-float absolute -bottom-2 right-0 z-20 w-[128px] overflow-hidden rounded-[26px] border-[5px] border-[#0B3154] bg-[#0B3154] p-[2px] shadow-[0_24px_55px_rgba(3,14,26,.65)] ring-1 ring-white/25 sm:-right-4 sm:w-[162px] sm:rounded-[34px] sm:border-[6px]">
                  <img
                    src="/images/mobile/dashboard.jpg"
                    alt="Aperçu mobile du tableau de bord Medcina"
                    className="aspect-[9/19] w-full rounded-[20px] object-cover object-top sm:rounded-[26px]"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 2. BANDEAU DE PILIERS */}
        <section className="relative z-10 border-b border-slate-200/80 bg-white">
          <div className="mx-auto grid max-w-7xl divide-y divide-slate-100 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4">
            {[
              ['01', 'Cours complets', 'Médecine générale de la 1re année à la spécialisation.'],
              ['02', 'Vidéos & schémas', 'Explications visuelles et illustrations médicales claires.'],
              ['03', 'Cas cliniques', 'Démarche diagnostique guidée sur scénarios réels.'],
              ['04', 'Diagnostic intelligent', 'Interprétation assistée des constantes vitales.'],
            ].map(([num, title, desc], idx) => (
              <div
                key={num}
                className={`flex items-start gap-4 py-7 sm:px-6 ${idx > 0 ? 'lg:border-l lg:border-slate-100' : 'lg:pl-0'}`}
              >
                <span className="mt-0.5 font-heading text-xs font-black tracking-widest text-[#F2B84B]">
                  {num}
                </span>
                <div>
                  <h2 className="font-heading text-sm font-bold text-brand-navy">{title}</h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-[13px]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. BENTO GRID : UTILITÉ & FONCTIONNALITÉS */}
        <section id="fonctionnalites" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#009c87]">
                Une application pensée pour le terrain médical
              </p>
              <h2 className="mt-4 font-heading text-3xl font-black tracking-tight text-brand-navy sm:text-4xl lg:text-[2.65rem]">
                Tout ce dont un étudiant en médecine a besoin, au creux de la main
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Medcina structure vos apprentissages fondamentaux et cliniques pour transformer chaque minute de révision en compétence durable.
              </p>
            </ScrollReveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Grande carte 1 : Cours médecine générale */}
              <ScrollReveal className="lg:col-span-7">
                <article className="group relative h-full overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_12px_40px_rgba(11,49,84,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(11,49,84,.09)] sm:p-10">
                  <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#e6eef5] transition duration-500 group-hover:scale-110" />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-sm">
                        <BookMedIcon className="h-6 w-6" />
                      </span>
                      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e6eef5] px-3 py-1 text-[11px] font-bold text-brand-navy">
                        1re année → Externat → Spécialisation
                      </div>
                      <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-brand-navy">
                        Cours complets de médecine générale
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-[15px]">
                        Fiches synthétiques, notions essentielles, physiopathologie et conduites à tenir classées avec rigueur par année d’étude et par spécialité — pour réviser vite et retenir durablement.
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {['Anatomie', 'Physiologie', 'Sémiologie', 'Cardiologie', 'Pédiatrie', 'Pharmacologie', 'Urgences'].map((tag) => (
                        <span key={tag} className="rounded-xl border border-slate-200 bg-brand-mist px-3 py-1.5 text-xs font-semibold text-brand-navy">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>

              {/* Carte 2 : Vidéos & Illustrations */}
              <ScrollReveal className="lg:col-span-5" delay={80}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#00C2A8]/25 bg-gradient-to-br from-[#0B3154] to-[#0d4d63] p-8 text-white shadow-[0_18px_45px_rgba(11,49,84,.18)] sm:p-9">
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C2A8]/20 text-[#00C2A8]">
                      <PlayVideoIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-heading text-2xl font-extrabold tracking-tight">
                      Vidéos éducatives & illustrations
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-200/90">
                      Des modules vidéo clairs, des schémas anatomiques précis et des tracés ECG commentés pour visualiser les mécanismes complexes en un coup d’œil.
                    </p>
                  </div>

                  {/* Mini visuel lecteur ECG épuré */}
                  <div className="mt-8 rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-200">
                      <span>Module · Cycle cardiaque & ECG</span>
                      <span className="rounded-full bg-[#00C2A8]/25 px-2 py-0.5 text-[#70DFD0]">04:15</span>
                    </div>
                    <svg viewBox="0 0 320 64" className="mt-3 h-14 w-full" aria-hidden="true">
                      <path
                        d="M0 36 L44 36 L56 26 L66 36 L80 36 L88 44 L98 10 L108 54 L118 36 L138 36 Q152 18 166 36 L206 36 L218 26 L228 36 L242 36 L250 44 L260 10 L270 54 L280 36 L320 36"
                        fill="none"
                        stroke="#00C2A8"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="medcina-ecg-line"
                      />
                    </svg>
                  </div>
                </article>
              </ScrollReveal>

              {/* Carte 3 : Cas cliniques */}
              <ScrollReveal className="lg:col-span-4" delay={120}>
                <article className="h-full rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_10px_32px_rgba(11,49,84,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff5de] text-[#c78516]">
                    <StethoscopeIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-extrabold text-brand-navy">
                    Cas cliniques interactifs
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    Mettez-vous en situation réelle : anamnèse, signes cliniques, hypothèses diagnostiques et choix de prise en charge commentés pas à pas.
                  </p>
                </article>
              </ScrollReveal>

              {/* Carte 4 : QCM & Défis */}
              <ScrollReveal className="lg:col-span-4" delay={180}>
                <article className="h-full rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_10px_32px_rgba(11,49,84,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6f7f4] text-[#008c79]">
                    <TrophyIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-extrabold text-brand-navy">
                    QCM, défis & classements
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    Entraînez-vous avec minuteur et corrections détaillées, défiez vos camarades en temps réel et suivez votre rang par niveau.
                  </p>
                </article>
              </ScrollReveal>

              {/* Carte 5 : Hors-ligne */}
              <ScrollReveal className="lg:col-span-4" delay={240}>
                <article className="h-full rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_10px_32px_rgba(11,49,84,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6eef5] text-brand-navy">
                    <OfflineIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-extrabold text-brand-navy">
                    Hors-ligne & synchronisation
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    Révisez à l’hôpital, en garde ou en déplacement sans connexion grâce au stockage local synchronisé dès le retour du réseau.
                  </p>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. SECTION PHARE : DIAGNOSTICS INTELLIGENTS (INTERACTIF) */}
        <section id="diagnostics" className="relative scroll-mt-24 overflow-hidden bg-[#0B3154] py-20 text-white sm:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#00C2A8]/14 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#F2B84B]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00C2A8]/35 bg-[#00C2A8]/12 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#70DFD0]">
                  <PulseIcon className="h-3.5 w-3.5" />
                  Module phare · Diagnostic intelligent
                </div>
                <h2 className="mt-5 font-heading text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.65rem]">
                  Analysez les constantes vitales et affinez votre raisonnement clinique
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  Saisissez ou explorez les paramètres d’un patient pour visualiser instantanément les plages de référence, les alertes de valeurs critiques et les pistes d’orientation pédagogique.
                </p>
              </div>

              {/* Sélecteur de scénarios */}
              <div className="flex flex-wrap gap-2 rounded-2xl border border-white/12 bg-white/6 p-1.5 backdrop-blur-md">
                {diagnosticScenarios.map((scenario) => {
                  const active = scenario.id === activeScenario.id
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => setActiveScenarioId(scenario.id)}
                      className={`cursor-pointer rounded-xl px-4 py-2.5 text-left text-xs font-bold transition sm:text-[13px] ${
                        active
                          ? 'bg-white text-brand-navy shadow-md'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {scenario.name}
                    </button>
                  )
                })}
              </div>
            </ScrollReveal>

            {/* Console interactive de constantes */}
            <ScrollReveal className="mt-12">
              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#0e3a63]/80 p-5 shadow-[0_32px_90px_rgba(3,14,26,.45)] backdrop-blur-xl sm:p-8">
                {/* Entête patient */}
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Simulation pédagogique
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold text-white">
                      {activeScenario.patient}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-1.5 text-xs font-bold ${scenarioStyle.pill}`}>
                    <span className={`h-2 w-2 rounded-full ${scenarioStyle.dot}`} />
                    {activeScenario.overallBadge}
                  </span>
                </div>

                {/* Grille 8 constantes vitales */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {activeScenario.metrics.map((metric) => {
                    const st = statusStyles(metric.status)
                    return (
                      <div
                        key={metric.id}
                        className="rounded-2xl border border-white/10 bg-[#082641]/70 p-4 transition hover:border-white/25"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-300">{metric.label}</span>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${st.text}`}>
                            {metric.shortLabel}
                          </span>
                        </div>
                        <div className="mt-3 flex items-baseline gap-1.5">
                          <span className="font-heading text-2xl font-black text-white">{metric.value}</span>
                          <span className="text-xs font-medium text-slate-400">{metric.unit}</span>
                        </div>
                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${st.bar}`}
                            style={{ width: `${metric.percent}%` }}
                          />
                        </div>
                        <div className="mt-2.5 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">Réf. {metric.reference}</span>
                          <span className={`font-semibold ${st.text}`}>{metric.note}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Synthèse d'orientation clinique */}
                <div className="mt-6 grid gap-5 rounded-2xl border border-white/12 bg-white/6 p-5 lg:grid-cols-[1.2fr_1fr] lg:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#F2B84B]">
                      <ShieldCheckIcon className="h-4 w-4" />
                      Synthèse d’interprétation
                    </div>
                    <p className="mt-2.5 text-sm leading-6 text-slate-100">{activeScenario.summary}</p>
                  </div>
                  <div className="space-y-2 border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#70DFD0]">
                      Pistes de démarche clinique
                    </p>
                    {activeScenario.orientation.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-xs leading-5 text-slate-200 sm:text-[13px]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2A8]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Autres paramètres & scores inclus */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs font-semibold text-slate-300">Également intégrés :</span>
                    {[
                      'Échelle douleur (EVA)',
                      'Score qSOFA / NEWS2',
                      'Interprétation ECG de base',
                      'Score de Wells',
                      'Clearance rénale',
                      'Alertes valeurs critiques',
                      'Orientation par symptômes',
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-medium text-slate-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-slate-400">
                * Module à vocation strictement pédagogique pour l’apprentissage médical — ne remplace jamais une évaluation ni un diagnostic clinique professionnel.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* 5. IMMERSION CAS CLINIQUES */}
        <section id="clinique" className="scroll-mt-24 bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <ScrollReveal className="relative" direction="right">
              <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-[#e6eef5] p-2 shadow-[0_26px_70px_rgba(11,49,84,.12)] sm:rounded-[2.4rem]">
                <img
                  src="/images/landing/clinical-case.jpg"
                  alt="Deux internes en médecine analysant un cas clinique et un tracé ECG sur tablette à l’hôpital"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover object-top sm:rounded-[1.95rem]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="relative -mt-12 ml-4 max-w-[300px] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl sm:absolute sm:-bottom-7 sm:right-6 sm:ml-0 sm:mt-0">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#e6f7f4] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#008c79]">
                    Cas clinique #14
                  </span>
                  <span className="text-[11px] font-bold text-[#c78516]">Cardiologie</span>
                </div>
                <p className="mt-2.5 font-heading text-sm font-bold text-brand-navy">
                  Dyspnée d’effort & orthopnée chez un patient de 64 ans
                </p>
                <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00C2A8]" />
                  Anamnèse → Examen → ECG → Conduite à tenir
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#009c87]">
                De la théorie au lit du patient
              </p>
              <h2 className="mt-4 font-heading text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl">
                Entraînez votre regard clinique avant vos stages et vos examens
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Au-delà de la mémorisation, la médecine exige un raisonnement structuré. Chaque cas clinique Medcina vous fait progresser dans une démarche médicale complète et réaliste.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  ['01', 'Recueil des données & constantes', 'Analyse de l’interrogatoire, des antécédents et des paramètres vitaux clés.'],
                  ['02', 'Hiérarchisation diagnostique', 'Identification des diagnostics à évoquer en priorité et des signes de gravité.'],
                  ['03', 'Correction argumentée', 'Examens complémentaires pertinents et conduite thérapeutique expliquée.'],
                ].map(([step, title, text]) => (
                  <div key={step} className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-brand-mist/70 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-navy font-heading text-xs font-black text-[#F2B84B]">
                      {step}
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-brand-navy">{title}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-[13px]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 6. APERÇU INTERACTIF DE L'APPLICATION MOBILE */}
        <section id="apercu" className="scroll-mt-24 border-y border-slate-200/80 bg-brand-mist py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.94fr_1.06fr]">
            <ScrollReveal className="max-w-xl" direction="right">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#009c87]">
                L’application mobile
              </p>
              <h2 className="mt-4 font-heading text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl">
                Une interface claire, fluide et pensée pour réviser longtemps
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Parcourez les écrans clés de Medcina et découvrez une expérience épurée qui vous aide à rester concentré sur l’essentiel.
              </p>

              <div className="mt-8 space-y-2.5">
                {mobileScreens.map((screen, index) => {
                  const active = activeScreenIndex === index
                  return (
                    <button
                      key={screen.src}
                      type="button"
                      onClick={() => setActiveScreenIndex(index)}
                      aria-pressed={active}
                      className={`group flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 ${
                        active
                          ? 'border-brand-navy/15 bg-white shadow-md shadow-brand-navy/5'
                          : 'border-transparent bg-transparent hover:border-slate-200 hover:bg-white/60'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-heading text-xs font-black transition ${
                          active
                            ? 'bg-[#0B3154] text-[#F2B84B]'
                            : 'bg-white text-slate-500 ring-1 ring-slate-200 group-hover:text-brand-navy'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="font-heading text-sm font-bold text-brand-navy">{screen.label}</span>
                          <span className="hidden rounded-full bg-[#e6f7f4] px-2 py-0.5 text-[10px] font-bold text-[#008c79] sm:inline">
                            {screen.tag}
                          </span>
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-slate-500 sm:text-[13px]">
                          {screen.description}
                        </span>
                      </span>
                      {active && <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-brand-teal" />}
                    </button>
                  )
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal className="relative flex min-h-[520px] items-center justify-center rounded-[2.2rem] border border-slate-200/70 bg-white px-5 py-12 shadow-[0_18px_50px_rgba(11,49,84,.06)] sm:min-h-[640px]" direction="left">
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#00C2A8]/12 via-[#e6eef5]/60 to-[#F2B84B]/12 sm:h-[460px] sm:w-[460px]" />
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-navy/10 sm:h-[510px] sm:w-[510px]" />

              <div className="relative z-10 w-[212px] overflow-hidden rounded-[40px] border-[8px] border-[#0B3154] bg-[#0B3154] p-1 shadow-[0_32px_80px_rgba(11,49,84,.28)] sm:w-[252px] sm:rounded-[48px] sm:border-[9px]">
                <img
                  key={activeScreen.src}
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  className="medcina-screen-enter aspect-[9/19] w-full rounded-[30px] object-cover object-top sm:rounded-[38px]"
                />
              </div>

              <div className="absolute bottom-7 left-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-10 sm:left-8">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#008c79]">{activeScreen.tag}</p>
                <p className="mt-0.5 font-heading text-sm font-bold text-brand-navy">{activeScreen.label}</p>
              </div>

              <div className="absolute right-5 top-7 flex gap-2 sm:right-8 sm:top-10">
                {mobileScreens.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setActiveScreenIndex(index)}
                    aria-label={`Afficher l’écran : ${screen.label}`}
                    aria-pressed={activeScreenIndex === index}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      activeScreenIndex === index ? 'w-8 bg-[#00C2A8]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 7. PARCOURS : DE LA 1RE ANNÉE À LA SPÉCIALISATION */}
        <section id="parcours" className="scroll-mt-24 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#009c87]">
                Un accompagnement sur la durée
              </p>
              <h2 className="mt-4 font-heading text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
                De la 1re année jusqu’à la spécialisation
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Votre bibliothèque médicale évolue avec votre cursus et vos objectifs professionnels.
              </p>
            </ScrollReveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  badge: 'Cycle 1 · 1re – 3e année',
                  title: 'Bases fondamentales',
                  color: 'border-t-[#0B3154]',
                  chip: 'bg-[#e6eef5] text-brand-navy',
                  items: ['Anatomie générale & systématique', 'Physiologie humaine', 'Biochimie & biologie cellulaire', 'Histologie & embryologie', 'Initiation à la sémiologie'],
                },
                {
                  badge: 'Cycle 2 · 4e – 6e année',
                  title: 'Externat & clinique',
                  color: 'border-t-[#00C2A8]',
                  chip: 'bg-[#e6f7f4] text-[#007d6d]',
                  items: ['Cardiologie & pneumologie', 'Neurologie & endocrinologie', 'Pédiatrie & gynécologie-obstétrique', 'Maladies infectieuses & urgences', 'Cas cliniques & ECG commentés'],
                },
                {
                  badge: 'Internat & Formation continue',
                  title: 'Spécialisation & pratique',
                  color: 'border-t-[#F2B84B]',
                  chip: 'bg-[#fff5de] text-[#9d6612]',
                  items: ['Stratégies diagnostiques avancées', 'Pharmacologie & thérapeutique', 'Scores cliniques & conduites à tenir', 'Cas complexes multidisciplinaires', 'Actualisation continue des savoirs'],
                },
              ].map((stage, index) => (
                <ScrollReveal key={stage.title} delay={index * 90}>
                  <article className={`flex h-full flex-col rounded-[1.8rem] border border-slate-200/80 border-t-4 ${stage.color} bg-brand-mist/45 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_48px_rgba(11,49,84,.08)]`}>
                    <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold ${stage.chip}`}>
                      {stage.badge}
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-extrabold text-brand-navy">
                      {stage.title}
                    </h3>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                      {stage.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2A8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CTA FINAL FORT */}
        <section id="download" className="relative scroll-mt-24 overflow-hidden bg-[#0B3154] px-5 py-20 text-white sm:px-8 sm:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#00C2A8]/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#F2B84B]/14 blur-3xl" />

          <ScrollReveal className="relative mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-1 shadow-[0_14px_34px_rgba(0,0,0,.35)]">
              <img src={logoMedcina} alt="Logo Medcina" className="h-full w-full object-contain" />
            </div>
            <p className="mt-7 font-heading text-xs font-extrabold uppercase tracking-[.22em] text-[#F2B84B]">
              Apprendre. Progresser. Soigner mieux.
            </p>
            <h2 className="mt-4 font-heading text-3xl font-black tracking-tight sm:text-5xl">
              Prêt à élever vos études de médecine&nbsp;?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200/85 sm:text-base">
              Cours complets, vidéos éducatives, cas cliniques interactifs et module de diagnostic intelligent : toute la puissance pédagogique de Medcina bientôt dans votre poche.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <span className="inline-flex min-h-14 items-center gap-3 rounded-2xl bg-[#F2B84B] px-8 text-sm font-extrabold text-[#0B3154] shadow-[0_14px_34px_rgba(242,184,75,.28)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0B3154]/80" />
                Application mobile bientôt disponible
              </span>
              <button
                onClick={() => onNavigate('/guide-usage')}
                className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-2xl border border-white/20 bg-white/8 px-7 text-sm font-bold text-white transition hover:bg-white/15"
              >
                Consulter le guide d’utilisation <ArrowUpRightIcon className="h-4 w-4 text-[#00C2A8]" />
              </button>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* FOOTER ÉPURÉ */}
      <footer className="border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
          <a href="#" className="flex items-center gap-3" aria-label="Medcina, retour à l’accueil">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-0.5 ring-1 ring-slate-200/70">
              <img src={logoMedcina} alt="" className="h-full w-full object-contain" />
            </span>
            <span>
              <span className="block font-heading font-black text-brand-navy">MEDCINA</span>
              <span className="block text-[10px] font-medium text-slate-500">
                La connaissance au service de la santé.
              </span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-semibold">
            <button onClick={() => onNavigate('/politique-confidentialite')} className="cursor-pointer transition hover:text-brand-navy">
              Politique de confidentialité
            </button>
            <button onClick={() => onNavigate('/guide-usage')} className="cursor-pointer transition hover:text-brand-navy">
              Guide d’utilisation
            </button>
            <a href="#diagnostics" className="transition hover:text-brand-navy">
              Diagnostic intelligent
            </a>
            <span className="text-brand-navy">Support Medcina</span>
          </div>

          <p className="text-xs">© {new Date().getFullYear()} Medcina. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
