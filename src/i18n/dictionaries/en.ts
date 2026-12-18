import type { Dictionary } from "../dictionary";

/*
 * The original text of the site. It is a draft: the facts come from
 * saiaashraya.org and the project brief, and the wording needs to be read and
 * approved by Sai Aashraya Trust and the hospital's clinical team before the
 * site goes live. When a sentence changes here, change it in the other four
 * dictionaries too.
 */
const papers =
  "An identity document, any scheme card you hold (PM-JAY or a State scheme), and the medical records from earlier treatment.";

export const en: Dictionary = {
  meta: {
    title: "Sai Aashraya Super Speciality Hospital",
    description:
      "A 220-bed hospital in Vemagal, Kolar District, Karnataka, for children and adults with heart conditions and for mothers and their babies. Appointments and treatment are free.",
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
    lead: "Heart care for children and adults, and care for mothers and their babies in Vemagal, Karnataka.",
    primary: "How to get an appointment",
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
  mission: {
    title: "To Love All – Serve All.",
    body: "This hospital is a sanctuary that extends state of the art, holistic and loving Medicare to the most underserved amongst us, unconditionally and without cost.",
    promise: "Treatment is completely free",
  },
  freeCare: {
    label: "Free care, no agents",
    title: "Nobody can charge you for care here.",
    points: [
      "Appointments and treatment at the hospital are free.",
      "Appointments are given only on the hospital's helpline.",
      "No person or agency is authorised to arrange an appointment or to collect money on our behalf.",
    ],
  },
  services: {
    label: "Our services",
    title: "What we care for",
    lead: "The hospital has 220 beds and gives itself to two kinds of care.",
    areas: {
      cardiac: {
        title: "Paediatric and adult cardiac care",
        body: "Heart care for children, including those born with heart conditions, and for adults with heart disease.",
      },
      motherChild: {
        title: "Mother and child care",
        body: "Obstetric and gynaecological care for women, and care for mothers and their babies through pregnancy and childbirth.",
      },
    },
  },
  appointments: {
    label: "Appointments & admissions",
    title: "How to receive care",
    lead: "Every visit begins with a phone call. The hospital does not register outpatients who arrive without an appointment.",
    steps: {
      call: {
        title: "Call the helpline",
        body: "Tell us about the patient and the illness. We will give you a day and a time to come.",
      },
      visit: {
        title: "Come on your day",
        body: "A doctor will see the patient and explain the care that is needed, including admission to the hospital if it is required.",
      },
      papers: { title: "Bring your papers", body: papers },
    },
    after: "When treatment ends, you are given a printed summary to take home.",
    phoneLabel: "Appointment helpline",
    notice: "Appointments are free. Nobody else can book one for you or take money for it.",
  },
  emergency: {
    label: "Emergency care",
    title: "In an emergency",
    takes: "The emergency department receives cardiac emergencies, and obstetric and gynaecological emergencies.",
    doesNotTake: "SASSH does not take trauma cases. Patients with traumatic injuries will be stabilised and transferred.",
    phoneLabel: "Emergency line",
  },
  about: {
    label: "About",
    pageLabel: "About the hospital",
    title: "A hospital built out of love",
    paragraphs: [
      "For years, Sai Aashraya's volunteers have taken free medical care to people who live far from a doctor, through medicare camps in villages and in cities.",
      "The camps kept finding children with heart conditions, and mothers and elders who needed surgery. A camp cannot give that care, and their families could not afford it elsewhere. So Sai Aashraya Trust built a hospital for them.",
      "It stands on five acres in Vemagal, in Karnataka's Kolar district. We call it a temple of healing: a place where care is given with love, and without cost.",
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
        question: "Is treatment really free?",
        answer: "Yes. Appointments and treatment at the hospital are free.",
      },
      {
        question: "How do I get an appointment?",
        answer: "Call the appointment helpline. Appointments are given only by telephone.",
      },
      {
        question: "Can I come without an appointment?",
        answer:
          "No. The hospital does not register outpatients without an appointment. In a cardiac emergency, or an obstetric or gynaecological emergency, come to the emergency department.",
      },
      {
        question: "Can someone arrange an appointment for me?",
        answer:
          "Only the helpline gives appointments. No person or agency is authorised to arrange one for you, or to collect money on the hospital's behalf.",
      },
      { question: "What should I bring?", answer: papers },
    ],
  },
  contact: {
    title: "Where to find us",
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
