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
        title: 'Universal Registration Document 2024',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/finance/document/universal-registration-document-2024',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Climate Report',
        publisher: 'BNP Paribas',
        url: 'https://group.bnpparibas/en/sustainable-development/climate',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Banking on Climate Chaos 2024',
        publisher: 'Reclaim Finance',
        url: 'https://reclaimfinance.org/site/en/2024/03/14/banking-on-climate-chaos-2024/',
        type: 'Independent Report',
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
        title: 'Universal Registration Document 2024',
        publisher: 'Société Générale',
        url: 'https://www.societegenerale.com/en/finance/document/universal-registration-document-2024',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'ESG Publications',
        publisher: 'Société Générale',
        url: 'https://www.societegenerale.com/en/sustainable-development/esg-publications',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'NZBA Progress Report 2024',
        publisher: 'Net Zero Banking Alliance',
        url: 'https://www.nzba.net/progress-reports',
        type: 'Independent Report',
        year: 2024,
      },
      {
        title: 'Banking on Climate Chaos 2024',
        publisher: 'Reclaim Finance',
        url: 'https://reclaimfinance.org/site/en/2024/03/14/banking-on-climate-chaos-2024/',
        type: 'Independent Report',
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
        title: 'Integrated Report 2023-2024',
        publisher: 'Crédit Agricole',
        url: 'https://www.credit-agricole.com/en/finance/document/integrated-report-2023-2024',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Universal Registration Document 2024',
        publisher: 'Crédit Agricole',
        url: 'https://www.credit-agricole.com/en/finance/document/universal-registration-document-2024',
        type: 'Official Report',
        year: 2024,
      },
      {
        title: 'Banking on Climate Chaos 2024',
        publisher: 'Reclaim Finance',
        url: 'https://reclaimfinance.org/site/en/2024/03/14/banking-on-climate-chaos-2024/',
        type: 'Independent Report',
        year: 2024,
      },
    ],
  },
];

export const getRecommendedBank = (): Bank => {
  return banks.reduce((prev, current) => (prev.score > current.score) ? prev : current);
};

export const user = {
  email: process.env.API_USER_EMAIL || 'selma@gops.local',
  password: process.env.API_USER_PASSWORD || 'GOPS@2026',
  name: 'Selma',
};