import { profileUrl } from './profile-links.ts';

export const recognitionLinks: Partial<Record<string, { label: string; url: string }[]>> = {
  'kiie-2026-selection': [
    { label: 'KIIE award announcement', url: 'https://kiie.org/board/board.asp?Action=content&B_CATE=BBS1&GotoPage=1&b_code=10391' },
    { label: 'Pusan National University news', url: 'https://www.pusan.ac.kr/kor/CMS/Board/Board.do?board_seq=1512431&mCode=MN109&mode=view' },
  ],
};

export const editorial = {
  affiliation: { expectedOfficialMajor: 'Data Science Major' },
  lab: { url: profileUrl('lab') },
  cv: { url: profileUrl('cv') },
  social: { linkedin: profileUrl('linkedin') },
  description: 'YongKyung Oh, Assistant Professor at Pusan National University.',
  biography: "Dr. YongKyung Oh is an Assistant Professor in the Data Science Major, School of BioMedical Convergence Engineering, Pusan National University. He develops neural differential equation models for irregular time series.\n\nHe previously conducted postdoctoral research at the University of California, Los Angeles (UCLA), from 2023 to 2026, and at the Ulsan National Institute of Science and Technology (UNIST). His earlier research experience includes General Motors (GM) and Carnegie Mellon University (CMU). He earned a B.Sc. in Physics, a Master in Technology and Innovation Management, and a Ph.D. in Industrial Engineering, all from UNIST.\n\nHis sole-authored ICML 2026 position paper examines what benchmark results can substantiate. He received the Wooheon early-career researcher award from the Korean Institute of Industrial Engineers (KIIE). His work was selected for an ICLR 2024 Spotlight and received the CHIL 2025 Best Paper Award. UCLA nominated him for its 2025 Chancellor’s Award for Postdoctoral Research. His research and training have been supported by the National Research Foundation of Korea, KHIDI, IITP, NVIDIA, and Google.",
  uclaResearchNote: 'Modeled clinical and wearable time series for the UCLA Depression Grand Challenge.',
  fundingGroups: [
    { title: 'Research grants & fellowships', ids: ['nrf'] },
    { title: 'Computing & research tools', ids: ['openai-academic-researchers', 'kisti-hangang-allocation', 'google-tpu-research-cloud', 'nvidia'] },
    { title: 'Research training', ids: ['khidi', 'iitp'] },
  ],
  fundingDetails: {
    'openai-academic-researchers': { detail: 'Individual researcher access' },
    'kisti-hangang-allocation': {
      title: 'HANGANG R&D Innovation Program (Exploratory Research)',
      detail: 'Principal Investigator, Pusan National University · In-kind computing support',
    },
    'google-tpu-research-cloud': {
      title: 'TPU Research Cloud',
      detail: 'Principal Investigator, Pusan National University · In-kind access to Cloud TPUs',
    },
    nvidia: {
      title: 'Academic Grant Program',
      detail: 'Lead Scientist on the project team · UCLA project led by Alex A. T. Bui',
    },
    nrf: { detail: 'Principal Investigator, hosted at UCLA' },
    khidi: { detail: 'Visiting Postdoctoral Researcher, UNIST–UCLA' },
    iitp: { detail: 'Trainee, Carnegie Mellon University' },
  },
  tutorials: [
    {
      id: 'cikm-2025',
      venue: 'ACM CIKM 2025',
      title: 'Neural Differential Equations for Continuous-Time Analysis',
      date: 'Nov 10, 2025',
      detail: 'Co-organizer and presenter, UCLA · With Dong-Young Lim and Sungil Kim',
      links: [
        { label: 'CIKM program', url: 'https://cikm2025.org/program/tutorials' },
        { label: 'Tutorial materials', url: 'https://nde-for-ts.github.io/cikm-2025/' },
      ],
    },
  ],
  research: [
    { id: 'ai-for-science', title: 'AI for Science', description: 'He uses machine learning and simulation to test explanations against scientific observations.' },
    { id: 'industrial-ai-and-decision-making', title: 'Industrial AI & Decision-Making', description: 'Forecasts and optimization help plan maintenance, allocate resources, and respond to disruptions.' },
    { id: 'continuous-time-modeling', title: 'Continuous-Time Modeling', description: 'Neural differential equations describe how systems evolve between irregular observations.' },
    { id: 'evidence-centered-ai', title: 'Evidence-Centered Evaluation', description: 'He tests whether reported gains hold across tasks and where average scores hide failures.' },
    { id: 'structured-reasoning', title: 'Structured Reasoning', description: 'He studies how proofs build on assumptions and how AI models solve problems under constraints.' },
  ],
};
