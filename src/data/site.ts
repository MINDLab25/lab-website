// ============================================================
//  MINDLab Website — Single Source of Truth
//  Edit this file to update all content on the site.
//  No coding knowledge required beyond basic text editing.
// ============================================================

// ──────────────────────────────────────────────────────────
//  LAB INFO
// ──────────────────────────────────────────────────────────
export const lab = {
  name: "MIND Lab",
  fullName: "Machine Intelligence and Data (MIND) Lab",
  university: "Boise State University",
  department: "Department of Computer Science",
  college: "College of Engineering",
  tagline: "Trustworthy AI Systems for the Real World",
  /** Public site address, no trailing slash — change this if the site moves to a custom domain */
  url: "https://mindlab25.github.io/lab-website",
  /** Short summary shown in Google results and link previews (aim for ~155 characters) */
  seoDescription:
    "The Machine Intelligence and Data (MIND) Lab at Boise State University researches trustworthy AI, human–AI collaboration, and multimodal LLMs, led by Dr. Xinyi Zhou.",
  description:
    "Hello! This is the Machine Intelligence and Data Lab (MIND Lab) in the Computer Science Department at Boise State University. Our research advances machine learning and foundation models through data- and human-centric approaches for social impact.",
  joinDescription: [
    "We welcome self-motivated doctoral, master's, and undergraduate students who are passionate about AI, data science, and human-centered computing.",
    "Please briefly tell us about yourself, your interests, and how your background aligns with our work, and send us your transcript and CV/resume.",
  ],
  email: "xinyizhou@boisestate.edu",
  phone: "(208) 426-5766",
  address: "Boise, ID 83702",
  room: "City Center Plaza (CCP) 255, 777 W Main St",
  github: "https://github.com/MINDLab25",
  twitter: "", // TODO: add lab Twitter/X URL
  linkedin: "", // TODO: add lab LinkedIn URL
  googleScholar: "",
  joinLink:
    "https://mail.google.com/mail/?view=cm&to=xinyizhou@boisestate.edu&su=Prospective%20Student%20Inquiry",
};

// ──────────────────────────────────────────────────────────
//  HOME PAGE
// ──────────────────────────────────────────────────────────
export const home = {
  stats: [
    { value: "30+", label: "Publications" },
    { value: "—", label: "Lab Members" }, // TODO: fill in
    { value: "20", label: "h-index" },
    { value: "1", label: "Year at BSU" },
  ],
  // IDs referencing items in the publications and news arrays below
  featuredPublicationIds: [
    "multimodal-llms-synthetic-participants-2026",
    "correcting-misinformation-llm-2024",
  ],
  featuredNewsIds: [
    "xinyi-socialllm-icwsm-2026",
    "xinyi-coen-early-scholar-2026",
    "wsdm-2026-dc",
  ],
};

// ──────────────────────────────────────────────────────────
//  RESEARCH AREAS
// ──────────────────────────────────────────────────────────
export const researchAreas = [
  {
    id: "trust-and-safety",
    title: "Trust and Safety",
    description:
      "AI, especially generative AI, is increasingly used by millions to billions of people and is shaping high-stakes decisions, making trust and safety central concerns. We develop methods to evaluate these systems and make them more factually accurate, explainable, accountable, robust to manipulation, aligned with human values, and less biased or harmful across groups.",
    icon: "🛡️",
    memberIds: [
      "xinyi-zhou",
      "stephanie-grim",
      "tassen-raihan-trima",
      "rakeb-abraham-jebessa",
    ],
  },
  {
    id: "human-ai-collaboration",
    title: "Human–AI Collaboration",
    description:
      "Human and artificial intelligence are complementary, each offering distinct strengths. We study these differences and develop tools and systems that enable humans and AI to work together synergistically.",
    icon: "🤝",
    memberIds: ["xinyi-zhou", "prabal-shrestha", "benjamin-lee-peterson"],
  },
  // Hidden until the content doc has a description for it — uncomment to show the card.
  // {
  //   id: "ai-agents",
  //   title: "AI agents",
  //   description: "",
  //   icon: "🤖",
  //   memberIds: ["xinyi-zhou", "stephanie-grim", "tassen-raihan-trima"],
  // },
  {
    id: "multimodality",
    title: "Multimodality",
    description:
      "The web and the world are multimodal, spanning interconnected text, images, audio, and video. We extract actionable insights from these data, develop methods to learn from both content and relationships within and across modalities, and augment foundation models through effective multimodal retrieval.",
    icon: "🌐",
    memberIds: ["xinyi-zhou", "prabal-shrestha"],
  },
  {
    id: "future-of-work-health-education",
    title: "Future of Work, Health, and Education",
    description:
      "We develop use-inspired AI for high-stakes domains, with a special focus on improving workplaces, healthcare, and education.",
    icon: "🎯",
    memberIds: ["xinyi-zhou", "stephanie-grim", "rakeb-abraham-jebessa"],
  },
];

// ──────────────────────────────────────────────────────────
//  TEAM
// ──────────────────────────────────────────────────────────

export type TeamRole =
  | "pi"
  | "postdoc"
  | "phd"
  | "ms"
  | "undergrad"
  | "mascot"
  | "alumni";

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  /** Displayed title (e.g. "Assistant Professor", "PhD Student") */
  title: string;
  /** Filename inside /public/images/team/ — leave "" to show initials avatar */
  photo: string;
  /** CSS object-position for the avatar crop (e.g. "center 20%") — defaults to centered */
  photoPosition?: string;
  bio: string;
  interests: string[];
  links: {
    email?: string;
    website?: string;
    github?: string;
    twitter?: string;
    googleScholar?: string;
    linkedin?: string;
  };
  /** Year they joined the lab */
  joinYear?: number;
  /** Alumni only: year they graduated or left the lab */
  gradYear?: number;
  /** Alumni only: where they are now */
  currentPosition?: string;
}

export const team: TeamMember[] = [
  // ── Principal Investigator ──────────────────────────────
  {
    id: "xinyi-zhou",
    name: "Xinyi Zhou",
    role: "pi",
    title: "Assistant Professor",
    photo: "xinyi_zhou.png",
    bio: "Xinyi Zhou is an Assistant Professor of Computer Science at Boise State University, where she directs the MIND Lab. She was previously a postdoctoral scholar at the University of Washington and earned her PhD from Syracuse University. Her research spans machine learning, data mining, and human-centered AI, with work published in leading venues, featured in the media, and cited 6,000+ times. She has collaborated broadly across academia and industry to drive real-world impact and has been recognized as an MIT EECS Rising Star and a UCSD/UChicago/Stanford Rising Star in Data Science.",
    interests: [
      "Trust and Safety",
      "Human–AI Collaboration",
      "AI agents",
      "Multimodality",
      "Future of Work, Health, and Education",
    ],
    links: {
      email: "xinyizhou@boisestate.edu",
      website: "https://xinyizhou.xyz",
      linkedin: "https://www.linkedin.com/in/xyzhou59/",
      googleScholar: "https://scholar.google.com/citations?user=9U_Ge4MAAAAJ",
    },
    joinYear: 2025,
  },

  // ── PhD Students ────────────────────────────────────────
  // TODO: replace with real lab members
  {
    id: "benjamin-lee-peterson",
    name: "Benjamin Lee Peterson",
    role: "phd",
    title: "PhD Student",
    photo: "peterson_ben.jpg",
    photoPosition: "center 20%",
    bio: `Ben Peterson is a PhD student in Computer Science in the School of Computing at Boise State University. His research centers on human-centered AI, with a particular focus on AI in education and the design of educational chatbots. He holds a bachelor's degree in Computer Engineering from Brigham Young University.
Ben's work connects research, teaching, and service around a common thread: how people learn with and about AI. Alongside his doctoral studies, he serves as an IT Systems Administrator in the Computer Science department at Boise State and teaches as an adjunct professor, leading sections of CS 121 and CS 153. Beyond the university, he is Lead Coach for local FIRST Tech Challenge (FTC) and FIRST LEGO League teams, and he serves on the K-12 AI Standards writing committee for the State of Idaho, helping shape how students across the state learn about artificial intelligence.`,
    interests: [
      "Human–AI Collaboration",
      "Future of Work, Health, and Education",
    ],
    links: {
      email: "benjaminpeterson@boisestate.edu",
      github: "https://github.com/blpeter",
      linkedin: "https://www.linkedin.com/in/ben-peterson-4901646",
      googleScholar:
        "https://scholar.google.com/citations?user=fWvBixgAAAAJ&hl=en",
    },
    joinYear: 2026,
  },
  {
    id: "stephanie-grim",
    name: "Stephanie Grim",
    role: "phd",
    title: "PhD Student",
    photo: "stephanie-grim.jpg",
    photoPosition: "center 20%",
    bio: 'Stephanie joins the lab as an incoming PhD student starting in Fall 2026 with over a decade of experience in human subjects and healthcare research. She has worked closely with patients, clinicians, and research teams, seeing firsthand how health technologies are used in practice. She hopes to draw on this experience in her work on machine learning and human-centered AI, particularly in understanding how tools such as large language models can be developed and implemented in ways that support patients, clinicians, and health systems. She is excited about combining rigorous yet responsible research methods with practical healthcare needs. Outside of research, Stephanie is an avid outdoorsperson who spends much of her free time snowboarding, trail running, and mountain biking. She also loves animals and frequently fosters rescue puppies while they wait for their "furever" homes. ',
    interests: ["Future of Work, Health, and Education"],
    links: {
      email: "stephaniegrim@u.boisestate.edu",
      linkedin: "https://www.linkedin.com/in/stephanie-grim-01841a111/",
      googleScholar:
        "https://scholar.google.com/citations?user=Oc7FM-4AAAAJ&hl=en",
    },
    joinYear: 2026,
  },

  // ── MS Students ─────────────────────────────────────────
  // TODO: replace with real lab members
  {
    id: "prabal-shrestha",
    name: "Prabal Shrestha",
    role: "ms",
    title: "Master Student",
    photo: "prabal_shrestha.png",
    bio: "MS CS student at Boise State University researching multimodal LLMs, video-based fact-checking, and LLM-powered human simulation. Interested in how AI systems perceive and reason about video content, and in building systems that leverage language and vision models for real-world information integrity.",
    interests: ["Human–AI Collaboration", "Multimodality"],
    links: {
      email: "prabalshrestha2@gmail.com",
      github: "https://github.com/prabalshrestha",
      linkedin: "https://www.linkedin.com/in/prabalshrestha",
      googleScholar:
        "https://scholar.google.com/citations?user=a5BsiBIAAAAJ&hl=en",
    },
    joinYear: 2026,
  },
  {
    id: "rakeb-abraham-jebessa",
    name: "Rakeb Abraham Jebessa",
    role: "ms",
    title: "Master Student",
    photo: "rakeb_jebessa.jpg",
    bio: "Rakeb Abraham Jebessa is an M.S. Data Science student at Boise State University with a background in Computer Science from the College of Idaho. She is interested in exploring how humans and AI systems can collaborate to address real-world challenges, particularly in healthcare and education. Her current research involvement includes reproducibility studies and evaluating the factuality and reliability of AI-generated outputs, with an interest in understanding human behavior and decision-making in AI-driven environments.",
    interests: ["Trust and Safety", "Future of Work, Health, and Education"],
    links: {
      email: "rakebabrahamjebe112@u.boisestate.edu",
    },
    joinYear: 2026,
  },

  // ── Undergraduate Researchers ───────────────────────────
  {
    id: "tassen-raihan-trima",
    name: "Tassen Raihan Trima",
    role: "undergrad",
    title: "Undergraduate Student",
    photo: "tassen.png",
    bio: "Tassen is an undergraduate student majoring in Computer Science with an emphasis in Machine Learning at Boise State University and is a member of the Honors College. Her current research focuses on memory mechanisms and evaluation of large language models (LLMs). She is interested in understanding how AI systems retain, retrieve, and use contextual information to ensure safe and reliable assistance. Outside of research, she enjoys creative writing and classical dance.",
    interests: ["Trust and Safety", "AI agents"],
    links: {
      email: "tassenraihantrim@u.boisestate.edu",
      github: "https://github.com/tassenraihantrima",
      linkedin: "https://www.linkedin.com/in/tassen-raihan-trima-9995aa1b9/",
    },
    joinYear: 2026,
  },
  // {
  //   id: "undergrad-placeholder-1",
  //   name: "Undergraduate Researcher (Coming Soon)",
  //   role: "undergrad",
  //   title: "Undergraduate Researcher",
  //   photo: "",
  //   bio: "This profile is a placeholder. Real lab member info will be added here soon.",
  //   interests: ["[Research Interest]"],
  //   links: {},
  //   joinYear: undefined,
  // },

  // ── Lab Mascots ─────────────────────────────────────────
  {
    id: "funding",
    name: "Funding",
    role: "mascot",
    title: "Lab Mascot",
    photo: "funding.png",
    bio: "Funding is a super-friendly Westie who was born on May 30, 2026 in Denver, Colorado. He loves people, food, and slippers.",
    interests: [],
    links: {},
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    role: "mascot",
    title: "Lab Mascot",
    photo: "pumpkin.png",
    bio: "Pumpkin is a six-year-old British Shorthair who believes dogs are bad and curiosity didn't kill the cat.",
    interests: [],
    links: {},
  },

  // ── Alumni ──────────────────────────────────────────────
  {
    id: "anh-bui",
    name: "Anh Bui",
    role: "alumni",
    title: "Summer Intern",
    photo: "anh_bui.jpg",
    bio: "Anh is an MSCS student at Boise State University, working on trustworthy and reliable AI. Her current research centers on memory in agentic AI: how it shapes AI safety in real-world scenarios, why those effects arise, and how we could build memory systems that not only improve performance but also keep agents safe. In her spare time, she enjoys climbing and bouldering - and is still learning how to trust her feet.",
    interests: ["Trust and Safety"],
    links: {
      email: "buianh1108@gmail.com",
      linkedin: "https://www.linkedin.com/in/anh-bui-b527b211b/",
      github: "https://github.com/AnhBui1108",
    },
    joinYear: 2026,
    gradYear: 2026,
    currentPosition: "Summer Intern",
  },
];

// ──────────────────────────────────────────────────────────
//  PUBLICATIONS
// ──────────────────────────────────────────────────────────

export type PubType = "conference" | "journal" | "workshop" | "preprint";

export interface Publication {
  id: string;
  title: string;
  /** List authors by full name; lab members will be auto-bolded if names match */
  authors: string[];
  venue: string;
  year: number;
  type: PubType;
  abstract: string;
  links: {
    pdf?: string;
    code?: string;
    artt?: string;
    /** Project website */
    website?: string;
    slides?: string;
    poster?: string;
    demo?: string;
  };
  /** BibTeX entry shown by the "Cite" button — auto-generated; review/edit as needed */
  bibtex?: string;
  /** Show on home page */
  featured: boolean;
  /** e.g. "Oral", "Spotlight", "Best Paper Award" */
  award?: string;
}

export const publications: Publication[] = [
  // ── Preprints ───────────────────────────────────────────
  // Pinned above everything else, shown in the order they are listed here.
  {
    id: "correcting-misinformation-llm-2024",
    title:
      "Customized large language models can outperform Community Notes in correcting misinformation",
    authors: ["Xinyi Zhou", "Ashish Sharma", "Amy X Zhang", "Tim Althoff"],
    venue: "arXiv preprint (minor revision @ PNAS Nexus)",
    year: 2024,
    type: "preprint",
    abstract:
      "Addressing misinformation in real-world settings is challenging: content is often multimodal; factuality judgments are nuanced and context-dependent; new events emerge rapidly across domains; corrections must be timely, trustworthy, and politically impartial; and multidimensional, multistakeholder frameworks remain lacking. Crowdsourced fact-checking systems such as Community Notes have gained broad adoption, but timely, scalable coverage remains difficult. We introduce MUSE, which augments large language models (LLMs) with trust-aware retrieval of up-to-date evidence and task-specific multimodal reasoning. Given a piece of content, MUSE identifies whether and which parts may be false or misleading and provides explanations grounded in credible references. We also develop an evaluation framework that assesses expert-rated response quality—including identification accuracy, explanation factuality, and the relevance and credibility of supporting references—as well as user perceptions. Across social media posts spanning modalities, domains, political leanings, misinformation tactics, and popularity, MUSE consistently produces high-quality responses, including for content not previously fact-checked online, and outperforms even highly rated Community Notes by 29%. It also improves participants’ recognition of misinformation by 10%. Our work establishes a general methodological and evaluative framework for timely, scalable, and trustworthy correction of misinformation.",
    links: {
      pdf: "https://arxiv.org/pdf/2403.11169",
      code: "https://github.com/Social-Futures-Lab/MUSE",
      artt: "https://artt.discourselabs.org/post/how-were-adding-ai-to-the-artt-tool",
    },
    bibtex: `@misc{zhou2026correctingmisinformationsocialmedia,
      title={Correcting misinformation on social media with a large language model},
      author={Xinyi Zhou and Ashish Sharma and Amy X. Zhang and Tim Althoff}, 
      year={2026},
      eprint={2403.11169},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2403.11169},
}`,
    featured: true,
  },
  {
    id: "pitch-proactive-agents-timing-2026",
    title:
      "When Should AI Chime In? Benchmarking Timely Contribution of Proactive Agents in Multi-Party Chat",
    authors: [
      "Ruotong Wang",
      "Brian S. Yu",
      "Xinyi Zhou",
      "Joseph Chee Chang",
      "Pao Siangliulue",
      "Jonathan Bragg",
      "Liwei Jiang",
      "Amy X Zhang",
    ],
    venue: "arXiv preprint",
    year: 2026,
    type: "preprint",
    abstract:
      "Proactive agents can support group collaboration by surfacing useful information without waiting to be asked, but even relevant contributions can be disruptive if poorly timed. In this work, we isolate the timing question: given a fixed candidate contribution such as a clarification or relevant fact, when should an AI agent chime in? We introduce PITCH (Proactive Intervention Timing in CHat), to our knowledge the first benchmark with large-scale human judgments of proactive agent timing collected from participants in the same unscripted multi-party conversations they took part in. To collect high-quality judgments, we design a novel interface in which 2-4 people chat synchronously, author candidate AI contribution messages, place their own and others' contributions into the chat history, and then deliberate as a group about the best placement for each message. PITCH contains 384 candidate contributions and 1,091 judgments, each marking an ideal turn, an acceptable window, or that a contribution should not appear, from 89 participants engaged in 35 conversations. Evaluating 15 models across 28 configurations, we find that while models can place contributions well when given the entire conversation history, they systematically chime in too early when asked to decide live as the conversation unfolds: best-turn accuracy falls from 57.8% to 19.0%, with nearly half of placements occurring before every participant's acceptable window. In comparison, lay humans deciding live are more accurate (23.7% vs 19.0%), and fewer of their placements are premature (39.7% vs 46.4%). Model reasoning traces show that 93% of intervention justifications cite relevance, while almost none consider waiting. By providing a human-grounded benchmark, our work reveals gaps in agents' ability to integrate into group settings and points towards proactive agents that can reason explicitly about appropriate timing.",
    links: {
      pdf: "https://arxiv.org/pdf/2610.25896",
    },
    bibtex: `@misc{wang2026whenshouldaichimein,
      title={When Should AI Chime In? Benchmarking Timely Contribution of Proactive Agents in Multi-Party Chat},
      author={Ruotong Wang and Brian S. Yu and Xinyi Zhou and Joseph Chee Chang and Pao Siangliulue and Jonathan Bragg and Liwei Jiang and Amy X. Zhang},
      year={2026},
      eprint={2610.25896},
      archivePrefix={arXiv},
      url={https://arxiv.org/abs/2610.25896},
}`,
    featured: true,
  },

  // ── 2027 ────────────────────────────────────────────────
  {
    id: "llm-assisted-social-computing-wsdm-2027",
    title:
      "LLM-Assisted Social Computing: Foundations, Methods, and Challenges",
    authors: [
      "Bohan Jiang",
      "Chengshuai Zhao",
      "Dawei Li",
      "Xinyi Zhou",
      "Huan Liu",
    ],
    venue: "WSDM 2027 Tutorials",
    year: 2027,
    type: "conference",
    abstract: "", // none yet — the Abstract button is hidden while this is empty
    links: {
      website:
        "https://www.wsdm-conference.org/2027/accepted-tutorials.html#tutorial-3",
    },
    featured: true,
  },

  // ── 2026 ────────────────────────────────────────────────
  {
    id: "multimodal-llms-synthetic-participants-2026",
    title:
      "Multimodal Large Language Models as Synthetic Participants in Video-Based Studies: An Evaluation",
    authors: [
      "Prabal Shrestha",
      "Bohan Jiang",
      "Haoning Xue",
      "Huan Liu",
      "Xinyi Zhou",
    ],
    venue:
      "Workshop on Large Language Models for Social Reasoning and Simulation (SocialLLM) @ ICWSM",
    year: 2026,
    type: "workshop",
    abstract:
      "Multimodal large language models (MLLMs) have shown strong performance on objective tasks such as video understanding and reasoning. However, it remains unclear whether they can approximate subjective human responses, which depend not only on content comprehension but also on individuals’ social contexts. To address this gap, we evaluate MLLMs as synthetic participants in an emerging task: assessing perceived sensory engagement with short videos. Grounded in the Perceived Message Sensation Value (PMSV) framework, we compare ratings from recruited human participants and profile-conditioned MLLM simulations (n = 673) using a 17-item scale measuring emotional arousal, dramatic impact, and novelty. We find that even leading MLLMs (Gemini 3 Flash and Qwen 3 Omni) show limited agreement with human participants. The models exhibit distinct downward mean-shift and central-tendency biases in their rating distributions. They both introduce and flatten subgroup differences, while showing inconsistent sensitivity to participant profiles. Prompting strategies affect these metrics differently, modestly improving some aspects while worsening others. These results highlight both the challenges and opportunities of developing MLLMs as synthetic participants in video-based research.",
    links: {
      pdf: "https://workshop-proceedings.icwsm.org/pdf/2026_66.pdf",
      code: "https://github.com/MINDLab25/mllm-human-simulation-eval",
      poster:
        "https://drive.google.com/file/d/1OGv12vCDLkVxIIPibSXjo7UF9rgBf4Yx/view?usp=drive_link",
      slides:
        "https://drive.google.com/file/d/1LdIbn39RRcgDTZu4c0BM28TajSaxS1vy/view?usp=drive_link",
    },
    bibtex: `@misc{shrestha2026multimodallargelanguagemodels,
      title={Multimodal Large Language Models as Synthetic Participants in Video-Based Studies: An Evaluation},
      author={Prabal Shrestha and Bohan Jiang and Haoning Xue and Huan Liu and Xinyi Zhou},
      year={2026},
      eprint={2606.07541},
      archivePrefix={arXiv},
      primaryClass={cs.HC},
      url={https://arxiv.org/abs/2606.07541},
}`,
    featured: true,
  },
  {
    id: "llm-conspiracy-theories-social-impact-2026",
    title:
      "Can Large Language Models Assess the Social Impact of Conspiracy Theories?",
    authors: [
      "Bohan Jiang",
      "Dawei Li",
      "Zhen Tan",
      "Xinyi Zhou",
      "Ashwin Rao",
      "Kristina Lerman",
      "H. Russell Bernard",
      "Huan Liu",
    ],
    venue:
      "Proceedings of the International AAAI Conference on Web and Social Media (ICWSM)",
    year: 2026,
    type: "conference",
    abstract:
      "The research investigates whether LLMs can reliably assess conspiracy theories' societal consequences. Initial testing showed that unmodified prompts produced inaccurate evaluations due to two critical issues: LLMs retrieve relevant information effectively but struggle with detailed analysis and comparisons; their assessments shift based on how content is framed, creating predictable distortions. Drawing from established research methodologies, the team developed specialized techniques enabling LLMs to replicate human-level assessment quality. Testing multiple advanced language models against human survey responses and social media data demonstrated that an impact assessment framework employing multi-step analysis and comparisons to investigate diverse CT-related information can deliver more reliable results.",
    links: {
      pdf: "https://ojs.aaai.org/index.php/ICWSM/article/view/42685/50245",
    },
    bibtex: `@article{jiang2026conspiracy,
      title={Can Large Language Models Assess the Social Impact of Conspiracy Theories?},
      author={Jiang, Bohan and Li, Dawei and Tan, Zhen and Zhou, Xinyi and Rao, Ashwin and Lerman, Kristina and Bernard, H. Russell and Liu, Huan},
      journal={Proceedings of the International AAAI Conference on Web and Social Media},
      volume={20},
      number={1},
      year={2026},
      doi={10.1609/icwsm.v20i1.42685},
      url={https://doi.org/10.1609/icwsm.v20i1.42685},
}`,
    featured: true,
  },
  {
    id: "chatgpt-prompting-strategies-2026",
    title:
      "Users' prompting strategies and ChatGPT's contextual adaptation shape conversational information-seeking experiences",
    authors: [
      "Haoning Xue",
      "Yoo Jung Oh",
      "Xinyi Zhou",
      "Xinyu Zhang",
      "Berit Oxley",
    ],
    venue: "Scientific Reports",
    year: 2026,
    type: "journal",
    abstract:
      "This study examines how people use ChatGPT for information-seeking across controversial and non-controversial topics in health, science, and policy domains. Analyzing 937 nationally representative U.S. participants, researchers found that only 19.1% of users employed prompting strategies, with more educated and Democratic-leaning individuals showing higher adoption rates. The research reveals ChatGPT demonstrates adaptive communication—responses to controversial issues contain greater cognitive complexity and external citations than non-controversial ones. Notably, while cognitively complex responses reduced user favorability ratings, they paradoxically strengthened issue-specific attitude shifts, suggesting sophisticated implicit persuasive effects despite explicit user preferences for simpler language.",
    links: {
      pdf: "https://www.nature.com/articles/s41598-026-42465-4.pdf",
    },
    bibtex: `@article{xue2026chatgpt,
      title={Users' prompting strategies and ChatGPT's contextual adaptation shape conversational information-seeking experiences},
      author={Xue, Haoning and Oh, Yoo Jung and Zhou, Xinyi and Zhang, Xinyu and Oxley, Berit},
      journal={Scientific Reports},
      volume={16},
      year={2026},
      pages={12112},
      doi={10.1038/s41598-026-42465-4},
      url={https://doi.org/10.1038/s41598-026-42465-4},
}`,
    featured: true,
  },

];

// ──────────────────────────────────────────────────────────
//  NEWS
// ──────────────────────────────────────────────────────────

export type NewsType = "paper" | "award" | "grant" | "event" | "press" | "misc";

export interface NewsItem {
  id: string;
  /** ISO date string: "2024-12-01" */
  date: string;
  type: NewsType;
  title: string;
  description: string;
  /** Optional URL for a single "Learn more" link */
  link?: string;
}

export const news: NewsItem[] = [
  {
    id: "prabal-thesis-proposal-2026",
    date: "2026-12-10",
    type: "event",
    title: "Prabal Successfully Defends His Thesis Proposal",
    description:
      "Congratulations to Prabal on successfully defending his thesis proposal on LLM social simulation.",
  },
  {
    id: "tassen-ursca-scholarship-2026",
    date: "2026-12-04",
    type: "award",
    title: "Tassen Received the URSCA Scholarship",
    description:
      "Congratulations to Tassen on receiving the URSCA Scholarship to support her research on agent memory!",
  },
  {
    id: "xinyi-ieee-bigdata-new-faculty-2026",
    date: "2026-11-13",
    type: "award",
    title: "Xinyi Selected for New Faculty Highlights at IEEE BigData 2026",
    description:
      "Congratulations to Xinyi on being selected to speak in the New Faculty Highlights session at IEEE BigData 2026! Her talk will explore AI that informs and is informed by people.",
    link: "https://www.linkedin.com/posts/xyzhou59_honored-and-grateful-to-be-part-of-this-fantastic-share-7535801680852922368-SiF-/",
  },
  {
    id: "welcome-stephanie-2026",
    date: "2026-08-25",
    type: "misc",
    title: "Welcome Stephanie to the Lab",
    description:
      "Excited to welcome Stephanie Grim as the lab's second PhD student!",
  },
  {
    id: "xinyi-idaho-ai-combine-2026",
    date: "2026-08-01",
    type: "misc",
    title: "Xinyi Joins Idaho AI Combine as Faculty Fellow",
    description:
      "Xinyi was appointed a faculty fellow for the Idaho AI Combine, a university–industry partnership that supports AI startup development and strengthens Idaho's AI economy.",
  },
  {
    id: "mind-lab-website-live-2026",
    date: "2026-07-01",
    type: "misc",
    title: "MIND Lab Website is Live",
    description:
      "Credits to Prabal for leading this effort and to everyone else in the lab for feedback.",
  },
  {
    id: "transform-seed-grant-2026",
    date: "2026-06-17",
    type: "grant",
    title: "Lab Received Boise State TRANSFORM Seed Grant",
    description:
      "Thanks to Boise State University for its support, and congratulations to Xinyi as PI. Our lab will collaborate with the Idaho Policy Institute and the City of Meridian on human-centered AI for real-world impact.",
  },
  {
    id: "xinyi-socialllm-icwsm-2026",
    date: "2026-05-26",
    type: "event",
    title: "Xinyi Presented at SocialLLM @ ICWSM 2026",
    description:
      'Xinyi presented "Multimodal Large Language Models as Synthetic Participants in Video-Based Studies: An Evaluation" at the Large Language Models for Social Reasoning and Simulation Workshop at ICWSM 2026 in Los Angeles, CA. Check out our paper, slides, and poster. The data and code have also been released.',
    link: "/#multimodal-llms-synthetic-participants-2026",
  },
  {
    id: "xinyi-ai-institute-2026",
    date: "2026-05-14",
    type: "event",
    title: "Xinyi Spoke at 2026 AI Institute for Teaching and Learning",
    description:
      "Xinyi spoke as a panelist at Boise State University's 2026 AI Institute for Teaching and Learning Workshop, discussing ethics and integrity in an AI-enhanced campus.",
  },
  {
    id: "welcome-anh-2026",
    date: "2026-05-11",
    type: "misc",
    title: "Welcome Anh to the Lab",
    description:
      "We're excited to welcome Anh Bui to the lab as a summer intern working on an AI safety project, in collaboration with the fantastic Dr. Casey Kennington!",
    // link: "https://shorturl.at/XoPuq",
  },
  {
    id: "socialllm-icwsm-2026-accepted",
    date: "2026-04-30",
    type: "paper",
    title: "Paper Accepted to SocialLLM @ ICWSM 2026",
    description:
      'The paper, "Multimodal Large Language Models as Synthetic Participants in Video-Based Studies: An Evaluation," by Prabal Shrestha, Bohan Jiang (ASU), Haoning Xue (Utah), Huan Liu (ASU), Xinyi Zhou, was accepted to the Large Language Models for Social Reasoning and Simulation Workshop at ICWSM 2026. Congratulations to Prabal on being the lead author, and many thanks to our wonderful collaborators!',
    link: "https://workshop-proceedings.icwsm.org/abstract.php?id=2026_66",
  },
  {
    id: "xinyi-coen-early-scholar-2026",
    date: "2026-04-29",
    type: "award",
    title: "Xinyi Received COEN Early Scholar Award",
    description:
      "Congratulations to Xinyi, the sole recipient of the Early Career Scholar Award from the College of Engineering at Boise State University!",
  },
  {
    id: "prabal-ben-grad-showcase-2026",
    date: "2026-04-08",
    type: "event",
    title: "Ben and Prabal Presented at Boise State Graduate Showcase",
    description:
      "Ben and Prabal presented posters on their research in AI for human simulation and learning at Boise State University's Graduate Student Showcase.",
  },
  {
    id: "ben-nsf-access-grant-2026",
    date: "2026-03-30",
    type: "award",
    title: "Ben Received NSF ACCESS Travel Grant",
    description:
      "Congratulations to Ben on receiving a travel grant to the AI Unlocked Workshop by NSF ACCESS, NAIRR Pilot, and CU Boulder!",
    link: "https://www.colorado.edu/rc/ai-unlocked-empowering-higher-education-through-research-and-discovery",
  },
  {
    id: "wsdm-2026-dc",
    date: "2026-02-22",
    type: "event",
    title: "Xinyi Chaired WSDM 2026 Doctoral Consortium",
    description:
      "Xinyi co-chaired the Doctoral Consortium track at WSDM 2026 with Dr. Antonela Tommasel (CONICET) in Boise, a vibrant city in ID. Grateful to all who contributed and participated, including the PhD students, keynote speaker, mentors, panelists, and audience, for making the Consortium a success!",
    link: "https://www.linkedin.com/posts/xyzhou59_wsdm2026-share-7431193814897291264-Sirb/",
  },
  {
    id: "welcome-ben-prabal-2026",
    date: "2026-01-12",
    type: "misc",
    title: "Welcome Ben and Prabal to the Lab",
    description:
      "Excited to welcome Ben Peterson as the lab's first PhD student and Prabal Shrestha as its first MS student!",
  },
  {
    id: "xinyi-idaho-tech-council-2026",
    date: "2026-01-09",
    type: "event",
    title: "Xinyi Spoke at Idaho Technology Council",
    description:
      "Xinyi spoke as a panelist in the Idaho Technology Council Spark Series online workshops, discussing emerging tech trends to watch in 2026.",
  },
  {
    id: "xinyi-sioc-seminar-2025",
    date: "2025-12-08",
    type: "event",
    title: "Xinyi Spoke at the Social Impacts of Computing Seminar",
    description:
      "Xinyi gave an invited talk at Boise State University's Social Impacts of Computing (SioC) Seminar on her research in AI for societal impact.",
  },
  {
    id: "xinyi-ece-seminar-2025",
    date: "2025-11-12",
    type: "event",
    title: "Xinyi Spoke at Boise State ECE Seminar",
    description:
      "Xinyi gave an invited talk at Boise State University's ECE Seminar on her research in AI for societal impact.",
  },
  {
    id: "mind-lab-day-one-2025",
    date: "2025-08-20",
    type: "misc",
    title: "Day One of MIND Lab",
    description:
      "Excited to announce the establishment of MIND Lab, with research centered around AI, data, and people.",
  },
];

// ──────────────────────────────────────────────────────────
//  RESOURCES
// ──────────────────────────────────────────────────────────

export type ResourceCategory =
  | "dataset"
  | "code"
  | "reading-list"
  | "tutorial"
  | "tool";

export interface Resource {
  id: string;
  category: ResourceCategory;
  title: string;
  description: string;
  url: string;
  tags: string[];
  /** Optional: link to the related paper */
  paperUrl?: string;
}

// TODO: replace with real resources
export const resources: Resource[] = [
  {
    id: "resource-placeholder-1",
    category: "code",
    title: "[Code Repository — Placeholder]",
    description:
      "[Description coming soon. Replace this with a real code release, dataset, or reading list from the lab.]",
    url: "https://github.com/mindlab-bsu",
    tags: ["[Tag]"],
  },
  {
    id: "resource-placeholder-2",
    category: "reading-list",
    title: "[Reading List — Placeholder]",
    description:
      "[Description coming soon. Replace this with a real reading list or tutorial resource from the lab.]",
    url: "https://github.com/mindlab-bsu",
    tags: ["[Tag]"],
  },
];
