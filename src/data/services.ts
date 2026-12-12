import type { ImageMetadata } from 'astro';
import s1 from '../assets/services/1-brand-strategy-and-positioning.jpg';
import s2 from '../assets/services/2-brand-identity-and-creative-direction.jpg';
import s3 from '../assets/services/3-fragrance-selection-support.jpg';
import s4 from '../assets/services/4-fragrance-formulation.jpg';
import s5 from '../assets/services/5-ingredient-sourcing-and-maceration.jpg';
import s6 from '../assets/services/6-packaging-design.jpg';
import s7 from '../assets/services/7-boutique-and-scaled-volumes.jpg';
import s8 from '../assets/services/8-compliance-to-international-standards-and-regulations.jpg';
import s9 from '../assets/services/9-quality-control-and-consistency.jpg';
import s10 from '../assets/services/10-packaging-and-assembly.jpg';
import s11 from '../assets/services/11-regulatory-handling.jpg';
import s12 from '../assets/services/12-logistics-and-operations.jpg';
import s13 from '../assets/services/13-support-for-international-supply-chains.jpg';
import s14 from '../assets/services/14-discretion-in-execution.jpg';

export interface Service {
  title: string;
  pillar: 'Strategy & Creation' | 'Production' | 'Compliance & Supply';
  /** Lead-in sentence; `highlight` is set in gold. */
  text: string;
  highlight: string;
  rest?: string;
  image: ImageMetadata;
}

export const services: Service[] = [
  {
    title: 'Brand Strategy & Positioning',
    pillar: 'Strategy & Creation',
    text: 'Brand development begins with defining',
    highlight: 'market position, audience relevance and long term commercial objectives.',
    rest: 'This strategic foundation informs all subsequent creative and operational decisions.',
    image: s1,
  },
  {
    title: 'Brand Identity & Creative Direction',
    pillar: 'Strategy & Creation',
    text: 'We translate strategic positioning into a',
    highlight: 'coherent identity expressed through fragrance, visual language and product form.',
    rest: 'Creative direction is managed to ensure alignment between concept and execution.',
    image: s2,
  },
  {
    title: 'Fragrance Selection Support',
    pillar: 'Strategy & Creation',
    text: 'We guide partners in evaluating fragrance options based on',
    highlight: 'brand objectives, target demographics and market context.',
    rest: 'Recommendations are grounded in both creative suitability and commercial viability.',
    image: s3,
  },
  {
    title: 'Fragrance Formulation',
    pillar: 'Strategy & Creation',
    text: 'Fragrances are developed through controlled formulation processes that',
    highlight: 'balance olfactory intent with technical performance, stability and regulatory requirements.',
    image: s4,
  },
  {
    title: 'Ingredient Sourcing & Maceration',
    pillar: 'Production',
    text: 'Raw materials are selected according to quality standards and formulation needs.',
    highlight: 'Maceration periods are managed to ensure proper maturation and consistency of the finished fragrance.',
    image: s5,
  },
  {
    title: 'Packaging Design',
    pillar: 'Production',
    text: 'Packaging concepts are developed to support brand positioning, product protection and manufacturing feasibility.',
    highlight: 'Design considerations include materials,',
    rest: 'functionality and supply chain compatibility.',
    image: s6,
  },
  {
    title: 'Boutique & Scaled Volumes',
    pillar: 'Production',
    text: 'Our production capabilities support both',
    highlight: 'limited runs and large scale manufacturing.',
    rest: 'Processes are adapted to maintain consistency regardless of production volume.',
    image: s7,
  },
  {
    title: 'International Standards & Regulations',
    pillar: 'Compliance & Supply',
    text: 'All products are developed in accordance with applicable international',
    highlight: 'regulations and industry standards,',
    rest: 'including IFRA guidelines where relevant.',
    image: s8,
  },
  {
    title: 'Quality Control & Consistency',
    pillar: 'Production',
    text: 'Quality assurance procedures are applied throughout development and production to ensure',
    highlight: 'strict adherence',
    rest: 'to approved formulations and uniformity across batches.',
    image: s9,
  },
  {
    title: 'Packaging & Assembly',
    pillar: 'Production',
    text: 'We coordinate filling, component integration and final assembly to ensure products are prepared for',
    highlight: 'distribution in accordance with brand specifications.',
    image: s10,
  },
  {
    title: 'Regulatory Handling',
    pillar: 'Compliance & Supply',
    text: 'Documentation and approvals required for market entry are managed as part of the',
    highlight: 'operational process, reducing administrative burden for partner brands.',
    image: s11,
  },
  {
    title: 'Logistics & Operations',
    pillar: 'Compliance & Supply',
    text: 'We oversee the movement of goods from production facilities to distribution points,',
    highlight: 'ensuring continuity of supply and adherence',
    rest: 'to agreed timelines.',
    image: s12,
  },
  {
    title: 'International Supply Chains',
    pillar: 'Compliance & Supply',
    text: 'Our infrastructure supports cross-border distribution,',
    highlight: 'customs processes and coordination with regional partners',
    rest: 'to facilitate global market access.',
    image: s13,
  },
  {
    title: 'Discretion in Execution',
    pillar: 'Compliance & Supply',
    text: 'Projects are conducted with strict confidentiality and operational discipline. Our role is to',
    highlight: 'provide reliable infrastructure while allowing partner brands',
    rest: 'to maintain primary visibility.',
    image: s14,
  },
];
