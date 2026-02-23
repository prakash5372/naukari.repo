export const config = {
  baseUrl: process.env.BASE_URL || 'https://www.naukri.com',
  credentials: {
    email: process.env.EMAIL || '',
    password: process.env.PASSWORD || '',
  },
  jobSearch: {
    keyword: process.env.SEARCH_KEYWORD || 'QA Automation Tester Playwright TypeScript',
    experience: process.env.EXPERIENCE || '3',
    location: process.env.LOCATION || 'Hyderabad',
  },
  timeouts: {
    short: 5000,
    medium: 15000,
    long: 30000,
  },
} as const;
