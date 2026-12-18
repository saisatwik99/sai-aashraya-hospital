import type { Dictionary } from "../dictionary";

/*
 * Draft based on the Trust’s website, project brief, presentation and
 * correspondence. Sai Aashraya Trust and the hospital’s clinical team
 * need to review and approve this wording before the
 * site goes live. When a sentence changes here, change it in the other four
 * dictionaries too.
 */
const papers =
  "An identity document, any scheme card you hold (PM-JAY or a State scheme), and the medical records from earlier treatment.";

export const en: Dictionary = {
  meta: {
    title: "Sai Aashraya Super Speciality Hospital",
    description:
      "The 220-bed hospital in Vemagal, Kolar District, Karnataka, is not yet open to patients. Commissioning is planned for early 2027.",
  },
  brand: {
    name: "Sai Aashraya",
    descriptor: "Super Speciality Hospital",
    homeLabel: "Sai Aashraya Super Speciality Hospital, home",
  },
  nav: {
    about: "About",
    services: "Our services",
    appointments: "Appointments & admissions",
    questions: "Questions",
    volunteer: "Volunteer",
    contribute: "Contribute",
  },
  header: {
    mainNav: "Main",
    language: "Language",
    menu: "Menu",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
  },
  common: {
    toBeAnnounced: "To be announced",
    campPhotosNote: "Photographs from Sai Aashraya's free medicare camps",
  },
  hero: {
    title: ["A temple of healing,", "where all care is free."],
    lead: "Heart care for children and adults, and care for mothers and their babies. Our hospital in Vemagal is not yet open.",
    primary: "Appointment information",
    campusCaption: "Vemagal, Karnataka · May 2026",
    photoCaption: "Sai Aashraya medicare camp",
    checkupCaption: "Bengaluru medicare camp",
    slideshow: "Photographs",
    previous: "Previous photograph",
    next: "Next photograph",
    pause: "Pause slideshow",
    play: "Play slideshow",
    slide: "Photograph {current} of {total}",
  },
  updates: {
    label: "Key updates",
    title: "Preparing to welcome patients",
    body: "Commissioning is planned for early 2027. We will announce the exact opening date, appointment helpline, emergency line and hours here.",
    eligibilityLabel: "Who the hospital will serve",
    eligibility:
      "SASSH will treat only people from the lowest income group who are covered by Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY) and relevant State Government schemes.",
    readMore: "Read the hospital update in Hridaya Spandanam (English)",
  },
  mission: {
    title: "To Love All – Serve All.",
    body: "We take the highest quality Seva offerings to the most underserved locations, aiming to instill our core values of Equality, Integrity, Unity, and Fraternity to empower self-reliance in individuals and communities.",
    promise: "Treatment is completely free",
  },
  freeCare: {
    label: "Free care, no agents",
    title: "Nobody can charge you for care here.",
    points: [
      "Appointments and treatment will be entirely free of cost.",
      "Appointments have not begun. Once they do, they will be available only through the hospital’s helpline.",
      "No person or agency is authorised to arrange an appointment or to collect money on our behalf.",
    ],
  },
  services: {
    label: "Our services",
    title: "Two areas of care",
    lead: "Our 220-bed Temple of Healing in Vemagal, Kolar District, will provide loving, high-quality medical care, entirely free of cost, to those who need it most.",
    areas: {
      cardiac: {
        title: "Paediatric & Adult Cardiac Care",
        body: "We will care for children and adults with heart disease, including children born with heart conditions.",
      },
      motherChild: {
        title: "Mother & Child Care (OB/GYN)",
        body: "We will provide obstetric and gynaecological care for women and care for mothers and babies through pregnancy and childbirth.",
      },
    },
  },
  appointments: {
    label: "Appointments & admissions",
    title: "Appointment information",
    lead: "The hospital is not yet seeing patients or taking appointments. Please do not travel to the hospital for care.",
    steps: {
      call: {
        title: "By telephone only",
        body: "When appointments begin, they will be available only by calling the hospital’s helpline.",
      },
      visit: {
        title: "Before you travel",
        body: "Wait until you have an appointment. The outpatient department will not register walk-in patients.",
      },
      papers: { title: "Papers for your appointment", body: papers },
    },
    after: "At the end of treatment, you will receive a printed summary to take home.",
    phoneLabel: "Appointment helpline",
    notice: "Appointments and treatment will be free. SASSH works through no agents. Do not pay anyone to arrange a visit.",
  },
  emergency: {
    label: "Emergency care",
    title: "Emergency care is not yet available",
    takes: "In an emergency, go now to the nearest emergency department that is open. Do not come to SASSH.",
    doesNotTake: "Once open, SASSH will receive cardiac, obstetric and gynaecological emergencies. SASSH will not take trauma cases. Patients with traumatic injuries will be stabilised and transferred to another hospital.",
    phoneLabel: "Emergency line",
  },
  about: {
    label: "About",
    pageLabel: "About the hospital",
    title: "A hospital built out of love",
    paragraphs: [
      "For nine years, Sai Aashraya’s dedicated team of volunteers has carried out Super Speciality Medicare Camps in the most under-served communities, touching the lives of more than 1,35,000 patients.",
      "We encountered a constant challenge in facilitating timely surgeries for children and elders in need. It was at this juncture that we felt an overwhelming need to build our own haven of healing, a Super Speciality Hospital which will function as a Temple of Healing.",
      "The hospital stands on five acres in Vemagal, Kolar District, Karnataka.",
    ],
    figures: { beds: "beds", acres: "acres in Vemagal", areas: "areas of care" },
    hospitalCaption: "The hospital, May 2026",
    linkLabel: "The story on saiaashraya.org",
  },
  faqs: {
    label: "Questions",
    title: "What patients ask",
    items: [
      {
        question: "Will treatment be free?",
        answer: "Yes. Appointments and treatment will be entirely free of cost.",
      },
      {
        question: "Can I get an appointment now?",
        answer: "No. When appointments begin, they will be available only by telephone through the hospital’s helpline.",
      },
      {
        question: "Can I come without an appointment?",
        answer:
          "No. The hospital is not yet open. Once it opens, outpatient visits will require an appointment. In an emergency, go now to the nearest emergency department that is open.",
      },
      {
        question: "Can someone arrange an appointment for me?",
        answer:
          "No person or agency is authorised to arrange an appointment or collect money on the hospital’s behalf.",
      },
      { question: "What papers will I need for my appointment?", answer: papers },
    ],
  },
  contact: {
    title: "Hospital address",
    name: "Sai Aashraya Super Speciality Hospital",
    address: "Vemagal, Kolar District, Karnataka",
  },
  footer: {
    motto: "Love must express itself as service.",
    note: "Sai Aashraya Super Speciality Hospital is an undertaking of Sai Aashraya Trust.",
    copyright: "Sai Aashraya Trust",
    navLabel: "Footer",
  },
  photoAlt: {
    care: "A doctor holds a man's hand while checking his blood pressure.",
    schoolboy: "A doctor writes at a wooden desk in a village schoolroom while a young boy stands beside him.",
    "blood-pressure": "A doctor measures an elderly man's blood pressure at an outdoor camp.",
    joy: "An elderly woman in a woollen cap laughs with her eyes closed.",
    camp: "A doctor listens to a man's chest with a stethoscope.",
    "mother-child": "A baby girl in a knitted cardigan looks up at the camera.",
    echo: "A doctor scans a boy's heart with a portable echocardiography machine; the heart shows on its screen.",
    checkup: "A doctor checks a woman's blood pressure as a nurse stands by.",
    examination: "A doctor examines a young boy by torchlight.",
    medicines: "A doctor hands medicines to a woman outside a village house.",
    consult: "A doctor writes notes at his desk while an elderly woman in a sari sits beside him.",
    "hospital-front":
      "Sai Aashraya Super Speciality Hospital seen from the front: a rose and cream building crowned with a golden dome, with the hills of Kolar behind it.",
    land: "Open red earth seen from the air, with hills in the distance.",
    rising: "The hospital's concrete frame rising from the cleared site.",
    colours: "The finished building in rose and cream under a monsoon sky.",
  },
};
