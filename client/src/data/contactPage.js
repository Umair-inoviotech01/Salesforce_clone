export const contactHero = {
  title: 'How would you like to contact Salesforce?',
  body: 'Talk with the Salesforce team, find support, or locate an office near you.',
};

export const contactForm = {
  title: 'Request a call',
  description:
    'Tell us how to reach you and a Salesforce representative can follow up. Fields marked required are needed for this demo form.',
  fields: [
    {
      id: 'firstName',
      name: 'firstName',
      label: 'First name',
      type: 'text',
      autoComplete: 'given-name',
      required: true,
    },
    {
      id: 'lastName',
      name: 'lastName',
      label: 'Last name',
      type: 'text',
      autoComplete: 'family-name',
      required: true,
    },
    {
      id: 'jobTitle',
      name: 'jobTitle',
      label: 'Job title',
      type: 'text',
      autoComplete: 'organization-title',
      required: true,
    },
    {
      id: 'company',
      name: 'company',
      label: 'Company',
      type: 'text',
      autoComplete: 'organization',
      required: true,
    },
    {
      id: 'employees',
      name: 'employees',
      label: 'Company size',
      type: 'select',
      required: true,
      options: [
        { value: '1-20', label: '1-20 employees' },
        { value: '21-100', label: '21-100 employees' },
        { value: '101-500', label: '101-500 employees' },
        { value: '501-3500', label: '501-3500 employees' },
        { value: '3501-plus', label: '3501+ employees' },
      ],
    },
    {
      id: 'country',
      name: 'country',
      label: 'Country/region',
      type: 'text',
      autoComplete: 'country-name',
      required: true,
    },
    {
      id: 'email',
      name: 'email',
      label: 'Email',
      type: 'email',
      autoComplete: 'email',
      required: true,
    },
    {
      id: 'phone',
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      autoComplete: 'tel',
      required: true,
    },
  ],
  privacyText: 'We respect your privacy. Learn how Salesforce handles personal information.',
  privacyHref: 'https://www.salesforce.com/company/legal/privacy/',
  submitLabel: 'Contact me',
  officialFormHref: 'https://www.salesforce.com/company/contact-us/',
};

export const contactOptions = [
  {
    id: 'phone',
    title: 'Need help now?',
    body: 'Call Salesforce to speak with the team.',
    label: '1-800-664-9073',
    href: 'tel:1-800-664-9073',
    external: true,
  },
  {
    id: 'support',
    title: 'Billing and technical support',
    body: 'Visit Salesforce Help for product support.',
    label: 'Go to Salesforce Help',
    href: 'https://help.salesforce.com/s/',
    external: true,
  },
  {
    id: 'trial',
    title: 'Try Salesforce for free',
    body: 'Explore Salesforce Starter without a credit card.',
    label: 'Start a free trial',
    href: 'https://www.salesforce.com/small-business/free-trial/starter-suite-v2/',
    external: true,
  },
];

export const contactMoreWays = [
  {
    id: 'offices',
    title: 'Find a global office',
    body: 'Find a Salesforce office outside the United States.',
    label: 'See global offices',
    href: 'https://www.salesforce.com/company/locations/',
  },
  {
    id: 'account',
    title: 'Manage your account',
    body: 'Eligible users can manage licenses and renewals online.',
    label: 'Learn about Your Account App',
    href: 'https://www.salesforce.com/your-account/',
  },
];
