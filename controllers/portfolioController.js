// ============================================================
//  controllers/portfolioController.js
//  GET endpoints — Safe. Idempotent. (PDF Slide 9)
//  Serves Vikas Pandey's portfolio data as JSON API
// ============================================================

// ============================================================
//  GET /api/portfolio/info
// ============================================================
const getInfo = (req, res) => {
  res.status(200).json({
    status  : 200,
    success : true,
    data    : {
      name       : 'Vikas Pandey',
      role       : 'Full Stack Developer',
      college    : 'Indian Institute of Information Technology, Manipur',
      batch      : '2023–2027',
      email      : 'vikaspandey131118@gmail.com',
      phone      : '+91-7838078992',
      github     : 'github.com/vikas1311code',
      fiverr     : 'fiverr.com/vikky2811',
      available  : true,
      status     : 'Open to freelance, internships & full-time roles'
    }
  });
};

// ============================================================
//  GET /api/portfolio/projects
// ============================================================
const getProjects = (req, res) => {
  res.status(200).json({
    status  : 200,
    success : true,
    count   : 2,
    data    : [
      {
        id          : 1,
        name        : 'Halwai Setu',
        type        : 'Full Stack Mobile App',
        description : 'Booking platform connecting clients with halwais (caterers)',
        stack       : ['React Native', 'Expo', 'Node.js', 'REST API', 'Firebase'],
        period      : 'Jan 2026 – May 2026',
        github      : 'github.com/vikas1311code',
        features    : [
          'Dual-role architecture',
          'OTP auth + push notifications',
          'Real-time booking & order tracking',
          'Payment integration',
          'Location-based discovery'
        ]
      },
      {
        id          : 2,
        name        : 'ZERO — Plagiarism Detection',
        type        : 'Cross-Platform Desktop App',
        description : 'NLP-based plagiarism detection for academic use',
        stack       : ['Electron.js', 'NLP', 'SQLite', 'mammoth', 'pdf-parse'],
        period      : 'Apr 2026 – May 2026',
        github      : 'github.com/vikas1311code',
        features    : [
          'Corpus-driven NLP similarity engine',
          'PDF & DOCX support',
          'SQLite report persistence',
          'Windows .exe installer'
        ]
      }
    ]
  });
};

// ============================================================
//  GET /api/portfolio/skills
// ============================================================
const getSkills = (req, res) => {
  res.status(200).json({
    status  : 200,
    success : true,
    data    : {
      languages  : ['JavaScript', 'Python', 'C/C++', 'HTML/CSS', 'SQL'],
      frameworks : ['React Native', 'Expo', 'Electron.js', 'Node.js', 'Express', 'React'],
      tools      : ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Expo Go'],
      databases  : ['SQLite', 'Firebase', 'AsyncStorage'],
      other      : ['REST APIs', 'NLP', 'AI-assisted Dev', 'Mobile App Dev']
    }
  });
};

module.exports = { getInfo, getProjects, getSkills };
