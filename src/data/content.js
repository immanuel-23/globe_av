import logo from '../assets/logo-globe-av.svg'
import imgConference from '../assets/placeholder-conference-rooms.svg'
import imgBoard from '../assets/placeholder-board-rooms.svg'
import imgHuddle from '../assets/placeholder-huddle-rooms.svg'
import imgSmartClass from '../assets/placeholder-smart-classes.svg'
import imgTraining from '../assets/placeholder-training-rooms.svg'
import imgSignage from '../assets/placeholder-digital-signage.svg'
import imgHomeAuto from '../assets/placeholder-home-automation.svg'
import imgBoardroomDetail from '../assets/placeholder-boardroom-solution.svg'
import imgMeetingDetail from '../assets/placeholder-meeting-room.svg'
import imgLearningDetail from '../assets/placeholder-learning-spaces.svg'
import imgCommonDetail from '../assets/placeholder-common-spaces.svg'
import imgHomeDetail from '../assets/placeholder-home-automation-detail.svg'

export const site = {
  name: 'Globe AV Enterprise',
  title: 'Audio-Visual System Integration',
  tagline: 'Innovative Technology. Seamless Integration. Trusted Solutions.',
  heroIntro:
    'Professional Audio-Visual Solutions for Modern Workspaces, Learning Environments, Hospitality, Healthcare and Institutions.',
  allIndiaBadge: 'All India Support',
  motto: 'Innovative. Integrated. Connected.',
  closingHeadline: "Let's Create Better Connected Spaces",
}

export const contact = {
  address: {
    line1: 'Plot No. 233, Nilkanth Nagar,',
    line2: 'Opp. Ganesh Nagar, Old MHADA,',
    line3: 'Kandivali West, Mumbai – 400 067, India',
  },
  phones: [
    { display: '9619595476', tel: '+919619595476', primary: true },
    { display: '9326258796', tel: '+919326258796' },
  ],
  email: 'Info@globeav.co.in',
  whatsapp: '+919619595476',
}

/** Opens WhatsApp with a pre-filled message — client-side only, no backend. */
export function buildWhatsAppEnquiryUrl({ name, phone, requirement }) {
  const digits = contact.whatsapp.replace(/\D/g, '')
  const text = [
    'Hello Globe AV Enterprise,',
    '',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Requirement: ${requirement.trim()}`,
  ].join('\n')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'rooms', label: 'Room Details' },
  { id: 'industries', label: 'Industries' },
  { id: 'why-us', label: 'Why Globe AV' },
  { id: 'clients', label: 'Clients' },
  { id: 'support', label: 'All-India Support' },
  { id: 'contact', label: 'Contact' },
]

export const branding = {
  logo,
  logoAlt: 'Globe AV Enterprise logo',
}

export const about = {
  heading: 'About Globe AV Enterprise',
  paragraphs: [
    'Globe AV Enterprise provides innovative, fully integrated and controlled Audio-Visual Solutions designed around the dynamic needs of businesses and organizations.',
    'We understand our clients’ requirements and recommend the right technology, products and accessories based on application, specifications and budget.',
    'Our consulting-led approach delivers reliable, user-friendly and cost-effective AV solutions that enhance communication, collaboration and productivity.',
    'With a strong focus on integrated design and build, we deliver complete solutions backed by installation, service, repair, hiring and AMC support.',
  ],
  principles: [
    {
      num: '01',
      title: 'Requirement Focused',
      text: 'Understand what the client wants to achieve before recommending technology.',
    },
    {
      num: '02',
      title: 'Technology Appropriate',
      text: 'Select the right technology, products and accessories based on application, specification and budget.',
    },
    {
      num: '03',
      title: 'Integrated & Reliable',
      text: 'Deliver integrated AV solutions designed around usability, reliability and long-term support.',
    },
  ],
}

export const process = {
  heading: 'From Requirement to Reality',
  subline:
    'A consulting-led approach to delivering practical, reliable and integrated AV solutions.',
  steps: [
    {
      num: '01',
      title: 'Understand',
      text: 'Understand the client’s objectives and requirements.',
    },
    {
      num: '02',
      title: 'Consult',
      text: 'Discuss the application, environment and expected outcome.',
    },
    {
      num: '03',
      title: 'Design',
      text: 'Develop the optimum AV solution and technology mix.',
    },
    {
      num: '04',
      title: 'Select',
      text: 'Source appropriate products, equipment and accessories.',
    },
    {
      num: '05',
      title: 'Integrate',
      text: 'Bring technologies together into a coordinated system.',
    },
    {
      num: '06',
      title: 'Install',
      text: 'Deploy and configure the solution.',
    },
    {
      num: '07',
      title: 'Support',
      text: 'Provide service, repair and AMC support.',
    },
  ],
}

export const services = {
  heading: 'Our Services',
  items: [
    {
      num: '01',
      title: 'Sales',
      text: 'Quality AV products and solutions selected according to application and project requirements.',
    },
    {
      num: '02',
      title: 'Service',
      text: 'Professional support to help maintain system performance and reliability.',
    },
    {
      num: '03',
      title: 'Repair',
      text: 'Repair assistance for AV equipment and systems.',
    },
    {
      num: '04',
      title: 'Hiring',
      text: 'AV equipment hiring solutions for temporary requirements and events.',
    },
    {
      num: '05',
      title: 'Installation',
      text: 'Professional installation and deployment of integrated AV systems.',
    },
    {
      num: '06',
      title: 'AMC',
      text: 'Annual Maintenance Contracts for ongoing system support and continuity.',
    },
  ],
}

export const solutions = {
  heading: 'Audio-Visual Solutions',
  intro:
    'Integrated AV environments designed around the way people communicate, collaborate, learn and interact.',
  items: [
    { id: 'conference', title: 'Conference Rooms', image: imgConference, alt: 'Conference room AV environment' },
    { id: 'board', title: 'Board Rooms', image: imgBoard, alt: 'Board room presentation and collaboration' },
    { id: 'huddle', title: 'Huddle Rooms', image: imgHuddle, alt: 'Huddle room collaboration space' },
    { id: 'smart-class', title: 'Smart Classes', image: imgSmartClass, alt: 'Smart classroom technology' },
    { id: 'training', title: 'Training Rooms', image: imgTraining, alt: 'Training room presentation setup' },
    {
      id: 'signage',
      title: 'Digital Signage & Wayfinding',
      image: imgSignage,
      alt: 'Digital signage and wayfinding displays',
    },
    { id: 'home', title: 'Home Automation', image: imgHomeAuto, alt: 'Home automation and connected living' },
  ],
}

export const roomDetails = {
  heading: 'Room & Space Solutions',
  tabs: [
    {
      id: 'boardroom',
      label: 'Boardroom & Conference',
      title: 'Boardroom & Conference Room Solutions',
      description:
        'Professional AV environments designed for meetings, presentations, collaboration, communication and executive discussions.',
      image: imgBoardroomDetail,
      imageAlt: 'Boardroom and conference room AV setup',
      features: [
        { title: 'Presentation', text: 'Professional presentation and display environments.' },
        { title: 'Audio', text: 'Clear and effective audio communication.' },
        { title: 'Video', text: 'Professional visual communication and display.' },
        { title: 'Collaboration', text: 'Technology-enabled collaboration spaces.' },
        { title: 'Control', text: 'Simplified control of integrated AV systems.' },
      ],
    },
    {
      id: 'meeting',
      label: 'Meeting Room',
      title: 'Meeting Room Solutions',
      description:
        'Modern meeting rooms require technology that is intuitive, reliable and easy to use. Globe AV Enterprise provides integrated AV solutions designed to support productive meetings and communication.',
      tagline: 'Simple to use. Easy to understand. Designed around the user.',
      image: imgMeetingDetail,
      imageAlt: 'Meeting room display, camera and audio',
      features: [
        { title: 'Display', text: '' },
        { title: 'Camera', text: '' },
        { title: 'Microphone', text: '' },
        { title: 'Speakers', text: '' },
        { title: 'Presentation Control', text: '' },
      ],
    },
    {
      id: 'learning',
      label: 'Learning Spaces',
      title: 'Smart Learning & Training Environments',
      description:
        'Technology-enabled classrooms and training environments help create engaging and effective learning experiences.',
      footnote:
        'Integrated audio, visual and presentation technology designed around teaching, training and knowledge sharing.',
      image: imgLearningDetail,
      imageAlt: 'Smart class and training environment',
      features: [
        { title: 'Smart Classes', text: 'Engaging, technology-enabled classrooms.' },
        { title: 'Training Rooms', text: 'Effective training and presentation spaces.' },
        { title: 'Educational Institutions', text: 'AV solutions for schools, colleges and institutes.' },
      ],
    },
    {
      id: 'common',
      label: 'Common Spaces',
      title: 'Connected Common Spaces',
      description:
        'AV technology can help common spaces communicate information, display content and create engaging environments.',
      image: imgCommonDetail,
      imageAlt: 'Digital displays in common areas',
      features: [
        { title: 'Digital displays', text: '' },
        { title: 'Information communication', text: '' },
        { title: 'Audio systems', text: '' },
        { title: 'Visual communication', text: '' },
        { title: 'Entertainment environments', text: '' },
      ],
    },
    {
      id: 'home-auto',
      label: 'Home Automation',
      title: 'Home Automation',
      description:
        'Globe AV Enterprise provides Home Automation solutions designed around convenience, control and integrated technology.',
      subtitle: 'Connected technology for smarter, more convenient living.',
      image: imgHomeDetail,
      imageAlt: 'Home automation control and AV integration',
      features: [
        { title: 'Centralized control', text: '' },
        { title: 'Smart environment', text: '' },
        { title: 'Audio-visual integration', text: '' },
        { title: 'Convenience', text: '' },
        { title: 'User-friendly operation', text: '' },
      ],
    },
  ],
}

export const beyondWorkplace = {
  heading: 'Solutions Beyond the Workplace',
  intro:
    'Every environment has different requirements. Our solutions begin with understanding the application.',
  items: [
    {
      num: '01',
      title: 'Hospitality',
      text: 'AV solutions for hotels, resorts and guest environments.',
    },
    {
      num: '02',
      title: 'Healthcare',
      text: 'AV solutions for healthcare and clinical environments.',
    },
    {
      num: '03',
      title: 'Institutional',
      text: 'Technology solutions for educational, government and institutional environments.',
    },
  ],
}

export const industries = {
  heading: 'Industries We Serve',
  tagline: 'One AV partner. Multiple environments. Tailored solutions.',
  items: [
    { title: 'Corporate', text: 'Professional AV and collaboration environments.' },
    { title: 'Education', text: 'Smart classes and training environments.' },
    { title: 'Healthcare', text: 'AV solutions for healthcare environments.' },
    { title: 'Hotels & Resorts', text: 'Professional AV experiences for hospitality.' },
    { title: 'Government', text: 'AV solutions for government environments.' },
    { title: 'Semi-Government', text: 'Integrated AV solutions for institutional requirements.' },
    { title: 'Institutional', text: 'Technology-enabled institutional spaces.' },
    { title: 'Residential', text: 'Home automation and connected environments.' },
  ],
}

export const whyGlobe = {
  heading: 'Why Globe AV Enterprise',
  items: [
    {
      num: '01',
      title: 'Client First',
      text: 'Solutions begin with understanding the client’s requirements.',
    },
    {
      num: '02',
      title: 'Consulting Led',
      text: 'We start with the objective and recommend the appropriate technology mix.',
    },
    {
      num: '03',
      title: 'Technology Flexibility',
      text: 'We focus on the right technology, products and accessories for the application.',
    },
    {
      num: '04',
      title: 'Cost Conscious',
      text: 'Solutions are developed around project budgets and specifications.',
    },
    {
      num: '05',
      title: 'Integrated',
      text: 'Multiple technologies are brought together into a coordinated AV environment.',
    },
    {
      num: '06',
      title: 'Lifecycle Support',
      text: 'Service, repair and AMC support beyond installation.',
    },
  ],
}

export const clients = {
  heading: 'Selected Clientele',
  groups: [
    {
      id: 'corporate',
      title: 'Corporate Sector',
      names: [
        'Tata AIG General Insurance',
        'Aptech Ltd.',
        'Hawkins Cookers Ltd.',
        'Kellogg India Pvt. Ltd.',
        'Dharma Productions Pvt. Ltd.',
        'Systematix Shares & Stocks Ltd.',
        'MAN Foods Pvt. Ltd.',
        'Mukand Ltd.',
        'Temasek Holdings Advisors India Pvt. Ltd.',
        'Jotun India',
        'Mphasis Ltd.',
        'Bajaj Corp',
        'Celerity Infosolutions Pvt. Ltd.',
        'Clearsynth Labs Limited',
        'DSF Technology',
        'Cox & Kings',
        'CyberTech Systems and Software Ltd.',
        'Edelweiss',
        'Columbia Global Centers',
        'Ventura Securities',
        'Kesar Enterprise',
        'Diatrends Jewellery',
        'DDB Mudra Group',
        'Spencer Stuart India Pvt. Ltd.',
        'LA Technologies Pvt. Ltd.',
        'Wiseart Designing',
        'SPR Components & Controls',
        'Rajmal Infosystems',
        'Vashi Integrated Solutions Limited',
        'R K Khanna & Associates',
        'GlaxoSmithKline Pharmaceuticals Pvt. Ltd.',
        'Digital Golden Eye Technologies Ltd.',
        'Trend Micro',
        'Design to Decode Ventures LLP',
      ],
    },
    {
      id: 'education',
      title: 'Education',
      names: [
        'Lala Lajpatrai Institute of Management & Studies',
        'NIIT',
        'APTECH',
        'Maya Entertainment Ltd',
        'Vidya Prasarak Mandal (VPM Polytechnic College)',
        'Shree Madhavrao School',
      ],
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      names: ['Global Hospitals', 'Prince Aly Khan Hospital', 'Dermatech Clinics Pvt. Ltd.'],
    },
    {
      id: 'hospitality',
      title: 'Hospitality',
      names: ['Grand Mercure Jindal Hotels'],
    },
    {
      id: 'govt',
      title: 'Government | Semi-Government | Institutional',
      names: [
        'Family Planning Association of India',
        'Tata Business Support Services',
        'SKF Ltd.',
        'Collector Office, Buldhana',
        'Sicom India Ltd.',
        'Indian Oil Management Centre for Learning',
        'Indian Institute of Banking and Finance',
        'CRPF / RAF',
        'Liason India',
        'The Humsafar Trust',
        'Indofil Industries Ltd.',
        'National Institute of Securities Market',
        'Kochi Metro Rail Ltd.',
      ],
    },
  ],
}

export const support = {
  heading: 'All-India Support',
  baseCity: 'Mumbai',
  badge: 'Mumbai Based | Pan-India Support',
  headline: 'Wherever your project is in India, Globe AV Enterprise is ready to support you.',
  description:
    'Globe AV Enterprise provides support across India for AV deployment, installation, service and ongoing support requirements.',
  pillars: ['Deployment', 'Installation', 'Service', 'Support'],
  cities: [
    { id: 'mumbai', name: 'Mumbai', isBase: true, x: 22, y: 62 },
    { id: 'delhi', name: 'Delhi', x: 38, y: 18 },
    { id: 'vadodara', name: 'Vadodara', x: 18, y: 42 },
    { id: 'kolkata', name: 'Kolkata', x: 72, y: 38 },
    { id: 'hyderabad', name: 'Hyderabad', x: 48, y: 68 },
    { id: 'bangalore', name: 'Bangalore', x: 42, y: 88 },
    { id: 'chennai', name: 'Chennai', x: 52, y: 92 },
    { id: 'kochi', name: 'Kochi', x: 38, y: 96 },
  ],
}