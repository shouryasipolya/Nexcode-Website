function loadTab(type){
  const section = document.getElementById('main-section');
  let content = "";

 if(type === "subject"){
  section.innerHTML = `
    <h2>📘 Subjects Portal</h2>

    <div class="subjects-grid">
      <div class="subject-card" onclick="openSubject('ds')">
        💻 Data Structures
      </div>

      <div class="subject-card" onclick="openSubject('os')">
        🧠 Operating System
      </div>

      <div class="subject-card" onclick="openSubject('cn')">
        🌐 Computer Networks
      </div>
    </div>

    <div id="subjectContent" class="subject-content"></div>
  `;
  return;
}



  if(type==="pyq"){
    content = `
      <h2>📊 Previous Year Questions</h2>
      <div class="card"><h2>RGPV Papers</h2><ul><li><a href="https://drive.google.com" target="_blank">2023</a></li><li><a href="https://drive.google.com" target="_blank">2022</a></li><li><a href="https://drive.google.com" target="_blank">2021</a></li></ul></div>
      <div class="card"><h2>Frequently Asked Topics</h2><p>Sorting, Deadlocks, OSI Model</p></div>
    `;
  }

  if(type==="prob"){
    content = `
      <h2>📈 Exam Probability</h2>
      <div class="card" style="background:#e0f7fa;">Sorting – 🔥 90%</div>
      <div class="card" style="background:#e0f7fa;">Binary Trees – 🔥 85%</div>
      <div class="card" style="background:#e0f7fa;">Deadlocks – ⚡ 80%</div>
      <div class="card" style="background:#e0f7fa;">OSI Model – ⚡ 75%</div>
    `;
  }

  if(type==="exam"){
    content = `
      <h2>⚡ 30-Minute Exam Mode</h2>
      <div class="card"><h2>Must-Do Topics</h2><ol><li>Sorting</li><li>Binary Tree Traversals</li><li>Deadlocks</li><li>OSI Model</li></ol></div>
      <div class="card"><h2>AI Tip</h2><p>Focus on diagrams & definitions for quick revision.</p></div>
    `;
  }

  if(type==="notes"){
    content = `
      <h2>📄 AI Notes Generator</h2>
      <div class="card">
        <p>Upload your rough notes and AI will generate exam-ready notes.</p>
        <input type="file" id="notesUpload" accept=".pdf,.png,.jpg">
        <button onclick="generateNotes()">Generate Notes</button>
        <div id="aiNotes" class="card" style="margin-top:10px;"></div>
      </div>
    `;
  }
  if(type === "24hr"){
  section.innerHTML = `
  <div class="container24">

    <div id="home24">
      <h2>⏰ 24 Hours Left for Exam</h2>
      <p style="text-align:center">AI-powered last minute exam preparation</p>
      <div style="text-align:center;margin-top:30px;">
        <button onclick="goToPrep24()">Start 24-Hour Smart Prep</button>
      </div>
    </div>

    <div id="step124" class="hidden">
      <h2>How prepared are you right now?</h2>
      <div class="grid24">
        <button onclick="goToGoal24()">😰 Zero Preparation</button>
        <button onclick="goToGoal24()">🙂 Moderate Preparation</button>
        <button onclick="goToGoal24()">😎 Topper Mode</button>
      </div>
    </div>

    <div id="step224" class="hidden">
      <h2>What is your target?</h2>
      <div class="grid24">
        <button onclick="goToTracker24()">Just Wanna Pass</button>
        <button onclick="goToTracker24()">🎯 Score Around 75%</button>
        <button onclick="goToTracker24()">🏆 Wanna Top</button>
      </div>
    </div>

   <div id="tracker24" class="hidden">
  <h2>Your 24-Hour Smart Preparation Tracker</h2>

  <div class="progress-box">
    <div class="progress-line">
      <div id="progressFill24" class="progress-fill"></div>
    </div>
    <p id="progressText24" style="text-align:center;margin-top:10px;">
      0% Completed
    </p>
  </div>

 <div class="levels">
  <div class="level" onclick="open24Content('theory',20,this)">Theory</div>
  <div class="level" onclick="open24Content('concepts',40,this)">Concepts</div>
  <div class="level" onclick="open24Content('topics',60,this)">Topics Completed</div>
  <div class="level" onclick="open24Content('pyq',80,this)">PYQs (3 Years)</div>
  <div class="level" onclick="open24Content('final',100,this)">Exam Ready</div>
</div>

<div id="content24" class="content24 hidden"></div>

  <div id="complete24" class="hidden complete-box">
    🎉 <h2>You're Exam Ready!</h2>
    <p>AI predicts high scoring probability 🚀</p>
  </div>
</div>


  </div>`;
  return;
}


  if(type==="veed"){
    content = `
      <h2>🎥 AI Animated Video Generator (Veed AI)</h2>
      <div class="card">
        <p>Click below to create animated topic videos using Veed AI:</p>
        <button onclick="window.open('https://www.veed.io/', '_blank')">Open Veed AI</button>
      </div>
      <div class="card">
        <p>Example Usage:</p>
        <ul>
          <li>Topic: Sorting Algorithms</li>
          <li>Upload notes or script → generate animation</li>
          <li>Export & use for revision</li>
        </ul>
      </div>
    `;
  }

  if(type==="chatbot"){
    section.innerHTML = `
      <h2>🤖 AI Chatbot (Gemini)</h2>
      <p>Select a topic below to quickly ask questions to AI.</p>
      <div class="card">
          <h3>Data Structures</h3>
          <button onclick="copyPrompt('Explain stack and queue with examples.')">Stack & Queue</button>
          <button onclick="copyPrompt('Explain binary tree traversal techniques.')">Binary Tree</button>
      </div>
      <div class="card">
          <h3>Operating System</h3>
          <button onclick="copyPrompt('Explain CPU scheduling algorithms.')">CPU Scheduling</button>
          <button onclick="copyPrompt('Explain deadlocks with examples.')">Deadlocks</button>
      </div>
      <div class="card">
          <h3>Computer Networks</h3>
          <button onclick="copyPrompt('Explain OSI model layers.')">OSI Model</button>
          <button onclick="copyPrompt('Explain routing protocols.')">Routing</button>
      </div>
      <div class="card">
          <h3>DBMS</h3>
          <button onclick="copyPrompt('Explain normalization with examples.')">Normalization</button>
          <button onclick="copyPrompt('Explain SQL JOIN types.')">SQL JOIN</button>
      </div>
      <div class="card">
          <button onclick="window.open('https://gemini.google.com/app', '_blank')">Open Gemini Chatbot</button>
      </div>
      <p style="color:green; margin-top:10px;">Tip: Click a prompt → it’s copied → paste in Gemini chat!</p>
    `;
    animateCards();
    return;
  }

  if(type==="team"){
    content = `
      <h2>👨‍💻 Team NexCode</h2>
      <div class="card"><h3>Mission</h3><p>AI exam-focused learning for students.</p></div>
      <div class="card"><h3>Vision</h3><p>Smart exam intelligence for all universities.</p></div>
      <div class="card"><h3>Roles</h3><p>Frontend | AI Logic | Research</p></div>
    `;
  }

  section.innerHTML = content;
  animateCards();
}

// AI Notes generator demo
function generateNotes(){
  const fileInput = document.getElementById('notesUpload');
  const output = document.getElementById('aiNotes');

  if(fileInput.files.length === 0){
    alert("Please select a file first!");
    return;
  }

  const fileName = fileInput.files[0].name;

  output.innerHTML = `
    <h3>📝 AI-Generated Notes</h3>
    <p><b>File:</b> ${fileName}</p>
    <ul>
      <li>Point 1: Important definition extracted</li>
      <li>Point 2: Example question from notes</li>
      <li>Point 3: Key formula / diagram</li>
    </ul>
    <p style="color:green;">✅ Ready for exam!</p>
  `;
}

// Copy prompt to clipboard
function copyPrompt(text){
    navigator.clipboard.writeText(text)
    .then(() => { alert("Prompt copied! Now paste in Gemini chat."); })
    .catch(() => { alert("Failed to copy. Try manually."); });
}

// Scroll reveal cards
window.addEventListener('scroll', revealCards);

function revealCards(){
  const cards = document.querySelectorAll('.card');
  const windowHeight = window.innerHeight;
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop < windowHeight - 100){ card.classList.add('show'); }
  });
}

// Animate cards after tab load
function animateCards(){
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => card.classList.remove('show'));
  setTimeout(() => revealCards(), 100);
}

// Back to top button
window.onscroll = function() {scrollButton()};
function scrollButton(){
  const btn = document.getElementById('topBtn');
  if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){ btn.style.display = "block"; } 
  else { btn.style.display = "none"; }
}
function scrollTop(){ window.scrollTo({top:0, behavior:'smooth'}); }
function goToPrep24(){
  document.getElementById("home24").classList.add("hidden");
  document.getElementById("step124").classList.remove("hidden");
}

function goToGoal24(){
  document.getElementById("step124").classList.add("hidden");
  document.getElementById("step224").classList.remove("hidden");
}

function goToTracker24(){
  document.getElementById("step224").classList.add("hidden");
  document.getElementById("tracker24").classList.remove("hidden");
}

function setProgress24(value){
  const bar = document.getElementById("progressFill24");
  const text = document.getElementById("progressText24");
  const completeBox = document.getElementById("complete24");

  bar.style.width = value + "%";
  text.innerText = value + "% Completed";

  if(value === 100){
    setTimeout(() => {
      completeBox.classList.remove("hidden");
      completeBox.classList.add("success-animate");
    }, 600);
  }
  
}
function open24Content(type, progress, element){
  // Highlight clicked level
  document.querySelectorAll('.level').forEach(l => l.classList.remove('active'));
  element.classList.add('active');

  // Update progress
  setProgress24(progress);

  const box = document.getElementById("content24");
  box.classList.remove("hidden");

  let html = "";

  if(type === "theory"){
    html = `
      <h3>📘 Theory Revision</h3>
      <ul>
        <li>Definitions & fundamentals</li>
        <li>Standard exam language</li>
        <li>Important keywords</li>
      </ul>
      <p>👉 Focus: clarity over depth</p>
    `;
  }

  if(type === "concepts"){
    html = `
      <h3>🧠 Concept Building</h3>
      <ul>
        <li>Why & how concepts work</li>
        <li>Flow diagrams</li>
        <li>Short explanations</li>
      </ul>
    `;
  }

  if(type === "topics"){
    html = `
      <h3>✅ High-Weight Topics</h3>
      <ul>
        <li>Sorting algorithms</li>
        <li>Binary trees</li>
        <li>Deadlocks</li>
        <li>OSI model</li>
      </ul>
    `;
  }

  if(type === "pyq"){
    html = `
      <h3>📊 Previous Year Questions</h3>
      <ul>
        <li>Repeat questions marked ⭐</li>
        <li>Write answers in exam format</li>
        <li>Revise diagrams</li>
      </ul>
    `;
  }

  if(type === "final"){
    html = `
      <h3>🎯 Final Exam Checklist</h3>
      <ul>
        <li>Formulas revised</li>
        <li>Diagrams practiced</li>
        <li>Confidence high 🚀</li>
      </ul>
    `;
  }

  box.innerHTML = html;
}
function openSubject(subject){
  const box = document.getElementById("subjectContent");

  let html = "";

  if(subject === "ds"){
    html = `
      <h3>💻 Data Structures</h3>
      <p>Important exam-focused topics:</p>
      <ul>
        <li>Stack & Queue</li>
        <li>Linked List</li>
        <li>Trees & BST</li>
        <li>Sorting Algorithms</li>
      </ul>
      <p><b>Exam Tip:</b> Write algorithms + diagrams.</p>
    `;
  }

  if(subject === "os"){
    html = `
      <h3>🧠 Operating System</h3>
      <ul>
        <li>CPU Scheduling</li>
        <li>Deadlocks</li>
        <li>Memory Management</li>
        <li>Process vs Thread</li>
      </ul>
      <p><b>Exam Tip:</b> Deadlocks are high-weight.</p>
    `;
  }

  if(subject === "cn"){
    html = `
      <h3>🌐 Computer Networks</h3>
      <ul>
        <li>OSI & TCP/IP Model</li>
        <li>Routing</li>
        <li>Error Control</li>
        <li>Network Devices</li>
      </ul>
      <p><b>Exam Tip:</b> OSI diagram = sure marks.</p>
    `;
  }

  box.innerHTML = html;
  box.scrollIntoView({ behavior: "smooth" });
}
function goHome(){
  const section = document.getElementById("main-section");

  section.innerHTML = `
    <section class="main-hero">

      <h2 class="hero-title">AI-Powered Exam-Oriented Learning</h2>
      <p class="hero-subtitle">Based on <b>Syllabus + PYQs</b></p>

      <p class="hero-line">
        ❌ No more random YouTube videos<br>
        ✅ Study only what comes in exams
      </p>

      <div class="feature-grid">
        <div class="feature-card">
          📘
          <h3>Smart Subjects</h3>
          <p>High-weight topics only.</p>
        </div>

        <div class="feature-card">
          📊
          <h3>PYQ Intelligence</h3>
          <p>Exam pattern focused learning.</p>
        </div>

        <div class="feature-card">
          ⚡
          <h3>24-Hour Mode</h3>
          <p>Last-minute smart preparation.</p>
        </div>

        <div class="feature-card">
          🤖
          <h3>AI Assistance</h3>
          <p>Notes, chatbot & videos.</p>
        </div>
      </div>

    </section>
  `;
}




