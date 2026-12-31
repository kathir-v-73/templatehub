/**
 * Company details from the A² Technologies Brand Guide. Keep in sync with
 * the copy on the frontend About page.
 */
export const COMPANY = {
  legalName: 'Artificial Augment Technologies',
  brandName: 'A² Technologies',
  tagline: 'ARTIFICIAL AUGMENT',
  udyam: 'UDYAM-TN-20-0255974',
  website: 'https://www.artificialaugmenttechnologies.com',
  email: {
    admin: 'admin@artificialaugmenttechnologies.com',
    hr: 'hr@artificialaugmenttechnologies.com',
  },
  phone: '+91 93443 52823',
  social: {
    instagram: '@artificialaugmenttech',
    linkedin: 'linkedin.com/company/artificialaugmenttech',
  },
  offices: [
    {
      name: 'Main Office — Bengaluru',
      address:
        'No. 6, 5th Main, 8th Block, Mallapareddy Layout, Koramangala 8th Block, Bengaluru 560095',
    },
    {
      name: 'Branch Office — Salem',
      address:
        'No. 45, 1st Floor, Kalaimagal Street, near City Express Parcel Service, Swarnapuri, Salem 636016',
    },
  ],
  services: [
    '01 Data Analytics',
    '02 Data Visualization',
    '03 Power Platform',
    '04 Data Engineering',
    '05 Cloud Computing',
    '06 Agentic AI (Forward Deployed AI Engineering)',
  ],
} as const;
