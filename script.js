/**
 * गृहप्रवेश व वाढदिवस समारंभ | Digital Invitation Interactive Engine
 * Mulebar Family - 03 October 2026
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. CONSTANTS & EVENT DETAILS
  // =========================================================================
  const EVENT_DETAILS = {
    title: 'गृहप्रवेश व वाढदिवस समारंभ',
    birthdayPerson: 'साजिरी राकेश मुळेबर',
    dateMarathi: '०३ ऑक्टोबर २०२६',
    targetTimestamp: new Date('2026-10-03T18:00:00+05:30').getTime(),
    venue: 'Flat No. 301, Narayana Enclave, Wadi Dhaba, नागपूर',
    hosts: 'श्रीमती ललिता दिवाकर मुळेबर व श्रीमती स्नेहा राकेश मुळेबर'
  };

  // =========================================================================
  // 2. TOAST NOTIFICATION SYSTEM
  // =========================================================================
  const toastEl = document.getElementById('toast-notification');
  let toastTimer = null;

  function showToast(message, duration = 3000) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration);
  }

  // =========================================================================
  // 3. AUDIO SYSTEM (Ganesh Vandana MP3 Playback + Fallback Synthesizer)
  // =========================================================================
  class InvitationAudioManager {
    constructor() {
      this.audioEl = document.getElementById('bg-audio');
      this.isPlaying = false;
      this.hasUserInteracted = false;
      this.synth = new FestiveAudioSynth();

      if (this.audioEl) {
        this.audioEl.volume = 0.85;
        this.audioEl.addEventListener('play', () => {
          this.isPlaying = true;
          this.updateUI(true);
        });
        this.audioEl.addEventListener('pause', () => {
          this.isPlaying = false;
          this.updateUI(false);
        });
      }
    }

    updateUI(playing) {
      const musicBtn = document.getElementById('music-toggle-btn');
      if (musicBtn) {
        if (playing) {
          musicBtn.classList.add('playing');
        } else {
          musicBtn.classList.remove('playing');
        }
      }
    }

    play() {
      if (this.audioEl) {
        const playPromise = this.audioEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              this.isPlaying = true;
              this.updateUI(true);
            })
            .catch(() => {
              // Fallback to Web Audio synth if MP3 playback is restricted
              this.synth.start();
              this.isPlaying = true;
              this.updateUI(true);
            });
        }
      } else {
        this.synth.start();
        this.isPlaying = true;
        this.updateUI(true);
      }
    }

    pause() {
      if (this.audioEl) {
        this.audioEl.pause();
      }
      this.synth.stop();
      this.isPlaying = false;
      this.updateUI(false);
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
        showToast('🔇 संगीत बंद (Music Paused)');
        return false;
      } else {
        this.play();
        showToast('🎶 संगीत सुरू (Music Playing)');
        return true;
      }
    }

    playChime() {
      this.synth.playTempleChime();
    }

    playPopper() {
      this.synth.playPopperSound();
    }
  }

  // Web Audio Fallback Synthesizer & SFX
  class FestiveAudioSynth {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.masterGain = null;
      this.droneOsc1 = null;
      this.droneOsc2 = null;
      this.melodyTimer = null;
      
      this.scale = [220.00, 247.50, 275.00, 330.00, 371.25, 440.00, 495.00, 550.00];
      this.melodyPattern = [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 5, 4, 3, 2, 0, 3, 4, 5, 6, 7, 5, 4, 3, 4, 3, 2, 1, 0];
      this.patternIndex = 0;
    }

    init() {
      if (this.ctx) return;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    startDrone() {
      if (!this.ctx) this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const droneGain = this.ctx.createGain();
      droneGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      droneGain.connect(this.masterGain);

      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc1.type = 'sine';
      this.droneOsc1.frequency.setValueAtTime(110.00, this.ctx.currentTime);
      this.droneOsc1.connect(droneGain);
      this.droneOsc1.start();

      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = 'triangle';
      this.droneOsc2.frequency.setValueAtTime(165.00, this.ctx.currentTime);
      this.droneOsc2.connect(droneGain);
      this.droneOsc2.start();
    }

    playMelodyNote() {
      if (!this.isPlaying || !this.ctx) return;

      const noteIdx = this.melodyPattern[this.patternIndex];
      const freq = this.scale[noteIdx];
      this.patternIndex = (this.patternIndex + 1) % this.melodyPattern.length;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + 0.35);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.12, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.6);

      const nextDelay = (this.patternIndex % 4 === 0) ? 650 : 380;
      this.melodyTimer = setTimeout(() => this.playMelodyNote(), nextDelay);
    }

    playTempleChime() {
      if (!this.ctx) this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const chimeFreqs = [523.25, 659.25, 783.99, 1046.50];
      
      chimeFreqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.08);

        gain.gain.setValueAtTime(0.001, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.15, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.2);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 1.3);
      });
    }

    playPopperSound() {
      if (!this.ctx) this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.15);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    start() {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.isPlaying = true;
      this.startDrone();
      this.playMelodyNote();
    }

    stop() {
      this.isPlaying = false;
      if (this.melodyTimer) clearTimeout(this.melodyTimer);
      if (this.droneOsc1) {
        try { this.droneOsc1.stop(); this.droneOsc1.disconnect(); } catch (e) {}
        this.droneOsc1 = null;
      }
      if (this.droneOsc2) {
        try { this.droneOsc2.stop(); this.droneOsc2.disconnect(); } catch (e) {}
        this.droneOsc2 = null;
      }
    }
  }

  const audioManager = new InvitationAudioManager();

  // =========================================================================
  // 4. FALLING RED HEARTS CANVAS SIMULATION (Small Red Love Symbols)
  // =========================================================================
  class HeartsCanvas {
    constructor() {
      this.canvas = document.getElementById('petals-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.hearts = [];
      this.numHearts = window.innerWidth < 600 ? 28 : 50;
      this.isRunning = true;
      this.animationFrame = null;

      this.colors = [
        '#FF0033', // Pure Bright Red
        '#E60026', // Crimson Red
        '#FF1744', // Vivid Rose Red
        '#D50000', // Deep Royal Red
        '#FF2A55', // Radiant Red
        '#C2185B', // Ruby Red
        '#E53935'  // Warm Festive Red
      ];

      this.init();
    }

    init() {
      this.resize();
      window.addEventListener('resize', () => this.resize());
      
      for (let i = 0; i < this.numHearts; i++) {
        this.hearts.push(this.createHeart(true));
      }
      this.animate();
    }

    resize() {
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
    }

    createHeart(randomY = false) {
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -15 - Math.random() * 40,
        size: Math.random() * 6 + 6,
        color: color,
        opacity: Math.random() * 0.4 + 0.6,
        speedX: (Math.random() - 0.5) * 1.2,
        speedY: Math.random() * 1.3 + 0.9,
        rotation: (Math.random() - 0.5) * 45,
        rotSpeed: (Math.random() - 0.5) * 1.5,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.03 + 0.015,
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.04 + 0.02
      };
    }

    drawHeart(h) {
      this.ctx.save();
      this.ctx.translate(h.x, h.y);
      this.ctx.rotate((h.rotation * Math.PI) / 180);
      this.ctx.scale(Math.sin(h.flip) * 0.7 + 0.3, 1);
      this.ctx.globalAlpha = h.opacity;

      const s = h.size;
      this.ctx.beginPath();
      this.ctx.moveTo(0, s * 0.3);
      this.ctx.bezierCurveTo(-s * 0.6, -s * 0.5, -s * 1.1, s * 0.3, 0, s * 1.15);
      this.ctx.bezierCurveTo(s * 1.1, s * 0.3, s * 0.6, -s * 0.5, 0, s * 0.3);
      this.ctx.closePath();

      this.ctx.fillStyle = h.color;
      this.ctx.shadowColor = 'rgba(255, 23, 68, 0.4)';
      this.ctx.shadowBlur = 3;
      this.ctx.fill();

      this.ctx.restore();
    }

    burstHearts(originX, originY) {
      const count = 35;
      for (let i = 0; i < count; i++) {
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 8 + 4;
        this.hearts.push({
          x: originX || this.width / 2,
          y: originY || this.height / 2,
          size: Math.random() * 7 + 7,
          color: color,
          opacity: 1,
          speedX: Math.cos(angle) * velocity,
          speedY: Math.sin(angle) * velocity - 3,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 6,
          swayPhase: 0,
          swaySpeed: 0.05,
          flip: Math.random() * Math.PI,
          flipSpeed: Math.random() * 0.08 + 0.04
        });
      }
    }

    animate() {
      if (!this.isRunning) return;

      this.ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.hearts.length; i++) {
        const h = this.hearts[i];
        h.swayPhase += h.swaySpeed;
        h.x += h.speedX + Math.sin(h.swayPhase) * 0.8;
        h.y += h.speedY;
        h.rotation += h.rotSpeed;
        h.flip += h.flipSpeed;

        this.drawHeart(h);

        if (h.y > this.height + 25 || h.x < -30 || h.x > this.width + 30) {
          if (this.hearts.length > this.numHearts) {
            this.hearts.splice(i, 1);
            i--;
          } else {
            Object.assign(h, this.createHeart(false));
          }
        }
      }

      this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    toggle() {
      this.isRunning = !this.isRunning;
      if (this.isRunning) {
        this.animate();
        showToast('❤️ प्रेमाचा वर्षाव सुरू (Hearts Shower On)');
      } else {
        cancelAnimationFrame(this.animationFrame);
        this.ctx.clearRect(0, 0, this.width, this.height);
        showToast('❤️ प्रेमाचा वर्षाव बंद (Hearts Shower Off)');
      }
      return this.isRunning;
    }
  }

  let heartsSim = null;

  // =========================================================================
  // 5. OPENING SCREEN & ENVELOPE UNROLL INTERACTION
  // =========================================================================
  function setupOpeningScreen() {
    const openingScreen = document.getElementById('opening-screen');
    const openCardBtn = document.getElementById('open-card-btn');

    if (!openingScreen || !openCardBtn) return;

    openCardBtn.addEventListener('click', () => {
      // Play temple chime sound effect
      audioManager.playChime();

      // Confetti burst of love hearts
      if (heartsSim) {
        heartsSim.burstHearts(window.innerWidth / 2, window.innerHeight / 2);
      }

      // Unfold the envelope smoothly
      openingScreen.classList.add('unfolded');

      // Start the background music (Ganesh Vandana) when entering main page
      setTimeout(() => {
        audioManager.play();
      }, 300);

      showToast('🎉 सस्नेह स्वागतम्! (Welcome)');
    });
  }

  // =========================================================================
  // 6. LIVE COUNTDOWN TIMER (03 October 2026 IST)
  // =========================================================================
  function setupCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function padZero(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function updateTimer() {
      const now = new Date().getTime();
      const distance = EVENT_DETAILS.targetTimestamp - now;

      if (distance < 0) {
        daysEl.textContent = '००';
        hoursEl.textContent = '००';
        minutesEl.textContent = '००';
        secondsEl.textContent = '००';
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.textContent = padZero(days);
      hoursEl.textContent = padZero(hours);
      minutesEl.textContent = padZero(minutes);
      secondsEl.textContent = padZero(seconds);
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // =========================================================================
  // 7. BIRTHDAY CANDLE BLOW & BLESSING COUNTER
  // =========================================================================
  function setupBirthdayInteractions() {
    const blowBtn = document.getElementById('blow-candle-btn');
    const mainCandle = document.getElementById('main-candle');
    const hintText = document.getElementById('candle-hint-text');
    const blessBtn = document.getElementById('give-blessing-btn');
    const counterEl = document.getElementById('blessings-counter');

    let currentBlessings = parseInt(localStorage.getItem('mulebar_blessings_count') || '108', 10);
    if (counterEl) counterEl.textContent = currentBlessings;

    if (blowBtn && mainCandle) {
      blowBtn.addEventListener('click', () => {
        mainCandle.classList.toggle('blown');
        const isBlown = mainCandle.classList.contains('blown');

        if (isBlown) {
          audioManager.playPopper();
          if (heartsSim) {
            const rect = blowBtn.getBoundingClientRect();
            heartsSim.burstHearts(rect.left + rect.width / 2, rect.top);
          }
          blowBtn.innerHTML = '<span>✨ मेणबत्ती पुन्हा पेटवा</span>';
          if (hintText) hintText.textContent = '🎉 साजिरीला वाढदिवसाच्या अनंत शुभेच्छा!';
          
          currentBlessings += 1;
          localStorage.setItem('mulebar_blessings_count', currentBlessings);
          if (counterEl) counterEl.textContent = currentBlessings;

          showToast('🎂 साजिरीला वाढदिवसाचे शुभाशीर्वाद मिळाले! धन्यवाद!');
        } else {
          blowBtn.innerHTML = '<span>🎂 मेणबत्ती विझवा व आशीर्वाद द्या!</span>';
          if (hintText) hintText.textContent = '👆 बटणावर क्लिक करून साजिरीला डिजिटल शुभेच्छा द्या!';
          showToast('🕯️ मेणबत्ती पुन्हा प्रज्वलित केली!');
        }
      });
    }

    if (blessBtn) {
      blessBtn.addEventListener('click', () => {
        audioManager.playChime();
        currentBlessings += 1;
        localStorage.setItem('mulebar_blessings_count', currentBlessings);
        if (counterEl) counterEl.textContent = currentBlessings;
        if (heartsSim) {
          const rect = blessBtn.getBoundingClientRect();
          heartsSim.burstHearts(rect.left + rect.width / 2, rect.top);
        }
        showToast('❤️ आपले प्रेम व आशीर्वाद स्वीकारले आहेत!');
      });
    }
  }

  // =========================================================================
  // 8. BACK TO TOP BUTTON
  // =========================================================================
  function setupActions() {
    const backToTopBtn = document.getElementById('back-to-top-btn');

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // =========================================================================
  // 9. FLOATING CONTROLS (Music, WhatsApp Share, Language)
  // =========================================================================
  function setupFloatingControls() {
    const musicBtn = document.getElementById('music-toggle-btn');
    const shareBtn = document.getElementById('share-quick-btn');
    const langBtn = document.getElementById('lang-toggle-btn');
    const langLabel = document.getElementById('lang-label');
    const subtitles = document.querySelectorAll('.subtitle-text');

    if (musicBtn) {
      musicBtn.addEventListener('click', () => {
        audioManager.toggle();
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const shareUrl = window.location.href;
        const shareText = `🕉️ *शुभ मंगलम्* 🕉️\n\nनवीन वास्तूच्या शुभ प्रवेशाचा मंगल सोहळा आणि साजिरीच्या वाढदिवसाच्या आनंदाचा सुंदर मिलाफ!\n\nसस्नेह निमंत्रण:\nगृहप्रवेश व साजिरीचा वाढदिवस समारंभ 🎉🏡\n\n📅 दिनांक: ०३ ऑक्टोबर २०२६ (शनिवार)\n⏰ स्नेहभोजन: सायंकाळी ०६.०० वा. पासून\n📍 ठिकाण: Flat No. 301, Narayana Enclave, Wadi Dhaba, नागपूर\n\nआपण सहकुटुंब उपस्थित राहून प्रेम व आशीर्वाद द्यावे ही नम्र विनंती.\n- मुळेबर परिवार\n\n👉 डिजिटल आमंत्रण पत्रिका पाहण्यासाठी येथे क्लिक करा: \n${shareUrl}`;

        const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
        window.open(whatsappUrl, '_blank');
        showToast('📲 WhatsApp उघडत आहे...');
      });
    }

    let isEnglish = false;
    if (langBtn && langLabel) {
      langBtn.addEventListener('click', () => {
        isEnglish = !isEnglish;
        langLabel.textContent = isEnglish ? 'MR' : 'EN';
        subtitles.forEach(el => {
          el.style.display = isEnglish ? 'block' : 'none';
        });
        showToast(isEnglish ? 'English Subtitles Enabled' : 'मराठी भाषा प्राधान्य');
      });
    }
  }

  // =========================================================================
  // INITIALIZATION ON DOM READY
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    heartsSim = new HeartsCanvas();
    setupOpeningScreen();
    setupCountdown();
    setupBirthdayInteractions();
    setupActions();
    setupFloatingControls();
  });

})();
