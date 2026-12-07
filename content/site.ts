// All facts here come from the source notes in chat.md.
// Do not add dates, figures or claims that are not in the notes.

export type Bi = { en: string; ta: string };

/** A photo in public/photos. Captions describe only what the picture shows. */
export type Photo = { src: string; w: number; h: number; alt: Bi };

export const profile = {
  name: { en: "Dr. T. T. Praveen", ta: "டாக்டர் T. T. பிரவீன்" },
  role: {
    en: "MLA, Vilavancode",
    ta: "சட்டமன்ற உறுப்பினர், விளவங்கோடு",
  },
  seat: {
    en: "Assembly Constituency 233, Kanniyakumari district",
    ta: "சட்டமன்றத் தொகுதி 233, கன்னியாகுமரி மாவட்டம்",
  },
  party: { en: "Indian National Congress", ta: "இந்திய தேசிய காங்கிரஸ்" },
};

/**
 * Office contact. Not supplied yet: replace `null` with the real value.
 * While a value is null the site shows "To be updated" instead of inventing one.
 */
export const office: {
  address: Bi | null;
  phone: string | null;
  email: string | null;
  hours: Bi | null;
} = {
  address: null,
  phone: null,
  email: null,
  hours: null,
};

export type Topic = "welfare" | "education" | "land" | "workers" | "livelihood" | "party";

export const topics: Record<Topic, Bi> = {
  welfare: { en: "Relief & welfare", ta: "நிவாரணம் & நலத்திட்டம்" },
  education: { en: "Schools", ta: "பள்ளிகள்" },
  land: { en: "Land & wildlife", ta: "நிலம் & வனவிலங்கு" },
  workers: { en: "Workers", ta: "தொழிலாளர்கள்" },
  livelihood: { en: "Livelihoods", ta: "வாழ்வாதாரம்" },
  party: { en: "Party", ta: "கட்சி" },
};

export type FieldEntry = {
  id: string;
  topic: Topic;
  place: Bi;
  title: Bi;
  body: Bi;
  photo?: Photo;
};

/** Constituency work since the 2026 election, from his own posts. Undated in the source. */
export const featured = {
  photo: {
    src: "/photos/night-meet.jpg",
    w: 1012,
    h: 824,
    alt: { en: "With Rajesh's family and residents at Vattapparai", ta: "வட்டப்பாறையில் திரு. ராஜேஷ் அவர்களின் குடும்பத்தினர், மக்களுடன்" },
  } as Photo,
  place: { en: "Vattapparai", ta: "வட்டப்பாறை" },
  figure: "₹9.50",
  figureUnit: { en: "lakh compensation handed over", ta: "லட்சம் இழப்பீடு வழங்கப்பட்டது" },
  title: {
    en: "A family that lost Rajesh to an elephant attack",
    ta: "யானை தாக்குதலில் உயிரிழந்த திரு. ராஜேஷ் அவர்களின் குடும்பம்",
  },
  body: {
    en: "He visited the family in person with Tourism Minister Adv. S. Rajeshkumar and District Forest Officer Anbu, and handed over ₹9.50 lakh in compensation from the Tamil Nadu government.",
    ta: "சுற்றுலாத்துறை அமைச்சர் Adv. S. ராஜேஷ்குமார் MLA, மாவட்ட வன அலுவலர் திரு. அன்பு ஆகியோருடன் குடும்பத்தினரை நேரில் சந்தித்து ஆறுதல் தெரிவித்து, தமிழக அரசின் சார்பில் ரூ.9.50 லட்சம் இழப்பீட்டு நிதியை வழங்கினார்.",
  },
};

export const fieldwork: FieldEntry[] = [
  {
    id: "nooram-vayal",
    photo: {
      src: "/photos/sitting.jpg",
      w: 1046,
      h: 816,
      alt: { en: "Field inspection at Oru Nooram Vayal with the District Collector and officials", ta: "மாவட்ட ஆட்சியர், அதிகாரிகளுடன் ஒரு நூறாம் வயலில் கள ஆய்வு" },
    },
    topic: "land",
    place: { en: "Oru Nooram Vayal", ta: "ஒரு நூறாம் வயல்" },
    title: {
      en: "Field inspection on patta and wildlife intrusion",
      ta: "பட்டா சிக்கல் & வனவிலங்கு ஊடுருவல்: கள ஆய்வு",
    },
    body: {
      en: "Walked the area with the District Collector, revenue and forest officials so residents could put long-pending patta problems and wildlife threats directly to them.",
      ta: "மாவட்ட ஆட்சியர், வருவாய்த்துறை, வனத்துறை அதிகாரிகளுடன் நேரில் சென்று, நீண்ட நாள் பட்டா சிக்கல்களையும் வனவிலங்கு அச்சுறுத்தலையும் மக்கள் நேரடியாக எடுத்துரைக்க வழிசெய்தார்.",
    },
  },
  {
    id: "kaliyakkavilai-school",
    photo: {
      src: "/photos/children.jpg",
      w: 962,
      h: 560,
      alt: { en: "With children at the Government Muslim Primary School, Kaliyakkavilai", ta: "களியக்காவிளை அரசு முஸ்லிம் தொடக்கப் பள்ளிக் குழந்தைகளுடன்" },
    },
    topic: "education",
    place: { en: "Kaliyakkavilai", ta: "களியக்காவிளை" },
    title: {
      en: "Government Muslim Primary School visit",
      ta: "அரசு முஸ்லிம் தொடக்கப் பள்ளி வருகை",
    },
    body: {
      en: "Met the children and received the school's petition on buildings and learning facilities, to be taken up on priority.",
      ta: "குழந்தைகளைச் சந்தித்து, பள்ளியின் உட்கட்டமைப்பு மற்றும் கற்றல் வசதிகள் குறித்த கோரிக்கை மனுவைப் பெற்றார். தேவைகள் முன்னுரிமை அடிப்படையில் நிறைவேற்றப்படும்.",
    },
  },
  {
    id: "idaikodu-sanitation",
    photo: {
      src: "/photos/sanitation.jpg",
      w: 966,
      h: 1362,
      alt: { en: "With Idaikodu town panchayat sanitation workers", ta: "இடைக்கோடு பேரூராட்சி தூய்மைப் பணியாளர்களுடன்" },
    },
    topic: "workers",
    place: { en: "Idaikodu", ta: "இடைக்கோடு" },
    title: {
      en: "Listening to sanitation workers",
      ta: "தூய்மை பணியாளர்களுடன் சந்திப்பு",
    },
    body: {
      en: "Met conservancy workers of Idaikodu town panchayat to hear their needs, and committed to keep working for their welfare.",
      ta: "இடைக்கோடு பேரூராட்சி தூய்மை பணியாளர்களின் நிறைகுறைகளைக் கேட்டறிந்து, அவர்களின் நலனுக்காக தொடர்ந்து செயல்படுவதாக உறுதியளித்தார்.",
    },
  },
  {
    id: "killiyoor-kilns",
    photo: {
      src: "/photos/review.jpg",
      w: 1046,
      h: 617,
      alt: { en: "Meeting with brick kiln operators at the Killiyoor taluk office", ta: "கிள்ளியூர் வட்டாட்சியர் அலுவலகத்தில் செங்கல் சூளை நடத்துபவர்களுடன் கூட்டம்" },
    },
    topic: "livelihood",
    place: { en: "Killiyoor", ta: "கிள்ளியூர்" },
    title: {
      en: "Brick kiln operators' consultation",
      ta: "செங்கல் சூளை நடத்துபவர்களுடன் ஆலோசனை",
    },
    body: {
      en: "At the Killiyoor taluk office, with the Tourism Minister, District Collector M. Pratap IAS and the Tahsildar, to take up the demands of kiln operators.",
      ta: "கிள்ளியூர் வட்டாட்சியர் அலுவலகத்தில் சுற்றுலாத்துறை அமைச்சர், மாவட்ட ஆட்சியர் திரு. பிரதாப் இ.ஆ.ப., வட்டாட்சியர் ஆகியோருடன் சூளை நடத்துபவர்களின் கோரிக்கைகள் ஆலோசிக்கப்பட்டன.",
    },
  },
  {
    id: "minority-welfare",
    photo: {
      src: "/photos/press.jpg",
      w: 1142,
      h: 1094,
      alt: { en: "At the Kanniyakumari Collectorate after the minority welfare review", ta: "சிறுபான்மையினர் நல ஆய்வுக்குப் பின் கன்னியாகுமரி மாவட்ட ஆட்சியர் அலுவலகத்தில்" },
    },
    topic: "welfare",
    place: { en: "Collectorate, Kanniyakumari", ta: "மாவட்ட ஆட்சியர் அலுவலகம்" },
    title: {
      en: "Minority welfare review and scheme distribution",
      ta: "சிறுபான்மையினர் நலத்திட்ட ஆய்வுக் கூட்டம்",
    },
    body: {
      en: "Joined Minority Welfare Minister A.M. Shajahan and Tourism Minister S. Rajeshkumar to review schemes and hand government assistance to beneficiaries.",
      ta: "சிறுபான்மையினர் நலத்துறை அமைச்சர் திரு. A.M. ஷாஜஹான், சுற்றுலாத்துறை அமைச்சர் திரு. S. ராஜேஷ்குமார் ஆகியோருடன் ஆய்வு மற்றும் பயனாளிகளுக்கு நலத்திட்ட உதவிகள் வழங்கும் நிகழ்ச்சியில் பங்கேற்றார்.",
    },
  },
  {
    id: "clp-secretary",
    topic: "party",
    place: { en: "Chennai", ta: "சென்னை" },
    title: {
      en: "Named Secretary, Congress Legislature Party",
      ta: "காங்கிரஸ் சட்டமன்றக் கட்சி செயலாளர் பொறுப்பு",
    },
    body: {
      en: "Appointed Secretary of the Tamil Nadu Congress Legislature Party by TNCC president B. Manickam Tagore MP.",
      ta: "தமிழ்நாடு காங்கிரஸ் கமிட்டி தலைவர் திரு. B. மாணிக்கம் தாகூர் MP அவர்களால் சட்டமன்றக் கட்சியின் செயலாளராக நியமிக்கப்பட்டார்.",
    },
  },
];

export const promise = {
  ta: "நீண்ட கால பிரச்னைகளை முடிவுக்கு கொண்டு வருவேன்.",
  en: "I will bring the long-pending problems to an end.",
};

export const promiseFull: Bi = {
  ta: "விளவங்கோடு தொகுதியில் இருக்கும் நீண்ட கால பிரச்னைகளை முடிவுக்கு கொண்டு வருவேன். மக்களின் குறைகளை தீர்த்து அவர்களுடன் நிற்பேன்.",
  en: "I will bring the long-pending problems of Vilavancode to an end. I will resolve people's grievances and stand with them.",
};

export const priorities: { development: Bi[]; welfare: Bi[] } = {
  development: [
    { en: "Roads, civic amenities and public connectivity", ta: "சாலைகள், குடிமை வசதிகள், போக்குவரத்து இணைப்பு" },
    { en: "Local jobs and lasting livelihoods", ta: "உள்ளூர் வேலைவாய்ப்பு, நிலையான வாழ்வாதாரம்" },
    { en: "Skills, sport and leadership for young people", ta: "இளைஞர்களுக்கு திறன், விளையாட்டு, தலைமைப் பயிற்சி" },
    { en: "Stronger schools and learning resources", ta: "பள்ளிகளையும் கற்றல் வளங்களையும் வலுப்படுத்துதல்" },
    { en: "Accessible, accountable representation for every community", ta: "அனைத்து சமூகங்களுக்கும் அணுகக்கூடிய, பொறுப்பான பிரதிநிதித்துவம்" },
  ],
  welfare: [
    { en: "Support for economically struggling families", ta: "பொருளாதாரத்தில் பின்தங்கிய குடும்பங்களுக்கு உதவி" },
    { en: "Affordable medical care and emergency aid", ta: "மலிவான மருத்துவம், அவசர மருத்துவ உதவி" },
    { en: "Safe, dignified housing", ta: "பாதுகாப்பான, கண்ணியமான வீட்டுவசதி" },
  ],
};

export type Milestone = { when: Bi; title: Bi; body?: Bi; chapter: "early" | "diocese" | "politics" };

export const journey: Milestone[] = [
  {
    when: { en: "1978", ta: "1978" },
    chapter: "early",
    title: { en: "Born in Vilavancode", ta: "விளவங்கோட்டில் பிறப்பு" },
    body: { en: "Son of Thomson, from Vilavancode in Kanniyakumari district.", ta: "கன்னியாகுமரி மாவட்டம் விளவங்கோட்டைச் சேர்ந்த தாம்சன் அவர்களின் மகன்." },
  },
  {
    when: { en: "2008", ta: "2008" },
    chapter: "early",
    title: { en: "M.Tech, computer technology", ta: "எம்.டெக், கணினி தொழில்நுட்பம்" },
    body: { en: "Postgraduate technical degree; went on to run his own business.", ta: "முதுநிலை தொழில்நுட்பப் பட்டம்; பின்னர் சொந்தத் தொழில்." },
  },
  {
    when: { en: "2020", ta: "2020" },
    chapter: "diocese",
    title: { en: "Secretary, CSI South Kerala Diocese", ta: "செயலாளர், CSI தென் கேரள பேராயம்" },
    body: {
      en: "Administrative Secretary of one of the larger dioceses of the Church of South India, whose community spans the Kanniyakumari and southern Kerala border.",
      ta: "தென்னிந்திய திருச்சபையின் பெரிய பேராயங்களில் ஒன்றின் நிர்வாகச் செயலாளர். கன்னியாகுமரி, தென் கேரள எல்லை முழுவதும் பரவிய சமூகம்.",
    },
  },
  {
    when: { en: "Jul 2021", ta: "ஜூலை 2021" },
    chapter: "diocese",
    title: { en: "Online Kids Chapel launched", ta: "ஆன்லைன் குழந்தைகள் ஆலயம் தொடக்கம்" },
    body: { en: "Worship and learning for children who could not attend Sunday School during the pandemic.", ta: "பெருந்தொற்றின் போது ஞாயிறு பள்ளிக்கு வர இயலாத குழந்தைகளுக்காக." },
  },
  {
    when: { en: "Jan 2024", ta: "ஜன. 2024" },
    chapter: "diocese",
    title: { en: "General convener, Thiruvananthapuram Convention", ta: "பொது ஒருங்கிணைப்பாளர், திருவனந்தபுரம் மாநாடு" },
  },
  {
    when: { en: "3 Apr 2026", ta: "3 ஏப். 2026" },
    chapter: "politics",
    title: { en: "Congress candidate for Vilavancode", ta: "விளவங்கோடு காங்கிரஸ் வேட்பாளர்" },
    body: { en: "Named by the Indian National Congress for constituency 233, as part of the DMK-led alliance.", ta: "திமுக தலைமையிலான கூட்டணியில், தொகுதி 233-க்கு இந்திய தேசிய காங்கிரஸ் அறிவிப்பு." },
  },
  {
    when: { en: "6 Apr 2026", ta: "6 ஏப். 2026" },
    chapter: "politics",
    title: { en: "Nomination filed", ta: "வேட்பு மனு தாக்கல்" },
    body: { en: "Campaign run as “Together for a Better Vilavancode”.", ta: "“சிறந்த விளவங்கோட்டுக்காக ஒன்றாக” என்ற முழக்கத்துடன் பிரச்சாரம்." },
  },
  {
    when: { en: "2026", ta: "2026" },
    chapter: "politics",
    title: { en: "Elected MLA, Vilavancode", ta: "விளவங்கோடு சட்டமன்ற உறுப்பினராக தேர்வு" },
    body: { en: "Later named Secretary of the Tamil Nadu Congress Legislature Party.", ta: "பின்னர் தமிழ்நாடு காங்கிரஸ் சட்டமன்றக் கட்சி செயலாளராக நியமனம்." },
  },
];

export const thanal = {
  planned: 18,
  started: 13,
};

export const community: { title: Bi; body: Bi }[] = [
  {
    title: { en: "Mangalyam weddings", ta: "மங்கல்யம் திருமணங்கள்" },
    body: {
      en: "On 15 August 2026 the diocese's Women's Fellowship held the 11th Mangalyam programme; eight more couples were married.",
      ta: "15 ஆகஸ்ட் 2026 அன்று பேராய மகளிர் ஐக்கியம் நடத்திய 11-வது மங்கல்யம் நிகழ்வில் மேலும் எட்டு தம்பதிகளுக்கு திருமணம் நடைபெற்றது.",
    },
  },
  {
    title: { en: "Schools", ta: "பள்ளிகள்" },
    body: {
      en: "Keynote at CSI school foundation-stone ceremonies and student-talent meets, with the diocese's education board.",
      ta: "பேராய கல்வி வாரியத்துடன் CSI பள்ளி அடிக்கல் நாட்டு விழாக்கள், மாணவர் திறன் நிகழ்வுகளில் சிறப்புரை.",
    },
  },
];

export const press: { outlet: string; title: Bi; url: string; lang: "en" | "ta" | "ml" }[] = [
  {
    outlet: "ETV Bharat",
    title: { en: "A Malayalee to contest Vilavancode on a Congress ticket", ta: "காங்கிரஸ் சார்பில் விளவங்கோட்டில் போட்டி" },
    url: "https://www.etvbharat.com/en/bharat/tt-praveen-malayalee-to-contest-from-vilavancode-constituency-kanyakumari-on-congress-ticket-tamil-nadu-assembly-election-2026-enn26040400896",
    lang: "en",
  },
  {
    outlet: "Kerala Kaumudi",
    title: { en: "Congress fields church leader T. T. Praveen in Vilavancode", ta: "விளவங்கோட்டில் திருச்சபை தலைவரை நிறுத்திய காங்கிரஸ்" },
    url: "https://www.keralakaumudi.com/en/news/news.php?id=1726199&u=strategic-gamble-congress-fields-church-leader-tt-praveen-in-vilavancode-to-eye-kerala-gains",
    lang: "en",
  },
  {
    outlet: "ABP Nadu",
    title: { en: "A Tamil speech, from notes prepared in Malayalam", ta: "மலையாளக் குறிப்புகளுடன் தமிழில் உரை" },
    url: "https://tamil.abplive.com/news/tamil-nadu/vilavancode-constituency-mla-praveen-speech-in-tamil-based-on-notes-prepared-in-malayalam-270740",
    lang: "ta",
  },
  {
    outlet: "Vikatan",
    title: { en: "MLA seeks release of a man held under the Goonda Act", ta: "குண்டர் சட்டத்தில் கைதானவரை விடுவிக்க கோரிக்கை" },
    url: "https://www.vikatan.com/government-and-politics/congress-mla-seeks-release-of-man-arrested-under-goonda-act",
    lang: "ta",
  },
  {
    outlet: "Manorama",
    title: { en: "Thanal project: foundation laid for the 13th house", ta: "Thanal திட்டம்: 13-வது வீட்டுக்கு அடிக்கல்" },
    url: "https://www.manoramaonline.com/district-news/thiruvananthapuram/2026/09/21/thanal-project-13th-house-foundation-stone-laid.html",
    lang: "ml",
  },
  {
    outlet: "PIB",
    title: { en: "Press release", ta: "பத்திரிகை வெளியீடு" },
    url: "https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2209625&reg=6&lang=1",
    lang: "en",
  },
];

export const requestCategories: { value: string; label: Bi }[] = [
  { value: "patta", label: { en: "Patta / land records", ta: "பட்டா / நில ஆவணங்கள்" } },
  { value: "roads", label: { en: "Roads, water, streetlights", ta: "சாலை, குடிநீர், தெருவிளக்கு" } },
  { value: "wildlife", label: { en: "Wildlife / crop damage", ta: "வனவிலங்கு / பயிர் சேதம்" } },
  { value: "schemes", label: { en: "Government schemes & pensions", ta: "அரசு நலத்திட்டம் & ஓய்வூதியம்" } },
  { value: "health", label: { en: "Medical help", ta: "மருத்துவ உதவி" } },
  { value: "school", label: { en: "School / education", ta: "பள்ளி / கல்வி" } },
  { value: "other", label: { en: "Something else", ta: "மற்றவை" } },
];

/** Photographs supplied by the office, captioned from its own posts. */
export const photos = {
  hero: {
    src: "/photos/hero.jpg",
    w: 1020,
    h: 1116,
    alt: { en: "Dr. T. T. Praveen greeting elderly women residents", ta: "முதிய பெண்மணிகளை நலம் விசாரிக்கும் டாக்டர் T. T. பிரவீன்" },
  },
  diocese: {
    src: "/photos/skd-stage.jpg",
    w: 1184,
    h: 621,
    alt: { en: "Speaking as Administrative Secretary of the CSI South Kerala Diocese", ta: "CSI தென் கேரள பேராய நிர்வாகச் செயலாளராக உரையாற்றுகிறார்" },
  },
  nomination: {
    src: "/photos/nomination.jpg",
    w: 1271,
    h: 547,
    alt: { en: "Filing nomination papers for Vilavancode, 2026", ta: "விளவங்கோடு தொகுதிக்கு வேட்பு மனு தாக்கல், 2026" },
  },
  press: {
    src: "/photos/speaking.jpg",
    w: 1400,
    h: 800,
    alt: { en: "Addressing a meeting", ta: "கூட்டத்தில் உரையாற்றுகிறார்" },
  },
} satisfies Record<string, Photo>;

/** Captions follow the office's own WhatsApp posts for each photo. */
export const gallery: Photo[] = [
  { src: "/photos/leaders-2.jpg", w: 1070, h: 1162, alt: { en: "With Rahul Gandhi, Leader of the Opposition, after the Vilavancode win", ta: "எதிர்க்கட்சித் தலைவர் திரு. ராகுல் காந்தி அவர்களுடன், விளவங்கோடு வெற்றிக்குப் பின்" } },
  { src: "/photos/leaders-1.jpg", w: 1218, h: 1260, alt: { en: "Receiving the good wishes of AICC president Mallikarjun Kharge", ta: "அகில இந்திய காங்கிரஸ் தலைவர் திரு. மல்லிகார்ஜுன் கார்கே அவர்களிடம் வாழ்த்து" } },
  { src: "/photos/workers.jpg", w: 986, h: 562, alt: { en: "Kanniyakumari West district Congress committee meeting", ta: "கன்னியாகுமரி மேற்கு மாவட்ட காங்கிரஸ் கமிட்டி கூட்டம்" } },
  { src: "/photos/stage.jpg", w: 976, h: 852, alt: { en: "Felicitating George Robinson, new Kanniyakumari West district Congress president", ta: "கன்னியாகுமரி மேற்கு மாவட்ட காங்கிரஸ் தலைவர் திரு. ஜார்ஜ் ராபின்சன் அவர்களுக்குப் பாராட்டு விழா" } },
  { src: "/photos/greeting.jpg", w: 906, h: 998, alt: { en: "With Kanniyakumari MP Vijay Vasanth", ta: "கன்னியாகுமரி நாடாளுமன்ற உறுப்பினர் திரு. விஜய் வசந்த் அவர்களுடன்" } },
  { src: "/photos/shawl.jpg", w: 924, h: 842, alt: { en: "Receiving the blessings of Balaprajapathi Adigalar", ta: "பூஜிதகுரு பாலபிரஜாபதி அடிகளார் அவர்களிடம் ஆசி" } },
  { src: "/photos/blessing.jpg", w: 756, h: 1102, alt: { en: "Blessed by CSI Kanyakumari Bishop Rt. Rev. Dr. S. Christopher Vijayan", ta: "CSI குமரி பேராயர் Rt. Rev. Dr. S. கிறிஸ்டோபர் விஜயன் அவர்களிடம் ஆசி" } },
  { src: "/photos/unnamalaikadai.jpg", w: 1274, h: 604, alt: { en: "Unnamalaikadai town panchayat chairperson and party functionaries call on him", ta: "உண்ணாமலைக்கடை பேரூராட்சித் தலைவி, கட்சி நிர்வாகிகளுடன் கலந்துரையாடல்" } },
  { src: "/photos/minority-wing.jpg", w: 1360, h: 631, alt: { en: "With Congress minority wing leader Selvakumar", ta: "காங்கிரஸ் சிறுபான்மைப் பிரிவுத் தலைவர் திரு. செல்வகுமார் அவர்களுடன்" } },
  { src: "/photos/bus.jpg", w: 1040, h: 716, alt: { en: "At a public event", ta: "பொது நிகழ்ச்சியில்" } },
];
