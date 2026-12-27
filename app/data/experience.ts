import type { SeoLocale } from '../../shared/utils/seo'

export interface ExperienceText {
  role: string
  // What the company does, or the context of the job.
  about?: string
  location?: string
  // The one sentence shown on the card; contributions unfold below it.
  summary: string
  contributions: readonly string[]
  results?: readonly string[]
}

export interface Experience {
  id: string
  company: string
  // YYYY-MM, or YYYY when the CV gives no month. No end means the job is current.
  start: string
  end?: string
  stack?: readonly string[]
  text: Record<SeoLocale, ExperienceText>
}

// Client product names stay out of this file: they are described by what they do.
export const experiences: readonly Experience[] = [
  {
    id: 'open-si',
    company: 'OPEN SI',
    start: '2026-07',
    stack: ['NestJS', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Vue.js'],
    text: {
      fr: {
        role: 'Développeur backend',
        about: 'Éditeur de solutions de paiement',
        location: 'Cotonou, Bénin',
        summary: 'Je construis des backends de paiement : versements de masse, microcrédit et portefeuille électronique.',
        contributions: [
          'Je développe et maintiens les APIs de plateformes de paiement de masse et de microcrédit.',
          'J\'ai conçu tout le backend d\'une plateforme de paiement de masse, y compris la gestion des commissions et des frais.',
          'Je construis le backend d\'un portefeuille électronique avec Spring Boot : recharge et gestion des devises.',
          'Contre les doubles paiements, je m\'appuie sur l\'idempotence des transactions et la gestion de la concurrence.',
          'Quand des paiements d\'un versement de masse échouent, leur statut est d\'abord vérifié auprès de l\'agrégateur. Une fois l\'échec confirmé, un bouton permet de relancer uniquement ces paiements.',
          'Je fais évoluer une plateforme de microcrédit à remboursements échelonnés.',
        ],
        results: [
          'Près de 30 endpoints conçus et documentés au standard OpenAPI.',
          'En environnement de test, une trentaine de paiements traités en moins de 100 ms, avec mise à jour immédiate des soldes.',
        ],
      },
      en: {
        role: 'Backend developer',
        about: 'Payment solutions provider',
        location: 'Cotonou, Benin',
        summary: 'I build payment backends: mass payouts, microcredit and an electronic wallet.',
        contributions: [
          'I develop and maintain the APIs of mass payment and microcredit platforms.',
          'I designed the entire backend of a mass payment platform, including commission and fee management.',
          'I am building the backend of an electronic wallet with Spring Boot: top-ups and currency management.',
          'To prevent double payments, I rely on idempotent transactions and concurrency control.',
          'When payments in a mass payout fail, their status is first checked with the payment aggregator. Once the failure is confirmed, a button retries only those payments.',
          'I maintain and extend a microcredit platform with instalment repayments.',
        ],
        results: [
          'Nearly 30 endpoints designed and documented to the OpenAPI standard.',
          'In a test environment, around 30 payments processed in under 100 ms, with balances updated immediately.',
        ],
      },
    },
  },
  {
    id: 'klarioo',
    company: 'Klarioo',
    start: '2026',
    stack: ['Symfony', 'Next.js', 'PostgreSQL'],
    text: {
      fr: {
        role: 'CTO',
        about: 'Startup SaaS pour e-commerçants, trois fondateurs, en parallèle de mon activité salariée',
        location: 'Bénin',
        summary: 'Je dirige la technique d\'un outil de gestion commerciale pour les e-commerçants qui vendent en paiement à la livraison.',
        contributions: [
          'Je pilote la technique d\'une plateforme de gestion commerciale pour les e-commerçants qui vendent en paiement à la livraison.',
          'Je conçois et développe le backend : APIs, modélisation des données et logique métier.',
          'Les commandes Shopify arrivent par webhooks. Un formulaire de commande propre à Klarioo est en cours de développement, pour relier les boutiques automatiquement.',
          'Je fais aussi évoluer la gestion des équipes commerciales et le tableau de bord analytique.',
        ],
        results: ['Plateforme lancée publiquement en août 2026.'],
      },
      en: {
        role: 'CTO',
        about: 'SaaS startup for online merchants, three founders, alongside my salaried job',
        location: 'Benin',
        summary: 'I lead the technical side of a sales management tool for online merchants who sell cash on delivery.',
        contributions: [
          'I lead the technical side of a sales management platform for online merchants who sell cash on delivery.',
          'I design and develop the backend: APIs, data modelling and business logic.',
          'Shopify orders come in through webhooks. Klarioo\'s own order form is in development, to connect stores automatically.',
          'I also extend sales team management and the analytics dashboard.',
        ],
        results: ['Platform publicly launched in August 2026.'],
      },
    },
  },
  {
    id: 'espoir-plus',
    company: 'Espoir Plus Technologie',
    start: '2026-01',
    end: '2026-07',
    text: {
      fr: {
        role: 'Développeur web',
        about: 'Société de services numériques',
        location: 'Cotonou, Bénin',
        summary: 'J\'étais le développeur backend principal d\'EducGuinée, une application de gestion scolaire conçue pour toute la Guinée.',
        contributions: [
          'Développeur backend principal d\'EducGuinée, application web et mobile de gestion scolaire conçue pour un déploiement national : conception des APIs, structuration des données, logique métier, sécurité et performance.',
          'Sites de deux institutions béninoises : backend pour l\'Apiex (accompagnement d\'entreprises), full-stack pour la LNB (résultats de loterie).',
        ],
      },
      en: {
        role: 'Web developer',
        about: 'Digital services company',
        location: 'Cotonou, Benin',
        summary: 'I was the lead backend developer of EducGuinée, a school management application designed for all of Guinea.',
        contributions: [
          'Lead backend developer of EducGuinée, a web and mobile school management application designed for nationwide rollout: API design, data structuring, business logic, security and performance.',
          'Websites of two Beninese institutions: backend for Apiex (business support), full-stack for LNB (lottery results).',
        ],
      },
    },
  },
  {
    id: 'freelance',
    company: 'Freelance',
    start: '2025-10',
    end: '2026-06',
    text: {
      fr: {
        role: 'Développeur backend et frontend',
        about: 'Missions menées en parallèle de mon activité salariée',
        summary: 'Deux missions : le backend de Hurryline au Canada et le frontend d\'Ok2gether en France.',
        contributions: [
          'Hurryline, anciennement Slowtime (Canada, mars à juin 2026), réservation de lavage auto : architecture, modélisation, APIs, logique de réservation et paiement Stripe.',
          'Ok2gether (France, octobre 2025 à mars 2026), gestion de coparentalité : construction des interfaces et intégration des APIs.',
        ],
        results: [
          'Hurryline : temps d\'attente réduit et une dizaine de clients de plus par jour et par station de lavage (estimation issue de la phase d\'essai).',
          'Ok2gether : plateforme mise en production et adoptée par ses premiers utilisateurs dès les premières semaines.',
        ],
      },
      en: {
        role: 'Backend and frontend developer',
        about: 'Projects carried out alongside my salaried job',
        summary: 'Two projects: the backend of Hurryline in Canada and the frontend of Ok2gether in France.',
        contributions: [
          'Hurryline, formerly Slowtime (Canada, March to June 2026), car wash booking: architecture, data modelling, APIs, booking logic and Stripe payments.',
          'Ok2gether (France, October 2025 to March 2026), co-parenting management: user interfaces and API integration.',
        ],
        results: [
          'Hurryline: shorter waiting times and around ten more customers per day per car wash station (estimate from the trial phase).',
          'Ok2gether: released to production and adopted by its first users within the first few weeks.',
        ],
      },
    },
  },
]
