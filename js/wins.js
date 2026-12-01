/* ============================================================
   wins.js - Every win, as data. Rendered by wins-ui.js into the
   carousel, the grid and the detail modal.
   Images are supplied by the site owner and live in assets/wins/.
   A missing file shows a themed placeholder, so nothing breaks.
   To add a win, add one object here. Ordered by importance.
   ============================================================ */
window.WINS = [
  {
    id: 'tie-up',
    title: 'Best Elevator Pitch, TYE-UP B-Plan Competition',
    org: 'IIT Kanpur',
    date: '4 Feb 2024',
    category: 'Competition',
    summary: 'Won Best Elevator Pitch and INR 10,000 at IIT Kanpur with team Gully Mart.',
    detail: 'On 4 February 2024 my team, Gully Mart, pitched at the TYE-UP B-Plan Competition at IIT Kanpur. We represented Shree Sanatan Dharm Education Centre and walked away with the Best Elevator Pitch award and an INR 10,000 prize. The pitch had to land in under a minute, so it led with the customer and the number.',
    images: [
      { src: 'assets/wins/tie-up-team.jpg', alt: 'Team Gully Mart at the TYE-UP B-Plan Competition, IIT Kanpur', caption: 'Team Gully Mart at IIT Kanpur' },
      { src: 'assets/wins/tie-up-certificate.jpg', alt: 'Best Elevator Pitch certificate from the TYE-UP B-Plan Competition', caption: 'The Best Elevator Pitch certificate' },
      { src: 'assets/wins/tie-up-cheque.jpg', alt: 'The INR 10,000 prize cheque', caption: 'The INR 10,000 prize' }
    ]
  },
  {
    id: 'case-competition',
    title: 'Champion, Inter-College Case Competition',
    org: '180 Degrees Consulting KMC, Hindu Consulting Group and SRCC',
    date: '2024',
    category: 'Competition',
    summary: 'First position across SRCC, Hindu and KMC with a full GTM for LearnMAX EdTech.',
    detail: 'We were given LearnMAX, an EdTech brand trying to find its footing in a post-Byju\u2019s market. We built a full GTM strategy \u2014 age-wise product bifurcation, gamification engine, B2B/B2C hyper-segmentation, revenue channels, PESTLE and Porter\u2019s analysis. The pitch won first place across SRCC, Hindu and KMC. The competition was organised by 180 Degrees Consulting KMC, Hindu Consulting Group and Shri Ram Consulting. Team: Ansh Sharma, Ansh Mahajan, Devansh Srivastava.',
    images: [
      { src: 'assets/cert-case-competition.png', alt: 'Certificate of achievement for 1st position in the Inter Campus Case Competition', caption: 'First position certificate' },
      { src: 'assets/wins/learnmax-case.svg', alt: 'LearnMAX EdTech case competition branding', caption: 'LearnMAX \u2014 EdTech GTM challenge' }
    ]
  },
  {
    id: 'stillfresh',
    title: 'StillFresh live research and marketing project',
    org: 'Goodception Consumer Products LLP (MAXMIN)',
    date: '16 Apr to 31 May 2025',
    category: 'Client work',
    summary: 'A 45-day live engagement for a D2C brand, closed with a Certificate of Completion.',
    detail: 'StillFresh was a live research and marketing engagement for Goodception Consumer Products LLP, a D2C brand, run through MAXMIN. It lasted 45 days, from 16 April to 31 May 2025, and closed with a Certificate of Completion dated 2 June 2025, signed by a partner of the firm. Team: Ansh Sharma, Kumar Aryan, Taranpreet Singh, Devansh Srivastava.',
    images: [
      { src: 'assets/wins/stillfresh-completion.png', alt: 'Certificate of Completion for the StillFresh project from Goodception Consumer Products LLP', caption: 'Certificate of Completion, 2 June 2025' }
    ]
  },
  {
    id: '180dc-excellence',
    title: 'Certificate of Excellence, Junior Consultant',
    org: '180 Degrees Consulting, Kirori Mal College',
    date: 'Sep 2024 to Nov 2025',
    category: 'Recognition',
    summary: 'Recognised for consulting work with non-profit clients.',
    detail: 'I worked as a Junior Consultant at 180 Degrees Consulting KMC from September 2024 to November 2025 and received the chapter\u2019s Certificate of Excellence. The work was financial impact analysis and recommendations for 3 non-profit clients, plus research for the chapter\u2019s Case Book and the delivery of its flagship event, IGNITE.',
    images: [
      { src: 'assets/wins/180dc-excellence.jpg', alt: 'Certificate of Excellence from 180 Degrees Consulting KMC', caption: 'Certificate of Excellence' }
    ]
  },
  {
    id: 'fic-merit',
    title: 'Certificate of Merit, Finance and Investment Cell',
    org: 'Finance and Investment Cell, Kirori Mal College',
    date: 'Session 2024-25',
    category: 'Recognition',
    summary: 'Merit certificate as a member, plus the Finvest 3.0 win.',
    detail: 'As a member of the Finance and Investment Cell in session 2024-25 I received a Certificate of Merit. During the same year I won Finvest 3.0, a paper-trading contest on portfolio management and financial analysis. I also ran equity and industry research, hosted Investment Board meetings and helped secure corporate sponsorships for the flagship events ADHIMULYA and MULYA.',
    images: [
      { src: 'assets/wins/fic-merit.jpg', alt: 'Certificate of Merit from the Finance and Investment Cell, KMC', caption: 'Certificate of Merit, session 2024-25' }
    ]
  },
  {
    id: 'eneur',
    title: 'Eneur, Entrepreneurship Cell',
    org: 'Entrepreneurship Cell, Kirori Mal College',
    date: 'Session 2024-25',
    category: 'Leadership',
    summary: 'Certificate of Completion as Junior Executive, and the IKTARA launch.',
    detail: 'I completed Eneur with the Entrepreneurship Cell at KMC as a Junior Executive in session 2024-25. In that role I led the brand and tech launch of IKTARA, the first student-run startup at KMC, and supported startup research and pitch preparation.',
    images: [
      { src: 'assets/wins/eneur-completion.jpg', alt: 'Eneur Certificate of Completion, Entrepreneurship Cell KMC', caption: 'Certificate of Completion, Junior Executive' }
    ]
  },
  {
    id: 'technofair',
    title: 'Technofair 2023, TTF Head',
    org: 'Shree Sanatan Dharm Education Centre, Kanpur',
    date: '4 to 5 Aug 2023',
    category: 'Leadership',
    summary: 'Led a 2-day inter-school tech fest with 500+ participants.',
    detail: 'I led Technofair as TTF Head, and the event ran on 4 and 5 August 2023. It was a 2-day inter-school tech fest with 500+ participants, 100+ volunteers and 16 events. I built a Python clash-management tool on the raw Excel registrations, which cut scheduling resolution from about 3 hours to about 30 minutes. The school gave me a certificate of recognition for it.',
    images: [
      { src: 'assets/wins/technofair-core-team.jpg', alt: 'The Technofair 2023 core team', caption: 'The Technofair 2023 core team' },
      { src: 'assets/wins/technofair-certificate.jpg', alt: 'Technofair 2023 certificate of recognition', caption: 'Certificate of recognition' },
      { src: 'assets/wins/technofair-stage.jpg', alt: 'On stage at Technofair 2023', caption: 'On stage at Technofair' }
    ]
  },
  {
    id: 'computer-carnival',
    title: '2x first place, Computer Carnival',
    org: 'PCVN School and Dainik Jagran',
    date: '2022 and 2023',
    category: 'Competition',
    summary: 'First in Pixeyes and first in Photo Alchemy.',
    detail: 'I took first place in Pixeyes at Computer Carnival on 24 September 2022. I came first again in Photo Alchemy, in the Class XII category, hosted by PCVN School and Dainik Jagran. Two first places, two years running.',
    images: [
      { src: 'assets/wins/computer-carnival-2022.jpg', alt: 'First place certificate for Pixeyes at Computer Carnival, 24 September 2022', caption: 'First in Pixeyes, 24 Sep 2022' },
      { src: 'assets/wins/computer-carnival-photo-alchemy.jpg', alt: 'First position certificate for Photo Alchemy, Class XII', caption: 'First position, Photo Alchemy' }
    ]
  },
  {
    id: 'marketing-maestro',
    title: 'Finalist, Marketing Maestro — DTU Bizmark\'25',
    org: 'DTU Consulting Group, Delhi Technological University',
    date: '2025',
    category: 'Competition',
    summary: 'Built a full brand strategy for TACX organic skincare, made the final round.',
    detail: 'TACX was a skincare brief \u2014 build a brand for the INR 83bn organic personal care market. Our team (The Strategy Syndicate, KMC) built the full brand: AI-powered skin device Auris, hormone wellness companion Harmoni, blockchain loyalty program, circular zero-waste supply chain, and a 36-month GTM. We made the final round. Team: Shantanu Pandey, Mahi Bhatia, Ketan Pandey, Lovish Sharma, Devansh Srivastava. Competition: DTU Bizmark\u201925, organised by DTU Consulting Group.',
    images: [
      { src: 'assets/wins/tacx-marketing-maestro.svg', alt: 'TACX organic skincare brand identity from the Marketing Maestro case competition', caption: 'TACX \u2014 organic skincare brand' }
    ]
  },
  {
    id: 'sanrakshak-ai',
    title: 'AI Sanrakshak \u2014 B-Plan Competition',
    org: 'Inter-college B-Plan Competition',
    date: '2024',
    category: 'Competition',
    summary: 'Built and pitched an AI-powered crowd safety startup. Predict. Prevent. Protect.',
    detail: 'Built an AI-powered crowd safety and stampede prevention startup with two friends from different colleges. Sanrakshak AI was \u2018Google Maps for crowds\u2019 \u2014 thermal sensors, LiDAR, motion tracking, and predictive analytics to flag a stampede before it happens. We pitched the full business: Lean Canvas, 5-year P&L, GTM roadmap, go-to-market phases. The idea came after Hathras. Team Re-Union: Devansh Srivastava (KMC), Devansh Ojha (GU), Shaurya Singh (BVCOE).',
    images: [
      { src: 'assets/wins/sanrakshak-ai.svg', alt: 'Sanrakshak AI brand identity \u2014 AI crowd safety startup', caption: 'Sanrakshak AI \u2014 Predict. Prevent. Protect.' }
    ]
  }
];
