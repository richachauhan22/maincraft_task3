

// Custom cursor and ring animation
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

if (cursor && ring) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });

  function animateRing() {
    rx += (mx - rx - 18) * 0.12;
    ry += (my - ry - 18) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2.5)';
      ring.style.width = '60px';
      ring.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      ring.style.width = '36px';
      ring.style.height = '36px';
    });
  });
}


  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-category, .project-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });


//day/night mode toggle
const dayBtn = document.getElementById('day-btn');
if (dayBtn) {
  dayBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') {
      document.documentElement.setAttribute('data-theme', 'light');
      message.style.color = '#000000'; // Change message text color to black in light mode
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      message.style.color = '#6099f3'; // Change message text color to white in dark mode
      
    }
  });
}

// Contact form submission handling
const contactForm = document.getElementById('contactform');
const errorMessage = document.getElementById('error-message');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      errorMessage.textContent = 'Please fill in all fields.';
      errorMessage.style.display = 'block';
      return;
    }

    errorMessage.style.display = 'none';

    const newSubmission = {
      name,
      email,
      message,
      timestamp: new Date().toLocaleString()
    };
      // Store the submission in localStorage alert 
    const existingSubmissions = JSON.parse(localStorage.getItem('submissions')) || [];
    existingSubmissions.push(newSubmission);
    localStorage.setItem('submissions', JSON.stringify(existingSubmissions));
    contactForm.reset();
    alert('Thank you for your submission! We will get back to you soon.');
  });
}


// Submissions page rendering and clearing
const submissionsList = document.getElementById('submissionlist');
const clearBtn = document.getElementById('clear-btn');

function renderSubmissions() {
  if (!submissionsList) return;

  const submissions = JSON.parse(localStorage.getItem('submissions')) || [];

  if (submissions.length === 0) {
    submissionsList.innerHTML = '<p class="no-data">NO SUBMISSION FOUND</p>';
    if (clearBtn) clearBtn.style.display = 'none';
    return;
  }

  if (clearBtn) clearBtn.style.display = 'block';
  submissionsList.innerHTML = submissions.map(sub => `
      <div class="submission-item">
        <p><strong>Name:</strong> ${sub.name}</p>
        <p><strong>Email:</strong> ${sub.email}</p>
        <p><strong>Message:</strong> ${sub.message}</p>
        <p class="timestamp">${sub.timestamp}</p>
      </div>
    `).join('');
}

if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all submissions?')) {
      localStorage.removeItem('submissions');
      renderSubmissions();
    }
  });
}

renderSubmissions();
  







