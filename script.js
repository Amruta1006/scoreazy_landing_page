// Header scroll effect
window.addEventListener('scroll', function () {
  const header = document.getElementById('header');
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Create floating particles
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = Math.random() * 6 + 2 + 'px';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = Math.random() * 10 + 15 + 's';
    particlesContainer.appendChild(particle);
  }
}

// FAQ Toggle Functionality
function toggleFAQ(button) {
  const answer = button.nextElementSibling;
  const icon = button.querySelector('i');
  const isActive = answer.classList.contains('active');

  // Close all FAQ answers
  document.querySelectorAll('.faq-answer').forEach((ans) => {
    ans.classList.remove('active');
  });

  // Reset all FAQ icons
  document.querySelectorAll('.faq-question i').forEach((i) => {
    i.className = 'fas fa-plus';
  });

  // Reset all FAQ question active states
  document.querySelectorAll('.faq-question').forEach((q) => {
    q.classList.remove('active');
  });

  // Toggle current FAQ
  if (!isActive) {
    answer.classList.add('active');
    button.classList.add('active');
    icon.className = 'fas fa-minus';
  }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  });
});

// Enhanced scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all animation elements
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach((el) => {
  observer.observe(el);
});

// Enroll button functionality
function enrollNow() {
  // Create a more sophisticated enrollment simulation
  const modal = document.createElement('div');
  modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                backdrop-filter: blur(10px);
            `;

  modal.innerHTML = `
                <div style="
                    background: white;
                    padding: 3rem;
                    border-radius: 20px;
                    max-width: 500px;
                    text-align: center;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                ">
                    <div style="
                        width: 80px;
                        height: 80px;
                        background: linear-gradient(135deg, #6366f1, #ec4899);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 1.5rem;
                        color: white;
                        font-size: 2rem;
                    ">
                        <i class="fas fa-rocket"></i>
                    </div>
                    <h2 style="color: #0f172a; margin-bottom: 1rem;">🎉 Welcome to Scoreazy!</h2>
                    <p style="color: #64748b; margin-bottom: 2rem; line-height: 1.6;">You're about to embark on an incredible confidence transformation journey! In a real implementation, you would be redirected to our secure enrollment portal.</p>
                    <button onclick="this.parentElement.parentElement.remove()" style="
                        background: linear-gradient(135deg, #6366f1, #ec4899);
                        color: white;
                        border: none;
                        padding: 1rem 2rem;
                        border-radius: 50px;
                        font-weight: 600;
                        cursor: pointer;
                        font-size: 1.1rem;
                    ">Start My Journey</button>
                </div>
            `;

  document.body.appendChild(modal);
}

// Initialize particles and animations on load
document.addEventListener('DOMContentLoaded', function () {
  createParticles();

  // Add staggered animation delays to cards
  document.querySelectorAll('.course-card').forEach((card, index) => {
    card.style.animationDelay = index * 0.2 + 's';
  });

  document.querySelectorAll('.benefit-item').forEach((item, index) => {
    item.style.animationDelay = index * 0.15 + 's';
  });
});

// Add some dynamic interactions
document.querySelectorAll('.course-card, .benefit-item').forEach((card) => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0) scale(1)';
  });
});
