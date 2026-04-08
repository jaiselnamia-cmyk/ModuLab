// Hamburger toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });

    // Comments form
    const form = document.getElementById('commentForm');
    const commentsList = document.getElementById('commentsList');
    const commentCount = document.getElementById('commentCount');
    let comments = [];

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const message = document.getElementById('message').value.trim();
      const now = new Date();
      const date = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      comments.unshift({ name, message, date });

      renderComments();
      form.reset();
    });

    function renderComments() {
      commentCount.textContent = `(${comments.length})`;

      if (comments.length === 0) {
        commentsList.innerHTML = '<p class="no-comments">No comments yet. Be the first to leave one!</p>';
        return;
      }

      commentsList.innerHTML = comments.map(c => `
        <div class="comment-item">
          <div class="comment-header">
            <span class="comment-name">${c.name}</span>
            <span class="comment-date">${c.date}</span>
          </div>
          <p class="comment-text">${c.message}</p>
        </div>
      `).join('');
    }
// ── LIGHTBOX ──
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Close on overlay click
  lightbox.addEventListener('click', closeLightbox);

  // Prevent closing when clicking the image itself
  lightboxImg.addEventListener('click', (e) => e.stopPropagation());

  // Close button
  lightboxClose.addEventListener('click', closeLightbox);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });


// ── FEATURE CARDS → FEATURE PREVIEW ──
  const featureCards       = document.querySelectorAll('.feature-card[data-video]');
  const demoFeaturePreview = document.getElementById('demoFeaturePreview');
  const demoFeaturePlayer  = document.getElementById('demoFeaturePlayer');
  const demoFeatureTitle   = document.getElementById('demoFeatureTitle');
  const demoFeatureDesc    = document.getElementById('demoFeatureDesc');
  const demoFeatureClose   = document.getElementById('demoFeatureClose');
  let   activeFeatureCard  = null;

  const featureVideoData = {
    'demo-rfid':     { title: 'RFID Monitoring',           desc: 'See how RFID cards authenticate users, log sessions, and track attendance on the smart lab table.' },
    'demo-ioe':      { title: 'IoE Integration',           desc: 'Watch all table subsystems communicate in real time through a unified IoE network protocol.' },
    'demo-access':   { title: 'Smart Access Control',      desc: 'Role-based access in action — only authorized users can power on the table and access specific modules.' },
    'demo-realtime': { title: 'Real-Time Monitoring',      desc: 'Live sensor data — voltage, current, temperature — streamed to the dashboard in real time.' },
    'demo-safety':   { title: 'Automated Safety Controls', desc: 'The automated safety system triggers protective responses when thresholds are exceeded.' },
    'demo-modular':  { title: 'Modular Configuration',     desc: 'Plug-and-play modules rearranged to suit different electronics experiments.' },
    'demo-logging':  { title: 'Centralized Data Logging',  desc: 'All session events and sensor readings automatically saved and retrievable from the central database.' },
    'demo-power':    { title: 'Power Management',          desc: 'Smart relay-controlled power delivery to each workstation slot demonstrated in real conditions.' },
    'demo-alerts':   { title: 'Alerts & Notifications',    desc: 'Real-time push alerts sent to the Flutter app when safety thresholds are exceeded or access is denied.' },
  };

  featureCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoKey = card.dataset.video;
      const data     = featureVideoData[videoKey];
      if (!data) return;

      // Toggle off if same card clicked again
      if (activeFeatureCard === card) {
        demoFeaturePreview.classList.remove('visible');
        demoFeaturePlayer.pause();
        card.classList.remove('feature-active');
        activeFeatureCard = null;
        return;
      }

      // Set active card
      featureCards.forEach(c => c.classList.remove('feature-active'));
      card.classList.add('feature-active');
      activeFeatureCard = card;

      // Load video into feature preview
      demoFeaturePlayer.src = `videos/${videoKey}.mp4`;
      demoFeaturePlayer.load();
      demoFeaturePlayer.play();
      demoFeatureTitle.textContent = data.title;
      demoFeatureDesc.textContent  = data.desc;

      // Show the preview panel
      demoFeaturePreview.classList.add('visible');

      // Scroll to demo section
      document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });

      // Scroll into the feature preview after a short delay
      setTimeout(() => {
        demoFeaturePreview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 500);
    });
  });

  // Close feature preview
  demoFeatureClose.addEventListener('click', () => {
    demoFeaturePreview.classList.remove('visible');
    demoFeaturePlayer.pause();
    featureCards.forEach(c => c.classList.remove('feature-active'));
    activeFeatureCard = null;
  });

// ── ARCHITECTURE LAYER PREVIEWS ──
const layerData = {
      hardware: {
        title: 'Hardware Layer — Arduino Mega 2560',
        description: 'The Arduino Mega 2560 is the core embedded controller managing all physical components of the smart lab table through digital and analog I/O pins.',
        bullets: [
          'FSR Sensors — detects if components are present or missing inside the drawer',
          'GA25-370 Motor — automates drawer open/close mechanism',
          'Limit Switches — detects when drawer is fully open or fully closed',
          'LED Indicators — shows real-time status (active, locked, alert)',
          'Buzzer — sounds alarm on unauthorized drawer access or tampering',
          'LCD / 7-Segment — displays 12V battery percentage',
          'Communicates with Raspberry Pi 5 via USB Serial'
        ],
        img: `<img src="images/architecture/hardware.png" alt="Hardware Layer" class="arch-preview-img" />`
      },
      access: {
        title: 'Access Control Layer — Raspberry Pi 5',
        description: 'The Raspberry Pi 5 acts as the central bridge of the system — managing RFID-based user authentication, logging sessions, and relaying data between the Arduino and Firebase cloud.',
        bullets: [
          'RFID RC522 Reader — authenticates users via RFID card tap (connected via SPI)',
          'Session Logging — records user check-in and check-out timestamps',
          'USB Serial — receives sensor data from and sends commands to Arduino Mega',
          'Firebase Integration — pushes real-time data to cloud and listens for app commands',
          'Access Control — grants or denies drawer access based on RFID validation'
        ],
        img: `<img src="images/architecture/access.png" alt="Access Control Layer" class="arch-preview-img" />`
      },
      cloud: {
        title: 'Cloud Layer — Firebase',
        description: 'Firebase serves as the real-time cloud backbone — enabling bidirectional communication between the Raspberry Pi and the Flutter mobile app.',
        bullets: [
          'Firestore Database — stores user profiles, session records, and event logs',
          'Realtime Database — streams live table status and sensor readings to the app',
          'Firebase Authentication — manages admin and user login for the Flutter app',
          'Cloud Messaging (FCM) — delivers push notifications and alerts to mobile devices',
          'Bidirectional — RPi writes data TO Firebase; Flutter sends commands THROUGH Firebase back to RPi'
        ],
        img: `<img src="images/architecture/cloud.png" alt="Cloud Layer" class="arch-preview-img" />`
      },
      app: {
        title: 'Mobile App Layer — Flutter',
        description: 'The Flutter mobile application gives administrators and instructors full visibility and control over the smart lab table system from any Android or iOS device.',
        bullets: [
          'Real-Time Table Status — live view of drawer state, component presence, and battery level',
          'Remote Control — open/close drawer and manage power remotely through Firebase',
          'RFID User Registration — register and manage authorized user cards from the app',
          'Session History & Logs — view attendance records, session durations, and events',
          'Alerts & Notifications — receive push alerts for buzzer triggers, unauthorized access, or missing components'
        ],
        img: `<img src="images/architecture/app.png" alt="Mobile App Layer" class="arch-preview-img arch-preview-img--wide" />`
      }
    };
    const archBlocks = document.querySelectorAll('.arch-block');
    const archPreview = document.getElementById('archPreview');
    const archPreviewContent = document.getElementById('archPreviewContent');
    const archClose = document.getElementById('archClose');
    let activeBlock = null;

    archBlocks.forEach(block => {
      block.addEventListener('click', () => {
        const layer = block.dataset.layer;
        const data = layerData[layer];

        if (activeBlock === block) {
          archPreview.classList.remove('visible');
          block.classList.remove('active');
          activeBlock = null;
          return;
        }

        archBlocks.forEach(b => b.classList.remove('active'));
        block.classList.add('active');
        activeBlock = block;

        archPreviewContent.innerHTML = `
          ${data.img}
          <div class="arch-preview-text">
            <h4>${data.title}</h4>
            <p>${data.description}</p>
            <ul>
              ${data.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `;

        // Attach lightbox to the rendered image
        const previewImg = archPreviewContent.querySelector('.arch-preview-img');
        if (previewImg) {
          previewImg.addEventListener('click', () => {
            openLightbox(previewImg.src, previewImg.alt);
          });
        }

        archPreview.classList.add('visible');
        archPreview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    archClose.addEventListener('click', () => {
      archPreview.classList.remove('visible');
      if (activeBlock) {
        activeBlock.classList.remove('active');
        activeBlock = null;
      }
    });    

    // Scroll fade-in
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    // Arch overview image lightbox
    document.querySelectorAll('.arch-lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
      openLightbox(img.src, img.alt);
      });
    });