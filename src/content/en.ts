// English version. Same shape as id.ts (typed as Content). Non-text fields (photo, icon, href) are inherited from id.
import { lokasi, site, spmb, waLink, ssc } from "@/lib/site";
import { id, type Content } from "./id";
import { jaringan as _j } from "./shared";

const wa = (text: string) => waLink(`Hello SD Alfa Centauri, ${text}`);
const waLabel = "Continue with admin (WhatsApp)";
const mix = <A extends object, B extends object>(a: readonly A[], b: readonly B[]) => a.map((x, i) => ({ ...x, ...b[i] }));

// Jabatan guru/staf (guru-data.ts) ke bahasa Inggris. Yang tidak ada di peta tetap tampil apa adanya.
const ROLE_EN: Record<string, string> = {
  "Quality Assurance (QA)": "Quality Assurance (QA)", "Kepala Sekolah": "Principal", "Psikolog": "Psychologist",
  "Pengawas Kurikulum": "Curriculum Supervisor", "Wakil Kepala Sekolah Bidang Kurikulum": "Vice Principal for Curriculum",
  "Staf Wakasek Kurikulum": "Curriculum Staff", "Wakil Kepala Sekolah Bidang Kesiswaan": "Vice Principal for Student Affairs",
  "Staf Wakasek Kesiswaan": "Student Affairs Staff", "Wakil Kepala Sekolah Bidang Humas": "Vice Principal for Public Relations",
  "Staf Wakasek Humas": "Public Relations Staff", "Sarana & Prasarana": "Facilities & Infrastructure",
  "Guru PAI": "Islamic Education Teacher", "Guru PAI, Tahsin & Tahfidz": "Islamic Education, Tahsin & Tahfidz Teacher",
  "Guru PPKn & IPAS (IPA)": "Civics & Science Teacher", "Guru IPAS (IPS)": "Social Studies Teacher",
  "Guru Bahasa Indonesia": "Indonesian Teacher", "Guru Matematika": "Mathematics Teacher", "Guru Bahasa Inggris": "English Teacher",
  "Guru Seni & Budaya": "Arts & Culture Teacher", "Guru PJOK": "Physical Education Teacher", "Guru Bahasa Sunda": "Sundanese Teacher",
  "Guru Tahsin & Tahfidz": "Tahsin & Tahfidz Teacher", "Guru Drilling": "Drilling Teacher",
  "Staf Keuangan": "Finance Staff", "Staf Tata Usaha": "Administration Staff", "Pustakawan": "Librarian", "Tim Media": "Media Team",
  "Staf IT": "IT Staff", "Caraka": "Caretaker", "Security": "Security",
};
const roleEn = (r: string) =>
  ROLE_EN[r] ??
  r
    .replace(/^Guru Kelas (\w+)$/, "Class $1 Teacher")
    .replace(/^Co-Teacher Kelas (\d)$/, "Grade $1 Co-Teacher")
    .replace(/^Guru LSU Kelas (\d)$/, "LSU Teacher, Grade $1");

const faqItems = [
  { q: "Does SD Alfa Centauri accept children with special needs?", a: "Yes. As an inclusive school, we have a **Learning Support & Stimulation Center (LSSC)**, a unit offering **programs suited to each student's needs and abilities**, **supervised by psychologists**." },
  { q: "Which curriculum do you use?", a: "The **national curriculum**, adapted to students' needs so every child can grow **according to their talents and uniqueness**." },
  { q: "How do children learn in class?", a: "Learning is **student-centered** and collaborative, makes use of technology, and is paired with good daily habits to instill our **7 student characters**." },
  { q: "What extracurriculars are offered?", a: "There are **12 options**: Scouts, Tahsin (Qur'an recitation), robotics, comics, junior doctors (first aid & health), dance, swimming, futsal, badminton, archery, karate, and pencak silat." },
  { q: "When does SPMB (admissions) open and what are the requirements?", a: "The latest schedule and requirements are in the **admissions (SPMB) section**. Our admin team is happy to help via **WhatsApp**." },
  { q: "How much is tuition?", a: "Fees are shared by our admin team **based on grade level and program**. Please ask via **WhatsApp**." },
  { q: "Is there a tahfidz program?", a: "Yes. Students join the **Tahfidz (Qur'an memorization) program** with munaqosyah assessments, along with Dhuha prayer and **congregational obligatory prayers**." },
];
const pilar = ["Honest", "Clean & Tidy", "Independent", "Disciplined", "Resilient", "Polite & Courteous", "Useful to Others"];
const net = _j("Language Course for Da'wah and Ummah");

export const en: Content = {
  lang: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  path: "/en",
  meta: {
    title: "SD Alfa Centauri Bandung | Inclusive Elementary School with Character",
    description:
      "SD Alfa Centauri, Bandung, Indonesia. Accredited A. Raising a generation that is Taqwa (devout), Cerdas (smart), and Kreatif (creative) through inclusive support, character education, and the integration of faith values with science and technology.",
    ogTitle: "SD Alfa Centauri Bandung",
    ogDescription: "To Be The Finest School In The World.",
  },

  nav: [
    { label: "About", href: "#tentang", children: [
      { label: "School Profile", href: "#tentang", desc: "History and vision" },
      { label: "Journey Log", href: "#angka", desc: "Accredited A, max 20 per class, SSC tutoring" },
      { label: "Teachers & Staff", href: "#guru", desc: "Leadership, teachers, and staff" },
    ] },
    { label: "Programs", href: "#program", children: [
      { label: "Inclusive Support", href: "#inklusi", desc: "Learning Support & Stimulation Center" },
      { label: "Gakko Tosho & Surala Math", href: "#program", desc: "Japanese math books and e-learning" },
      { label: "Tahfidz", href: "#program", desc: "Qur'an memorization program" },
      { label: "Extracurriculars", href: "#ekskul", desc: "12 activities to choose from" },
    ] },
    { label: "For Parents", href: "#fasilitas", children: [
      { label: "Facilities", href: "#fasilitas", desc: "Classrooms and support" },
      { label: "Achievements", href: "#prestasi", desc: "Taqwa, Cerdas, Kreatif" },
      { label: "FAQ", href: "#faq", desc: "Common questions" },
    ] },
    { label: "News", href: "#berita" },
    { label: "Admissions", href: "#spmb" },
  ],
  ui: {
    mainMenu: "Main menu", openMenu: "Open menu", closeMenu: "Close menu", mobileMenu: "Mobile menu",
    portal: "Portals", register: "Apply Now", registerShort: "Apply", registerOnline: "Apply Online",
    home: "SD Alfa Centauri, back to top", language: "Language", skip: "Skip to main content",
  },
  portals: [
    { label: "Parent Portal", href: "#" },
    { label: "Teacher Portal", href: "#" },
  ],

  hero: {
    alt: "Three SD Alfa Centauri students in uniform and batik laughing together, holding books and school bags",
    sub: "Raising children who are **Taqwa** (devout), **Cerdas** (smart), and **Kreatif** (creative).",
    register: "Apply Now",
    pauseMotion: "Pause background animation", playMotion: "Play background animation",
    accredited: "Accredited A by BAN-S/M",
    accreditedShort: "Accredited A",
  },
  cert: {
    open: "View certificate", title: "Accreditation Certificate A", aria: "Accreditation certificate", close: "Close",
    alt: "Accreditation A certificate from BAN-S/M for SD Alfa Centauri", label: "Accreditation certificate (BAN-S/M)",
    img: id.cert.img, info: "Accredited A (Excellent), score 95. Valid until 31 December 2028.",
  },
  about: {
    lead: "SD Alfa Centauri is committed to realizing the vision",
    quote: "To Be The Finest School In The World",
    tail: "through a mission of shaping a generation that is",
    link: "Taqwa, Cerdas, and Kreatif",
    founded: "Founded 12 July 2009",
    under: "Under the auspices of",
    foundation: "Taqwa Cerdas Kreatif Foundation",
    twinTitle: "The Alfa Centauri twin stars",
    twinText: "Two stars symbolize the balance of our goal: guiding children to succeed in **this world & the hereafter**.",
  },
  video: {
    title: "SD Alfa Centauri profile video", pause: "Pause video", play: "Play video",
    unmute: "Turn sound on", mute: "Turn sound off", soon: "Profile video coming soon", watch: "Watch on YouTube",
  },

  angka: {
    title: "Our journey log",
    aria: "School facts",
    yearsLabel: "years since founding",
    yearsNote: "Since 12 July 2009, the Earth has circled the Sun {n} times with us.",
    items: mix(id.angka.items, [
      { label: "BAN-S/M accreditation, score 95" },
      { label: "students per class, at most" },
      { label: "Free tutoring with Sony Sugema College", linkLabel: "SSC website" },
      { label: "active students" },
      { label: "teachers and education staff" },
      { label: "alumni" },
    ]),
  },

  program: {
    title: ["Programs that grow ", "Taqwa, Cerdas, and Kreatif"],
    tabsAria: "Program domains",
    ranah: mix(id.program.ranah, [
      { key: "Taqwa", photoLabel: "Tasmi' Juz 30 (Qur'an recital)", tagline: "Faith that grows through habit.",
        items: mix(id.program.ranah[0].items, [
          { title: "Tahfidz & Munaqosyah", desc: "Memorizing the Qur'an, assessed through munaqosyah" },
          { title: "Dhuha Prayer", desc: "Practiced together at school" },
          { title: "Congregational prayers", desc: "Obligatory prayers performed together at school" },
        ]),
        chips: { title: "7 character values practiced every day", items: ["Honest", "Clean & tidy", "Independent", "Disciplined", "Resilient", "Polite & courteous", "Helpful"] } },
      { key: "Cerdas", photoLabel: "Students presenting their project at the Expo", tagline: "Reasoning, counting, and creating with technology.",
        items: mix(id.program.ranah[1].items, [
          { title: "Gakko Tosho & Surala Math", desc: "Math textbooks from Japan, reinforced with Surala Math e-learning practice" },
          { title: "Free SSC tutoring", desc: "Extra learning hours with", link: { text: ssc.name, href: ssc.href } },
          { title: "Project Based Learning", desc: "Learning through real projects" },
          { title: "FLS2N & Olympiad Coaching", desc: "Guidance toward contests and olympiads" },
        ]) },
      { key: "Kreatif", photoLabel: "Students dancing", tagline: "Room to create and perform.",
        items: mix(id.program.ranah[2].items, [
          { title: "Reflection Week", desc: "Time to reflect on the learning journey" },
          { title: "Parents Day", desc: "A day for school and parents together" },
          { title: "Expo", desc: "Showcasing student work" },
          { title: "Educational Fieldtrips", desc: "Learning hands-on outside the classroom" },
        ]) },
    ]),
    ekskul: {
      title: "Extracurriculars", short: "Clubs", sub: "activities to match your child's interests.", countChip: "{n} choices", countLabel: "activities to choose from",
      view: "View", viewLabel: "{x} view", grid: "Grid", photo: "Photos", see: "See photo of {x}", prev: "Previous", next: "Next", seeAll: "See all photos", seeAllSub: "Each activity in action, one by one",
      items: mix(id.program.ekskul.items, [
        { label: "Scouts" }, { label: "Tahsin" }, { label: "Robotics" }, { label: "Comics" }, { label: "Junior Doctors" }, { label: "Dance" }, { label: "Swimming" },
        { label: "Futsal" }, { label: "Badminton" }, { label: "Archery" }, { label: "Karate" }, { label: "Pencak Silat" },
      ]),
    },
  },

  fasilitas: {
    title: ["Where the school day ", "happens"],
    perKelasLabel: "In every classroom",
    perKelas: ["Interactive TV/\u200bprojector", "Air conditioning", "CCTV", "24-hour internet"],
    perKelasIcon: id.fasilitas.perKelasIcon,
    listAria: "Facilities list",
    items: mix(id.fasilitas.items, [
      { title: "Library" }, { title: "Interactive TV" }, { title: "Multimedia room" }, { title: "24-hour internet" },
      { title: "Projector" }, { title: "Air conditioning" }, { title: "CCTV" }, { title: "Prayer room (Mushola)" },
      { title: "Parent Portal", caption: "Follow your child's academic and character progress." },
    ]),
  },

  inklusi: {
    badge: "Learning Support & Stimulation Center (LSSC)",
    title: ["Inclusive Education ", "Program"],
    sub: "Every child learns in their own way.",
    points: mix(id.inklusi.points, [
      { title: "Professional Psychologist Supervision", desc: "Programs designed and monitored by experts." },
      { title: "Programs Tailored to Each Child", desc: "Adjusted to each student's abilities." },
      { title: "Supporting Every Child's Growth", desc: "So each child can grow to their full potential." },
    ]),
    activitiesLabel: "Support activities",
    activitiesSub: "Motor, balance, and focus practice through everyday activities. Move your cursor over a star to light it up.",
    activitiesSubTouch: "Motor, balance, and focus practice through everyday activities.",
    activities: mix(id.inklusi.activities, [
      { label: "Bead Stringing" }, { label: "Yoga" }, { label: "Puzzles" }, { label: "Balance Training" }, { label: "Drawing" }, { label: "Buttoning" },
    ]),
  },

  prestasi: {
    title: "Student achievements",
    groupsAria: "Achievements by domain: Taqwa, Cerdas, Kreatif",
    sub: "Grouped by the school's three domains.",
    totalTitle: "Total achievements",
    totalLabel: "achievements since {y}, from city to national level", total: id.prestasi.total, since: id.prestasi.since,
    countLabel: "achievements",
    aria: "Achievements by domain",
    groups: mix(id.prestasi.groups, [
      { scope: "Religious competitions", items: [["1st place", "[Tahfidz contest], city level, 20XX"], ["2nd place", "[MTQ/MHQ], provincial level, 20XX"], ["3rd place", "[Adhan/calligraphy contest], city level, 20XX"]] },
      { scope: "Academics and OSN", items: [["1st place", "[Math olympiad], city level, 20XX"], ["Silver medal", "[OSN science], provincial level, 20XX"], ["Finalist", "[Science contest], national level, 20XX"]] },
      { scope: "Arts and sports, FLS2N, O2SN", items: [["1st place", "[FLS2N: dance], city level, 20XX"], ["2nd place", "[O2SN: swimming], provincial level, 20XX"], ["3rd place", "[Art contest], city level, 20XX"]] },
    ]),
  },

  guru: {
    title: "Teachers and staff",
    sub: "The people who walk alongside your child every day.",
    tabsAria: "Teacher and staff groups",
    photoSoon: "Photo coming soon",
    viewAria: "Choose a view", viewSlide: "Sliding view", viewGrid: "Grid view",
    groupsAria: "Choose a group",
    slideHint: "Drag the cards, or hover to pause",
    searchLabel: "Search teachers and staff", searchPlaceholder: "Search name, class (4A)…", searchClear: "Clear search",
    searchCount: "{n} people found", searchEmpty: "Nothing matches “{q}”.",
    searchHint: "Try a first name, a class (e.g. 3B), or a subject.",
    // Names and photos come from id (guru-data.ts); only labels and roles are translated here.
    tabs: mix(id.guru.tabs, [
      { label: "Leadership", groups: mix(id.guru.tabs[0].groups, [{ label: "" }]) },
      { label: "Teachers", groups: mix(id.guru.tabs[1].groups, [{ label: "Class Teachers" }, { label: "Subject Teachers" }, { label: "LSSC Team" }]) },
      { label: "Staff", groups: mix(id.guru.tabs[2].groups, [{ label: "Administration & Finance" }, { label: "Library, Media & IT" }, { label: "Caretakers" }, { label: "Security" }]) },
    ]).map((t) => ({ ...t, groups: t.groups.map((g) => ({ ...g, people: g.people.map((p) => ({ ...p, role: roleEn(p.role) })) })) })),
  },

  galeri: {
    title: ["Activity ", "gallery"], aria: "Activity gallery", zoom: "Enlarge: {x}", close: "Close", prev: "Previous", next: "Next",
    items: mix(id.galeri.items, [
      { title: "Reading Together", caption: "Building a reading habit from an early age." },
      { title: "River Clean Up", caption: "Learning to care for the environment through real action." },
      { title: "Parents Day", caption: "A day of togetherness for school and parents." },
      { title: "Munaqosyah", caption: "Students' Qur'an memorization exams." },
      { title: "Fieldtrip", caption: "Learning hands-on outside the classroom." },
      { title: "Reflection Week", caption: "Children's work and ideas on show." },
      { title: "Expo", caption: "An exhibition of student learning." },
      { title: "Olympiad", caption: "Testing abilities through competition." },
      { title: "Character Habits", caption: "Becoming independent and tidy through daily habits." },
    ]),
  },

  testimoni: {
    title: "Their stories, about our school.", readMore: "Read full testimonial", close: "Close", prev: "Previous testimonial", next: "Next testimonial", pick: "Choose a testimonial", item: "Testimonial {n}: {p}", photoAlt: "Photo of {x}", photoLabel: "parent", stars: "Five stars", pause: "Pause auto-rotation", play: "Play auto-rotation",
    items: mix(id.testimoni.items, [
      { quote: "We confidently chose SD Alfa Centauri as our daughter's first step in growing up. It offers many of the things we hoped for: character building, comprehensive religious education, quality teachers, close communication between teachers and parents, manners and good habits that are also practiced at home, and consistently well-directed motivation. SD Alfa Centauri made us feel we have found the right partner for our daughter's education.", highlight: "Found the **right partner** for our daughter's education.", persona: "Homemaker", note: "Parent of a Grade 1 student" },
      { quote: "After researching schools, I fell in love with SD Alfa Centauri's mission: “Creating a safe and friendly school environment for all students, each with their own characteristics.” The school's experts, in this case the psychologists, and its teachers turned out to be people I know and whose work ethic I know well. That made me even more confident to collaborate with SD Alfa Centauri in educating my child.", highlight: "Fell in love with **SD Alfa Centauri's mission.**", persona: "Psychology academic, lecturer at UNJANI, Founder & BOC of sintesawellness.com", note: "Parent of a Grade 3 student" },
      { quote: "Enrolling our child at Alfa Centauri was the right decision. The character development based on religious values, along with the family-like atmosphere, gives a comfortable place to grow, both academically and personally. We also deeply appreciate the supportive approach of the teachers and staff in educating and accompanying the children day to day. This environment is what makes the school a second home for our daughter.", highlight: "The school as a **second home** for our daughter.", persona: "Cardiologist", note: "Parent of a Grade 2 student" },
      { quote: "Both of our children transferred in. The warm welcome from teachers, friends, and the rest of the school community makes them go to school every day full of enthusiasm. Besides showing good learning motivation and academic results, they also tend to bring peace and are willing to help friends who struggle with their studies.", highlight: "Going to school **full of enthusiasm.**", persona: "Lecturer, Faculty of Mechanical and Aerospace Engineering (FTMD), ITB", note: "Parent of Grade 2, 5 & 6 students" },
    ]),
  },

  berita: {
    title: ["School ", "news"], sub: "Updates on activities, achievements, and announcements from the school.", all: "All news", featured: "Featured", aria: "Latest news", photoLabel: "News photo",
    items: mix(id.berita.items, [
      { cat: "Character", date: "Sep 2026", title: "Character Ambassadors for Cleanliness and Tidiness: This Simple Habit Matters at School", excerpt: "Keeping things clean and tidy may look simple in daily life, but the school practices and appreciates it." },
      { cat: "Character", date: "Sep 2026", title: "Discipline Character Ambassadors: Growing from Small Habits", excerpt: "Recognition for students who show disciplined character habits in their daily school life." },
      { cat: "Activities", date: "Sep 2026", title: "SD Alfa Centauri Benchmarking Visit to SD Muhammadiyah Sapen", excerpt: "Part of our continuing effort to improve the quality of our educational programs." },
      { cat: "Announcement", date: "Oct 2026", title: `SPMB ${spmb.academicYear} Admissions Open, Enroll Your Child Now`, excerpt: "Schedule, requirements, and how to apply can now be asked directly to our admin team." },
    ]),
  },

  faq: {
    title: ["Common ", "questions"],
    photoAlt: "SD Alfa Centauri students reading together", photoLabel: "Classroom atmosphere",
    noAnswer: "Need further information?", help: "Our admin team is available to assist you via WhatsApp.", ask: "Contact admin via WhatsApp",
    askWa: wa("I would like to ask about: "),
    items: faqItems,
  },

  lokasi: {
    label: "Location", street: "Jl. Terate No. 10,", city: "Bandung City",
    phoneLabel: "School phone", phoneCta: "Call", waLabel: "Admin WhatsApp", waCta: "Chat",
    waText: wa("I would like to ask about admissions (SPMB)."), directions: "Get directions", mapTitle: "SD Alfa Centauri location map",
  },

  closing: {
    title: ["Ready to grow with ", "Alfa Centauri?"],
    text: "Ask about the schedule, requirements, and how to apply. Our admin team is happy to help via WhatsApp.",
    register: "Apply Now", registerWa: wa(`I would like to apply for SPMB ${spmb.academicYear}.`),
    ask: "Ask admin", askWa: wa("I would like to ask a question."),
    brosur: "Download admissions brochure (Indonesian, PDF)",
    about: "An inclusive elementary school in Bandung, accredited A.",
    explore: "Explore", visit: "Visit us", network: "Education network",
    explorer: [["About", "#tentang"], ["Programs", "#program"], ["Facilities", "#fasilitas"], ["Teachers & Staff", "#guru"], ["Achievements", "#prestasi"], ["News", "#berita"], ["FAQ", "#faq"], ["Location", "#lokasi"]],
    wa: "(WhatsApp)", rights: "All rights reserved.",
    jaringan: net,
  },

  assistant: {
    name: "SD Alfa Centauri Assistant",
    tagline: "We're here to answer your questions",
    bubbles: ["Questions about enrollment?", `Asking about SPMB ${spmb.academicYear}?`, "Curious about fees and programs?", "Want to schedule a school visit?", "Can’t find what you need?"],
    bubbleClose: "Dismiss greeting",
    fab: "Open the assistant, we can help answer",
    fabClose: "Close assistant",
    close: "Close", dialog: "SD Alfa Centauri assistant",
    greeting: "Hi! We're happy to help. Pick a topic below or type your question.",
    placeholder: "Type your question…", question: "Question", send: "Send", typing: "Typing",
    fallback: "Sorry, we don't have an answer for that yet. Pick a topic below, or ask our admin team directly.",
    waLabel,
    waAsk: (q: string) => wa(`I would like to ask: ${q}`),
    kb: [
      { chip: "How to apply", keys: ["apply", "admission", "admissions", "enroll", "enrol", "register", "registration", "spmb", "requirement", "requirements", "join"], text: faqItems[4].a, links: [{ label: waLabel, href: wa("I would like to ask: how and when to apply for SPMB") }] },
      { chip: "Tuition", keys: ["fee", "fees", "tuition", "cost", "price", "pay", "payment", "spp", "free", "how much"], text: faqItems[5].a, links: [{ label: waLabel, href: wa("I would like to ask: tuition fees") }] },
      { chip: "Special needs", keys: ["special need", "special needs", "inclusive", "inclusion", "lsu", "lssc", "stimulation", "psychologist", "therapy", "autism", "autistic", "adhd", "dyslexia", "disability"], text: faqItems[0].a },
      { chip: "Extracurriculars", keys: ["extracurricular", "extracurriculars", "club", "clubs", "futsal", "swimming", "scout", "scouts", "robotics", "dance", "badminton", "karate", "silat", "archery", "tahsin", "comic", "comics", "sports"], text: faqItems[3].a },
      { chip: "Founded", keys: ["founded", "established", "history", "when was", "since when", "how old", "opened"], text: "SD Alfa Centauri was founded on 12 July 2009." },
      { keys: ["accreditation", "accredited", "certificate", "ban "], text: "SD Alfa Centauri is accredited A by BAN-S/M." },
      { keys: ["motto", "vision", "slogan", "tagline", "finest"], text: `Our motto: "${site.tagline}".` },
      { keys: ["character", "pillar", "pillars", "values", "manners"], text: `We nurture 7 student characters: ${pilar.join(", ")}.` },
      { keys: ["curriculum", "subjects"], text: faqItems[1].a },
      { keys: ["teaching", "method", "learning style", "how do children learn", "student centered"], text: faqItems[2].a },
      { keys: ["tahfidz", "quran", "qur'an", "memorize", "memorization", "munaqosyah", "dhuha", "prayer", "pray"], text: faqItems[6].a },
      { keys: ["gakko", "tosho", "surala", "math", "maths", "mathematics", "numeracy"], text: "Math is taught with Gakko Tosho textbooks from Japan and reinforced with Surala e-learning practice." },
      { keys: ["teacher", "teachers", "staff", "principal", "homeroom"], text: "Our leadership, teachers (class, subject, and LSSC), and staff are introduced in the Teachers and staff section of this page." },
      { keys: ["tutoring", "ssc", "sony", "grade 5", "extra lessons", "extra class"], text: "Grade 5 tutoring is available with Sony Sugema College (SSC)." },
      { keys: ["portal", "report card", "progress", "grades"], text: "The Parent Portal lets parents follow their child's academic and character progress." },
      { chip: "Facilities", keys: ["facility", "facilities", "cctv", "projector", "internet", "wifi", "prayer room", "mushola", "multimedia", "classroom", "interactive tv"], text: "Every classroom has an interactive TV or a projector, air conditioning, CCTV, and 24-hour internet. We also have a library, a multimedia room, a prayer room, and the Parent Portal." },
      { chip: "Location", keys: ["location", "address", "where", "maps", "map", "directions", "find you"], text: `${site.name} is at ${site.address}.`, links: [{ label: "Open in Google Maps", href: lokasi.mapLink }] },
      { keys: ["phone", "call", "contact", "number", "email", "whatsapp"], text: `School phone ${site.phone}, WhatsApp ${site.whatsappDisplay}, email ${site.email}.`, links: [{ label: "Chat on WhatsApp", href: waLink("Hello SD Alfa Centauri, I would like to ask a question.") }, { label: "Call", href: site.phoneHref }] },
      { keys: ["instagram", "social media", "socials"], text: `Follow us on Instagram ${site.instagramHandle}.`, links: [{ label: "Open Instagram", href: site.instagram }] },
      { keys: ["junior high", "high school", "kindergarten", "smp", "sma", "tk ", "foundation", "yayasan", "english now", "lcdu", "other schools"], text: "Alfa Centauri also runs a kindergarten, junior high, and senior high school. The full list is at the bottom of this page.", links: net.slice(1, 4).map((j) => ({ label: j.label, href: j.href })) },
      { chip: "Brochure", keys: ["brochure", "brosur", "download", "school profile", "pdf"], text: "The 2027-2028 admissions brochure (in Indonesian) covers fees, schedule, and requirements.", links: [{ label: "Download brochure (PDF)", href: site.brosur.en }] },
    ],
  },
};
