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
export const projects = [
  {
    title: 'SpendSense: Intelligent Expense Detective',
    description:
      'An expense tracker that flags unusual spending and explains why. It categorises transactions from text with TF-IDF and Logistic Regression, and finds anomalies with an Isolation Forest using category-aware features. It caught 15 of 15 planted anomalies (F1 0.97, against 0.39 for amount-only). Built on synthetic data, so real-world results would be lower.',
    tech: ['Python', 'scikit-learn', 'Streamlit', 'Plotly'],
    repo: 'https://github.com/RupalJain01/spendsense',
    demo: 'https://spendsense-rupalj919.streamlit.app/',
    image: 'spendsense.png',
  },
  {
  title: 'StudyPilot: Student Performance Predictor',
  description:
    "Predicts a student's final score and pass chance from study habits, and explains which factors help or hurt. Linear Regression reached an MAE of 3.19 marks and R² of 0.90 (cross-validated 0.896), against an MAE of 10.04 for a baseline. Predictions are explained with SHAP.",
  tech: ['Python', 'scikit-learn', 'SHAP', 'Streamlit', 'Plotly'],
  repo: 'https://github.com/RupalJain01/student-predictor',
  demo: 'https://studypilot-rupal919.streamlit.app/',
  image: 'studypilot.png',
},
]

// Add only real items, e.g. { title: '', detail: '', link: '' }
export const achievements = {
  Academic: [
    { title: 'SGPA: 9.74 / 10', detail: 'Semester 3, B.Tech CSE (AI & ML)' },
    { title: 'CGPA: 9.78 / 10', detail: 'After 3 semesters' },
  ], Hackathons: [], 'Technical events': [],
  Certifications: [], 'Workshops and activities': [],
}
