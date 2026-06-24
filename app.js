document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  // Set theme from localStorage or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // Header Scroll Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Scroll Active Links
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // Checklist & Progress Tracker
  const checkboxes = document.querySelectorAll('.step-checklist input[type="checkbox"]');
  const progressFill = document.querySelector('.progress-fill');
  const progressPct = document.querySelector('.progress-pct');
  const sidebarSteps = document.querySelectorAll('.progress-step-item');

  function updateProgress() {
    const total = checkboxes.length;
    const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
    const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;
    
    // Update main progress bar
    progressFill.style.width = `${percentage}%`;
    progressPct.textContent = `${percentage}%`;
    
    // Update individual step states in the sidebar card
    // We group checklist items by step (assume 2 items per step for tracking)
    // Step 1: index 0-1
    // Step 2: index 2-3
    // Step 3: index 4-5
    // Step 4: index 6-7
    // Step 5: index 8-9
    for (let stepIndex = 0; stepIndex < 5; stepIndex++) {
      const startIndex = stepIndex * 2;
      const cb1 = checkboxes[startIndex];
      const cb2 = checkboxes[startIndex + 1];
      
      const stepItem = sidebarSteps[stepIndex];
      if (stepItem) {
        if (cb1 && cb2 && cb1.checked && cb2.checked) {
          stepItem.classList.add('completed');
        } else {
          stepItem.classList.remove('completed');
        }
      }
    }
  }

  // Bind checkbox changes
  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateProgress);
  });
  
  // Initial check
  updateProgress();

  // Copy to Clipboard Utility
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  
  window.copyText = function(text, message = 'คัดลอกลงคลิปบอร์ดแล้ว!') {
    navigator.clipboard.writeText(text).then(() => {
      toastText.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }).catch(err => {
      console.error('Could not copy text: ', err);
    });
  };

  // Step 3 Interactive Prompt Builder (4Ds)
  const builderTopic = document.getElementById('builder-topic');
  const builderAudience = document.getElementById('builder-audience');
  const builderTone = document.getElementById('builder-tone');
  const promptOutput = document.getElementById('prompt-output');
  const copyBuilderBtn = document.getElementById('copy-builder-btn');
  
  function generatePrompt() {
    const topic = builderTopic.value.trim();
    const audience = builderAudience.value;
    const tone = builderTone.value;
    
    if (!topic) {
      promptOutput.innerHTML = `<span class="output-placeholder">// กรุณาระบุหัวข้อธรรมะเพื่อสร้าง Prompt อัจฉริยะตามหลัก 4Ds...</span>`;
      copyBuilderBtn.style.display = 'none';
      return;
    }
    
    copyBuilderBtn.style.display = 'flex';
    
    let roleText = 'คุณเป็นนักวิชาการด้านพระพุทธศาสนาและนักเผยแผ่ธรรมะผู้เชี่ยวชาญการสื่อสาร';
    let dataText = `โดยใช้ข้อมูลจากพระไตรปิฎกและหลักธรรมทางศาสนาในหัวข้อเรื่อง "${topic}" เป็นฐานข้อมูลสำคัญ`;
    let directionText = `เป้าหมายคือให้คุณร่างโครงร่างบทเทศนาหรือบทความธรรมสำหรับกลุ่มผู้ฟัง "${audience}"`;
    let detailText = `เขียนให้มีความยาวประมาณ 1-2 หน้ากระดาษ ใช้ภาษาและโทนเสียงแบบ "${tone}" มีโครงสร้างการนำเสนอที่ดึงดูดใจ และสรุปแนวทางปฏิบัติตามหลักธรรมดังกล่าวที่เข้าใจง่ายและใช้ในชีวิตจริงได้ทันที`;
    
    const formattedPrompt = `[Definition/Role]: ${roleText}\n[Data]: ${dataText}\n[Direction]: ${directionText}\n[Detail]: ${detailText}`;
    
    promptOutput.textContent = formattedPrompt;
    
    // Bind click to copy the generated prompt
    copyBuilderBtn.onclick = () => {
      copyText(formattedPrompt, 'คัดลอก Prompt 4Ds แล้ว!');
    };
  }
  
  builderTopic.addEventListener('input', generatePrompt);
  builderAudience.addEventListener('change', generatePrompt);
  builderTone.addEventListener('change', generatePrompt);
  
  // Initial run
  generatePrompt();

  // Step 4 Flipbook logic
  const flipPages = [
    {
      num: 'หน้า 1 / 3',
      text: 'กาลครั้งหนึ่งนานมาแล้ว ณ ป่าใหญ่อันร่มรื่น ลูกลิงน้อยตัวหนึ่งชื่อว่า "จุ่น" เป็นลิงที่ซุกซนและใจร้อนมาก เวลาอยากได้ผลไม้อะไร ก็จะร้องโวยวายและแย่งชิงจากเพื่อนๆ เสมอ...',
      illus: 'ภาพประกอก: ลูกลิงจุ่นผู้แสนซนกำลังปีนป่ายต้นไม้ด้วยสีหน้ากระวนกระวาย'
    },
    {
      num: 'หน้า 2 / 3',
      text: 'วันหนึ่ง คุณยายเต่าผู้ใจดีเห็นจุ่นกำลังโมโหที่เก็บกล้วยไม่ได้ คุณยายเต่าจึงยิ้มและพูดว่า "จุ่นเอ๋ย ความโกรธเหมือนไฟที่เผาใจเราให้ร้อนรุ่ม ลองหลับตาลง หายใจเข้าลึกๆ สิลูก ความอดทน (ขันติ) จะทำให้ใจเจ้าสงบและเก็บผลไม้ได้สำเร็จนะ"',
      illus: 'ภาพประกอบ: คุณยายเต่าท่าทางอบอุ่นกำลังชี้ชวนให้ลูกลิงจุ่นนั่งสมาธิใต้ต้นโพธิ์ใหญ่'
    },
    {
      num: 'หน้า 3 / 3',
      text: 'จุ่นลองทำตามคำแนะนำของคุณยายเต่า เขาหลับตาลงและหายใจเข้าออกอย่างช้าๆ เมื่อใจสงบลง จุ่นก็พบวิธีสอยกล้วยได้ง่ายดายโดยไม่ต้องโมโห ตั้งแต่นั้นมา จุ่นกลายเป็นลิงที่มีขันติและแบ่งปันผลไม้ให้เพื่อนๆ เสมอมา',
      illus: 'ภาพประกอบ: ลูกลิงจุ่นยิ้มแย้มแจ่มใสและยื่นผลกล้วยแบ่งปันให้กับลูกกระต่าย'
    }
  ];
  
  let currentFlipPage = 0;
  const flipPageNum = document.getElementById('flip-page-num');
  const flipText = document.getElementById('flip-text');
  const flipIllus = document.getElementById('flip-illus');
  const flipPrev = document.getElementById('flip-prev');
  const flipNext = document.getElementById('flip-next');
  
  function updateFlipbook() {
    const page = flipPages[currentFlipPage];
    
    // Apply animation effect by fading out and in
    const flipbox = document.querySelector('.flipbook-page');
    flipbox.style.opacity = '0';
    
    setTimeout(() => {
      flipPageNum.textContent = page.num;
      flipText.textContent = page.text;
      flipIllus.textContent = page.illus;
      flipbox.style.opacity = '1';
    }, 250);
  }
  
  flipPrev.addEventListener('click', () => {
    if (currentFlipPage > 0) {
      currentFlipPage--;
      updateFlipbook();
    }
  });
  
  flipNext.addEventListener('click', () => {
    if (currentFlipPage < flipPages.length - 1) {
      currentFlipPage++;
      updateFlipbook();
    }
  });

  // Step 5 Video Player Simulation
  const videoScreen = document.querySelector('.video-bg-placeholder');
  const playCenterBtn = document.getElementById('play-center-btn');
  const videoPlayBtn = document.getElementById('video-play-btn');
  const videoTimelineFill = document.querySelector('.video-timeline-fill');
  const videoStatusText = document.getElementById('video-status-text');
  const videoStatusLabel = document.querySelector('.video-status-label');
  const modeBtns = document.querySelectorAll('.video-switch-mode .mode-btn');
  
  let isPlaying = false;
  let videoProgressInterval;
  let videoProgressPct = 0;
  let videoMode = 'raw'; // 'raw' or 'ai-enhanced'
  
  function toggleVideo() {
    isPlaying = !isPlaying;
    if (isPlaying) {
      // Play
      playCenterBtn.style.display = 'none';
      videoPlayBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
      
      videoStatusLabel.classList.add('ready');
      if (videoMode === 'raw') {
        videoStatusText.textContent = 'Playing: Raw footage (1080p)';
        videoScreen.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e1b4b 100%)';
      } else {
        videoStatusText.textContent = 'Playing: AI-Enhanced Video (Subtitles & Noise Cancelled)';
        videoScreen.style.background = 'linear-gradient(135deg, #059669 0%, #064e3b 100%)';
      }
      
      // Progress simulation
      videoProgressInterval = setInterval(() => {
        if (videoProgressPct < 100) {
          videoProgressPct += 1;
          videoTimelineFill.style.width = `${videoProgressPct}%`;
        } else {
          // Finished
          clearInterval(videoProgressInterval);
          isPlaying = false;
          videoProgressPct = 0;
          videoTimelineFill.style.width = '0%';
          playCenterBtn.style.display = 'flex';
          videoPlayBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
          videoStatusLabel.classList.remove('ready');
          videoStatusText.textContent = 'Video Ended';
        }
      }, 150);
    } else {
      // Pause
      clearInterval(videoProgressInterval);
      playCenterBtn.style.display = 'flex';
      videoPlayBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
      videoStatusText.textContent = 'Paused';
    }
  }
  
  playCenterBtn.addEventListener('click', toggleVideo);
  videoPlayBtn.addEventListener('click', toggleVideo);
  
  // Switch video modes
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const newMode = btn.getAttribute('data-mode');
      if (videoMode !== newMode) {
        videoMode = newMode;
        
        // Reset player
        clearInterval(videoProgressInterval);
        isPlaying = false;
        videoProgressPct = 0;
        videoTimelineFill.style.width = '0%';
        playCenterBtn.style.display = 'flex';
        videoPlayBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
        videoStatusLabel.classList.remove('ready');
        
        if (videoMode === 'raw') {
          videoStatusText.textContent = 'Status: Raw footage ready';
          videoScreen.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e1b4b 100%)';
          videoScreen.querySelector('span').textContent = 'Raw Footage (Before AI)';
        } else {
          videoStatusText.textContent = 'Status: AI-Enhanced ready';
          videoScreen.style.background = 'linear-gradient(135deg, #059669 0%, #064e3b 100%)';
          videoScreen.querySelector('span').textContent = 'AI-Enhanced & Subtitled Video';
        }
      }
    });
  });

  // Step 5 Timeline/Roadmap interactions
  const timelineNodes = document.querySelectorAll('.timeline-node');
  
  timelineNodes.forEach((node, index) => {
    node.addEventListener('click', () => {
      timelineNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      
      // Trigger toast with simple tip
      const stages = ['Pre-production: เขียนโครงเรื่อง วางสคริปต์วิดีโอด้วย AI', 'Production: ถ่ายทำฟุตเทจ ควบคุมเสียงและการจัดแสง', 'Post-Production: ตัดต่อ ใส่เอฟเฟกต์ และให้ AI เจนคำบรรยายภาษาไทย'];
      copyText('', stages[index]);
    });
  });
});
