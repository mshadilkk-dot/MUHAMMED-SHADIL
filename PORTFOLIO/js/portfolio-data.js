/**
 * ============================================================================
 * MUHAMMED SHADIL — PORTFOLIO CONFIGURATION & CONTENT DATA
 * ============================================================================
 * Edit this file to update your portrait, projects, capabilities, services,
 * and contact/social links without touching any HTML or CSS.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  identity: {
    brandMark: "Shadil®",
    name: "MUHAMMED SHADIL",
    shortName: "SHADIL",
    profession: "GRAPHIC DESIGNER & VIDEO EDITOR",
    brandIdentity: "Creative Visual Artist",
    tagline: "Turning Creative Ideas Into Visual Experiences.",
    year: "©2026",
    portraitImage: "assets/images/hero-portrait.jpg",
    portraitAlt: "Muhammed Shadil — Creative Visual Artist",
    featuredPreview: {
      image: "assets/images/work-poster.jpg",
      tag: "FEATURED",
      label: "/Visual Direction"
    }
  },

  about: {
    eyebrow: "ABOUT ME",
    headlineStart: "CRAFTING VISUAL",
    headlineMuted: "STORIES WITH CLARITY & IMPACT.",
    paragraphs: [
      "I am Muhammed Shadil, a Graphic Designer and Video Editor driven by the craft of turning raw concepts into memorable visual experiences. Operating at the intersection of graphic design and motion storytelling, I approach every frame and layout as an opportunity to communicate with precision.",
      "With deep attention to visual hierarchy, composition, color, and rhythm, I build cohesive design systems, striking posters, and cinematic video edits that help brands and creators stand out with confidence and clarity."
    ],
    pillars: [
      {
        code: "01",
        label: "CREATIVE VISION",
        title: "Concept-First Direction",
        description: "Translating abstract briefs and brand goals into bold, intentional visual concepts."
      },
      {
        code: "02",
        label: "VISUAL STORYTELLING",
        title: "Design Meets Motion",
        description: "Uniting still graphic craft with cinematic pacing so every message lands memorably."
      },
      {
        code: "03",
        label: "ATTENTION TO DETAIL",
        title: "Refined Execution",
        description: "Disciplined typography, balanced framing, and cohesive visual polish across every deliverable."
      }
    ]
  },

  services: [
    {
      number: "01",
      title: "Graphic Design",
      category: "Design",
      description: "High-impact visual layouts, editorial compositions, and bespoke graphics tailored to your brand voice."
    },
    {
      number: "02",
      title: "Poster & Banner Design",
      category: "Design",
      description: "Commanding key art, event posters, campaign banners, and print-ready visual statements built to capture attention."
    },
    {
      number: "03",
      title: "Social Media Creatives",
      category: "Design",
      description: "Scroll-stopping feed systems, carousels, thumbnails, and cohesive campaign visuals crafted for digital platforms."
    },
    {
      number: "04",
      title: "Branding & Visual Identity",
      category: "Branding",
      description: "Distinctive logos, typography pairings, color systems, and visual guidelines that give businesses an unmistakable presence."
    },
    {
      number: "05",
      title: "Video Editing",
      category: "Video",
      description: "Clean narrative structuring, sharp pacing, and seamless post-production that keeps audiences engaged from first frame to last."
    },
    {
      number: "06",
      title: "Cinematic Video Editing",
      category: "Video",
      description: "Atmospheric storytelling with filmic rhythm, emotional sound cues, and refined visual tone for films and showcase reels."
    },
    {
      number: "07",
      title: "Promotional Video Editing",
      category: "Video",
      description: "High-energy commercial cuts, product launches, and brand promos engineered to convert attention into action."
    },
    {
      number: "08",
      title: "Motion Graphics",
      category: "Motion",
      description: "Kinetic typography, sleek title sequences, logo reveals, and animated graphic elements that elevate video content."
    }
  ],

  /**
   * SELECTED WORKS
   * --------------------------------------------------------------------------
   * Replace each sample project below with your own work:
   * - category must match one of the 6 category filters:
   *   "Graphic Design" | "Poster Designs" | "Branding Projects" |
   *   "Social Media Designs" | "Video Editing" | "Cinematic Edits"
   * - image: path to your image inside assets/images/ (or external URL)
   * - videoUrl: optional link (YouTube, Vimeo, Drive, or MP4 path) for video works
   */
  workCategories: [
    "All",
    "Graphic Design",
    "Poster Designs",
    "Branding Projects",
    "Social Media Designs",
    "Video Editing",
    "Cinematic Edits"
  ],

  projects: [
    {
      id: "work-01",
      title: "Editorial Visual System",
      category: "Graphic Design",
      year: "2026",
      image: "assets/images/work-graphic.svg",
      summary: "Sample showcase slot for your Graphic Design work. Replace with your editorial layout, print spread, or visual campaign details.",
      deliverables: ["Editorial Layout", "Art Direction", "Print & Digital"],
      videoUrl: ""
    },
    {
      id: "work-02",
      title: "Monolith Key Art Poster",
      category: "Poster Designs",
      year: "2026",
      image: "assets/images/work-poster.jpg",
      summary: "Sample showcase slot for your Poster Design work. Replace with your event poster, film key art, or typography composition.",
      deliverables: ["Poster Key Art", "Custom Typography", "Print Ready"],
      videoUrl: ""
    },
    {
      id: "work-03",
      title: "Noir & Vermilion Identity",
      category: "Branding Projects",
      year: "2026",
      image: "assets/images/work-branding.jpg",
      summary: "Sample showcase slot for your Branding Project. Replace with your logo suite, packaging, and visual identity system.",
      deliverables: ["Brand Identity", "Packaging", "Visual Guidelines"],
      videoUrl: ""
    },
    {
      id: "work-04",
      title: "Digital Campaign Series",
      category: "Social Media Designs",
      year: "2026",
      image: "assets/images/work-social.jpg",
      summary: "Sample showcase slot for your Social Media Design work. Replace with your campaign carousels, launch posts, or ad creatives.",
      deliverables: ["Campaign Grid", "Ad Creatives", "Social System"],
      videoUrl: ""
    },
    {
      id: "work-05",
      title: "High-Impact Promo Cut",
      category: "Video Editing",
      year: "2026",
      image: "assets/images/work-video.jpg",
      summary: "Sample showcase slot for your Video Editing project. Add your promotional video link in portfolio-data.js to preview directly.",
      deliverables: ["Commercial Edit", "Rhythm & Pacing", "Motion Titles"],
      videoUrl: ""
    },
    {
      id: "work-06",
      title: "Anamorphic Mood Reel",
      category: "Cinematic Edits",
      year: "2026",
      image: "assets/images/work-cinema.jpg",
      summary: "Sample showcase slot for your Cinematic Edit. Add your film reel or narrative sequence link in portfolio-data.js.",
      deliverables: ["Cinematic Cut", "Color Tone", "Sound Sync"],
      videoUrl: ""
    }
  ],

  /**
   * SKILLS & CAPABILITIES (Editable Entries — No invented percentages or tools)
   * --------------------------------------------------------------------------
   * Add, remove, or rename entries freely. You can also list your preferred
   * software tools inside the editable `tools` array below when ready.
   */
  skills: {
    eyebrow: "SKILLS & CAPABILITIES",
    headlineStart: "DISCIPLINES &",
    headlineMuted: "CREATIVE CRAFT.",
    designCapabilities: [
      {
        name: "Visual Composition & Layout",
        note: "Balanced grids, focal flow, and clean negative space."
      },
      {
        name: "Typography & Hierarchy",
        note: "Expressive display type paired with legible editorial structure."
      },
      {
        name: "Poster & Key Art Direction",
        note: "Bold conceptual framing built for immediate visual recall."
      },
      {
        name: "Brand Identity Systems",
        note: "Cohesive marks, palettes, and brand touchpoints."
      },
      {
        name: "Social Media Visual Systems",
        note: "Platform-ready creatives designed for clarity and engagement."
      }
    ],
    videoCapabilities: [
      {
        name: "Narrative & Commercial Pacing",
        note: "Structured cuts that hold attention and serve the story."
      },
      {
        name: "Cinematic Storytelling",
        note: "Atmospheric sequencing, rhythm, and emotional continuity."
      },
      {
        name: "Color Tone & Visual Mood",
        note: "Consistent look development tailored to each production."
      },
      {
        name: "Motion Graphics & Kinetic Type",
        note: "Dynamic title treatments, lower thirds, and graphic transitions."
      },
      {
        name: "Audio & Beat Synchronization",
        note: "Tight alignment between visual cuts, music, and sound design."
      }
    ],
    /**
     * EDITABLE SOFTWARE / TOOLKIT ENTRIES:
     * Add the exact software you use as plain strings, e.g.:
     * customTools: ["Your Design Tool", "Your Editing Tool"]
     * Leave empty [] if you prefer to highlight capabilities only.
     */
    customTools: []
  },

  /**
   * CONTACT & SOCIAL LINKS (Editable — No invented usernames or addresses)
   * --------------------------------------------------------------------------
   * Fill in your real URLs, email, and WhatsApp link below.
   */
  contact: {
    eyebrow: "LET'S COLLABORATE",
    headline: "Have a Project in Mind? Let's Create Something Amazing.",
    subtext: "Available for freelance graphic design, brand visuals, promotional cuts, and cinematic video editing collaborations.",
    emailAddress: "", // Example when ready: "you@example.com"
    channels: [
      {
        platform: "Instagram",
        label: "Instagram",
        displayValue: "Add your Instagram link",
        url: ""
      },
      {
        platform: "Behance",
        label: "Behance",
        displayValue: "Add your Behance profile",
        url: ""
      },
      {
        platform: "YouTube",
        label: "YouTube",
        displayValue: "Add your YouTube channel",
        url: ""
      },
      {
        platform: "Email",
        label: "Email",
        displayValue: "Add your Email address",
        url: ""
      },
      {
        platform: "WhatsApp",
        label: "WhatsApp",
        displayValue: "Add your WhatsApp link",
        url: ""
      }
    ]
  }
};
