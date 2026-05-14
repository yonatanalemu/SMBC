export const siteData = {
  college: {
    name: "Sitti Medical and Business College",
    shortName: "SMBC",
    foundedYear: "2017 G.C.",
    location: "Dire Dawa, Ethiopia",
  },
  hero: {
    title: "Defined by Excellence.\nDedicated to Leadership.",
    subtext:
      "Sitti Medical and Business College is setting the global standard for higher education in Ethiopia. Experience a curriculum designed for impact, delivered by the nation's most outstanding faculty.",
    primaryCTA: {
      label: "Secure Your Future",
      action: "openAdmissions",
    },
  },
  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/#academics" },
      { label: "About Us", href: "/about" },
      { label: "Secure Your Future", action: "openAdmissions" },
    ],
    utilityLinks: ["Find a Person", "Events", "Portal", "Emergency"],
  },
  programs: [
    {
      id: "bsc-nursing",
      tier: "degree" as const,
      title: "BSc Nursing",
      award: "BSC",
      duration: "4 Years",
      stream: "Natural Science",
      color: "#1a3a6b",
      vision:
        "At Sitti Medical and Business College, we do not think of nursing as just a job in a clinic. We see it as a way to lead and help the whole country stay healthy. Our degree students learn to do much more than basic patient care. We want you to be someone who can look at health facts, find problems, and come up with new ways to help people get better.\n\nWe teach this by getting you out of the classroom and into the real world. You will work on projects in the community to fix local health issues. This is our way of helping the medical field in Ethiopia grow.",
      action:
        "A big part of your time here is spent in our practice labs. This is where you take what you read in books and use it with your own hands. You will use the same tools found in the best hospitals. Beyond that, our degree students lead health checks in local towns. You will test people, gather health information, and help regional health offices understand what the community needs.",
      learn: "Real Hospital Practice, Leading a Team, Advanced Health Science, Professional Care",
      jobs: "Hospital Manager, Health Researcher, Head Nurse, Medical Teacher",
    },
    {
      id: "bsc-nutrition",
      tier: "degree" as const,
      title: "BSc Human Nutrition",
      award: "BSC",
      duration: "4 Years",
      stream: "Natural Science",
      color: "#1a3a6b",
      vision:
        "At Sitti Medical and Business College, we see nutrition as the best way to prevent sickness before it even starts. We do not just look at what is on a plate. We look at the science of how food keeps the body strong and protects people from getting ill. Our degree students learn to be the experts who show the community how to eat well and live better.",
      action:
        "In this program, you spend a lot of time in our labs testing how different foods work. You will study things like how sugar or protein affects the body at a very deep level. But it is not all in the lab. You will go out into local communities to check on the health of children and families.",
      learn: "Food Science, Community Health, Body Chemistry, Diet Planning",
      jobs: "Nutrition Advisor, Health Officer, Diet Consultant, Food Quality Expert",
    },
    {
      id: "business-management",
      tier: "degree" as const,
      title: "Business Management",
      award: "BA",
      duration: "4 Years",
      stream: "Social Science",
      color: "#0f2548",
      vision:
        "At Sitti Medical and Business College, we believe that managing a business is about more than just making money. We see it as a way to lead people and build a stronger economy for our country. Our degree students learn how to look at the big picture of an organization and find the best ways to help it grow.",
      action:
        "In this program, you will not just sit and read about business. You will work on real plans for companies. We use our Enterprise Lab to let you practice starting and running a business from the ground up.",
      learn: "Team Leadership, Market Strategy, Ethical Business, Growth Planning",
      jobs: "Business Owner, Operations Manager, Project Leader, Strategic Consultant",
    },
    {
      id: "accounting-finance",
      tier: "degree" as const,
      title: "Accounting and Finance",
      award: "BA",
      duration: "4 Years",
      stream: "Social Science",
      color: "#0f2548",
      vision:
        "At Sitti Medical and Business College, we see accounting and finance as the backbone of every strong company. We do not just teach you how to work with numbers. We teach you how to be the person that businesses trust to keep things honest and clear.",
      action:
        "In this program, you get hands-on experience from day one. You will use the same professional software that big companies use to track their money and plan their budgets.",
      learn: "Money Management, Business Laws, Tax Planning, Financial Auditing",
      jobs: "Financial Manager, Senior Accountant, Investment Advisor, Auditor",
    },
    {
      id: "nursing-tvet",
      tier: "tvet" as const,
      title: "Nursing",
      award: "TVET",
      duration: "2 Years",
      stream: "Natural Science or Equivalent",
      color: "#2a52a0",
      vision:
        "At Sitti Medical and Business College, our TVET nursing program is built to create a strong and knowing workforce for modern medicine. We do not just teach you how to help patients. We teach you how to be an expert who understands the high-tech tools used in clinics today.",
      action:
        "In this program, you will spend most of your time working with the actual machines and tools used in top hospitals. You will practice things like giving care with high-tech monitors and handling clinical data.",
      learn: "Medical Technology, Clinical Care, Teamwork Skills, Health Monitoring",
      jobs: "Staff Nurse, Clinic Technician, Industrial Nurse, Medical Support Expert",
    },
    {
      id: "medical-lab",
      tier: "tvet" as const,
      title: "Medical Laboratory",
      award: "TVET",
      duration: "2 Years",
      stream: "Natural Science or Equivalent",
      color: "#2a52a0",
      vision:
        "At Sitti Medical and Business College, we see the medical lab as the powerhouse of modern diagnosis. We teach you how to be a skilled technical expert who can run the complex machines that tell doctors exactly what is wrong.",
      action:
        "In this program, you will spend your time mastering the latest lab technology on the same diagnostic tools found in large medical centers.",
      learn: "Lab Technology, Machine Care, Sample Testing, Speed and Accuracy",
      jobs: "Lab Technician, Diagnostic Expert, Equipment Specialist, Medical Support",
    },
    {
      id: "midwifery",
      tier: "tvet" as const,
      title: "Midwifery",
      award: "TVET",
      duration: "2 Years",
      stream: "Natural Science or Equivalent",
      color: "#2a52a0",
      vision:
        "At Sitti Medical and Business College, we see midwifery as the most important job for the future of our families. We teach you how to be a professional who uses modern tools to keep both mother and baby safe and healthy.",
      action:
        "In this program, you spend your time in our delivery labs practicing with real tools. You will learn how to use digital monitors to check on a baby's health and handle emergency situations.",
      learn: "Modern Delivery Tools, Mother and Baby Care, Health Monitoring, Fast-Action Skills",
      jobs: "Staff Midwife, Clinic Assistant, Community Health Expert, Delivery Room Specialist",
    },
    {
      id: "hrm-tvet",
      tier: "tvet" as const,
      title: "Human Resource Management",
      award: "TVET",
      duration: "2 Years",
      stream: "Social Science or Equivalent",
      color: "#1a3a6b",
      vision:
        "At Sitti Medical and Business College, we see Human Resource Management as the engine that keeps a workforce running smoothly. We teach you how to be a professional who uses modern tools to manage people and organize a workplace.",
      action:
        "In this program, you spend your time practicing with the real systems that companies use today. You will learn how to use digital tools to manage staff information and organize training for workers.",
      learn: "Office Technology, Staff Management, Workplace Rules, Practical Communication",
      jobs: "HR Assistant, Office Coordinator, Training Support, Payroll Clerk",
    },
    {
      id: "accounting-tvet",
      tier: "tvet" as const,
      title: "Accounting",
      award: "TVET",
      duration: "2 Years",
      stream: "Social Science or Equivalent",
      color: "#1a3a6b",
      vision:
        "At Sitti Medical and Business College, we see the TVET accounting program as a way to create a skilled workforce that keeps businesses healthy. We teach you how to be a practical expert who uses modern software to manage money for any industry.",
      action:
        "In this program, you spend your time working with the real tools and software used in modern offices, tracking sales, managing payroll, and handling tax tasks using digital systems.",
      learn: "Accounting Software, Record Keeping, Tax Basics, Business Organization",
      jobs: "Account Clerk, Payroll Assistant, Tax Support, Office Cashier",
    },
  ],
  purposeValues: {
    sectionLabel: "About Us",
    heading: "Vision, Mission, and Values",
    cards: [
      {
        id: "vision",
        icon: "shield",
        title: "Vision",
        body: "To be acknowledged as an outstanding private college in teaching, community service, and research in Ethiopia by 2035.",
      },
      {
        id: "mission",
        icon: "laptop",
        title: "Mission",
        body: "Dedicated to achieving excellence through quality education, professional training, and community engagement.",
      },
      {
        id: "values",
        icon: "lightbulb",
        title: "Values",
        body: "We apply standards of excellence and relevance to all we do, fostering creativity and lifelong learning.",
      },
      {
        id: "objectives",
        icon: "graph",
        title: "Objectives",
        body: "To attract outstanding students and faculty while creating a strong partnership centered on mutual expectations.",
      },
    ],
  },
  about: {
    headline: "About the College",
    subline: "Our Legacy",
    story:
      "Starting as a vision by Abdunasir Abdullahi, the college was built to bridge the gap between classroom theory and real-world industrial demand. We focus on producing ethical, skilled, and competent professionals who are ready to lead in the modern healthcare and business sectors.",
    quote:
      "We are committed to providing competency-based training that prepares students for the demands of national development.",
    quoteAuthor: "Abdunasir Abdullahi (BSC, MPH), Founder",
    foundedYear: "2017",
    foundedNote: "Established as a private flagship institution in higher education.",
    departments: [
      {
        title: "Health Sciences",
        description:
          "Focusing on high-stakes roles in Nursing, Medical Laboratory Technology, Midwifery, and Human Nutrition.",
      },
      {
        title: "Business Management",
        description:
          "Shaping future leaders in HR, Accounting, and Strategic Business Management.",
      },
    ],
  },
  admissions: {
    overlay: {
      heading: "Join the Next Generation\nof Leaders",
      status: "Applications for September 2026 are now open.",
      cardA: {
        label: "Priority Waitlist",
        headline: "Reserve your place for\nthe Class of 2026.",
        body: "Our digital application portal officially opens in September 2026. Join 500+ students receiving early admission tips and be first in line.",
        cta: "Notify Me When Portal Opens",
        inputPlaceholder: "Your email or phone number",
        successTitle: "You are on the Priority List.",
        successBody:
          "We have reserved your interest for the Class of 2026. You will be among the first to receive the application link.",
      },
      cardB: {
        label: "Admissions Guide",
        headline: "Everything you need\nto succeed.",
        body: "Download the official 2026 Admissions Guide. It contains entry requirements, documents checklist, and the application timeline.",
        cta: "Download PDF Guide",
        pdfPath: "/smbc-admissions-guide-2026.pdf",
        fileName: "SMBC-Admissions-Guide-2026.pdf",
      },
    },
    timeline: [
      { date: "Sept 2026", label: "Applications Open" },
      { date: "Sept – Oct 2026", label: "Documents Review" },
      { date: "Nov 2026", label: "School Starting" },
    ],
  },
  footer: {
    tagline: "Setting the global standard for higher education in Ethiopia.",
    contact: {
      email: "info@smbc.org",
      phone: "0254112038",
      location: "Dire Dawa, Ethiopia",
    },
    navLinks: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/#academics" },
      { label: "About Us", href: "/about" },
      { label: "Secure Your Future", action: "openAdmissions" },
    ],
    socials: [
      {
        platform: "TikTok",
        label: "@sitti_college",
        href: "https://www.tiktok.com/@sitti_college?lang=en",
      },
      {
        platform: "Facebook",
        label: "SMBC Official",
        href: "https://www.facebook.com/profile.php?id=61589824013083",
      },
      {
        platform: "Telegram",
        label: "Join Official Channel",
        href: "https://t.me/+Hj8CTNrwQghiNDQ8",
      },
    ],
  },
} as const;
