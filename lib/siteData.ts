import type { LucideIcon } from 'lucide-react';
import {
  Bot,
  Blocks,
  Bug,
  Code2,
  Database,
  Globe2,
  Layers3,
  Lightbulb,
  Link2,
  Smartphone,
  Wrench,
} from 'lucide-react';

export type Service = {
  title: string;
  description: string;
  problem: string;
  deliverable: string;
  icon: LucideIcon;
};

export type InquiryFormData = {
  name: string;
  email: string;
  organization: string;
  service: string;
  description: string;
  budget: string;
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Process', href: '#process' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const heroTitle = 'JGIX';
export const heroHeadline = 'Technology That Moves Businesses Forward.';
export const heroCopy =
  'We help businesses and startups build digital solutions, automate operations and turn ideas into reliable technology.';

export const operatingModel = [
  {
    title: 'Service-first',
    description: 'Client projects are our near-term focus.',
  },
  {
    title: 'Founder-led',
    description: 'Direct communication from the first conversation.',
  },
  {
    title: 'Remote',
    description: 'Working online with clients across regions.',
  },
  {
    title: 'Products alongside',
    description: 'Building our own useful technology over time.',
  },
];

export const services: Service[] = [
  {
    title: 'Website Development',
    description: 'Responsive business, landing and portfolio websites designed around clear customer journeys.',
    problem: 'Your business needs a credible, easy-to-use presence on the web.',
    deliverable: 'A responsive website, source files and deployment handover.',
    icon: Globe2,
  },
  {
    title: 'Software Development',
    description: 'Purpose-built web software and application features, scoped to the needs of your business.',
    problem: 'Off-the-shelf tools do not fit an important part of your workflow.',
    deliverable: 'An agreed application feature or software release with source handover.',
    icon: Code2,
  },
  {
    title: 'Python Automation',
    description: 'Small scripts and workflows to reduce repetitive file, spreadsheet and data tasks.',
    problem: 'People spend time repeating predictable manual work.',
    deliverable: 'A documented automation script and setup instructions.',
    icon: Layers3,
  },
  {
    title: 'AI Chatbot Development',
    description: 'Focused chatbot experiences for frequently asked questions and defined support flows.',
    problem: 'Customers need help finding answers to common questions.',
    deliverable: 'A scoped chatbot flow with integration and handover notes.',
    icon: Bot,
  },
  {
    title: 'API Development and Integration',
    description: 'Connect services or expose application data through clearly scoped APIs.',
    problem: 'Your tools or systems do not exchange the information they need.',
    deliverable: 'An API endpoint or integration with setup and usage notes.',
    icon: Link2,
  },
  {
    title: 'Database Design and Optimization',
    description: 'Organize application data with practical schema design and targeted performance improvements.',
    problem: 'Data is difficult to manage, query or use reliably.',
    deliverable: 'A database schema review or agreed improvements with documentation.',
    icon: Database,
  },
  {
    title: 'Bug Fixing and Debugging',
    description: 'Investigate reported software issues and make focused, testable fixes.',
    problem: 'An error or unexpected behavior is blocking your team or customers.',
    deliverable: 'A diagnosis, code fix and summary of the change.',
    icon: Bug,
  },
  {
    title: 'Android Application Development',
    description: 'Build Android app experiences around a defined set of user needs and core features.',
    problem: 'Your customers need a mobile experience beyond a website.',
    deliverable: 'An agreed Android app build and source-code handover.',
    icon: Smartphone,
  },
  {
    title: 'WordPress Development',
    description: 'Set up, customize and troubleshoot WordPress sites, themes and plugins.',
    problem: 'Your WordPress site needs a better setup or a specific fix.',
    deliverable: 'A configured or updated WordPress site with change notes.',
    icon: Wrench,
  },
  {
    title: 'Technical Consulting',
    description: 'Get practical guidance on implementation choices, technical requirements and project scope.',
    problem: 'You need a clearer technical path before committing to a build.',
    deliverable: 'A focused consultation with recommendations and next steps.',
    icon: Lightbulb,
  },
  {
    title: 'Web3 Development',
    description: 'Build practical Web3 interfaces and integrations, including wallet connections and basic blockchain interactions.',
    problem: 'Your website or application needs to connect securely with blockchain wallets or web3 services.',
    deliverable: 'A scoped wallet or Web3 integration, testing notes and source-code handover.',
    icon: Blocks,
  },
];

export const workPrinciples = [
  {
    title: 'Clear scope',
    description: 'Agree on the requirements, boundaries and deliverables before development begins.',
  },
  {
    title: 'Honest communication',
    description: 'Discuss trade-offs, progress and risks directly throughout the work.',
  },
  {
    title: 'Maintainable delivery',
    description: 'Favor understandable implementations and useful handover notes.',
  },
  {
    title: 'Quality checks',
    description: 'Review the agreed work before delivery and address reported issues within scope.',
  },
];

export const productDirections = [
  'SaaS platforms',
  'Mobile applications',
  'Web applications',
  'Automation tools',
  'AI-powered solutions',
  'Other useful digital products',
];

export const deliverySteps = [
  {
    title: 'Send an enquiry',
    description: 'Share your goal, current challenge and any useful context.',
  },
  {
    title: 'Understand requirements',
    description: 'We clarify users, needs, constraints and what success should look like.',
  },
  {
    title: 'Agree on the scope',
    description: 'Confirm deliverables, timeline and quotation before work starts.',
  },
  {
    title: 'Develop',
    description: 'Build the agreed solution and share progress at suitable checkpoints.',
  },
  {
    title: 'Test and review',
    description: 'Check the work against the agreed requirements and resolve findings.',
  },
  {
    title: 'Deliver and support',
    description: 'Hand over the work and discuss any follow-up support needed.',
  },
];

export const contactEmail = 'official.jgix@gmail.com';
export const siteUrl = 'https://jagadeeshglobalindustries.github.io';
