import type { AboutPhotoName } from "@/config/photos";

/*
 * English draft for the Trust's review. The Trust's latest correspondence
 * takes precedence over the hospital presentation (April 2026), Hridaya
 * Spandanam (Annual Edition 2025–26) and saiaashraya.org.
 *
 * The page is in English alone until the Trust approves the words. They are
 * then translated, and move into `src/i18n/dictionaries` with the rest.
 */
export const about = {
  meta: {
    title: "About · Sai Aashraya Super Speciality Hospital",
    description:
      "Sai Aashraya Trust is preparing to open its 220-bed Super Speciality Hospital in Vemagal, Kolar District, near Bengaluru. Commissioning is planned for early 2027.",
  },

  opening: {
    label: "About",
    title: "A dream built on Love and Selfless Service",
    lead: "Sai Aashraya Trust is preparing to open Sai Aashraya Super Speciality Hospital in Vemagal, Kolar District, near Bengaluru. Commissioning of this 220-bed Temple of Healing is planned for early 2027.",
    photoCaption: "The hospital, May 2026",
  },

  story: {
    title: "Our story",
    opening:
      "For nine years, Sai Aashraya’s dedicated team of volunteers has conducted Super Speciality Medicare Camps in the most underserved communities.",
    paragraphs: [
      "While witnessing significant improvements in the health and overall well-being of individuals in these remote areas, we encountered a constant challenge in facilitating timely surgeries for children and elders in need. Despite our earnest attempts to collaborate with various private and charitable healthcare institutions, we faced obstacles rooted in two key issues – lack of affordability and insufficient prioritization.",
      "As the number of patients treated continued to rise, so did the demand for invasive procedures. It was at this juncture that we felt an overwhelming need to build our own haven of healing, a Super Speciality Hospital which will function as a Temple of Healing.",
    ],
    chapters: [
      {
        title: "Why the heart, and why mothers and children",
        paragraphs: [
          "We've observed that our most significant impact has been in the fields of Cardiac care for both children and adults, along with Obstetrics and Gynaecology (OB/GYN). In the rural areas where we work the most, addressing Congenital Heart Disease in children has been a primary concern. Additionally, we've witnessed the vast prevalence of heart issues among adults in these remote regions, resulting in loss of lives mainly due to limited awareness and inadequate access to quality healthcare.",
          "Our experience has also shed light on the challenges faced by mothers in need of Obstetrics procedures. Many find themselves compelled to undertake challenging journeys, often compromising their health, to seek quality treatment in distant places.",
        ],
      },
      {
        title: "Five acres in Vemagal",
        paragraphs: [
          "Recognizing the profound need for a dedicated state of the art healthcare facility, we reached out to the Government of Karnataka for support in securing land to bring our vision of a Temple of Healing to life. The Government of Karnataka through the Karnataka Industrial Areas Development Board (KIADB) granted us a generous subsidy on 5 acres of land in Vemagal, Kolar District, Karnataka.",
        ],
      },
    ],
    quote: {
      text: "While delays were inevitable, we consciously prioritized quality over speed. For us, every decision, however tough, was guided by our steadfast commitment to setting the highest standards … ensuring that the very first child who undergoes surgery here is met with nothing but the best.",
      source: "Hridaya Spandanam, Annual Edition 2025–26",
    },
  },

  making: {
    label: "The making of the hospital",
    title: "From vision to reality",
    body: [
      "Construction of Sai Aashraya Super Speciality Hospital began in January 2022 with a sacred vision to create a world-class Temple of Healing for the most underserved. Over the next three years, this vision steadily took shape through the collective efforts of our trustees, volunteers, advisors, partners, and supporters from India and abroad. By December 2025, the civil construction of the hospital campus was substantially completed.",
      "Sai Aashraya Super Speciality Hospital (SASSH) will specialise in Paediatric and Adult Cardiac Care, as well as Mother & Child Care (OB/GYN).",
      "As a policy, SASSH will treat only people from the lowest income group who are covered by Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY) and relevant State Government Schemes.",
    ],
    closing:
      "This Temple of Healing will offer holistic and loving Medicare, entirely free of cost.",
    /* When each photograph of the site was taken. */
    dates: {
      "site-2021-10": "October 2021",
      "site-2022-01": "January 2022",
      "site-2022-07": "July 2022",
      "site-2023-03": "March 2023",
      "site-2024-12": "December 2024",
      "site-2025-08": "August 2025",
    },
  },

  purpose: {
    mission: {
      label: "Our mission",
      title: "To Love All – Serve All.",
      body: "Our Mission involves providing the highest quality Seva offerings to the most under-served, diverse and challenging locations at no cost whatsoever.",
    },
    visions: [
      {
        label: "Our vision",
        body: "By building self reliant communities in the most under-served areas we strive to play our role in mankind's efforts to bring Global Harmony and Universal Peace.",
      },
      {
        label: "The vision of our hospital",
        body: "Our vision is to establish our hospital as a Centre of Excellence, delivering the highest quality of healthcare to the most underserved among our brethren. This endeavor is our humble offering to our Motherland, Bharat.",
      },
    ],
    values: {
      label: "Our values",
      lead: "Through the Seva initiatives undertaken under our four pillars, we aspire to achieve:",
      /* Each ideal in Sanskrit, as it is said, and in English. */
      items: [
        { sanskrit: "समता", spoken: "Samata", english: "Equality" },
        { sanskrit: "समग्रता", spoken: "Samagrata", english: "Integrity" },
        { sanskrit: "समैक्यता", spoken: "Samaikyata", english: "Unity" },
        { sanskrit: "सौभ्रातृत्व", spoken: "Saubhratritva", english: "Fraternity" },
      ],
      closing:
        "These four ideals are the hallmarks of a self-reliant society and are pivotal to achieving Global Harmony and Universal Peace.",
    },
  },

  trust: {
    label: "Sai Aashraya Trust",
    title: "An undertaking of Sai Aashraya Trust",
    /* One sentence of the newsletter, set in three parts so that the child's question stands on its own. */
    question: {
      before: "Sai Aashraya was born out of one heartfelt question that a little Syrian girl asked one of us:",
      asked: "Are there children like us in India too? Do you also serve food to children like us in India?",
      after:
        "That one question, straight from the heart of that little Angel, lit the spark of Love in our hearts, and Sai Aashraya was born.",
    },
    paragraphs: [
      "Sai Aashraya Trust is a non-profit organization headquartered in Bengaluru, Bharat (India) and is also registered in the United States as Sai Aashraya Inc., a 501(c)(3) non-profit organization.",
      "Our plans for the hospital’s long-term financial sustainability combine recurring donor support in Bharat and abroad, reimbursements under PM-JAY and State healthcare schemes, CSR and research partnerships, and prudent financial stewardship.",
      "The heartfelt participation of our volunteers continues to strengthen our work and amplify the spirit of Seva that guides our institution.",
    ],
    registration:
      "Sai Aashraya Trust is a Public Charitable Trust registered under Sections 12A and 80G of the Indian Income Tax Act 1961, and under FCRA.",
    pillarsTitle: "The four pillars of Seva (Service)",
    impact:
      "In the last nine years, Sai Aashraya has touched 3.6 million+ lives through diverse Seva initiatives aimed at holistic transformation.",
    pillars: {
      food: {
        title: "Food & Nutrition",
        line: "Nourishing the body and igniting the mind.",
        figure: "Over 9 million fresh and healthy meals served as of May 2026.",
      },
      medicare: {
        title: "Medicare",
        line: "Delivering state-of-the-art healthcare with Love.",
        figure: "Medical care provided to over 1,35,000 patients.",
      },
      educare: {
        title: "Educare",
        line: "Illuminating minds and enriching hearts.",
        figure: "10 schools adopted.",
      },
      sociocare: {
        title: "Sociocare",
        line: "Empowering communities.",
        figure: "6 villages adopted in remote parts of Bharat.",
      },
    },
  },

  people: {
    label: "The people",
    title: "The people who bring the hospital to life",
    paragraphs: [
      "The hospital's core team of doctors, nurses, radiographers, technicians and key administrative professionals bring with them not only extensive knowledge and experience, but also a shared desire to make healthcare an expression of compassion.",
      "Nearly three-fourths of the team serve in an honorary capacity. Each of them has chosen to embrace a new challenge and a fulfilling journey, one in which professional excellence is united with the spirit of selfless Seva.",
    ],
    groups: [
      {
        title: "Board of Trustees",
        members: [
          { name: "V. Sai Prasad", role: "Founder and Trustee" },
          { name: "Sarika M. Dhareshwar", role: "Co-Founder and Trustee" },
          { name: "V. Jayanthi", role: "Managing Trustee" },
          { name: "Savitri Srinivasan", role: "Trustee" },
          { name: "Rajeshwary Ramankutty", role: "Trustee" },
          { name: "R. Sowmya", role: "Trustee" },
        ],
      },
      {
        title: "Core team",
        members: [
          { name: "Surgeon Captain Dr Ashok Bhagra, VSM (Retd)" },
          { name: "Sandesh Babu P.", role: "Senior Director, Nokia" },
          { name: "S. V. Venkatachalam", role: "Senior Scientist, ISRO (Retd)" },
        ],
      },
      {
        title: "Advisory Board",
        members: [
          { name: "P. S. Jayakumar", role: "Former Managing Director & CEO, Bank of Baroda" },
          {
            name: "A. Vijayanand",
            role: "Retired civil servant; former Executive Director, Hindustan Aeronautics Ltd",
          },
          { name: "Dr Krishnadas Nair", role: "Padma Shri; former Chairman, Hindustan Aeronautics Ltd" },
          {
            name: "Dr A. Sivathanu Pillai",
            role: "Padma Shri and Padma Bhushan; former Chief Executive & Managing Director, BrahMos Aerospace",
          },
        ],
      },
    ],
  },

  campus: {
    label: "The campus plan",
    title: ["Built for excellence.", "Designed for safety.", "Dedicated to compassionate care."],
    figures: [
      { value: "220", label: "beds" },
      { value: "9", label: "modular operation theatres" },
      { value: "5", label: "acres, with 4,00,000 sq. ft. built" },
      { value: "1.3 MW", label: "of solar power for a Net Zero building" },
    ],
    parts: [
      {
        title: "Planned clinical facilities",
        items: [
          "9 modular operation theatres: 4 for Cardiothoracic and Vascular Surgery, 3 for Obstetrics and Gynaecology, 2 for General Surgery",
          "An advanced Cath Lab",
          "128-slice CT with AI/ML-enabled capabilities, and 1.5T MRI",
          "Cardiac Critical Care Units, a Coronary Care Unit, a Paediatric Intensive Care Unit, a Neonatal Intensive Care Unit and specialised OB/GYN ICUs",
          "A Central Sterile Services Department, an essential backbone of safe surgical care and infection control",
        ],
        closing:
          "The hospital’s design includes seamless flooring, anti-bacterial and anti-fungal paint, advanced sterilisation systems and medical gas infrastructure to support critical care.",
      },
      {
        title: "Facilities planned for patients and families",
        intro:
          "We believe that compassionate healthcare must embrace not only the patient, but also the family members who accompany and care for them.",
        items: [
          "Furnished accommodation for attendants",
          "The Central Seva Kitchen, with the capacity to prepare and serve approximately 10,000 fresh, healthy and nutritious meals every day, and a dining hall for 400 people",
          "A Rehabilitation Centre for long-term recovery and supportive care",
          "A Children's Library and Play Area",
          "A Vocational Training Centre",
        ],
      },
      {
        title: "A campus designed for sustainability",
        items: [
          "A 1.3 MW solar power plant and solar water heaters in all buildings, with Net Zero as the goal",
          "Twin walls with insulation on all outer walls, reducing the need for air conditioning",
          "Architecture that lets in daylight and ensures better ventilation",
          "Rainwater harvesting and reuse of treated water for landscaping as part of a zero-discharge campus design",
        ],
      },
    ],
    /* The Hindi phrase is set apart so that it can be marked as Hindi. */
    trees: {
      before:
        "More than 1,300 trees and plants have been nurtured, planted or carefully transplanted across the hospital campus, many in the spirit of",
      hindi: "एक पेड़ माँ के नाम",
      after:
        "“A Tree in the Name of my Mother”. As they grow, these green spaces will provide shade, cleaner air and a calming environment for patients, attendants, doctors, nurses, volunteers and everyone who enters this Temple of Healing.",
    },
  },

  /* What is planned and has not begun. The page says so above every part of it. */
  planned: {
    tag: "Planned",
    learning: {
      title: "A place to heal, to learn and to serve",
      paragraphs: [
        "SASSH is being built not only to deliver loving and high-quality care, but also to nurture Learning, Training, and Research that can strengthen healthcare for years to come.",
        "Our Medical Education Centre will include a 200-seater Auditorium for CMEs, conferences, and academic programs, along with four 100-seater training halls for workshops, discussions, and hands-on learning, and a modern medical library.",
        "Alongside this, our Research Centre will focus on areas where timely knowledge can save lives, especially Paediatric and Adult Cardiac Care, Mother & Child Health, and Preventive Medicine.",
        "Planned: DNB programmes in Cardiology, Cardiothoracic Surgery, Anaesthesia, OB/GYN and Paediatrics.",
      ],
    },
    villages: {
      title: "Beyond the hospital walls",
      body: "Sai Aashraya plans to extend the Sai Aashraya Village Integrated Programme (SAVIP) to over 50 villages surrounding the hospital.",
    },
  },

  /* What each photograph of this page shows, for readers who cannot see it. */
  photoAlt: {
    campus:
      "Sai Aashraya Super Speciality Hospital seen from the air: a long rose and cream building with a golden dome over its entrance, trees around it and the hills of Kolar behind.",
    "site-2021-10": "Cleared red earth among green fields, seen from the air, with hills on the horizon.",
    "site-2022-01": "The hospital's foundations being dug and laid in red earth.",
    "site-2022-07": "The first floors of the hospital's concrete frame, with a crane standing over them.",
    "site-2023-03": "The hospital's concrete frame at its full height, a crane beside it and hills behind.",
    "site-2024-12": "The finished structure of the hospital, plastered and grey, before it was painted.",
    "site-2025-08": "The hospital painted in rose and cream under a monsoon sky.",
    "pillar-food": "A man smiles down at the small child he carries on his arm.",
    "pillar-educare": "A crowd of schoolchildren in uniform laugh and hold up two fingers to the camera.",
    "pillar-sociocare": "A volunteer kneels to speak with a child while villagers stand around them.",
  } satisfies Record<AboutPhotoName, string>,
};

export type AboutContent = typeof about;
