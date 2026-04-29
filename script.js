// Enhanced Mock Data - Professional
const mockData = {
  student: {
    name: 'John Doe',
    id: 'STU-2024-001',
    email: 'john.doe@university.edu',
    enrollment: 'Sep 2023',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140&h=140&fit=crop&crop=face'
  },
  courses: [
    { id: 1, title: 'Advanced Web Development', instructor: 'Dr. Sarah Smith', progress: 82, grade: 'A', color: '#3b82f6' },
    { id: 2, title: 'Data Structures & Algorithms', instructor: 'Prof. Michael Johnson', progress: 67, grade: 'B+', color: '#10b981' },
    { id: 3, title: 'Calculus II', instructor: 'Dr. Emily Lee', progress: 91, grade: 'A', color: '#f59e0b' },
    { id: 4, title: 'Database Systems', instructor: 'Dr. Robert Chen', progress: 54, grade: 'B', color: '#ef4444' },
    { id: 5, title: 'Machine Learning Basics', instructor: 'Prof. Lisa Wang', progress: 73, grade: 'A-', color: '#8b5cf6' },
    { id: 6, title: 'Physics II', instructor: 'Dr. David Kim', progress: 88, grade: 'A', color: '#06b6d4' }
  ],
  grades: [
    { assignment: 'Final Project', course: 'Advanced Web Development', grade: 94, date: '2024-05-20' },
    { assignment: 'Midterm Exam', course: 'Data Structures', grade: 87, date: '2024-05-15' },
    { assignment: 'Quiz #8', course: 'Calculus II', grade: 96, date: '2024-05-18' },
    { assignment: 'Lab Report 4', course: 'Database Systems', grade: 89, date: '2024-05-16' },
    { assignment: 'Assignment 6', course: 'Machine Learning', grade: 91, date: '2024-05-17' },
    { assignment: 'Problem Set 10', course: 'Physics II', grade: 85, date: '2024-05-19' }
  ],
  stats: {
    gpa: 3.85,
    attendance: 97,
    credits: 68,
    completed: '10/15'
  },
  notifications: [
    { type: 'success', message: 'Final project grade posted: A (94%)', time: '2 min ago' },
    { type: 'warning', message: 'Data Structures midterm due tomorrow', time: '1 hour ago' },
    { type: 'info', message: 'New assignment available in Database Systems', time: '3 hours ago' }
  ]
};

// DOM Elements
const elements = {
  sidebar: document.getElementById('sidebar'),
  menuToggle: document.getElementById('menu-toggle'),
  navItems: document.querySelectorAll('.nav-item'),
  contentSections: document.querySelectorAll('.content-section'),
  pageTitle: document.getElementById('page-title'),
  darkToggle: document.getElementById('dark-toggle'),
  coursesList: document.getElementById('courses-list'),
  gradesBody: document.getElementById('grades-body'),
  notifications: document.getElementById('notifications'),
  courseSearch: document.getElementById('course-search'),
  gradeSearch: document.getElementById('grade-search'),
  gpa: document.getElementById('gpa'),
  attendance: document.getElementById('attendance'),
  credits: document.getElementById('credits'),
  completed: document.getElementById('completed')
};

// Charts
let gradesChart, courseChart;

// Initialize App
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
  renderNotifications();
  renderCourses();
  renderGrades();
  updateStats();
  initCharts();
  setupEventListeners();
  loadTheme();
}

// Event Listeners
function setupEventListeners() {
  // Navigation
  elements.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      switchSection(section);
    });
  });

  // Mobile menu
  elements.menuToggle.addEventListener('click', toggleSidebar);

  // Dark mode
  elements.darkToggle.addEventListener('click', toggleDarkMode);

  // Search
  elements.courseSearch?.addEventListener('input', debounce(searchCourses, 300));
  elements.gradeSearch?.addEventListener('input', debounce(searchGrades, 300));
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Navigation
function switchSection(section) {
  elements.navItems.forEach(item => item.classList.remove('active'));
  document.querySelector(`[data-section="${section}"]`).classList.add('active');

  elements.contentSections.forEach(s => s.classList.remove('active'));
  document.getElementById(section).classList.add('active');

  const titles = {
    profile: 'Profile Overview',
    courses: 'My Courses',
    grades: 'Academic Performance',
    stats: 'Analytics Dashboard'
  };
  elements.pageTitle.textContent = titles[section] || section.charAt(0).toUpperCase() + section.slice(1);

  if (window.innerWidth <= 768) {
    elements.sidebar.classList.remove('open');
  }
}

// Sidebar Toggle
function toggleSidebar() {
  elements.sidebar.classList.toggle('open');
}

// Dark Mode
function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    elements.darkToggle.textContent = '🌙';
    elements.darkToggle.setAttribute('aria-label', 'Switch to dark mode');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    elements.darkToggle.textContent = '☀️';
    elements.darkToggle.setAttribute('aria-label', 'Switch to light mode');
  }
  localStorage.setItem('theme', document.documentElement.getAttribute('data-theme'));
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    elements.darkToggle.textContent = '☀️';
    elements.darkToggle.setAttribute('aria-label', 'Switch to light mode');
  }
}

// Render Functions
function renderCourses(filteredCourses = mockData.courses) {
  elements.coursesList.innerHTML = filteredCourses.map(course => `
    <div class="course-card glass">
      <h3 class="course-title">${course.title}</h3>
      <p><strong>Instructor:</strong> ${course.instructor}</p>
      <div class="course-progress">
        <small>Progress: ${course.progress}%</small>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${course.progress}%"></div>
        </div>
      </div>
      <div style="margin-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
        <span class="grade" style="color: ${course.color}">${course.grade}</span>
        <button class="btn btn-secondary" onclick="window.open('https://classroom.google.com', '_blank')">Open Class</button>
      </div>
    </div>
  `).join('');
}

function renderGrades(filteredGrades = mockData.grades) {
  elements.gradesBody.innerHTML = filteredGrades.map(grade => {
    const color = grade.grade >= 90 ? '#10b981' : grade.grade >= 80 ? '#f59e0b' : '#ef4444';
    return `
      <tr>
        <td>${grade.assignment}</td>
        <td>${grade.course}</td>
        <td><span class="grade" style="color: ${color}">${grade.grade}%</span></td>
        <td>${grade.date}</td>
      </tr>
    `;
  }).join('');
}

function renderNotifications() {
  elements.notifications.innerHTML = mockData.notifications.map(notif => `
    <div class="notification" style="--notif-color: ${notif.type === 'success' ? '#10b981' : notif.type === 'warning' ? '#f59e0b' : '#3b82f6'};">
      <strong>${notif.message}</strong>
      <small style="opacity: 0.8;">${notif.time}</small>
    </div>
  `).join('');
}

function updateStats() {
  elements.gpa.textContent = mockData.stats.gpa;
  elements.attendance.textContent = mockData.stats.attendance + '%';
  elements.credits.textContent = mockData.stats.credits;
  elements.completed.textContent = mockData.stats.completed;
}

// Search Functions
function searchCourses() {
  const query = elements.courseSearch.value.toLowerCase();
  const filtered = mockData.courses.filter(course => 
    course.title.toLowerCase().includes(query) || 
    course.instructor.toLowerCase().includes(query)
  );
  renderCourses(filtered);
}

function searchGrades() {
  const query = elements.gradeSearch.value.toLowerCase();
  const filtered = mockData.grades.filter(grade => 
    grade.assignment.toLowerCase().includes(query) || 
    grade.course.toLowerCase().includes(query)
  );
  renderGrades(filtered);
}

// Charts - Professional Visualizations
function initCharts() {
  // Grades Chart
  const gradesCtx = document.getElementById('gradesChart')?.getContext('2d');
  if (gradesCtx) {
    gradesChart = new Chart(gradesCtx, {
      type: 'bar',
      data: {
        labels: mockData.grades.slice(0, 6).map(g => g.assignment.slice(0, 15) + '...'),
        datasets: [{
          label: 'Grades (%)',
          data: mockData.grades.slice(0, 6).map(g => g.grade),
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: '#3b82f6',
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.05)' } }
        },
        animation: {
          duration: 2000,
          easing: 'easeOutQuart'
        }
      }
    });
  }

  // Course Distribution Chart
  const courseCtx = document.getElementById('courseChart')?.getContext('2d');
  if (courseCtx) {
    courseChart = new Chart(courseCtx, {
      type: 'doughnut',
      data: {
        labels: mockData.courses.slice(0, 5).map(c => c.title.split(' ')[0]),
        datasets: [{
          data: mockData.courses.slice(0, 5).map(c => c.progress),
          backgroundColor: mockData.courses.slice(0, 5).map(c => c.color + 'CC'),
          borderColor: mockData.courses.slice(0, 5).map(c => c.color),
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { padding: 20, usePointStyle: true }
          }
        },
        animation: {
          animateRotate: true,
          duration: 2000
        }
      }
    });
  }
}

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('SW registered'))
      .catch(err => console.log('SW registration failed'));
  });
}

