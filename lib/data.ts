export interface Source {
  title: string;
  publisher: string;
  url: string;
  type: string;
  year: number;
}

export interface CriteriaBreakdown {
  'Climate Policy': number;
  'Transparency': number;
  'Fossil Exposure': number;
  'Sustainable Finance': number;
}

export interface Bank {
  id: string;
  name: string;
  score: number;
  label: string;
  color: string;
  lastUpdated: string;
  methodologySummary: string;
  criteriaBreakdown: CriteriaBreakdown;
  sources: Source[];
}

export const banks: Bank[] = [
  {
    id: 'bnp-1',
    name: 'BNP Paribas',
    score: 83,
    label: 'Durable',
    color: 'green',
    lastUpdated: '2024-12-01',
    methodologySummary: 'BNP Paribas montre un engagement fort dans la finance durable avec des politiques climatiques avancées et une transparence élevée.',
    criteriaBreakdown: {
      'Climate Policy': 90,
      'Transparency': 85,
      'Fossil Exposure': 75,
      'Sustainable Finance': 88,
    },
    sources: [
      {
        title: 'Financial Reports / Universal Registration Documents',
        publisher: 'BNP Paribas',
        url: 'https://invest.bnpparibas/en/search/reports/documents/financial-reports',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Energy Transition and Climate Action',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/our-commitments/transitions/energy-transition-and-climate-action',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'CSR Reports and Publications',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/group/publications/csr-documents',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Climate Report 2024 Update',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/news/bnp-paribas-continues-to-accelerate-the-financing-of-low-carbon-energies-and-makes-new-commitments-in-its-climate-report-2024',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Sustainable Finance Progress in Figures',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/our-commitments/sustainable-finance-follow-our-progress-in-figures',
        type: 'Official Report',
        year: 2024,
      },
    ],
  },
  {
    id: 'sg-1',
    name: 'Société Générale',
    score: 58,
    label: 'Intermédiaire',
    color: 'yellow',
    lastUpdated: '2024-11-15',
    methodologySummary: 'Société Générale progresse dans la finance durable mais présente encore des expositions significatives aux énergies fossiles.',
    criteriaBreakdown: {
      'Climate Policy': 65,
      'Transparency': 60,
      'Fossil Exposure': 45,
      'Sustainable Finance': 70,
    },
    sources: [
      {
        title: 'ESG Publications',
        publisher: 'Société Générale',
        url: 'https://investors.societegenerale.com/en/financial-non-financial-information/non-financial-information/esg-publications',
        type: 'Official Report',
        year: 2024,
      },
    ],
  },
  {
    id: 'ca-1',
    name: 'Crédit Agricole',
    score: 36,
    label: 'Non aligné',
    color: 'red',
    lastUpdated: '2024-10-20',
    methodologySummary: 'Crédit Agricole montre des efforts limités dans la transition climatique avec une exposition élevée aux fossiles.',
    criteriaBreakdown: {
      'Climate Policy': 40,
      'Transparency': 35,
      'Fossil Exposure': 25,
      'Sustainable Finance': 45,
    },
    sources: [
      {
        title: 'Financial Publications',
        publisher: 'Crédit Agricole',
        url: 'https://www.credit-agricole.com/en/finance/financial-publications',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Regulated Information',
        publisher: 'Crédit Agricole',
        url: 'https://www.credit-agricole.com/en/finance/regulated-information',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Integrated Report',
        publisher: 'Crédit Agricole',
        url: 'https://rapport-integre.credit-agricole.com/wp-content/uploads/2025/05/PDF-print-EN_Rapport-integre-Credit-Agricole-S.A._150525.pdf',
        type: 'Official Report',
        year: 2025,
      },
    ],
  },
];

export const independentSources: Source[] = [
  {
    title: 'Banking on Climate Chaos',
    publisher: 'Banking on Climate Chaos',
    url: 'https://www.bankingonclimatechaos.org/',
    type: 'Independent Analysis',
    year: 2024,
  },
  {
    title: 'Banking on Climate Chaos 2024 Analysis',
    publisher: 'Reclaim Finance',
    url: 'https://reclaimfinance.org/site/2024/05/16/banking-on-climate-chaos-2024/',
    type: 'Independent Analysis',
    year: 2024,
  },
];

export const user = {
  email: process.env.API_USER_EMAIL || 'selma@gops.local',
  password: process.env.API_USER_PASSWORD || 'GOPS@2026',
  name: 'Selma',
};