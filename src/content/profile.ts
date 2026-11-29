import evidenceTrackerWorkflow from '../assets/images/evidence-tracker-workflow.webp';
import pptAgentWelcome from '../assets/images/ppt-agent-welcome.webp';
import sustechEmblem from '../assets/images/sustech-emblem.webp';
import type { ImageMetadata } from 'astro';
import promeFramework from '../assets/images/prome-framework.webp';
import graFlowCorrection from '../assets/images/gra-flow-correction.webp';
import recastFramework from '../assets/images/recast-framework.webp';

export const profile = {
  email: 'g2811459442@gmail.com',
  github: 'https://github.com/CrystalDavid',
  school: 'Southern University of Science and Technology',
};

export const education = {
  school: profile.school,
  degree: 'Bachelor’s degree',
  major: 'Data Science and Big Data Technology',
  period: '2023 - 2027',
  emblem: sustechEmblem.src,
};

export const navigation = [
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Research Interests' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
];

export const projects = [
  {
    name: 'PPT-Agent',
    type: 'Presentation agent',
    image: pptAgentWelcome,
    alt: 'PPT-Agent welcome screen with options to start a design or import a project',
    github: 'https://github.com/CrystalDavid/PPT-Agent',
    demo: 'https://lambent-zabaione-8eab6b.netlify.app/',
    slug: 'ppt-agent',
  },
  {
    name: 'Evidence Tracker',
    type: 'Research evidence plugin',
    image: evidenceTrackerWorkflow,
    alt: 'Evidence Tracker workflow: paper identity checks, full-text evidence retrieval, claim review and an auditable report',
    github: 'https://github.com/CrystalDavid/OpenClaw-Evidence-Tracker',
    demo: null,
    slug: 'evidence-tracker',
  },
];

export const about = "I’m David, a student in Data Science and Big Data Technology at Southern University of Science and Technology, Shenzhen. I focus on building AI agents and turning complex workflows into clear, polished and efficient products. I enjoy making tools that reduce repetitive work and help people get things done.";

export const interests = [
  "Large Language Models and AI Agents",
  "Agent Workflows and Tool Use",
  "Group-Robust Learning",
];

type Publication = {
  slug: string;
  title: string;
  cover: ImageMetadata;
  coverAlt: string;
  authors: string[];
  preprint?: string;
};

export const publications: Publication[] = [
  {
    slug: "prome-group-robust-learning",
    authors: ["Qianqian Wang", "Yunshan Li", "Dawei Huang", "Wenwu Gong", "Lili Yang"],
    preprint: "https://arxiv.org/abs/2608.13190",
    title: "ProME: Prototype-Margin Environments with Repair-Aware Selection for Group-Robust Learning",
    cover: promeFramework,
    coverAlt: "The two-stage ProME training, classifier-repair and deployment framework from the paper",
  },
  {
    slug: "gra-flow-image-restoration",
    authors: ["Qianqian Wang", "Dawei Huang", "Hang Fu", "Wenwu Gong", "Yunshan Li", "Lili Yang"],
    title: "GRA-Flow: Gain-Risk Aligned Rectified-Flow Refinement for Task-Free OOD Image Restoration",
    cover: graFlowCorrection,
    coverAlt: "Figure 2 from GRA-Flow: image-space correction decomposition under low-light and spatial haze, including channel-mean and centered components and pixelwise error changes.",
  },
  {
    slug: "recast-image-restoration",
    authors: ["Qianqian Wang", "Wenwu Gong", "Dawei Huang", "Hang Fu", "Yunshan Li", "Lili Yang"],
    title: "Controlled Residual Transport for Frozen-Backbone All-in-One Image Restoration",
    cover: recastFramework,
    coverAlt: "Figure 1 from RECAST: residual-transport training, full- and half-resolution inference, scale-consistency fusion and view averaging on a frozen backbone.",
  },
];
