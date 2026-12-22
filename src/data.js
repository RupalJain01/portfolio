// Edit this file to update the site. Empty values ('') are hidden or shown as "coming soon".
export const profile = {
  name: 'Rupal Jain',
  email: 'jnrupal01@gmail.com',        // 'you@domain.com'
  github: 'https://github.com/RupalJain01',       // full profile URL
  linkedin: 'https://www.linkedin.com/in/rupal-jain-57704a375/',     // full profile URL
  resume: 'resume.pdf',       // put the PDF in /public, then: 'resume.pdf'
  photo: 'photo.jpeg',        // put the image in /public, then: 'photo.jpg'
  university: 'Jaypee University of Engineering and Technology',   // your college / university
  years: '2025 - 2029 ',        // e.g. '2025 – 2029'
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
  Academic: [
    { title: 'SGPA: 9.74 / 10', detail: 'Semester 3, B.Tech CSE (AI & ML)' },
    { title: 'CGPA: 9.78 / 10', detail: 'After 3 semesters' },
  ], Hackathons: [], 'Technical events': [],
  Certifications: [], 'Workshops and activities': [],
}
