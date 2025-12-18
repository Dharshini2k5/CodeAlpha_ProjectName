document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. DATA & CONTENT
     ========================================= */
  
  // --- SKILLS ---
  const skillsData = [
    { category: "Frontend", items: [
      { name: "HTML5 / CSS3", pct: 95 },
      { name: "JavaScript", pct: 85 },
      { name: "React Basics", pct: 60 }
    ]},
    { category: "Programming", items: [
      { name: "Python (ML/AI)", pct: 90 },
      { name: "Java", pct: 80 },
      { name: "C / Embedded C", pct: 75 }
    ]},
    { category: "Tools & Database", items: [
      { name: "MySQL", pct: 85 },
      { name: "Git & GitHub", pct: 80 },
      { name: "Arduino IDE", pct: 70 }
    ]}
  ];

  // --- PROJECTS ---
  const projectsData = [
    {
      id: 'food-order',
      title: 'Online Food Ordering Website',
      desc: 'Full-stack responsive website with menu, cart, and MySQL backend.',
      tech: ['HTML', 'CSS', 'JS', 'MySQL'],
      image: 'assets/projects/food_order.jpg', 
      repo: 'https://github.com/Dharshini2k5/food-ordering',
      demo: '#'
    },
    {
      id: 'traffic-light',
      title: 'Traffic Light Control System',
      desc: 'IoT solution using Arduino and IR sensors for smart traffic management.',
      tech: ['Arduino', 'Embedded C', 'IoT'],
      image: 'assets/projects/traffic_light.jpg',
      repo: 'https://github.com/Dharshini2k5/traffic-light',
      demo: '#'
    },
    {
      id: 'study-planner',
      title: 'Smart Study Planner',
      desc: 'Productivity web app utilizing LocalStorage for session tracking.',
      tech: ['JavaScript', 'LocalStorage', 'CSS'],
      image: 'assets/projects/study_planner.jpg',
      repo: 'https://github.com/Dharshini2k5/study-planner'
    },
    {
      id: 'java-programs',
      title: 'Level Based Programs',
      desc: 'Advanced Java applications focusing on complex file handling and networking concepts.',
      tech: ['Java', 'File Handling', 'Networking'],
      image: 'assets/projects/level_based.jpg',
      repo: 'https://github.com/Dharshini2k5/level-based-programs'
    },
    {
      id: 'frontend-development',
      title: 'Crafted with Code',
      desc: 'Built four dynamic, responsive web projects using HTML, CSS, and JavaScript.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      image: 'assets/projects/frontend_code.jpg',
      repo: 'https://github.com/Dharshini2k5/frontend-code'
    },
    {
      id: 'mini-projects',
      title: 'Vehicular Trusted System',
      desc: 'Built a vehicle tracking and monitoring system using AI and Java.',
      tech: ['HTML', 'CSS', 'JavaScript, AI, Java'],
      image: 'assets/projects/index.jpg',
      repo: 'https://github.com/Dharshini2k5/mini-projects'
    }
  ];

  // --- EXPERIENCE ---
  const experienceData = [
    { role: "Frontend Developer Intern", company: "IBM Edunet Foundation", date: "Oct 2025", desc: "Worked on cloud integrated web applications, focusing on user interface design, secure coding and seamless deployment." },
    { role: "Embedded Systems Intern", company: "CodeBind Technologies", date: "July 2025", desc: "Developed IoT modules and optimized hardware-software integration." },
    { role: "Web Development Intern", company: "CodeBind Technologies", date: "Dec 2024", desc: "Built responsive frontend interfaces and assisted in backend connectivity." },
    { role: "Internet of Things Intern", company: "Internship Studio", date: "Aug 2024", desc: "Secured IoT devices and networks, implemented ethical hacking techniques and monitor real - time sensor data."}
  ];

  // --- EDUCATION ---
  const educationData = [
    {
      school: "Dhanalakshmi Srinivasan Engineering College",
      degree: "B.E. Computer Science and Engineering",
      meta: "CGPA: 8.47 (Current) • Expected Graduation: Aug 2026"
    },
    {
      school: "Sri Ramakrishna Girls Matric Hr. Sec. School",
      degree: "Higher Secondary Education (Class 12)",
      meta: "Percentage: 88.89% • Year: 2022"
    },
    {
      school: "Annai Paruvathamma Matriculation School",
      degree: "Secondary Education (Class 10)",
      meta: "Percentage: 94.2% • Year: 2020"
    }
  ];

  // --- CERTIFICATIONS ---
  const certsData = [
    "Frontend Web Development – IBM Edunet, Aug 2025",
    "Web Development Fundamentals - IBM SkillBuild, Aug 2025",
    "Introduction to Machine Learning – NPTEL (IIT Madras), 2025",
    "Python Programming – GeeksforGeeks, 2025",
    "Cybersecurity Foundation – DIYA Academy, 2025",
    "UI/UX Course - Livewire, May 2024",
    "Web Technologies – SWAYAM (Uttarakhand Open University), May 2024",
    "IoT Using Arduino – Livewire, 2023",
    "Data Analysis Bootcamp - Revamp Academy, Mar 2025",
    "Python, C, C++, Java Quiz - DSEC, Mar 2024",
    "UI/UX Design Workshop - Livewire, 2023",
    "Authentication System in Web Designing Workshop - Livewire, 2023",
    "AI Revolution in Cyber Security Summit - DSEC, Nov 2023",
    "Python Programming Workshop - Top Engineers @ IIT Madras, Oct 2023"
  ];

  /* =========================================
     2. UI RENDERING
     ========================================= */
  const $ = (s) => document.querySelector(s);
  
  // Render Skills
  const skillsGrid = $('#skillsGrid');
  if (skillsGrid) {
    skillsData.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'card glass';
      card.innerHTML = `<h4>${cat.category}</h4>`;
      cat.items.forEach(skill => {
        card.innerHTML += `
          <div style="margin-top:12px">
            <div style="display:flex; justify-content:space-between; font-size:14px">
              <span>${skill.name}</span><span class="muted">${skill.pct}%</span>
            </div>
            <div class="skill-bar"><div class="skill-fill" data-pct="${skill.pct}"></div></div>
          </div>`;
      });
      skillsGrid.appendChild(card);
    });
  }

  // Render Projects
  const projectsGrid = $('#projectsGrid');
  if (projectsGrid) {
    projectsData.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card card glass';
      const img = p.image || 'assets/profile-placeholder.jpeg'; 
      card.innerHTML = `
        <img src="${img}" alt="${p.title}" onerror="this.src='assets/profile-placeholder.jpeg'">
        <div class="project-body">
          <h4>${p.title}</h4>
          <p class="muted small" style="font-size:13px">${p.desc}</p>
          <div class="tags small" style="margin-top:8px; color:var(--accent-2); font-size:12px">${p.tech.join(' • ')}</div>
        </div>`;
      card.addEventListener('click', () => openProjectModal(p));
      projectsGrid.appendChild(card);
    });
  }

  // Render Experience
  const expList = $('#experienceList');
  if (expList) {
    experienceData.forEach(exp => {
      const item = document.createElement('div');
      item.className = 'timeline-item card glass';
      item.style.padding = '16px';
      item.innerHTML = `<div class="timeline-date">${exp.date}</div><h4>${exp.role}</h4><div class="muted small">${exp.company}</div><p style="margin-top:8px; font-size:14px">${exp.desc}</p>`;
      expList.appendChild(item);
    });
  }

  // Render Education (New Function)
  const eduList = $('#educationList');
  if (eduList) {
    educationData.forEach(edu => {
      const card = document.createElement('div');
      // Reusing 'card glass' to keep the exact same profile look
      card.className = 'card glass';
      card.innerHTML = `
        <h4><i class="fas fa-university accent"></i> ${edu.school}</h4>
        <p class="accent">${edu.degree}</p>
        <p class="muted small">${edu.meta}</p>
      `;
      eduList.appendChild(card);
    });
  }

  // Render Certs
  const certsList = $('#certsList');
  if (certsList) {
    const ul = document.createElement('ul');
    ul.className = 'card glass'; ul.style.padding = '24px 40px';
    certsData.forEach(c => {
      const li = document.createElement('li'); li.style.marginBottom = '8px'; li.style.color = 'var(--muted)'; li.textContent = c;
      ul.appendChild(li);
    });
    certsList.appendChild(ul);
  }

  /* =========================================
     3. INTERACTIVITY
     ========================================= */
  const sidebar = $('#sidebar');
  const collapseBtn = $('#collapseBtn');
  const menuBtn = $('#menuBtn');

  collapseBtn?.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
  menuBtn?.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { if (window.innerWidth < 992) sidebar.classList.remove('collapsed'); });
  });

  // Theme
  const themeBtn = $('#themeToggle');
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  const applyTheme = (t) => { document.body.className = t; themeBtn.textContent = t === 'light' ? '🌞' : '🌓'; };
  applyTheme(savedTheme);
  themeBtn?.addEventListener('click', () => {
    const newTheme = document.body.classList.contains('light') ? 'dark' : 'light';
    applyTheme(newTheme); localStorage.setItem('portfolio_theme', newTheme);
  });

  // Typewriter
  const phrases = ["Software Developer", "AI / ML Enthusiast", "Full Stack Dev"];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;
  const typingEl = $('#typing');
  function typeWriter() {
    if (!typingEl) return;
    const currentPhrase = phrases[phraseIdx];
    typingEl.textContent = currentPhrase.substring(0, charIdx + (isDeleting ? -1 : 1));
    charIdx += isDeleting ? -1 : 1;
    let speed = isDeleting ? 50 : 100;
    if (!isDeleting && charIdx === currentPhrase.length) { isDeleting = true; speed = 2000; }
    else if (isDeleting && charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; speed = 500; }
    setTimeout(typeWriter, speed);
  }
  typeWriter();

  // Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.style.width = entry.target.getAttribute('data-pct') + '%'; });
  }, { threshold: 0.5 });
  setTimeout(() => document.querySelectorAll('.skill-fill').forEach(el => observer.observe(el)), 100);

  // Modals & Toast
  const pModal = $('#projectModal');
  const rModal = $('#resumeModal');
  window.openProjectModal = (p) => {
    $('#projectContent').innerHTML = `
      <img src="${p.image}" style="width:100%; border-radius:8px; margin-bottom:15px" onerror="this.style.display='none'">
      <h3>${p.title}</h3><p class="muted">${p.desc}</p>
      <div style="margin-top:20px; display:flex; gap:10px">
        <a href="${p.repo}" target="_blank" class="btn primary"><i class="fab fa-github"></i> View Code</a>
        ${p.demo && p.demo !== '#' ? `<a href="${p.demo}" target="_blank" class="btn ghost">Live Demo</a>` : ''}
      </div>`;
    pModal.classList.add('open');
  };
  $('#openResume')?.addEventListener('click', (e) => { e.preventDefault(); rModal.classList.add('open'); });
  const closeModals = () => document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
  document.querySelectorAll('.modal-close').forEach(b => b.addEventListener('click', closeModals));
  document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', (e) => { if (e.target === m) closeModals(); }));
  $('#copyEmailBtn')?.addEventListener('click', () => {
    navigator.clipboard.writeText($('#emailText').innerText).then(() => {
      $('#toast').classList.add('show'); setTimeout(() => $('#toast').classList.remove('show'), 3000);
    });
  });

  /* =========================================
     4. AI CHATBOT LOGIC
     ========================================= */
  const chatToggle = $('#chatbot-toggle');
  const chatContainer = $('#chatbot-container');
  const closeChat = $('#close-chat');
  const chatInput = $('#chat-input');
  const chatSend = $('#chat-send');
  const chatMessages = $('#chatbot-messages');

  const botReply = (text) => {
    const msg = document.createElement('div');
    msg.className = 'bot-msg';
    msg.innerHTML = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const processUserMessage = (text) => {
    const lower = text.toLowerCase();
    
    // Simulated AI Logic
    if (lower.includes('hello') || lower.includes('hi')) {
      botReply("Hello! I'm Dharshini's AI assistant. How can I help you?");
    } else if (lower.includes('project')) {
      botReply("Dharshini has worked on several exciting projects like the <b>Food Ordering System</b> and <b>IoT Traffic Control</b>. Check out the <a href='#projects' style='color:var(--accent-2)'>Projects section</a>!");
    } else if (lower.includes('skill') || lower.includes('stack')) {
      botReply("She is proficient in <b>Python, Java, Web Development (HTML/CSS/JS)</b>, and <b>Embedded Systems</b>.");
    } else if (lower.includes('contact') || lower.includes('email') || lower.includes('hire')) {
      botReply("You can reach her at <b>dharshini30042005@gmail.com</b> or via LinkedIn!");
    } else if (lower.includes('resume') || lower.includes('cv')) {
      botReply("You can view or download her resume using the button in the top right corner.");
    } else {
      botReply("I'm not sure about that, but feel free to explore the portfolio sections!");
    }
  };

  chatToggle?.addEventListener('click', () => {
    chatContainer.classList.add('active');
    if (chatMessages.children.length === 0) botReply("Hi there! Ask me about Dharshini's skills, projects, or experience.");
  });
  
  closeChat?.addEventListener('click', () => chatContainer.classList.remove('active'));

  const handleSend = () => {
    const txt = chatInput.value.trim();
    if (!txt) return;
    
    // User Msg
    const uMsg = document.createElement('div');
    uMsg.className = 'user-msg';
    uMsg.innerText = txt;
    chatMessages.appendChild(uMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    chatInput.value = '';

    // Simulate thinking delay
    setTimeout(() => processUserMessage(txt), 600);
  };

  chatSend?.addEventListener('click', handleSend);
  chatInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

  if (typeof AOS !== 'undefined') AOS.init({ duration: 800, once: true });
});