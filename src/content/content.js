/*
 * Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.
 * Author: Akshay Jadhav (akshayjadhav237237@gmail.com)
 * GitHub: https://github.com/akshayjadhav237237-cmd
 * License: Proprietary — All Rights Reserved (see LICENSE and COPYRIGHT.md).
 *
 * PROPRIETARY PORTFOLIO CODE: Unauthorized copying, cloning, modification,
 * rebranding, redistribution, or AI-assisted reproduction of this file is
 * strictly prohibited without prior written consent from Akshay Jadhav.
 */
import { galleryPhoto } from "./galleryPhotos.js";
export var content = {
  site: {
    url: "https://portfolio-eight-woad-2tcqinidtq.vercel.app/",
  },
  profile: {
    name: "Akshay Jadhav",
    intro:
      "CSE student at PCU who builds agentic AI, competes at ICPC and leads tech communities in Pune.",
    bio: "I'm a second-year CSE student at PCU, Pune, driven by a simple belief: learn by leading, build by doing. My days are split between building software and contributing to technical communities, including as a Core Member of Google ELP Pune. In 2026 my team finished 4th globally at the ICPC RSU Intercontinental Invitational. Across 10+ hackathons I've made the Top 10 at ENNOVATE'X and at the OpenAI DevDay Exchange Metro Hackathon, and the Top 100 at PST × Replit. I contribute to NASA's AI/ML Analysis Working Group, completed a research winter school at IISc Bengaluru, and lately build agentic AI systems like Hush Agent and DispatchAI, and disaster-response platforms like CivicaX. I work mostly in C++, Java, Python and web tech, with a heavy focus on DSA and cloud infrastructure. When I'm not organising campus events or mentoring, I'm tinkering with local LLMs or playing chess.",
    photo: {
      src: "/profile.webp",
      alt: "Photo of Akshay Jadhav",
    },
    cutout: {
      src: "/profile-cutout.webp",
      alt: "Photo of Akshay Jadhav",
    },
    interests: [
      "Competitive programming",
      "Chess",
      "Local LLMs",
      "Hackathons",
      "Computational physics",
      "Quantum computing",
    ],
  },
  stops: [
    {
      id: "home",
      title: "Home Station",
      boardName: "HOME STATION",
      platform: 0,
      icon: "station",
      direction: [0.084, 0.316, 0.945],
      side: "left",
      building: "homeStation",
    },
    {
      id: "about",
      title: "About me",
      boardName: "ABOUT ME",
      platform: 1,
      icon: "cottage",
      direction: [0.295, -0.713, 0.636],
      side: "left",
      building: "cottage",
    },
    {
      id: "education",
      title: "Education",
      boardName: "EDUCATION",
      platform: 2,
      icon: "campus",
      direction: [0.282, -0.908, -0.311],
      side: "right",
      building: "campusHall",
      framing: {
        distance: 7,
        height: 6.5,
        yawDeg: -45,
      },
    },
    {
      id: "experience",
      title: "Experience",
      boardName: "EXPERIENCE",
      platform: 3,
      icon: "briefcase",
      direction: [-0.786, -0.557, -0.268],
      side: "left",
      building: "cluster",
      childIds: [
        "nasa-awg",
        "kotlin-pune",
        "google-elp",
        "c-cell",
        "google-ambassador",
        "elite-coders",
        "aws-devsecops",
        "nexus",
        "osc",
        "kwoc",
        "letsupgrade",
      ],
      platformOrder: ["nasa-awg", "kotlin-pune", "google-elp"],
    },
    {
      id: "projects",
      title: "Projects",
      boardName: "PROJECTS",
      platform: 4,
      icon: "gears",
      direction: [-0.82, 0.277, 0.501],
      side: "left",
      building: "cluster",
      childIds: [
        "hush-agent",
        "dispatchai",
        "civicax",
        "clearbreath",
        "chunav-saathi",
        "prakriti",
        "gather",
        "grabit",
        "sanjeevani",
        "spendsense",
      ],
      platformOrder: ["dispatchai", "civicax"],
      framing: {
        height: 5.5,
      },
    },
    {
      id: "skills",
      title: "Skills",
      boardName: "SKILLS",
      platform: 5,
      icon: "telescope",
      direction: [-0.378, 0.903, -0.203],
      side: "left",
      building: "observatory",
    },
    {
      id: "achievements",
      title: "Achievements and Leadership",
      boardName: "ACHIEVEMENTS",
      platform: 6,
      icon: "trophy",
      direction: [-0.032, 0.154, -0.988],
      side: "right",
      building: "trophyHall",
    },
    {
      id: "gallery",
      title: "Gallery",
      boardName: "GALLERY",
      platform: 7,
      icon: "frame",
      direction: [0.854, -0.16, -0.495],
      side: "left",
      building: "galleryHouse",
    },
    {
      id: "contact",
      title: "Contact",
      boardName: "CONTACT",
      platform: 8,
      icon: "envelope",
      direction: [0.69, 0.653, 0.311],
      side: "left",
      building: "postOffice",
    },
  ],
  jobs: [
    {
      id: "nasa-awg",
      company: "NASA",
      tag: "AI/ML Analysis Working Group",
      role: "AWG Contributor",
      start: "2025-11",
      end: "Present",
      location: "Remote",
      summary:
        "I volunteer with scientists, students and researchers to advance AI/ML for space-science applications, and give technical feedback on the standards that make NASA's open science data reusable and AI-ready.",
      building: "relayStation",
      caseStudy: {
        context:
          "NASA's AI/ML Analysis Working Group (AWG) works on how AI and machine learning can be applied to space-science data, including the data in NASA's Open Science Data Repositories (OSDR).",
        whatIDid: [
          "Collaborate with scientists, students and researchers on AI/ML for space-science applications.",
          "Give technical feedback on scientific standards for the reuse and AI-readiness of data in NASA's Open Science Data Repositories, such as GeneLab and ALSDA.",
        ],
        stack: ["AI/ML", "Open science data", "Open-source development"],
      },
    },
    {
      id: "kotlin-pune",
      company: "Kotlin User Group Pune",
      role: "Member, Technical team",
      start: "2026-10",
      end: "Present",
      location: "Remote",
      summary:
        "On the technical team of Pune's Kotlin community: technical advisory and coordinating the technical side of the group.",
      building: "vault",
    },
    {
      id: "google-elp",
      company: "Google ELP Pune Circle",
      role: "Core Member",
      start: "2026-04",
      end: "2026-08",
      location: "Pune · Remote",
      summary:
        "Part of the core team shaping Pune's local tech scene, bridging what students learn in theory with Google technologies in practice.",
      building: "officeTower",
    },
    {
      id: "c-cell",
      company: "C-Cell, PCU",
      role: "Head of Operations, AWG",
      start: "2026-04",
      end: "2026-08",
      location: "Pune · Hybrid",
      summary:
        "Drove the strategy, logistics and execution of the cell's technical initiatives: organised hackathons and AI/ML workshops and coordinated cross-functional teams.",
    },
    {
      id: "google-ambassador",
      company: "Google",
      tag: "Student Ambassador program",
      role: "Google Student Ambassador",
      start: "2025-09",
      end: "2026-09",
      location: "Pune · Hybrid",
      summary:
        "Represented Google on campus: built a developer community, organised campus events, and promoted hackathons and developer programs.",
    },
    {
      id: "elite-coders",
      company: "Elite Coders",
      tag: "ECWoC 2026",
      role: "Project Mentor and Open Source Contributor",
      start: "2025-12",
      end: "2026-04",
      summary:
        "Mentored contributors, reviewed code and upheld the code of conduct, while contributing features, reviews and documentation myself.",
      caseStudy: {
        context: "Elite Coders Winter of Code 2026, an open-source program for student contributors.",
        whatIDid: [
          "As a project mentor, guided contributors, reviewed their code and upheld the code of conduct.",
          "As a contributor, worked in Java, C++, C, HTML, CSS and JavaScript: features, code reviews, documentation and Git workflows.",
        ],
        results: ["Some PRs got merged, some got torn apart in review. I learned from both."],
        stack: ["Java", "C++", "C", "JavaScript", "HTML", "CSS", "Git"],
      },
    },
    {
      id: "aws-devsecops",
      company: "AWS DevSecOps User Group – Pune",
      role: "Technical Co-Lead",
      start: "2025-10",
      end: "2026-03",
      location: "Pune · Hybrid",
      summary:
        "Led technical initiatives, events, workshops and mentorship on AWS, CI/CD and cloud security.",
    },
    {
      id: "nexus",
      company: "Nexus Spring of Code",
      role: "Contributor",
      start: "2026-04",
      end: "2026-07",
      location: "Pune · Hybrid",
      summary:
        "Open-source contributions alongside mentors: writing clean code, raising issues and shipping features.",
    },
    {
      id: "osc",
      company: "Open Source Connect",
      tag: "OSCG / OSCI 2026",
      role: "Campus Lead",
      start: "2025-12",
      end: "2026-03",
      location: "Pune · Remote",
      summary: "Built an open-source culture at PCU through workshops, hackathons and events.",
    },
    {
      id: "kwoc",
      company: "Kharagpur Open Source Society",
      tag: "KWoC",
      role: "Project Mentor",
      start: "2025-12",
      end: "2026-02",
      location: "Remote",
      summary:
        "Proposed a beginner-friendly project, wrote its issues, mentored contributors one-on-one and reviewed their PRs.",
    },
    {
      id: "letsupgrade",
      company: "LetsUpgrade",
      role: "Student Ambassador",
      start: "2025-10",
      end: "2026-09",
      location: "Pune · Remote",
      summary: "Promoted upskilling programs, workshops, bootcamps and hackathons on campus.",
    },
  ],
  projects: [
    {
      id: "hush-agent",
      name: "Hush Agent",
      tagline: "An autonomous Windows desktop agent orchestrator, powered by Google Gemma 4.",
      summary:
        "Hush Agent coordinates several AI agents on the desktop: Claude for architecture, Gemini Deep Research for investigation and Antigravity for code generation. It runs safe operations in the background and only pauses when a human decision is needed.",
      role: "Top 10, OpenAI DevDay Exchange Metro Hackathon, Pune (Oct 2026)",
      caseStudy: {
        context:
          "Built for the OpenAI DevDay Exchange Community Metro Hackathon by the Codex community: 250+ curated builders, hacking inside a moving Pune Metro, with judging at the Metro Bhavan auditorium.",
        whatIDid: [
          "Built an orchestrator on Google Gemma 4 that hands each job to the right agent: architecture to Claude, research to Gemini Deep Research, code generation to Antigravity.",
          "Let safe operations run in the background, and made the agent pause only when human judgement is needed.",
        ],
        results: [
          "Top 10 of 250+ builders. I was solving ICPC Greece problems in the auditorium when Hush Agent was called out.",
        ],
        stack: ["Gemma 4", "Python", "TypeScript", "Claude", "Gemini Deep Research", "Antigravity"],
        links: [
          {
            label: "Showcase",
            url: "https://akshayjadhav237237-cmd.github.io/hush-agent",
          },
          {
            label: "GitHub repository",
            url: "https://github.com/akshayjadhav237237-cmd/Hush-Agent",
          },
        ],
      },
    },
    {
      id: "dispatchai",
      name: "DispatchAI",
      tagline: "Automatic crash detection and emergency dispatch, with no human call needed.",
      summary:
        "A phone or ESP32 sensor detects a crash, AI triages its severity in 1.8 seconds, the 112 dispatcher gets the GPS location and an injury prediction, and the hospital prepares before the ambulance arrives.",
      role: "PCU Techneon 2026, built with a team of six",
      building: "workshop",
      caseStudy: {
        context:
          "In India, the average hold time on a 112 emergency call is 4 minutes 20 seconds, and after a crash nobody may be able to make the call at all.",
        whatIDid: [
          "Crash detection from a phone or an ESP32 sensor, with no button to press.",
          "AI triage of crash severity in 1.8 seconds.",
          "Live updates for 112 dispatch, with GPS and an injury prediction, and an early warning for the hospital.",
          "Team: Mohit Fegade, Akshay Jadhav, Rounak Upadhyay, Bishal Saha, Krishna Jadhav and Mihit Mane.",
        ],
        results: [
          "Live demo for the judges: I shook a phone, nobody pressed anything, and three screens lit up.",
        ],
        stack: ["Next.js", "Claude AI", "ESP32", "Socket.io", "Railway"],
        links: [
          {
            label: "Live demo",
            url: "https://dispatchai-kappa.vercel.app",
          },
        ],
      },
    },
    {
      id: "civicax",
      name: "CivicaX",
      tagline: "An AI civic command centre that warns residents before floods hit.",
      summary:
        "NASA GPM detects heavy rain, SMAP measures soil saturation, Manning's equation gives river overflow and its ETA, GPT-4o writes situation reports for officials, and residents get hyperlocal alerts.",
      role: "OpenAI × Outskill AI Builders Hackathon (shortlisted from 1,000 builders)",
      building: "waterTower",
      caseStudy: {
        context:
          "Flood warnings often arrive too late to act on. CivicaX turns satellite data into early, local warnings.",
        whatIDid: [
          "Built the pipeline from NASA GPM rainfall and SMAP soil-moisture data to river overflow estimates and ETAs using Manning's equation.",
          "Generated government situation reports with GPT-4o and sent hyperlocal alerts to residents.",
          "Used OpenAI Codex as the main development engine: one parallel subagent run produced 1,398 lines of flood visualisation.",
        ],
        stack: [
          "React 18",
          "Vite",
          "Tailwind",
          "Leaflet",
          "Node.js",
          "Express",
          "Socket.io",
          "PostgreSQL",
          "Prisma",
          "GPT-4o",
          "Gemini",
        ],
        links: [
          {
            label: "Live demo",
            url: "https://civicax-indol.vercel.app",
          },
        ],
      },
    },
    {
      id: "clearbreath",
      name: "Clearbreath",
      tagline: "A GenAI air-quality advisor for families in smog season.",
      summary:
        "For Delhi-NCR families facing AQI 400+: it finds ventilation windows and safe outdoor slots over the next 24 hours, estimates inhaled PM2.5 with indoor/outdoor mass-balance modelling, ranks actions by cost, impact and confidence, and drafts WhatsApp and RWA broadcasts in English and Hindi.",
      role: "PromptWars Virtual",
      caseStudy: {
        whatIDid: [
          "Ranked recommendations with a “Why this?” drawer, scenario comparison and calendar export.",
          "Responsible AI: Gemini is optional and consent-based, the key stays in memory only, only allowlisted fields are sent, and a deterministic local engine works without a key.",
        ],
        results: [
          "419 tests with ~98% statement coverage, axe-core accessibility checks, a strict CSP, 0 production vulnerabilities and a 70 KiB initial JS bundle.",
        ],
        stack: ["React", "TypeScript", "Zustand", "Zod", "Tailwind", "Vite", "Gemini"],
        links: [
          {
            label: "Live demo",
            url: "https://clearbreath-omega.vercel.app",
          },
        ],
      },
    },
    {
      id: "chunav-saathi",
      name: "Chunav Saathi (चुनाव साथी)",
      shortName: "Chunav Saathi",
      tagline: "A multilingual election-education app for rural Indian voters.",
      summary:
        "A PWA in Marathi, Hindi and English with a 9-step voting walkthrough, a realistic EVM simulator, a quiz, a “Spot the MCC Violation” game, a voting-day simulation and a shareable Aware Voter Certificate. Designed for a Class 5 reading level, slow 3G and first-time smartphone users.",
      role: "PromptWars Virtual. Built in 13 days, entirely through prompts",
      caseStudy: {
        stack: ["Google Antigravity", "Vanilla JS PWA", "Web Audio", "Service worker", "WCAG 2.1 AA"],
        links: [
          {
            label: "Live demo",
            url: "https://chunav-saathi-mocha.vercel.app",
          },
        ],
      },
    },
    {
      id: "prakriti",
      name: "Prakriti",
      tagline: "A proactive carbon budget for urban millennials, like YNAB for carbon.",
      summary:
        "Weekly CO₂ budget envelopes for transport, food, energy and shopping, built on Indian emission data (CEA, ARAI, CPCB), with a Gemini receipt scanner and Chiku, a lion-tailed macaque companion that evolves as you hit your targets.",
      role: "Built solo for PromptWars Virtual, Challenge 3",
      caseStudy: {
        results: ["100% test coverage with Vitest."],
        stack: ["Next.js", "Gemini", "Vitest"],
        links: [
          {
            label: "Live demo",
            url: "https://prakriti-carbon.vercel.app",
          },
        ],
      },
    },
    {
      id: "gather",
      name: "Gather",
      tagline: "An event planner where the LLM never does the maths.",
      summary:
        "Plans weddings, birthdays and community events. Budgets, timelines and vendor checklists run on unit-tested TypeScript engines, while AI handles themes, menus and ideas. It adapts to guest count, date and diet, supports lakh and crore, never invents vendors or prices, and works without an API key.",
      role: "PromptWars Challenge",
      caseStudy: {
        stack: ["React", "TypeScript", "Vite", "Tailwind", "Gemini"],
      },
    },
    {
      id: "grabit",
      name: "Grabit",
      tagline: "A trusted peer-to-peer camera rental marketplace.",
      summary:
        "India has 10 crore creators who can't afford ₹1.5 lakh cameras and rent them over WhatsApp, with no contract or insurance. Grabit is a P2P equipment rental marketplace built to fix that.",
      role: "Co-founder. Top 10 of 200+, ENNOVATE'X 2026",
      caseStudy: {
        stack: ["React Native", "Expo", "TypeScript"],
        links: [
          {
            label: "GitHub repository",
            url: "https://github.com/akshayjadhav237237-cmd/Grabit",
          },
        ],
      },
    },
    {
      id: "sanjeevani",
      name: "Sanjeevani",
      tagline: "AI emergency healthcare in one tap.",
      summary:
        "One-tap SOS, real-time hospital discovery, an AI assistant and ambulance tracking.",
      role: "Personal project",
      caseStudy: {
        stack: ["Next.js", "Groq", "Llama 3.1"],
        links: [
          {
            label: "GitHub repository",
            url: "https://github.com/akshayjadhav237237-cmd/Sanjeevani",
          },
        ],
      },
    },
    {
      id: "spendsense",
      name: "SpendSense",
      tagline: "A personal finance PWA.",
      summary: "Tracks spending with Supabase sync, partial repayments and receipt scanning.",
      role: "Personal project",
      caseStudy: {
        stack: ["React", "Tailwind", "Supabase"],
        links: [
          {
            label: "GitHub repository",
            url: "https://github.com/akshayjadhav237237-cmd/spend-sense-v1.1",
          },
        ],
      },
    },
  ],
  education: [
    {
      id: "pcu",
      school: "Pimpri Chinchwad University (PCU)",
      location: "Pune",
      qualification: "B.Tech",
      field: "Computer Science Engineering",
      start: "2025",
      end: "2029",
      scores: [],
    },
    {
      id: "uopeople",
      school: "University of the People",
      location: "Online",
      qualification: "B.Sc.",
      field: "Computer Science",
      start: "2026",
      end: "2030",
      scores: [],
    },
    {
      id: "north-point",
      school: "North Point School",
      scores: [
        {
          label: "Grade",
          value: "81.5",
        },
      ],
    },
  ],
  skills: [
    {
      id: "languages",
      name: "Languages and problem solving",
      skills: [
        { id: "cpp", name: "C++", usedIn: ["ICPC 2026", "elite-coders"] },
        { id: "java", name: "Java", usedIn: ["elite-coders"] },
        { id: "python", name: "Python", usedIn: ["hush-agent"] },
        { id: "c", name: "C", usedIn: ["elite-coders"] },
        { id: "typescript", name: "TypeScript", usedIn: ["clearbreath", "gather", "grabit"] },
        { id: "javascript", name: "JavaScript", usedIn: ["chunav-saathi", "elite-coders"] },
        { id: "dsa", name: "DSA and competitive programming", usedIn: ["ICPC 2026", "Codeforces", "LeetCode"] },
      ],
    },
    {
      id: "web",
      name: "Web and app development",
      skills: [
        { id: "react", name: "React", usedIn: ["civicax", "clearbreath", "gather", "spendsense"] },
        { id: "nextjs", name: "Next.js", usedIn: ["dispatchai", "prakriti", "sanjeevani"] },
        { id: "react-native", name: "React Native / Expo", usedIn: ["grabit"] },
        { id: "node", name: "Node.js and Express", usedIn: ["civicax"] },
        { id: "postgres", name: "PostgreSQL and Prisma", usedIn: ["civicax"] },
        { id: "realtime", name: "Socket.io", usedIn: ["dispatchai", "civicax"] },
        { id: "testing", name: "Testing and accessibility", usedIn: ["clearbreath", "prakriti", "chunav-saathi"] },
      ],
    },
    {
      id: "ai",
      name: "AI and agents",
      skills: [
        { id: "agents", name: "Agentic AI", usedIn: ["hush-agent", "dispatchai"] },
        { id: "gemini", name: "Gemini API", usedIn: ["civicax", "clearbreath", "prakriti", "gather"] },
        { id: "claude", name: "Claude", usedIn: ["hush-agent", "dispatchai"] },
        { id: "openai", name: "GPT-4o and Codex", usedIn: ["civicax"] },
        { id: "open-models", name: "Gemma 4, Llama 3.1 and local LLMs", usedIn: ["hush-agent", "sanjeevani"] },
      ],
    },
    {
      id: "cloud",
      name: "Cloud, DevOps and hardware",
      skills: [
        { id: "aws", name: "AWS", usedIn: ["aws-devsecops"] },
        { id: "gcp", name: "Google Cloud", usedIn: ["Google Cloud Gen AI Academy"] },
        { id: "devsecops", name: "DevSecOps and CI/CD", usedIn: ["aws-devsecops"] },
        { id: "esp32", name: "ESP32", usedIn: ["dispatchai"] },
      ],
    },
  ],
  achievements: [
    {
      id: "icpc-rsu",
      title: "ICPC RSU Oklahoma Intercontinental Invitational 2026",
      kind: "competition",
      results: [
        "Rank 4 globally, Team HACK-2-WIN, representing PCU",
        "6 of 11 problems in 5 hours: the same count as the silver and bronze teams, separated only by penalty time",
        "First team on the scoreboard to open Problem H",
      ],
      year: "2026",
      details:
        "My first ICPC, in my second year. Bishal Saha and I carried one of the final two problems across the line in the last hour. Team: Vishwanath Barve (lead), Akshay Jadhav, Krishna Jadhav, Bishal Saha and Mohit Fegade, with Mihit Mane as reserve.",
    },
    {
      id: "icpc-greece",
      title: "ICPC Greece CPC Online 2026",
      kind: "competition",
      results: ["Honorable mention"],
      year: "Oct 2026",
    },
    {
      id: "openai-metro",
      title: "OpenAI DevDay Exchange Community Metro Hackathon, Pune",
      kind: "hackathon",
      results: ["Top 10 of 250+ builders, with Hush Agent"],
      year: "Oct 2026",
      details:
        "Held inside a moving Pune Metro. On the same day I also earned an honourable mention at ICPC Greece.",
    },
    {
      id: "usaii",
      title: "USAII Global AI Hackathon 2026",
      kind: "hackathon",
      results: ["Official finalist, undergraduate level"],
      year: "2026",
    },
    {
      id: "ennovatex",
      title: "ENNOVATE'X 2026",
      kind: "hackathon",
      results: ["Top 10 of 200+, pitching Grabit", "Trophy, ₹2,500 and Perplexity Pro"],
      year: "2026",
      details: "I had stage fear and my hands were shaking. I still pitched.",
    },
    {
      id: "pst-replit",
      title: "PST × Replit hackathon",
      kind: "hackathon",
      results: ["Global Top 100"],
    },
    {
      id: "ecsoc",
      title: "Elite Coders Summer of Code 2026",
      kind: "open-source",
      results: ["Top 500 of 13,000+ contributors"],
      year: "2026",
    },
    {
      id: "vibeathon",
      title: "VIBEATHON 2025, Replit × Polaris School of Technology",
      kind: "hackathon",
      results: ["Selected from 10,000+ applicants", "36-hour build with Team Infinite Loopers"],
      year: "2025",
    },
    {
      id: "more-hackathons",
      title: "More hackathons",
      kind: "hackathon",
      results: [
        "OpenAI × Outskill AI Builders Hackathon: shortlisted from 1,000 builders, shipped CivicaX",
        "Google Solution Challenge 2026: Build with AI, working prototype",
        "PromptWars (Hack2skill × Google for Developers): Chunav Saathi, Prakriti, Gather and Clearbreath",
        "PCU Techneon 2026: DispatchAI",
        "Google The Big Code 2026: accepted",
        "Gen AI Exchange Hackathon, Smackathon 2k26, MIT-ADT AI Grand Challenge, Hacktoberfest Hack Day Pune, AI Hackathon for Builders, GDG Cloud Mumbai Build and Grow, LetsUpgrade × n8n and Elite Hack 1.0",
      ],
      details: "10+ hackathons so far.",
    },
    {
      id: "leadership",
      title: "Campus leadership",
      kind: "leadership",
      results: [
        "Chapter Co-Lead, Microsoft Learn Student Ambassadors, PCU",
        "Head of Operations, AWG, C-Cell PCU",
        "Campus Lead, Open Source Connect",
        "Campus promoter for GeeksforGeeks Summer SkillUp",
      ],
    },
    {
      id: "learning",
      title: "Research and learning",
      kind: "learning",
      results: [
        "Online Winter School: Recent Frontiers in Physics Research, IISc Bengaluru (Dec 2025)",
        "Introduction to Operating Systems specialization, Codio on Coursera (Oct 2026)",
        "McKinsey.org Forward Program (Jun 2026)",
        "Google Cloud Gen AI Academy APAC 2026, Cohort 2",
        "Certified Associate in Scrum Fundamentals, SkillFront",
      ],
      details:
        "26 certifications in total. From the OS specialization: good developers don't just write code, they understand where it runs.",
    },
    {
      id: "communities",
      title: "Developer programs and communities",
      kind: "community",
      results: [
        "NVIDIA Developer Program and NVIDIA 6G Developer Program",
        "Microsoft 365 Developer Program and Google Developer Program",
        "AWS User Group Pune, GDG Cloud Pune and GDG Cloud Mumbai",
      ],
    },
  ],
  contact: {
    email: "akshayjadhav237237@gmail.com",
    links: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/akshay-jadhav-9121471b9",
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/akshayjadhav237237-cmd",
      },
      {
        id: "leetcode",
        label: "LeetCode",
        url: "https://leetcode.com/u/Akshay237237/",
      },
      {
        id: "x",
        label: "X",
        url: "https://x.com/_AkshayJadhav_",
      },
      {
        id: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/ofc._akshayy",
      },
    ],
    resume: {
      label: "Résumé",
      href: "/resume.pdf",
    },
  },
  gallery: [
    galleryPhoto(
      "01",
      "A big group of hackathon builders posing on a Pune Metro platform beside a dark blue metro train",
      "OpenAI DevDay Exchange Metro Hackathon: 250+ builders, hacking inside a moving Pune Metro",
    ),
    galleryPhoto(
      "02",
      "Akshay sitting on a rock at the edge of Duke's Nose, looking out over green valleys under monsoon clouds",
      "At the top of Duke's Nose",
    ),
    galleryPhoto(
      "03",
      "The lit sign of Café Black Cat & Wolf at night, with a lantern and banana leaves in front",
      "Café Black Cat & Wolf, where OpenAI treated the hackathon's Top 10",
    ),
    galleryPhoto(
      "04",
      "Two seeded sandwiches with potato wedges and dips on plates",
      "One of the sandwiches from the café's menu",
    ),
  ],
  ui: {
    meta: {
      shareImageAlt:
        "Akshay Jadhav's photo, name and intro on a glass panel beside a little low-poly planet with a train on its track",
      shortName: "Akshay",
    },
    todo: "TODO",
    loader: {
      label: "Laying the tracks…",
      progress: "{percent}% loaded",
    },
    landing: {
      ride: "Ride the train",
      express: "Express: 30-second version",
      links: "Quick links",
      email: "Email",
    },
    corner: {
      resume: "Résumé",
      contact: "Contact",
    },
    board: {
      label: "Departure board",
      now: "NOW",
      next: "NEXT",
      departing: "DEPARTING",
      previous: "Previous stop: {stop}",
      nextButton: "Next stop: {stop}",
      openCard: "Open the card for {stop}",
      arrived: "Arrived at {stop}, platform {platform}",
      departingTo: "Departing for {stop}",
    },
    hotbar: {
      label: "Stops",
      current: "you are here",
      visited: "visited",
      reset: "Reset journey",
      resetHint: "Put the stops you have visited back to sleep",
    },
    card: {
      platform: "Platform {platform}",
      continue: "Continue journey to {stop}",
      close: "Close",
      expand: "Show more of the card",
      shrink: "Show less of the card",
      readCaseStudy: "Read the case study",
      hideCaseStudy: "Hide the case study",
      related: "See also",
    },
    caseStudy: {
      context: "Context",
      users: "Who it’s for",
      whatIDid: "What I did",
      results: "Results",
      stack: "Stack",
      links: "Links",
    },
    home: {
      hint: "Use the board, the stops along the bottom, the arrow keys or tap a building to travel.",
    },
    about: {
      interests: "Interests",
    },
    education: {
      minor: "Minor",
      coursework: "Coursework",
      scores: "Scores",
    },
    skills: {
      usedIn: "Used in",
      showInGarden: "Pick a skill to light its crystal in the garden.",
    },
    gallery: {
      placeholder: "The gallery is still being hung. Photos arrive in a later update.",
      open: "Open the gallery",
      count: "{count} photos",
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
      counter: "{n} / {total}",
      lightbox: "Photo viewer",
      hint: "Swipe or use the arrow keys",
      hintTouch: "Swipe to browse, down to close",
    },
    contact: {
      email: "Email",
      elsewhere: "Elsewhere",
    },
    postcard: {
      heading: "Send a postcard",
      intro: "Write a few lines and the mail plane takes them to my inbox.",
      name: "Your name",
      email: "Your email",
      message: "Message",
      send: "Send postcard",
      sending: "Sending…",
      stamp: "Sent",
      sent: "Your postcard is on its way. Thank you!",
      again: "Write another",
      error: "The postcard couldn't be sent.",
      retry: "Try again",
      emailInstead: "Send it by email instead",
      byEmailOnly: "Send by email",
      privacy: "Your email is only used to reply to you.",
      subject: "Postcard from {name}",
      required: "Please fill this in.",
      badEmail: "That email address doesn't look right.",
    },
    lanterns: {
      heading: "Lantern Hill",
      intro:
        "Leave a short note as a lantern on the hill beside the post office. It lights up for everyone once I've read it.",
      open: "Leave a lantern",
      read: "Read the lanterns ({count})",
      hide: "Hide the lanterns",
      listLabel: "Lanterns on the hill",
      none: "No lanterns on the hill yet.",
      message: "Your message",
      counter: "{n} / {max}",
      name: "First name (optional)",
      flag: "Show my country's flag",
      send: "Hang my lantern",
      sending: "Hanging it…",
      cancel: "Cancel",
      privacy:
        "No email or IP address is stored: only your note, your first name and, if you tick the box, your country.",
      sent: "Your lantern is on the hill, waiting to be lit. It glows for everyone once I've read it.",
      another: "Leave another",
      done: "Done",
      errors: {
        empty: "Please write a message.",
        long: "Please keep it to {max} characters.",
        name: "Just a first name, in letters, please.",
        link: "No links, emails or phone numbers, please.",
        words: "Let's keep the hill friendly: please reword that.",
        rate: "That's three lanterns today. Come back tomorrow!",
        down: "The hill can't take lanterns right now. Please try again later.",
      },
      signature: "— {name}",
      anonymous: "A visitor",
      waiting: "Waiting to be lit",
      sign: {
        title: "Leave a lantern",
        tap: "Tap here to write one",
        click: "Click here to write one",
      },
    },
    scenery: {
      baa: "Baa!",
    },
    cab: {
      label: "Driver's cab",
      seat: "Driver's seat",
      seatHint: "Ride in the engine's cab",
      leave: "Leave the cab",
      leaveHint: "Back to the station view (Esc)",
      ride: "Ride the loop",
      rideHint: "Go all the way round, stopping at every station",
      stop: "Stop the loop",
      stopHint: "Stop at the next station",
      entered: "In the driver's seat. Drag to look around; Esc to leave.",
      left: "Left the cab.",
    },
    text: {
      contents: "Contents",
      back: "Back to the planet",
      print: "Print",
      webglNotice: "Your browser can’t show the 3D planet, so here is the text version.",
      noscript: "This site needs JavaScript for the 3D planet. Here are the essentials:",
    },
  },
};
