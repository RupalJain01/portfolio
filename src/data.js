// Edit this file to update the site. Empty values ('') are hidden or shown as "coming soon".
export const profile = {
  name: 'Rupal Jain',
  email: '',        // 'you@domain.com'
  github: '',       // full profile URL
  linkedin: '',     // full profile URL
  resume: '',       // put the PDF in /public, then: 'resume.pdf'
  photo: '',        // put the image in /public, then: 'photo.jpg'
  university: '',   // your college / university
  years: '',        // e.g. '2025 – 2029'
}

export const skills = {
  Programming: ['C', 'C++', 'Python', 'SQL'],
  'Core concepts': ['Object-Oriented Programming', 'Data Structures', 'Algorithms', 'DBMS'],
  Tools: ['Git', 'GitHub', 'VS Code'],
}

// Add a project by copying one object.
export const projects = [1, 2, 3].map((n) => ({
  title: `[Project ${n} name]`,
  description: 'What problem it solves, what you built and what you learned.',
  tech: ['Add technologies'],
  repo: '', demo: '', image: '',
}))

// Add only real items, e.g. { title: '', detail: '', link: '' }
export const achievements = {
  Academic: [], Hackathons: [], 'Technical events': [],
  Certifications: [], 'Workshops and activities': [],
}
