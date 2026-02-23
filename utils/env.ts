export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.naukri.com',
  email: process.env.EMAIL || '',
  password: process.env.PASSWORD || '',
} as const;
