const express = require('express');
const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── In-memory storage for messages ──────────────────────────
const messages = [];

// ─── Profile Data ─────────────────────────────────────────────
const profile = {
  name: "Davison",
  title: "Data Scientist & ML Researcher",
  institution: "Eastern Africa Statistical Training Centre (EASTC)",
  location: "Dar es Salaam, Tanzania",
  year: "3rd Year Bachelor of Data Science",
  email: "davison_swai@proton.me",
  github: "https://github.com/Davison999",
  linkedin: "https://www.linkedin.com/in/davison-swai-1a3aab1a6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BL5zQ%2FPUVRQmuopGorgj%2FLA%3D%3D",
  bio: "Third-year Bachelor of Data Science student specialising in machine learning, statistics, and customer analytics for real-world business problems in East Africa.",
  skills: [
    { category: "Machine Learning", tools: ["K-Means", "DBSCAN", "Hierarchical Clustering", "scikit-learn"] },
    { category: "Data Analysis", tools: ["Python", "Pandas", "NumPy", "SQL"] },
    { category: "Visualisation", tools: ["Matplotlib", "Seaborn", "Power BI", "Tableau"] },
    { category: "Statistics", tools: ["R", "SPSS", "Regression", "Hypothesis Testing"] },
    { category: "Cloud & Deployment", tools: ["Vercel", "Render", "Git", "REST APIs"] }
  ]
};

// ─── Projects Data ────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "Predictive Modelling on behaviour patterns of non cardholding passengers",
    category: "Machine Learning · Research",
    description: "Predictive Modelling on behaviour patterns of non cardholding passengers of Dart transport in Dar es Salaam.",
    stack: ["Python", "Random Forest", "Logistic Regression", "Decision Trees"],
    status: "In Progress"
  },
  {
    id: 2,
    title: "Statistical Analysis Dashboard",
    category: "Data Analysis · Academic",
    description: "Interactive EDA and hypothesis testing tool for CSV datasets.",
    stack: ["Python", "Pandas", "Seaborn", "Streamlit"],
    status: "Completed"
  },
  {
    id: 3,
    title: "Portfolio Backend API",
    category: "Backend · Cloud",
    description: "RESTful API powering this portfolio, deployed on Render.",
    stack: ["Node.js", "Express", "REST API", "Render"],
    status: "Live"
  }
];

// ─── Routes ───────────────────────────────────────────────────

// Root
app.get('/', (req, res) => {
  res.json({
    message: "Davison's Portfolio API is live!",
    version: "1.0.0",
    endpoints: [
      "GET  /api/profile",
      "GET  /api/projects",
      "GET  /api/projects/:id",
      "POST /api/contact"
    ]
  });
});

// Get profile
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: profile });
});

// Get all projects
app.get('/api/projects', (req, res) => {
  res.json({ success: true, count: projects.length, data: projects });
});

// Get single project
app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  res.json({ success: true, data: project });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields (name, email, message) are required.'
    });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ success: false, error: 'Message must be at least 10 characters.' });
  }

  const entry = {
    id: messages.length + 1,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };
  messages.push(entry);

  console.log(`📩 New message from ${name} <${email}>`);

  res.status(201).json({
    success: true,
    message: `Thank you ${name}! Your message has been received.`,
    id: entry.id
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found.' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Portfolio API running on port ${PORT}`);
});
app.use(express.static('public'))
