export const profile = {
  name: 'Jenry Kim Canaco',
  role: 'Full Stack Android Developer / Software Engineer',
  location: 'Marikina City, Philippines',
  email: 'jenrykimcanaco.official@gmail.com',
  phone: '09613988570',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  summary:
    'Software Engineer with professional experience in Android development, full-stack mobile systems, and modern web technologies. Experienced in building scalable mobile applications, POS systems, offline-first architectures, Firebase integrations, real-time features, and modern UI/UX implementations.',
  current:
    'Currently working as a Full-Stack Android Developer at Tensei Philippines, handling end-to-end development including frontend, backend, database management, deployment, and system maintenance.',
  passion:
    'Passionate about creating modern, efficient, and user-focused applications using Kotlin, Jetpack Compose, Vue, Laravel, Firebase, and modern development practices.',
  objective:
    'To continue building scalable and impactful software solutions while expanding expertise in full-stack development, cloud technologies, and modern software architecture.',
}

export const focusAreas = [
  'Vue 3 Ecosystem',
  'Laravel Development',
  'Full-Stack Web Applications',
  'Firebase Real-Time Systems',
  'Clean Architecture',
  'Modern UI/UX',
  'Responsive Design',
  'AI-Assisted Development',
]

const simpleIcon = (slug) => `https://cdn.simpleicons.org/${slug}`

export const skillExperience = [
  { name: 'Kotlin', experience: '3+ Years', icon: simpleIcon('kotlin'), tone: '#7F52FF' },
  { name: 'Android Development', experience: '3+ Years', icon: simpleIcon('android'), tone: '#3DDC84' },
  { name: 'Jetpack Compose', experience: '2+ Years', icon: simpleIcon('jetpackcompose'), tone: '#4285F4' },
  { name: 'Firebase', experience: '2+ Years', icon: simpleIcon('firebase'), tone: '#FFCA28' },
  { name: 'SQLite / SQL', experience: '3+ Years', icon: simpleIcon('sqlite'), tone: '#003B57', needsContrast: true },
  { name: 'Java', experience: '3+ Years', icon: simpleIcon('coffeescript'), tone: '#F89820', needsContrast: true },
  { name: 'POS System Development', experience: '2+ Years', icon: simpleIcon('square'), tone: '#31B574', needsContrast: true },
  { name: 'Mapbox', experience: '1+ Year', icon: simpleIcon('mapbox'), tone: '#4264FB', needsContrast: true },
  { name: 'MVVM Architecture', experience: '2+ Years', icon: simpleIcon('android'), tone: '#31B574' },
  { name: 'Git / GitHub', experience: '2+ Years', icon: simpleIcon('github'), tone: '#FFFFFF', needsContrast: true },
  { name: 'Vue 3', experience: 'Learning / Recent', icon: simpleIcon('vuedotjs'), tone: '#4FC08D' },
  { name: 'Laravel', experience: 'Learning / Recent', icon: simpleIcon('laravel'), tone: '#FF2D20' },
  { name: 'Tailwind CSS', experience: 'Learning / Recent', icon: simpleIcon('tailwindcss'), tone: '#06B6D4' },
  { name: 'Web Development', experience: '1 Year', icon: simpleIcon('javascript'), tone: '#F7DF1E' },
]

export const technologyMarquee = [
  { name: 'Kotlin', icon: simpleIcon('kotlin') },
  { name: 'Java', icon: simpleIcon('coffeescript'), needsContrast: true },
  { name: 'Firebase', icon: simpleIcon('firebase') },
  { name: 'Vue', icon: simpleIcon('vuedotjs') },
  { name: 'Laravel', icon: simpleIcon('laravel') },
  { name: 'Tailwind CSS', icon: simpleIcon('tailwindcss') },
  { name: 'MySQL', icon: simpleIcon('mysql') },
  { name: 'SQLite', icon: simpleIcon('sqlite'), needsContrast: true },
  { name: 'GitHub', icon: simpleIcon('github'), needsContrast: true },
  { name: 'Android Studio', icon: simpleIcon('androidstudio') },
  { name: 'Mapbox', icon: simpleIcon('mapbox'), needsContrast: true },
  { name: 'Jetpack Compose', icon: simpleIcon('jetpackcompose') },
  { name: 'Blender', icon: simpleIcon('blender') },
  { name: 'Unity', icon: simpleIcon('unity') },
  { name: 'C#', icon: simpleIcon('sharp') },
  { name: 'JavaScript', icon: simpleIcon('javascript') },
]

export const additionalSkills = [
  'UI/UX Design',
  'System Architecture',
  'POS Development',
  'Real-Time Systems',
  'AI-Assisted Applications',
  'Software Debugging',
  'Agile Development',
]

export const featuredProjects = [
  {
    name: 'RescuePH',
    type: 'Emergency response mobile application',
    stack: ['Kotlin', 'Jetpack Compose', 'Mapbox', 'Firebase'],
    description:
      'Comprehensive emergency response mobile application enabling users to instantly request emergency assistance including medical, police, fire, and disaster response services.',
    features: [
      'Real-time location tracking',
      'Emergency dispatching',
      'Firebase integration',
      'Interactive mapping using Mapbox',
      'Fast-response emergency request system',
    ],
    accent: 'from-emerald-300/20 to-cyan-300/10',
  },
  {
    name: 'Pera Expense Tracker',
    type: 'Personal finance mobile application',
    stack: ['Kotlin', 'Jetpack Compose', 'Room Database', 'MVVM'],
    description:
      'Personal finance mobile application focused on tracking expenses, spending categories, and payment methods.',
    features: [
      'Expense tracking',
      'Payment categorization',
      'Modern Jetpack Compose UI',
      'Financial overview analytics',
      'Local database persistence',
    ],
    accent: 'from-lime-300/20 to-emerald-300/10',
  },
  {
    name: 'Cloudchaser POS',
    type: 'Point-of-sale mobile application',
    stack: ['Java', 'XML', 'SQLite'],
    description: 'Point-of-sale mobile application with sales tracking and secure inventory management.',
    features: [
      'Real-time sales tracking',
      'Digital receipt generation',
      'Inventory management',
      'User-friendly POS interface',
    ],
    accent: 'from-teal-300/20 to-slate-100/5',
  },
]

export const otherProjects = [
  {
    name: 'Recify App',
    stack: ['Java', 'XML', 'SQLite'],
    description:
      'Recipe application focused on Filipino dishes with machine learning-assisted text-to-speech functionality.',
  },
  {
    name: 'Portfolio App',
    stack: ['Kotlin', 'Jetpack Compose'],
    description:
      'Mobile portfolio application showcasing projects, skills, and technical expertise through a responsive and interactive interface.',
  },
  {
    name: 'Carnage Game',
    stack: ['C#', 'Unity 2D'],
    description: '2D hack-and-slash game developed using Unity with dynamic combat, enemy AI, and character animations.',
  },
]

export const experience = [
  {
    role: 'Full-Stack Android Developer',
    company: 'Tensei Philippines',
    period: 'August 2023 - Present',
    points: [
      'Solely responsible for the end-to-end development of a mobile POS application.',
      'Developed frontend systems, backend integrations, and database management solutions.',
      'Implemented Bluetooth printing functionality for transaction processing.',
      'Maintained and deployed production-ready applications.',
      'Worked with offline and online synchronization systems.',
    ],
  },
  {
    role: 'Freelance Full-Stack Android Developer',
    company: 'Independent Projects',
    period: 'January 2022 - Present',
    points: [
      'Built PupScan, an AI-driven dog breed identification application.',
      'Built RemindMe, a Pomodoro productivity application with notifications.',
      'Built Undrafted, a POS application for clothing sales.',
      'Built Funpath, an AI-assisted speech communication application.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'Eulogio Amang Rodriguez Institute of Science and Technology',
  period: '2020 - 2024',
}
