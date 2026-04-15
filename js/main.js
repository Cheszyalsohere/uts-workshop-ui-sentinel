/* ================================================
   SENTINEL — Main JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Terminal Typing Animation ----------
  const terminalOutput = document.getElementById('terminalOutput');

  const lines = [
    { text: '[INFO] Initializing SENTINEL engine v4.2.1...', type: 'line' },
    { text: '[INFO] Loading threat database... 2,847,193 signatures', type: 'line' },
    { text: '[SCAN] Scanning 14 endpoints across 3 regions...', type: 'line' },
    { text: '[WARN] Suspicious activity detected on port 443', type: 'line-warn' },
    { text: '[OK]   Threat neutralized — SQL injection blocked', type: 'line-success' },
    { text: '[OK]   All endpoints secure. Scan complete.', type: 'line-success' },
  ];

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) return;

    const { text, type } = lines[lineIndex];
    const div = document.createElement('div');
    div.className = type;
    terminalOutput.appendChild(div);

    let charIndex = 0;

    function typeChar() {
      if (charIndex < text.length) {
        div.textContent += text.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 18);
      } else {
        lineIndex++;
        setTimeout(typeLine, 400);
      }
    }

    typeChar();
  }

  // Start typing after a short delay
  setTimeout(typeLine, 800);


  // ---------- Navbar Background on Scroll ----------
  const navbar = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  // ---------- Signup Form Handler ----------
  const signupForm = document.getElementById('signupForm');

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const btn = signupForm.querySelector('button[type="submit"]');

    btn.textContent = 'Creating account...';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      btn.textContent = 'Welcome aboard!';
      btn.style.background = '#059669';

      setTimeout(() => {
        btn.textContent = 'Start Free Trial';
        btn.style.background = '';
        btn.disabled = false;
        signupForm.reset();
      }, 2000);
    }, 1500);
  });

});
