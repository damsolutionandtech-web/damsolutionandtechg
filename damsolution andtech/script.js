const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');
const siteHeader = document.querySelector('.site-header');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    navLinks.forEach((item) => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
    if (siteNav.classList.contains('open')) {
      siteNav.classList.remove('open');
    }
  });
});

// Hide header on scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  
  if (currentScroll > lastScrollTop && currentScroll > 100) {
    // Scrolling down
    siteHeader.classList.add('hidden');
  } else {
    // Scrolling up
    siteHeader.classList.remove('hidden');
  }
  
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// Login Modal
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');
const submitPopup = document.getElementById('submitPopup');

// Show modal on page load
window.addEventListener('load', () => {
  loginModal.style.display = 'flex';
});

// Close modal when close button is clicked
closeModal.addEventListener('click', () => {
  loginModal.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (event) => {
  if (event.target === loginModal) {
    loginModal.style.display = 'none';
  }
});

// Handle form submission
const teamSection = document.getElementById('team');
const subscriptionSection = document.getElementById('subscription');
const mainActionBtn = document.getElementById('mainActionBtn');
const submitImagePopup = document.getElementById('submitImagePopup');
const closeSubmitImagePopup = document.getElementById('closeSubmitImagePopup');
const submitVideoPopup = document.getElementById('submitVideoPopup');
const closeSubmitVideoPopup = document.getElementById('closeSubmitVideoPopup');
const submitVideo = document.getElementById('submitVideo');
const unlockNote = document.querySelector('.unlock-note');
const bgVideo = document.getElementById('bgVideo');

// Ensure no site audio plays: background audio element removed and videos are muted via attributes

// Google OAuth Callback Handler
function handleCredentialResponse(response) {
  // response.credential is a JWT token from Google
  const token = response.credential;
  
  // Decode the JWT to extract user info (without verification for client-side demo)
  const parts = token.split('.');
  const decoded = JSON.parse(atob(parts[1]));
  
  // Extract email and name from Google profile
  const googleEmail = decoded.email || '';
  const googleName = decoded.name || '';
  
  if (!googleEmail || !googleName) {
    alert('Could not retrieve your Google profile information.');
    return;
  }
  
  // Close login modal and show project info modal
  loginModal.style.display = 'none';
  
  // Pre-fill the project info form with Google data
  document.getElementById('googleEmail').value = googleEmail;
  document.getElementById('googleName').value = googleName;
  
  // Show the project info modal
  const googleProjectModal = document.getElementById('googleProjectModal');
  if (googleProjectModal) {
    googleProjectModal.style.display = 'flex';
  }
}

// Local-only form handling (PHP/SQL removed)
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const policyCheckbox = document.getElementById('policyAccepted');

    if (!policyCheckbox || !policyCheckbox.checked) {
      alert('Please accept the policy before submitting.');
      return;
    }

    // No server — store locally in sessionStorage for UX only
    const submissions = JSON.parse(sessionStorage.getItem('submissions') || '[]');
    submissions.push({ email: 'damsolutionandtech@gmail.com', created_at: new Date().toISOString() });
    sessionStorage.setItem('submissions', JSON.stringify(submissions));

    loginModal.style.display = 'none';
    loginForm.reset();
    showSubmissionSuccess();
  });
}

function showSubmissionSuccess() {
  if (teamSection) teamSection.style.display = 'block';
  if (subscriptionSection) subscriptionSection.style.display = 'block';
  if (mainActionBtn) {
    mainActionBtn.textContent = 'Book Subscription';
    mainActionBtn.href = '#';
    mainActionBtn.classList.remove('disabled');
    mainActionBtn.setAttribute('aria-disabled', 'false');
  }
  if (unlockNote) {
    unlockNote.textContent = 'UNLOCKED';
  }

  if (bgVideo) {
    const bgSource = bgVideo.querySelector('source');
    if (bgSource) {
      bgSource.src = 'fastvidl-video.mp4';
      bgVideo.load();
    }
    bgVideo.style.display = 'block';
    bgVideo.play().catch(() => {});
    document.body.style.backgroundImage = 'none';
  }

  if (submitVideoPopup) {
    submitVideoPopup.style.display = 'flex';
    document.body.classList.add('video-active');
    if (submitVideo) {
      // Ensure the submission video is muted (video file may still contain an audio track)
      submitVideo.muted = true;
      submitVideo.currentTime = 0;
      submitVideo.play().catch(() => {});
      submitVideo.onended = () => {
        if (submitVideoPopup) {
          submitVideoPopup.style.display = 'none';
        }
        document.body.classList.remove('video-active');
        if (bgVideo) {
          const bgSource = bgVideo.querySelector('source');
          if (bgSource) {
            bgSource.src = 'fastvidl-video.mp4';
            bgVideo.load();
          }
          bgVideo.style.display = 'block';
          bgVideo.play().catch(() => {});
          // No background audio to resume (site audio disabled)
        }
        document.body.style.backgroundImage = 'none';
        window.location.hash = '#home';
      };
    } else {
      setTimeout(() => {
        if (submitVideoPopup) {
          submitVideoPopup.style.display = 'none';
        }
        document.body.classList.remove('video-active');
        window.location.hash = '#home';
      }, 3000);
    }
  }
}

if (closeSubmitImagePopup) {
  closeSubmitImagePopup.addEventListener('click', () => {
    if (submitImagePopup) {
      submitImagePopup.style.display = 'none';
    }
  });
}

if (closeSubmitVideoPopup) {
  closeSubmitVideoPopup.addEventListener('click', () => {
    if (submitVideoPopup) {
      submitVideoPopup.style.display = 'none';
    }
    if (submitVideo) {
      submitVideo.pause();
    }
    document.body.classList.remove('video-active');
    // No background audio to resume (site audio disabled)
  });
}

if (mainActionBtn) {
  mainActionBtn.addEventListener('click', (event) => {
    if (mainActionBtn.classList.contains('disabled') || mainActionBtn.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    if (submitImagePopup) {
      submitImagePopup.style.display = 'flex';
    }
  });
}

window.addEventListener('click', (event) => {
  if (event.target === submitImagePopup) {
    submitImagePopup.style.display = 'none';
  }
    if (event.target === submitVideoPopup) {
    submitVideoPopup.style.display = 'none';
    if (submitVideo) {
      submitVideo.pause();
    }
    document.body.classList.remove('video-active');
    // No background audio to resume (site audio disabled)
  }
});

// Google Project Info Form Handler
const googleProjectModal = document.getElementById('googleProjectModal');
const googleProjectForm = document.getElementById('googleProjectForm');
const closeGoogleProjectModal = document.getElementById('closeGoogleProjectModal');

if (googleProjectForm) {
  googleProjectForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('googleEmail').value.trim();
    const name = document.getElementById('googleName').value.trim();
    const projectInfo = document.getElementById('googleProjectInfo').value.trim();

    if (!email || !name || !projectInfo) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    // Store submission locally in sessionStorage
    const submissions = JSON.parse(sessionStorage.getItem('submissions') || '[]');
    submissions.push({ 
      email, 
      name, 
      projectInfo, 
      signupMethod: 'Google OAuth',
      created_at: new Date().toISOString() 
    });
    sessionStorage.setItem('submissions', JSON.stringify(submissions));

    // Close modal and show success
    googleProjectModal.style.display = 'none';
    googleProjectForm.reset();
    showSubmissionSuccess();
  });
}

if (closeGoogleProjectModal) {
  closeGoogleProjectModal.addEventListener('click', () => {
    if (googleProjectModal) {
      googleProjectModal.style.display = 'none';
    }
    if (googleProjectForm) {
      googleProjectForm.reset();
    }
  });
}

// Close Google project modal when clicking outside
window.addEventListener('click', (event) => {
  if (event.target === googleProjectModal) {
    googleProjectModal.style.display = 'none';
    if (googleProjectForm) {
      googleProjectForm.reset();
    }
  }
});

