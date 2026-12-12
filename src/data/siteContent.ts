export const BOOK_DEMO_URL = 'https://cal.com/marcel-izadpanah-fa6ual/demo-call';

export interface PortfolioProject {
  image: string;
  title: string;
  category: string;
  alt: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    image: '/our-work/work-light-10.png',
    title: 'Lawisa Thai Massage',
    category: 'Thai Massage Salon & Wellness',
    alt: 'Lawisa Thai Massage desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-2.png',
    title: "Yan's Painting",
    category: 'Residential & Commercial Painting',
    alt: "Yan's Painting desktop, laptop, and mobile website mockup",
  },
  {
    image: '/our-work/work-light-6.png',
    title: "Banyan' Massages",
    category: 'Wellness & Massage Therapy',
    alt: "Banyan' Massages desktop, laptop, and mobile website mockup",
  },
  {
    image: '/our-work/work-light-8.png',
    title: 'Pet Grooming by Vethouse',
    category: 'Local Pet Grooming',
    alt: 'Pet Grooming by Vethouse desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-9.png',
    title: 'Dog Grooming by Julia',
    category: 'Local Dog Grooming',
    alt: 'Dog Grooming by Julia desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-7.png',
    title: 'Unique Motors',
    category: 'Automotive Specialist',
    alt: 'Unique Motors desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-1.png',
    title: 'SoftH Dental Clinic',
    category: 'Dental Practice',
    alt: 'SoftH Dental Clinic desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-3.png',
    title: 'All House',
    category: 'Property Management',
    alt: 'All House property management desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-4.png',
    title: 'Daminer',
    category: 'Industrial Equipment',
    alt: 'Daminer desktop, laptop, and mobile website mockup',
  },
  {
    image: '/our-work/work-light-5.png',
    title: 'Treva Tech',
    category: 'B2B Services',
    alt: 'Treva Tech desktop, laptop, and mobile website mockup',
  },
];

export interface GettingStartedStep {
  num: string;
  label: string;
  title: string;
  desc: string;
}

export const GETTING_STARTED_STEPS: GettingStartedStep[] = [
  {
    num: '1',
    label: 'Step 1',
    title: 'Book a Quick Demo',
    desc: 'We learn about your business and show you how our systems can help you attract more customers.',
  },
  {
    num: '2',
    label: 'Step 2',
    title: 'We Handle Everything',
    desc: "We configure your reputation system or build your website. You don't need to deal with complicated technology.",
  },
  {
    num: '3',
    label: 'Step 3',
    title: 'Start Growing',
    desc: 'Your system goes live, helping you build trust, generate more enquiries, and attract more customers.',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
  category: 'reputation' | 'website' | 'general';
}

export const SITE_FAQS: FAQItem[] = [
  {
    category: 'reputation',
    question: 'How does the reputation system work?',
    answer:
      'After you serve a customer, our system automatically invites them to share a public Google review via SMS, email, or WhatsApp (on the Pro plan). If they do not respond right away, gentle automated follow-ups remind them, and new Google reviews can be replied to, showcased on your website, and turned into social media posts.',
  },
  {
    category: 'reputation',
    question: 'How does the 14-day free trial work?',
    answer:
      'You start with a 1-on-1 setup call so we can configure your Reputation System around your business. During the 14-day free trial, you can see the system working with real review requests before your monthly subscription begins. Any messaging usage charges are separate and disclosed before activation.',
  },
  {
    category: 'reputation',
    question: 'What is the difference between Starter and Pro?',
    answer:
      'Starter (€95/month) includes up to 50 monthly review requests via automated SMS and email, including personalized image requests via email. Pro (€135/month) raises your capacity to 50 to 100 monthly review requests and adds WhatsApp delivery, including personalized image requests via both email and WhatsApp.',
  },
  {
    category: 'reputation',
    question: 'What counts as a monthly review request?',
    answer:
      'A monthly review request counts each new customer enrolled into a review campaign during that billing month. Automated reminder follow-ups sent to that same customer do not count as additional requests.',
  },
  {
    category: 'reputation',
    question: 'Can you contact my past customers?',
    answer:
      'Yes. Both Starter and Pro include Review Reactivation so you can reconnect with past customers who have not yet left a review, provided you have appropriate permission to contact them.',
  },
  {
    category: 'reputation',
    question: 'Are messaging costs included?',
    answer:
      'No. SMS and WhatsApp messaging usage charges apply separately based on your actual sending volume, and all usage rates are disclosed clearly before your system is activated.',
  },
  {
    category: 'general',
    question: 'Can I purchase the reputation system without a website?',
    answer:
      'Yes. Reputation System and Functional Website are completely independent services. You can start with the Reputation System alone, a Functional Website alone, or combine both whenever it makes sense for your business.',
  },
  {
    category: 'general',
    question: 'Do I need to manage complicated software?',
    answer:
      'No. Everything is built and configured for you. We walk you through the simple day-to-day workflow during your setup call so you can stay focused on serving customers.',
  },
  {
    category: 'website',
    question: 'How long does website development take?',
    answer:
      'Timeline depends on the scope of your business and how quickly we receive your business details, service info, and photos. We confirm an estimated launch schedule during your initial demo call before work begins.',
  },
  {
    category: 'website',
    question: 'What is the difference between the two website options?',
    answer:
      'With Own Your Website (€500 one-time payment), you pay once to have your custom website built and receive full ownership, with optional Management, Updates & Changes available for €59/month. With Fully Managed Website (€95/month), custom website development is included with €0 upfront cost along with hosting, ongoing management, maintenance, and technical support while your monthly subscription is active.',
  },
  {
    category: 'website',
    question: 'Can I keep my existing domain?',
    answer:
      'Yes. If you already own a domain name, we can connect your new website to your existing domain so your brand and email addresses stay consistent.',
  },
  {
    category: 'website',
    question: 'How does hosting and management work?',
    answer:
      'With hosting and management (included in the €95/month Fully Managed Website plan or available as an optional €59/month add-on for Own Your Website), we take care of keeping your website online, maintained, updated, and supported so you do not have to handle technical upkeep yourself.',
  },
];
