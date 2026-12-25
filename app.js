/* ==========================================================================
   Vigyantra Interactive Engine
   - Vigi Welcome Character Intro + Web Speech Narration + Contextual Guide
   - 6 Core Areas of Expertise (Robotics, Aero Physics, Drones, Electronics & IoT, 3D Printing, Python & AI)
   - Interactive Kids' Student Project Blueprint Generator
   - Grade-Wise Roadmap for School Management
   - Live School Presentation Mode (7-Slide Deck Navigation + Narration)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. DATA CATALOGS (Aligned with Official Vigyantra Brochure)
     ------------------------------------------------------------------------ */
  const PILLARS = {
    robotics: {
      shortLabel: "Robotics",
      badge: '<span class="font-orbitron">01</span> &bull; Core Engineering',
      badgeBg: "#E7F8EC",
      badgeColor: "#157331",
      dotColor: "#22A447",
      title: "Robotics & Automation",
      summary:
        "Introducing students to robotics, mechanical systems, electronics, programming, and intelligent automation — progressing smoothly from playful visual logic in junior grades to sensor-driven autonomous systems in high school.",
      outcomes: [
        "Build line-following robots, obstacle-avoiding rovers, and pick-and-place robotic arms.",
        "Learn ultrasonic, IR, servo, and motor-driver electronics safely with reusable kits.",
        "Develop computational thinking, teamwork, and hardware troubleshooting confidence."
      ],
      image: "assets/robotics-lab-hd.jpg",
      captionTitle: "Vigyantra Robotics Workbench",
      captionSub: "Mechanical Systems • Sensors • Intelligent Automation"
    },
    aerophysics: {
      shortLabel: "Aero Physics",
      badge: '<span class="font-orbitron">02</span> &bull; Science of Flight',
      badgeBg: "#E6F4FE",
      badgeColor: "#0369A1",
      dotColor: "#0284C7",
      title: "Aero Physics",
      summary:
        "Exploring the science of flight, aerodynamics, aviation principles, and aerospace engineering — turning textbook physics into thrilling outdoor glider launches and hands-on wind experiments.",
      outcomes: [
        "Hands-on mastery of Bernoulli's principle, lift, thrust, drag, and center of gravity.",
        "Design, launch, and optimize foam & balsa-wood gliders and water-air propulsion rockets.",
        "Connect school science textbooks directly to real aviation and aerospace engineering."
      ],
      image: "assets/courtyard-flight-lab.jpg",
      captionTitle: "Outdoor Courtyard Flight Lab",
      captionSub: "Aerodynamics • Aviation Principles • Gliders"
    },
    drones: {
      shortLabel: "Drones",
      badge: '<span class="font-orbitron">03</span> &bull; Aerial Robotics',
      badgeBg: "#FEF4DC",
      badgeColor: "#B45309",
      dotColor: "#D97706",
      title: "Drones & UAV Technology",
      summary:
        "Providing practical exposure to drone fundamentals, design, components, flight principles, and emerging UAV applications using prop-guarded, classroom-safe educational micro-drones.",
      outcomes: [
        "Safe indoor & courtyard micro-drone flying drills with strict school safety protocols.",
        "Understand flight controllers, gyroscopes, propellers, frames, and battery safety.",
        "Program automated takeoff, waypoint flight paths, and precision landing missions."
      ],
      image: "assets/drones-lab-hd.jpg",
      captionTitle: "Safe Educational Drone Arena",
      captionSub: "Drone Components • Flight Principles • UAV Apps"
    },
    iot: {
      shortLabel: "Electronics & IoT",
      badge: '<span class="font-orbitron">04</span> &bull; Connected Systems',
      badgeBg: "#E4F8F5",
      badgeColor: "#0F766E",
      dotColor: "#0D9488",
      title: "Electronics & IoT",
      summary:
        "Developing foundational and advanced skills in electronic circuits, microcontrollers, sensors, embedded systems, and connected technologies so kids can build smart classrooms and eco-friendly systems.",
      outcomes: [
        "Master breadboard circuits, Arduino/ESP32 microcontrollers, and smart sensor interfacing.",
        "Build automated plant-watering greenhouses and live campus weather monitoring stations.",
        "Solve real community sustainability challenges with live cloud/mobile sensor data."
      ],
      image: "assets/iot-lab-hd.jpg",
      captionTitle: "Electronics & Smart IoT Lab",
      captionSub: "Circuits • Microcontrollers • Embedded Systems"
    },
    printing3d: {
      shortLabel: "3D Printing",
      badge: '<span class="font-orbitron">05</span> &bull; Digital Fabrication',
      badgeBg: "#FFEDE3",
      badgeColor: "#C2410C",
      dotColor: "#EA580C",
      title: "3D Design & 3D Printing",
      summary:
        "Watch imagination become solid reality! Students model 3D objects digitally, slice them for fabrication, and print custom gears, robot chassis, drone mounts, and science-fair models right in school.",
      outcomes: [
        "Learn 3D spatial geometry and CAD modeling using kid-friendly to pro CAD workflows.",
        "Master slicing parameters, eco-friendly PLA filaments, and safe desktop 3D printing.",
        "Fabricate custom brackets, enclosures, and working prototypes for student projects."
      ],
      image: "assets/printing3d-lab-hd.jpg",
      captionTitle: "Rapid Prototyping Maker Studio",
      captionSub: "3D CAD • Eco-PLA • Custom Robot Parts"
    },
    pythonai: {
      shortLabel: "Python & AI",
      badge: '<span class="font-orbitron">06</span> &bull; Coding & Intelligence',
      badgeBg: "#EBF1FF",
      badgeColor: "#1D4ED8",
      dotColor: "#1D4ED8",
      title: "Python Programming & Artificial Intelligence",
      summary:
        "Python Programming empowers students to develop coding skills, logical thinking, and problem-solving abilities through hands-on projects, AI experiments, and real-world software & robotics applications.",
      outcomes: [
        "Build strong Python fundamentals through interactive games, quizzes, and sensor scripts.",
        "Experiment with kid-friendly Artificial Intelligence, computer vision, and smart automation.",
        "Bridge software coding directly with robots, IoT dashboards, and school STEM projects."
      ],
      image: "assets/python-ai-lab-hd.jpg",
      captionTitle: "Python & AI Innovation Studio",
      captionSub: "Python Coding • Logic • Applied AI Projects"
    }
  };

  const BLUEPRINTS = {
    "robotics-campus": {
      grade: "Grades 5–9 • 3 Weeks",
      title: "Autonomous Library Book-Helper Bot",
      desc: "A friendly wheeled rover that follows floor tracks between shelves, avoids students using ultrasonic sensors, and greets visitors with a buzzer chime.",
      parts: ["Arduino / Micro:bit", "Ultrasonic + IR Sensors", "Motor Driver", "3D-Printed Tray"]
    },
    "robotics-nature": {
      grade: "Grades 6–10 • 4 Weeks",
      title: "Smart Waste-Sorting Robotic Arm",
      desc: "An automated robotic gripper that detects metallic vs. dry recyclables and drops each item into the right color-coded bin automatically.",
      parts: ["4-DOF Servo Arm", "Inductive & Color Sensor", "Microcontroller", "Custom Base"]
    },
    "robotics-space": {
      grade: "Grades 6–12 • 4 Weeks",
      title: "6-Wheel Mars Terrain Explorer Rover",
      desc: "A rugged obstacle-climbing rover inspired by planetary exploration missions, equipped with live wireless steering and terrain tilt sensing.",
      parts: ["Rocker-Bogie Chassis", "4x Gear Motors", "Bluetooth/Wi-Fi Module", "LED Beacon"]
    },
    "drones-campus": {
      grade: "Grades 6–10 • 3 Weeks",
      title: "Autonomous Courtyard Waypoint Drone",
      desc: "Students program a safe prop-guarded micro-drone to fly geometric shapes, hover over numbered landing pads, and explain lift & thrust physics.",
      parts: ["Micro-Drone Kit", "Block/Python Flight Code", "Landing Targets", "Safety Cage"]
    },
    "drones-nature": {
      grade: "Grades 5–9 • 2 Weeks",
      title: "Aero Physics Wind-Glider & Seed Dropper",
      desc: "An aerodynamic balsa glider engineered for maximum glide ratio, paired with a lightweight mechanical seed-pod release for reforestation demos.",
      parts: ["Airfoil Wings", "Weight Balance Kit", "Wind Speed Meter", "3D-Printed Nose Cone"]
    },
    "drones-space": {
      grade: "Grades 7–12 • 4 Weeks",
      title: "Emergency Search & Beacon Quadcopter",
      desc: "A simulated disaster-response aerial model demonstrating how drones locate distress beacons and deliver lightweight first-aid mock payloads.",
      parts: ["Micro-UAV Platform", "IR Beacon Detector", "Servo Drop Latch", "Flight Log"]
    },
    "iot-campus": {
      grade: "Grades 6–10 • 3 Weeks",
      title: "Smart Energy-Saving Classroom Controller",
      desc: "An IoT system that counts room occupancy, automatically switches lights/fans off when empty, and displays daily electricity savings on a screen.",
      parts: ["ESP32 Board", "PIR + LDR Sensors", "Relay Module", "Live Web Dashboard"]
    },
    "iot-nature": {
      grade: "Grades 5–10 • 3 Weeks",
      title: "Self-Watering IoT Smart Greenhouse",
      desc: "Monitors soil moisture, sunlight, and humidity 24/7 — automatically pumping water only when plants need it and alerting students on a tablet.",
      parts: ["Soil Moisture Sensor", "DHT11 Sensor", "Mini Water Pump", "Wi-Fi Telemetry"]
    },
    "iot-space": {
      grade: "Grades 7–12 • 4 Weeks",
      title: "Mini Weather Satellite & Air-Quality Pod",
      desc: "A compact CubeSat-style sensor station measuring barometric pressure, temperature, and air quality index with real-time graphing.",
      parts: ["BMP280 + Gas Sensor", "ESP32 Wi-Fi", "Solar Mini Panel", "3D CubeSat Frame"]
    },
    "printing3d-campus": {
      grade: "Grades 4–8 • 2 Weeks",
      title: "Tactile 3D-Printed Science & Geometry Kit",
      desc: "Students design and 3D-print working gear trains, Braille nameplates, and molecular models to make classroom science visual and touchable.",
      parts: ["3D CAD Design", "Eco-PLA Filament", "Slicer Calibration", "Assembly Guide"]
    },
    "printing3d-nature": {
      grade: "Grades 5–9 • 3 Weeks",
      title: "Modular Vertical Hydroponic Tower",
      desc: "Custom 3D-printed stackable planter pods engineered for water efficiency so schools can grow herbs right beside their classroom window.",
      parts: ["CAD Snap-Fit Design", "Waterproof PLA", "Drip Channel", "Growth Tracker"]
    },
    "printing3d-space": {
      grade: "Grades 6–12 • 3 Weeks",
      title: "3D-Printed Rocket Fins & Rover Wheels",
      desc: "Students iterate nose-cone aerodynamics and flexible rover wheel treads in CAD, print them on-site, and test strength and flight stability.",
      parts: ["Parametric CAD", "FDM 3D Printer", "Strength Test Rig", "Flight Telemetry"]
    },
    "pythonai-campus": {
      grade: "Grades 6–12 • 3 Weeks",
      title: "AI Smart Attendance & Study Quiz Assistant",
      desc: "A Python-powered classroom assistant that recognizes flashcards, tracks fun STEM quiz leaderboards, and speaks helpful hints aloud.",
      parts: ["Python 3", "OpenCV / AI Classifier", "Webcam Module", "Interactive UI"]
    },
    "pythonai-nature": {
      grade: "Grades 7–12 • 3 Weeks",
      title: "AI Leaf Health & Plant Classifier",
      desc: "Students train a lightweight Python vision model to spot thirsty or unhealthy school-garden leaves and suggest care tips automatically.",
      parts: ["Python + ML Model", "Camera Feed", "Garden Dataset", "Smart Alert Log"]
    },
    "pythonai-space": {
      grade: "Grades 8–12 • 4 Weeks",
      title: "Python AI Gesture-Controlled Rescue Bot",
      desc: "Uses real-time webcam hand-gesture detection in Python to steer a rescue rover wirelessly through an obstacle course without touching a remote!",
      parts: ["Python Vision AI", "Hand Tracking", "Wi-Fi / Serial Link", "Rover Chassis"]
    }
  };

  const GRADES = {
    junior: {
      title: "Grades 3 – 5 • Curious Explorers",
      desc: "Playful, activity-based discovery that builds joy and mechanical intuition. Kids build moving bots, test simple airfoils, design their first 3D models, and fall in love with how technology works.",
      items: [
        { k: "Robotics & Circuits", v: "Snap-together motors, safe electronic circuits & visual bot logic." },
        { k: "Aero Physics", v: "Paper-to-foam gliders, parachutes & wind-lift experiments." },
        { k: "3D & Coding Logic", v: "Fun geometric 3D modeling & playful problem-solving games." },
        { k: "Student Outcome", v: "Zero fear of technology + proud Term-End Showcase model." }
      ]
    },
    middle: {
      title: "Grades 6 – 8 • Confident Builders",
      desc: "The sweet spot for hands-on engineering! Students combine electronics, Arduino/ESP32 IoT sensors, safe indoor drones, Python programming, and custom 3D parts to solve real problems.",
      items: [
        { k: "Robotics & IoT", v: "Arduino/ESP32 builds, smart alarms & automated rovers." },
        { k: "Drones & Aero", v: "Prop-guarded micro-drone piloting + balsa glider aerodynamics." },
        { k: "Python & 3D Print", v: "Hands-on Python scripts + functional 3D-printed enclosures." },
        { k: "Student Outcome", v: "Competition-ready science fair & ATL innovation prototypes." }
      ]
    },
    senior: {
      title: "Grades 9 – 12 • Future Innovators",
      desc: "Industry-oriented pre-engineering mastery designed for portfolio-grade projects, Python & AI systems, autonomous drones, connected IoT cloud dashboards, and national robotics contests.",
      items: [
        { k: "Automation & AI", v: "Python/C++ autonomous navigation, AI vision & robotic arms." },
        { k: "UAVs & IoT", v: "Programmable autonomous drone flights & real-time IoT telemetry." },
        { k: "CAD Fabrication", v: "Precision mechanical CAD assemblies & multi-part 3D printing." },
        { k: "Student Outcome", v: "Capstone project excellence & national STEM competition readiness." }
      ]
    }
  };

  const SLIDES = [
    {
      id: "hero",
      label: "Welcome",
      narration:
        "Welcome to Vigyantra — where curiosity meets technology, and innovation takes flight! We transform school classrooms into vibrant hands-on Robotics, Aero Physics, Drone, Electronics and IoT, 3D Printing, and Python and AI labs."
    },
    {
      id: "programs",
      label: "6 Tech Domains",
      narration:
        "Here are our six core areas of expertise: Robotics and Automation, Aero Physics, Drones, Electronics and IoT, 3D Printing, and Python Programming with AI. Every module is practical, safe, and exciting for students."
    },
    {
      id: "about",
      label: "Vision & Mission",
      narration:
        "At Vigyantra, we believe education goes beyond textbooks. Our vision is to create innovative thinkers and future-ready technologists — building skills today and shaping innovators tomorrow."
    },
    {
      id: "projects",
      label: "Student Projects",
      narration:
        "Vigyantra offers dedicated project development support. From discovering a real-world idea to wiring circuits, coding Python, 3D printing parts, and coaching students to shine at science fairs and competitions."
    },
    {
      id: "schools",
      label: "For Schools",
      narration:
        "For school principals and management, Vigyantra provides turnkey innovation labs, weekly on-campus STEM clubs, structured age-wise programmes, and dedicated trainer support. Try our live Campus Lab Estimator right here!"
    },
    {
      id: "society",
      label: "Our Foundation",
      narration:
        "Grounded in strong educational values, Vigyantra bridges textbook science with hands-on engineering so every student learns to educate, empower, and excel."
    },
    {
      id: "demo",
      label: "Contact & Demo",
      narration:
        "Let's build the future together! Call us at 95918-17004 or email vigyantra27@gmail.com to schedule a free live Robotics, Drone, and 3D Printing demonstration at your school."
    }
  ];

  /* ------------------------------------------------------------------------
     2. FEMALE AI VOICE SYNTHESIS & VIGI ANIMATION ENGINE
     ------------------------------------------------------------------------ */
  let voiceEnabled = false;
  let cachedVoices = [];
  let selectedVoiceURI = "";
  const ORIGINAL_WELCOME_TEXT =
    "Namaste & Welcome! I'm Vigi, your interactive guide to Vigyantra — where curiosity meets technology, and innovation takes flight! We teach Robotics & Automation, Aero Physics, Drones, Electronics & IoT, 3D Printing, and Python & AI in schools, and support student projects from idea to working prototype. Who is visiting today?";
  let currentVigiMessage = ORIGINAL_WELCOME_TEXT;

  const welcomeSvg = document.getElementById("vigiWelcomeSvg");
  const miniSvg = document.getElementById("vigiMiniSvg");
  const welcomeVoiceBtn = document.getElementById("welcomeVoiceBtn");
  const dockSpeakBtn = document.getElementById("dockSpeakBtn");
  const voiceSelectEl = document.getElementById("vigiVoiceSelect");

  const FEMALE_NAME_RE = /neerja|veena|heera|isha|sangeeta|aditi|kajal|lekha|aria|jenny|sonia|zira|samantha|karen|victoria|moira|serena|fiona|tessa|hazel|susan|linda|catherine|ava|allison|emma|olivia|claire|female|google uk english female|google us english/i;
  const MALE_NAME_RE = /\b(david|mark|prabhat|rishi|ravi|daniel|alex|guy|george|fred|thomas|ryan|james|oliver|male|google uk english male)\b/i;

  function isFemaleVoice(v) {
    const name = v.name || "";
    if (MALE_NAME_RE.test(name)) return false;
    return FEMALE_NAME_RE.test(name);
  }

  function scoreFemaleVoice(v) {
    const name = v.name || "";
    const lang = v.lang || "";
    let score = 0;

    // Strongly penalize male voices
    if (MALE_NAME_RE.test(name)) score -= 200;

    // Prioritize natural Indian English female voices first
    if (/^en[-_]IN$/i.test(lang) && !MALE_NAME_RE.test(name)) score += 140;
    if (/neerja|veena|heera|isha|sangeeta|aditi|kajal|lekha/i.test(name)) score += 120;

    // Next prioritize high-quality natural English female voices
    if (/aria|jenny|sonia|google uk english female|samantha|karen|serena/i.test(name)) score += 110;
    if (/natural|online|neural/i.test(name) && !MALE_NAME_RE.test(name)) score += 45;
    if (FEMALE_NAME_RE.test(name)) score += 60;

    if (/^en/i.test(lang)) score += 20;
    return score;
  }

  function loadAndPopulateVoices() {
    if (!("speechSynthesis" in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (!list || !list.length) return;

    const englishVoices = list.filter((v) => /^en/i.test(v.lang));
    cachedVoices = (englishVoices.length ? englishVoices : [...list]).sort(
      (a, b) => scoreFemaleVoice(b) - scoreFemaleVoice(a)
    );

    if (voiceSelectEl) {
      const femaleVoices = cachedVoices.filter(isFemaleVoice);
      const otherVoices = cachedVoices.filter((v) => !isFemaleVoice(v)).slice(0, 6);

      voiceSelectEl.innerHTML = "";
      const autoOpt = document.createElement("option");
      autoOpt.value = "";
      const topVoice = femaleVoices[0] || cachedVoices[0];
      autoOpt.textContent = topVoice
        ? `${topVoice.name.replace(/Microsoft |Google |Online \(Natural\) /gi, "").slice(0, 22)} (Female)`
        : "Auto Female Voice";
      voiceSelectEl.appendChild(autoOpt);

      if (femaleVoices.length) {
        const grp = document.createElement("optgroup");
        grp.label = "Recommended Female Voices";
        femaleVoices.forEach((v) => {
          const opt = document.createElement("option");
          opt.value = v.voiceURI;
          opt.textContent = `${v.name} (${v.lang})`;
          grp.appendChild(opt);
        });
        voiceSelectEl.appendChild(grp);
      }

      if (otherVoices.length) {
        const grp2 = document.createElement("optgroup");
        grp2.label = "Other English Voices";
        otherVoices.forEach((v) => {
          const opt = document.createElement("option");
          opt.value = v.voiceURI;
          opt.textContent = `${v.name} (${v.lang})`;
          grp2.appendChild(opt);
        });
        voiceSelectEl.appendChild(grp2);
      }

      if (selectedVoiceURI) {
        voiceSelectEl.value = selectedVoiceURI;
      }
    }
  }

  if ("speechSynthesis" in window) {
    loadAndPopulateVoices();
    window.speechSynthesis.onvoiceschanged = loadAndPopulateVoices;
  }

  if (voiceSelectEl) {
    voiceSelectEl.addEventListener("change", () => {
      selectedVoiceURI = voiceSelectEl.value;
      voiceEnabled = true;
      speakText(currentVigiMessage);
    });
  }

  function pickFemaleVoice() {
    if (!cachedVoices.length && "speechSynthesis" in window) {
      loadAndPopulateVoices();
    }
    if (selectedVoiceURI) {
      const exact = cachedVoices.find((v) => v.voiceURI === selectedVoiceURI);
      if (exact) return exact;
    }
    return cachedVoices.find(isFemaleVoice) || cachedVoices[0] || null;
  }

  const SPEAKER_ICON_SVG =
    '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

  function setSpeakingVisual(active) {
    [welcomeSvg, miniSvg].forEach((svg) => {
      if (!svg) return;
      svg.classList.toggle("is-speaking", active);
    });
    if (welcomeVoiceBtn) {
      welcomeVoiceBtn.classList.toggle("speaking", active);
      welcomeVoiceBtn.innerHTML = active
        ? `${SPEAKER_ICON_SVG} Vigi is Speaking...`
        : `${SPEAKER_ICON_SVG} Hear Vigi Speak`;
    }
    if (dockSpeakBtn) {
      dockSpeakBtn.textContent = active ? "Stop Voice" : "Speak";
    }
  }

  function stopVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingVisual(false);
  }

  function speakText(text) {
    currentVigiMessage = text;
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const cleanText = text.replace(/—/g, ", ").replace(/•/g, ", ");
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.rate = 0.98;
    utter.pitch = 1.08;

    const chosenVoice = pickFemaleVoice();
    if (chosenVoice) {
      utter.voice = chosenVoice;
      utter.lang = chosenVoice.lang || "en-IN";
    } else {
      utter.lang = "en-IN";
    }

    utter.onstart = () => setSpeakingVisual(true);
    utter.onend = () => setSpeakingVisual(false);
    utter.onerror = () => setSpeakingVisual(false);
    window.speechSynthesis.speak(utter);
  }

  /* ------------------------------------------------------------------------
     3. VIGI WELCOME INTRO MODAL (Plays Immediately on Website Entry)
     ------------------------------------------------------------------------ */
  const welcomeBackdrop = document.getElementById("vigiWelcomeBackdrop");
  const typedEl = document.getElementById("vigiTypedText");
  let typeTimer = null;

  function typeVigiIntro(text) {
    if (typeTimer) clearInterval(typeTimer);
    currentVigiMessage = text;
    typedEl.textContent = "";
    setSpeakingVisual(true);
    let idx = 0;
    typeTimer = setInterval(() => {
      typedEl.textContent += text.charAt(idx);
      idx++;
      if (idx >= text.length) {
        clearInterval(typeTimer);
        if (!voiceEnabled) setSpeakingVisual(false);
      }
    }, 17);
  }

  function openWelcomeIntro(customText) {
    welcomeBackdrop.classList.remove("hidden");
    typeVigiIntro(customText || ORIGINAL_WELCOME_TEXT);
  }

  function closeWelcomeIntro(dockMessage) {
    welcomeBackdrop.classList.add("hidden");
    stopVoice();
    if (dockMessage) {
      currentVigiMessage = dockMessage;
      if (window.innerWidth >= 768) {
        showDockBubble(dockMessage, 5500);
      }
    }
  }

  // Trigger welcome intro immediately on page load!
  openWelcomeIntro();

  welcomeVoiceBtn.addEventListener("click", () => {
    if ("speechSynthesis" in window && window.speechSynthesis.speaking) {
      voiceEnabled = false;
      stopVoice();
    } else {
      voiceEnabled = true;
      speakText(currentVigiMessage);
    }
  });

  document.getElementById("closeWelcomeBtn").addEventListener("click", () => {
    closeWelcomeIntro("Hi! I'm right here in the corner whenever you want a tour, project idea, or voice guide!");
  });

  document.getElementById("choiceExplore").addEventListener("click", () => {
    closeWelcomeIntro("Welcome aboard! Scroll to explore our 6 expertise areas, or click Tour anytime for a presentation.");
  });

  document.getElementById("choicePrincipal").addEventListener("click", () => {
    const msg =
      "Welcome, Principal & Management! Vigyantra provides dedicated trainer support, age-wise STEM labs, and institutional collaboration. Let's inspect our School Partnership Models!";
    closeWelcomeIntro(msg);
    if (voiceEnabled) speakText(msg);
    document.getElementById("schools").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("choiceKid").addEventListener("click", () => {
    const msg =
      "Woohoo! Welcome, young innovator! Explore Robotics, Drones, Aero Physics, Electronics & IoT, 3D Printing, and Python & AI — then build your own project idea below!";
    closeWelcomeIntro(msg);
    if (voiceEnabled) speakText(msg);
    document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("choiceTour").addEventListener("click", () => {
    welcomeBackdrop.classList.add("hidden");
    startPresentationMode(true);
  });

  document.getElementById("replayIntroTopBtn")?.addEventListener("click", () => openWelcomeIntro());
  document.getElementById("heroAskVigiBtn")?.addEventListener("click", () => openWelcomeIntro());

  /* ------------------------------------------------------------------------
     4. FLOATING VIGI COMPANION DOCK
     ------------------------------------------------------------------------ */
  const dockBubble = document.getElementById("vigiDockBubble");
  const dockMessageEl = document.getElementById("vigiDockMessage");
  let dockAutoHideTimer = null;

  function showDockBubble(message, autoHideMs = 0) {
    if (dockAutoHideTimer) {
      clearTimeout(dockAutoHideTimer);
      dockAutoHideTimer = null;
    }
    currentVigiMessage = message;
    dockMessageEl.textContent = message;
    dockBubble.classList.add("open");
    if (autoHideMs > 0) {
      dockAutoHideTimer = setTimeout(() => {
        if (!presActive) dockBubble.classList.remove("open");
      }, autoHideMs);
    }
  }

  document.getElementById("vigiDockTrigger").addEventListener("click", () => {
    if (dockAutoHideTimer) {
      clearTimeout(dockAutoHideTimer);
      dockAutoHideTimer = null;
    }
    if (dockBubble.classList.contains("open")) {
      dockBubble.classList.remove("open");
    } else {
      showDockBubble(currentVigiMessage);
    }
  });

  document.getElementById("closeDockBubbleBtn").addEventListener("click", () => {
    dockBubble.classList.remove("open");
    stopVoice();
  });

  dockSpeakBtn.addEventListener("click", () => {
    if ("speechSynthesis" in window && window.speechSynthesis.speaking) {
      voiceEnabled = false;
      stopVoice();
    } else {
      voiceEnabled = true;
      speakText(currentVigiMessage);
    }
  });

  document.getElementById("dockReplayBtn").addEventListener("click", () => {
    dockBubble.classList.remove("open");
    openWelcomeIntro();
  });

  document.getElementById("dockPresBtn").addEventListener("click", () => {
    startPresentationMode(false);
  });

  /* ------------------------------------------------------------------------
     5. 6 CORE AREAS OF EXPERTISE EXPLORER + VISUAL COURSE CARDS
     ------------------------------------------------------------------------ */
  const pillarStage = document.getElementById("pillarStage");
  const pillarTabBtns = document.querySelectorAll(".pillar-tab-btn");
  const miniPillarCards = document.querySelectorAll(".course-card");

  function renderPillar(key) {
    const p = PILLARS[key];
    if (!p) return;

    pillarTabBtns.forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.pillar === key ? "true" : "false");
    });
    miniPillarCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.pillar === key);
    });

    pillarStage.innerHTML = `
      <div>
        <div class="pillar-badge-row">
          <span class="domain-tag" style="background: ${p.badgeBg}; color: ${p.badgeColor};">${p.badge}</span>
        </div>
        <h3 style="font-size: clamp(1.45rem, 2.4vw, 2rem); margin-bottom: 12px;">${p.title}</h3>
        <p style="font-size: 1.01rem; line-height: 1.65;">${p.summary}</p>
        <ul class="pillar-outcomes">
          ${p.outcomes
            .map(
              (item) => `
            <li>
              <span class="check-dot" style="background: ${p.dotColor};">✓</span>
              <span>${item}</span>
            </li>`
            )
            .join("")}
        </ul>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="#demo" class="btn btn-primary btn-sm">See ${p.shortLabel} Live in School</a>
          <a href="#projects" class="btn btn-outline btn-sm">View Student Projects</a>
        </div>
      </div>
      <div class="pillar-visual-panel">
        <img src="${p.image}" alt="${p.title} hands-on school session" />
        <div class="pillar-visual-caption">
          <div>
            <strong>${p.captionTitle}</strong>
            <div style="font-size: 0.82rem; color: var(--ink-muted);">${p.captionSub}</div>
          </div>
          <span style="font-weight: 800; color: ${p.badgeColor};">Grades 3–12</span>
        </div>
      </div>
    `;
  }

  pillarTabBtns.forEach((btn) => btn.addEventListener("click", () => renderPillar(btn.dataset.pillar)));
  miniPillarCards.forEach((card) =>
    card.addEventListener("click", () => {
      renderPillar(card.dataset.pillar);
      document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
    })
  );

  document.querySelectorAll("[data-jump-pillar]").forEach((chip) => {
    chip.addEventListener("click", () => {
      renderPillar(chip.dataset.jumpPillar);
      document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
    });
  });

  renderPillar("robotics");

  /* ------------------------------------------------------------------------
     6. INTERACTIVE STUDENT PROJECT BLUEPRINT BUILDER
     ------------------------------------------------------------------------ */
  let selectedTech = "robotics";
  let selectedMission = "campus";
  const blueprintResultEl = document.getElementById("blueprintResult");

  function renderBlueprint() {
    const bp = BLUEPRINTS[`${selectedTech}-${selectedMission}`];
    if (!bp) return;
    blueprintResultEl.innerHTML = `
      <div class="blueprint-result-head">
        <span style="font-size: 0.8rem; font-weight: 800; color: var(--vigy-green-dark); text-transform: uppercase; letter-spacing: 0.06em;">Vigyantra Student Blueprint</span>
        <span class="blueprint-grade">${bp.grade}</span>
      </div>
      <h4>${bp.title}</h4>
      <p style="font-size: 0.94rem; color: var(--ink-secondary);">${bp.desc}</p>
      <div class="blueprint-meta">
        ${bp.parts.map((part) => `<span>&bull; ${part}</span>`).join("")}
      </div>
    `;
  }

  document.querySelectorAll("#builderTechOptions .builder-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#builderTechOptions .builder-pill").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedTech = btn.dataset.tech;
      renderBlueprint();
    });
  });

  document.querySelectorAll("#builderMissionOptions .builder-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#builderMissionOptions .builder-pill").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedMission = btn.dataset.mission;
      renderBlueprint();
    });
  });

  document.getElementById("vigiReadBlueprintBtn").addEventListener("click", () => {
    const bp = BLUEPRINTS[`${selectedTech}-${selectedMission}`];
    const msg = `Awesome pick! In "${bp.title}", students spend ${bp.grade.split("•")[1].trim()} building this real prototype: ${bp.desc}`;
    showDockBubble(msg);
    voiceEnabled = true;
    speakText(msg);
  });

  renderBlueprint();

  /* ------------------------------------------------------------------------
     7. GRADE-WISE CURRICULUM ROADMAP
     ------------------------------------------------------------------------ */
  const gradePanel = document.getElementById("gradePanel");
  const gradeBtns = document.querySelectorAll(".grade-btn");

  function renderGrade(key) {
    const g = GRADES[key];
    if (!g) return;
    gradeBtns.forEach((b) => {
      const isAct = b.dataset.grade === key;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    gradePanel.innerHTML = `
      <div>
        <span class="section-kicker" style="color: #FFD166;">Structured Age-Wise Programmes</span>
        <h3 style="font-size: 1.65rem; margin-bottom: 12px;">${g.title}</h3>
        <p style="font-size: 0.98rem; line-height: 1.65;">${g.desc}</p>
      </div>
      <div class="grade-highlights">
        ${g.items
          .map(
            (item) => `
          <div class="grade-highlight-item">
            <strong>${item.k}</strong>
            <span>${item.v}</span>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  gradeBtns.forEach((btn) => btn.addEventListener("click", () => renderGrade(btn.dataset.grade)));
  renderGrade("junior");

  /* ------------------------------------------------------------------------
     8. PRESENTATION MODE (7-Slide School Management Pitch Controller)
     ------------------------------------------------------------------------ */
  const presentationBar = document.getElementById("presentationBar");
  const presIndicator = document.getElementById("presSlideIndicator");
  let presActive = false;
  let slideIndex = 0;

  function goToSlide(idx, autoSpeak = false) {
    slideIndex = (idx + SLIDES.length) % SLIDES.length;
    const slide = SLIDES[slideIndex];
    const numStr = String(slideIndex + 1).padStart(2, "0");
    const totalStr = String(SLIDES.length).padStart(2, "0");
    presIndicator.innerHTML = `<span class="pres-slide-num">${numStr} / ${totalStr}</span> &bull; ${slide.label}`;
    const el = document.getElementById(slide.id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    showDockBubble(slide.narration);
    if (autoSpeak || voiceEnabled) {
      speakText(slide.narration);
    }
  }

  function startPresentationMode(autoSpeak = false) {
    presActive = true;
    presentationBar.classList.add("active");
    if (autoSpeak) voiceEnabled = true;
    goToSlide(0, autoSpeak);
  }

  function exitPresentationMode() {
    presActive = false;
    presentationBar.classList.remove("active");
    stopVoice();
  }

  document.getElementById("startPresentationBtn").addEventListener("click", () => startPresentationMode(false));
  document.getElementById("heroPresentationBtn").addEventListener("click", () => startPresentationMode(false));
  document.getElementById("presPrevBtn").addEventListener("click", () => goToSlide(slideIndex - 1));
  document.getElementById("presNextBtn").addEventListener("click", () => goToSlide(slideIndex + 1));
  document.getElementById("presVoiceBtn").addEventListener("click", () => {
    voiceEnabled = true;
    speakText(SLIDES[slideIndex].narration);
  });
  document.getElementById("presExitBtn").addEventListener("click", exitPresentationMode);

  document.addEventListener("keydown", (e) => {
    if (!presActive) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(slideIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(slideIndex - 1);
    } else if (e.key === "Escape") {
      exitPresentationMode();
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (presActive) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const found = SLIDES.find((s) => s.id === entry.target.id);
          if (found) {
            currentVigiMessage = found.narration;
            if (dockBubble.classList.contains("open")) {
              dockMessageEl.textContent = found.narration;
            }
          }
        }
      });
    },
    { threshold: 0.45 }
  );

  SLIDES.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  });

  /* ------------------------------------------------------------------------
     9. DEMO REQUEST FORM, MODEL PRE-SELECT & MOBILE NAV
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-select-model]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = document.getElementById("partnershipModel");
      if (sel) sel.value = btn.dataset.selectModel;
    });
  });

  const demoForm = document.getElementById("demoRequestForm");
  const demoSuccess = document.getElementById("demoFormSuccess");

  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const school = document.getElementById("schoolName").value.trim();
    const person = document.getElementById("contactPerson").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const model = document.getElementById("partnershipModel").value;
    const strength = document.getElementById("studentCount").value;
    const notes = document.getElementById("notes").value.trim();

    const summaryLines = [
      `Hello Vigyantra Team!`,
      `We would like to schedule a live STEM & Robotics presentation.`,
      `School: ${school}`,
      `Contact: ${person} (${phone}${email ? `, ${email}` : ""})`,
      `Program: ${model}`,
      `Student Strength: ${strength}`,
      notes ? `Focus Areas: ${notes}` : ""
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/919591817004?text=${encodeURIComponent(summaryLines)}`;
    const mailUrl = `mailto:vigyantra27@gmail.com?subject=${encodeURIComponent(`School Demo Request — ${school}`)}&body=${encodeURIComponent(summaryLines)}`;

    demoSuccess.innerHTML = `
      <strong>Demo Request Ready for ${school}!</strong><br/>
      Thank you, ${person}. Send this pre-filled summary straight to our Vigyantra team on WhatsApp or Email for immediate confirmation:
      <div class="dispatch-actions">
        <a class="btn btn-whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp (+91 95918-17004)</a>
        <a class="btn btn-navy btn-sm" href="${mailUrl}">Send via Email (vigyantra27@gmail.com)</a>
      </div>
    `;
    demoSuccess.classList.add("show");

    const cheerMsg = `Thank you! We are excited to visit ${school} for a live Vigyantra Robotics, Drone, IoT, Python, and 3D Printing demonstration!`;
    showDockBubble(cheerMsg);
    if (voiceEnabled) speakText(cheerMsg);
    demoForm.reset();
  });

  document.getElementById("printProposalBtn").addEventListener("click", () => {
    window.print();
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNavLinks = document.getElementById("mainNavLinks");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNavLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  mainNavLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNavLinks.classList.remove("open"));
  });

  /* ------------------------------------------------------------------------
     10. DYNAMIC INTERACTIVITY ENGINE
         - Live Scroll Progress Bar & Active Nav Link Highlighting
         - Animated Count-Up Hero Metrics
         - Smooth Scroll-Reveal Animations
         - Panel Swap Transitions
         - Interactive School Lab Estimator (Live Sliders)
         - Principal's Quick FAQ Accordion
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scrollProgressBar");
  const navAnchorLinks = document.querySelectorAll("#mainNavLinks a");

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    let activeId = "";
    SLIDES.forEach((s) => {
      const sec = document.getElementById(s.id);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140 && rect.bottom >= 140) {
        activeId = s.id;
      }
    });
    navAnchorLinks.forEach((a) => {
      const target = a.getAttribute("href").replace("#", "");
      a.classList.toggle("active", target === activeId);
    });
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  function replayPanelAnim(el) {
    if (!el) return;
    el.classList.remove("panel-animate");
    void el.offsetWidth;
    el.classList.add("panel-animate");
  }

  pillarTabBtns.forEach((btn) => btn.addEventListener("click", () => replayPanelAnim(pillarStage)));
  miniPillarCards.forEach((card) => card.addEventListener("click", () => replayPanelAnim(pillarStage)));
  gradeBtns.forEach((btn) => btn.addEventListener("click", () => replayPanelAnim(gradePanel)));
  document.querySelectorAll("#builderTechOptions .builder-pill, #builderMissionOptions .builder-pill").forEach((pill) => {
    pill.addEventListener("click", () => replayPanelAnim(blueprintResultEl));
  });

  // Principal's Quick FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const answer = item.querySelector(".faq-answer");
    if (!trigger || !answer) return;
    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-trigger");
        const otherAns = other.querySelector(".faq-answer");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherAns) otherAns.style.maxHeight = "0px";
      });
      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
      }
    });
  });

  // Animated count-up metrics on Hero stat tiles
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (Number.isNaN(target)) return;
    const duration = 900;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // Scroll-reveal observer for cards, carousels, and section headers
  const revealTargets = document.querySelectorAll(
    ".reveal, .section-header, .pillar-stage, .course-card, .about-story-card, .vm-card, .why-vigy-box, .real-gallery-box, .project-carousel-wrap, .projects-photo-card, .project-builder, .grade-panel, .lab-planner-box, .model-card, .faq-box, .society-card, .contact-info-box, .demo-form-card"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => revealObs.observe(el));
  }

  // Live Interactive School Lab Estimator
  const studentSlider = document.getElementById("studentSlider");
  const hoursSlider = document.getElementById("hoursSlider");
  const studentSliderVal = document.getElementById("studentSliderVal");
  const hoursSliderVal = document.getElementById("hoursSliderVal");
  const estKits = document.getElementById("estKits");
  const estHardware = document.getElementById("estHardware");
  const estProjects = document.getElementById("estProjects");
  const estMentors = document.getElementById("estMentors");

  function updateLabEstimator() {
    if (!studentSlider || !hoursSlider) return;
    const students = parseInt(studentSlider.value, 10);
    const sessions = parseInt(hoursSlider.value, 10);

    studentSliderVal.textContent = `${students.toLocaleString("en-IN")} Students`;
    hoursSliderVal.textContent = `${sessions} ${sessions === 1 ? "Session" : "Sessions"} / Week`;

    const kits = Math.max(8, Math.ceil(students / 30));
    const printers = students >= 900 ? 3 : students >= 350 ? 2 : 1;
    const drones = Math.max(2, Math.min(8, Math.ceil(students / 150) * 2));
    const projects = Math.round((students / 5) * (0.65 + sessions * 0.25));
    const mentors = students >= 1000 ? 3 : students >= 400 ? 2 : 1;

    estKits.textContent = `${kits} Kits`;
    estHardware.textContent = `${printers} ${printers === 1 ? "Printer" : "Printers"} + ${drones} Drones`;
    estProjects.textContent = `${projects}+ Builds`;
    estMentors.textContent = `${mentors} ${mentors === 1 ? "Mentor" : "Mentors"}`;
  }

  if (studentSlider && hoursSlider) {
    studentSlider.addEventListener("input", updateLabEstimator);
    hoursSlider.addEventListener("input", updateLabEstimator);
    updateLabEstimator();
  }

  /* ------------------------------------------------------------------------
     11. ROBOPRENR-INSPIRED DYNAMIC MODULES
         - Dynamic 3-Slide Asymmetric Hero Carousel (Auto + Manual)
         - Live Grade Filter for Visual Course Cards
         - Horizontal Student Projects Carousel + Project Spotlight Modal
         - Instant School Callback Modal + Floating Scroll-to-Top
     ------------------------------------------------------------------------ */
  const HERO_SLIDES = [
    {
      tagline: "Building Skills Today • Shaping Innovators Tomorrow",
      title: "Where Curiosity Meets Technology, and Innovation Takes Flight.",
      lead:
        "<strong>Vigyantra</strong> empowers school students from Grades 3 to 12 through hands-on <strong>Robotics &amp; Automation, Aero Physics, Drones, Electronics &amp; IoT, 3D Printing, Python &amp; AI</strong>, and end-to-end <strong>Student Project Support</strong>.",
      image: "assets/hero-lab.jpg",
      caption: "Live Robotics, Drone & 3D Printing Campus Lab",
      badge: "GRADES 3–12"
    },
    {
      tagline: "Aero Physics • Safe Prop-Guarded Micro-Drones",
      title: "From Classroom Physics to Real Gliders & Autonomous Drones.",
      lead:
        "Students master lift, thrust, aerodynamics, and safe micro-drone piloting right in their school courtyard — turning textbook science into unforgettable real-world flight experiments.",
      image: "assets/courtyard-flight-lab.jpg",
      caption: "Outdoor Glider Launch & Safe Courtyard Micro-Drone Arena",
      badge: "FLIGHT & UAV LAB"
    },
    {
      tagline: "Guided Project Mentorship • Science Fairs & Expos",
      title: "Turn Student Ideas into Award-Winning Working Prototypes.",
      lead:
        "Our mentors guide school teams from concept to working hardware — building IoT smart greenhouses, 3D-printed Mars rovers, and AI robots ready for science fairs and national contests.",
      image: "assets/student-projects.jpg",
      caption: "Annual School Robotics & Science Exhibition Showcase",
      badge: "PROJECT SUPPORT"
    }
  ];

  const heroSlidePills = document.querySelectorAll(".hero-slide-pill");
  const heroTaglineEl = document.getElementById("heroTagline");
  const heroTitleEl = document.getElementById("heroTitle");
  const heroLeadEl = document.getElementById("heroLead");
  const heroImgEl = document.getElementById("heroSlideImg");
  const heroCaptionEl = document.getElementById("heroSlideCaption");
  const heroBadgeEl = document.getElementById("heroSlideBadge");
  const heroSectionEl = document.getElementById("hero");
  let activeHeroIdx = 0;
  let heroTimer = null;

  function setHeroSlide(idx) {
    activeHeroIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    const s = HERO_SLIDES[activeHeroIdx];
    heroSlidePills.forEach((pill, i) => {
      const isAct = i === activeHeroIdx;
      pill.classList.toggle("active", isAct);
      pill.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    if (heroTaglineEl) heroTaglineEl.textContent = s.tagline;
    if (heroTitleEl) heroTitleEl.textContent = s.title;
    if (heroLeadEl) heroLeadEl.innerHTML = s.lead;
    if (heroImgEl) heroImgEl.src = s.image;
    if (heroCaptionEl) heroCaptionEl.textContent = s.caption;
    if (heroBadgeEl) heroBadgeEl.textContent = s.badge;
    replayPanelAnim(heroTitleEl);
    replayPanelAnim(heroImgEl);
  }

  function startHeroAutoplay() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      if (!presActive && welcomeBackdrop.classList.contains("hidden")) {
        setHeroSlide(activeHeroIdx + 1);
      }
    }, 6500);
  }

  heroSlidePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setHeroSlide(parseInt(pill.dataset.heroSlide, 10));
      startHeroAutoplay();
    });
  });

  if (heroSectionEl) {
    heroSectionEl.addEventListener("mouseenter", () => {
      if (heroTimer) clearInterval(heroTimer);
    });
    heroSectionEl.addEventListener("mouseleave", startHeroAutoplay);
    startHeroAutoplay();
  }

  // Live Grade Filter Pills for Visual Course Cards
  const gradeFilterBtns = document.querySelectorAll(".course-filter-btn");
  const courseCards = document.querySelectorAll(".course-card");

  gradeFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.gradeFilter;
      gradeFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      courseCards.forEach((card) => {
        const grades = card.dataset.grades || "";
        const match = filter === "all" || grades.split(" ").includes(filter);
        card.classList.toggle("hidden-by-filter", !match);
        if (match) replayPanelAnim(card);
      });
    });
  });

  // Horizontal Student Projects Showcase Carousel
  const projTrack = document.getElementById("projectCarouselTrack");
  document.getElementById("projCarouselPrev")?.addEventListener("click", () => {
    if (projTrack) projTrack.scrollBy({ left: -380, behavior: "smooth" });
  });
  document.getElementById("projCarouselNext")?.addEventListener("click", () => {
    if (projTrack) projTrack.scrollBy({ left: 380, behavior: "smooth" });
  });

  // Project Spotlight Modal Data & Triggers
  const PROJECT_SPOTLIGHTS = {
    rover: {
      title: "Autonomous Ultrasonic Rover",
      tag: "ROBOTICS & AUTOMATION • GRADES 6–9",
      image: "assets/real-ultrasonic-bot.jpg",
      desc: "A real student-wired 2-wheel autonomous rover that scans obstacles ahead using an HC-SR04 ultrasonic sensor mounted on a micro-servo, automatically calculating a safe path around barriers.",
      parts: ["Arduino Uno", "HC-SR04 Ultrasonic Sensor", "L298N Motor Driver", "BO Gear Motors & Chassis"],
      outcome: "Students master sensor distance math, motor PWM control, and autonomous navigation logic."
    },
    greenhouse: {
      title: "IoT Self-Watering Smart Greenhouse",
      tag: "ELECTRONICS & IOT • GRADES 6–10",
      image: "assets/student-projects.jpg",
      desc: "Monitors live soil moisture, temperature, and light levels inside a clear miniature greenhouse, activating a micro water pump automatically whenever seedlings need water.",
      parts: ["ESP32 Wi-Fi Board", "Soil Moisture + DHT11 Sensor", "5V Mini Water Pump", "LCD Status Display"],
      outcome: "Connects biology and electronics to solve real agricultural water-conservation challenges."
    },
    gear3d: {
      title: "3D-Printed Gear Train & Mars Rover Kit",
      tag: "3D DESIGN & PRINTING • GRADES 5–10",
      image: "assets/printing3d-lab-hd.jpg",
      desc: "Students design interlocking planetary gears and custom rover wheels in 3D CAD, slice the parts for optimal strength, and fabricate working mechanical assemblies using eco-PLA filament.",
      parts: ["3D CAD Modeling", "Desktop FDM 3D Printer", "Eco-Friendly PLA Filament", "Digital Vernier Caliper"],
      outcome: "Builds spatial geometry mastery and real-world rapid prototyping confidence."
    },
    gestureai: {
      title: "Python AI Hand-Gesture Control Bot",
      tag: "PYTHON & ARTIFICIAL INTELLIGENCE • GRADES 8–12",
      image: "assets/python-ai-lab-hd.jpg",
      desc: "A computer-vision Python script tracks live hand landmarks from a USB camera and translates finger gestures into wireless forward, left, right, and stop commands for a tabletop robot.",
      parts: ["Python 3 + OpenCV/MediaPipe", "USB Smart Camera", "Wi-Fi / Serial Robot Link", "Sensor Rover"],
      outcome: "Bridges modern Artificial Intelligence directly with physical robotics hardware."
    },
    uavmission: {
      title: "Courtyard Balsa Glider & Waypoint Micro-Drone",
      tag: "AERO PHYSICS & DRONES • GRADES 6–12",
      image: "assets/courtyard-flight-lab.jpg",
      desc: "Pairs an aerodynamic balsa glider optimization challenge with programmable indoor/courtyard micro-drone takeoff, geometric square flight, and precision H-pad landing missions.",
      parts: ["Airfoil Balsa Glider Kit", "Prop-Guarded Micro-Drone", "Tablet Flight Controller", "H-Landing Mat"],
      outcome: "Makes lift, drag, thrust, and flight controller stability vivid and unforgettable."
    },
    robotarm: {
      title: "4-DOF Automated Robotic Sorting Arm",
      tag: "ROBOTICS & AUTOMATION • GRADES 7–12",
      image: "assets/robotics-lab-hd.jpg",
      desc: "A tabletop 4-degree-of-freedom articulated servo arm programmed by students to pick, rotate, and sort color-coded blocks automatically in a mini industrial assembly workflow.",
      parts: ["4x High-Torque Servos", "Acrylic Articulated Frame", "Arduino Controller", "Color / IR Sensor"],
      outcome: "Introduces industrial automation, kinematics, and coordinated multi-servo coding."
    }
  };

  const projModal = document.getElementById("projectModalBackdrop");
  const projModalTitle = document.getElementById("projModalTitle");
  const projModalBody = document.getElementById("projectModalBody");

  function openProjectModal(key) {
    const p = PROJECT_SPOTLIGHTS[key];
    if (!p || !projModal) return;
    projModalTitle.textContent = p.title;
    projModalBody.innerHTML = `
      <img src="${p.image}" alt="${p.title}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:16px; margin-bottom:16px;" />
      <span class="showcase-proj-eyebrow" style="display:block; margin-bottom:6px;">${p.tag}</span>
      <p style="font-size:0.95rem; line-height:1.65; color:var(--ink-primary); margin-bottom:14px;">${p.desc}</p>
      <div class="blueprint-meta" style="margin-bottom:14px;">
        ${p.parts.map((part) => `<span>&bull; ${part}</span>`).join("")}
      </div>
      <div style="background:var(--bg-soft-mint); border-left:4px solid var(--vigy-green); padding:12px 14px; border-radius:0 12px 12px 0; font-size:0.88rem; color:var(--ink-primary); margin-bottom:18px;">
        <strong>Student Outcome:</strong> ${p.outcome}
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button id="modalSpeakProjBtn" class="btn btn-primary btn-sm" type="button">Ask Vigi to Explain</button>
        <button id="modalBookProjBtn" class="btn btn-orange btn-sm" type="button">Bring This to Our School</button>
      </div>
    `;
    projModal.classList.add("open");

    document.getElementById("modalSpeakProjBtn")?.addEventListener("click", () => {
      const msg = `${p.title}. ${p.desc} ${p.outcome}`;
      showDockBubble(msg);
      voiceEnabled = true;
      speakText(msg);
    });
    document.getElementById("modalBookProjBtn")?.addEventListener("click", () => {
      projModal.classList.remove("open");
      openCallbackModal();
    });
  }

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.projectModal));
  });

  document.getElementById("closeProjectModalBtn")?.addEventListener("click", () => projModal?.classList.remove("open"));
  projModal?.addEventListener("click", (e) => {
    if (e.target === projModal) projModal.classList.remove("open");
  });

  // Instant School Callback Modal
  const cbModal = document.getElementById("callbackModalBackdrop");
  const cbForm = document.getElementById("quickCallbackForm");
  const cbSuccess = document.getElementById("cbFormSuccess");

  function openCallbackModal() {
    if (!cbModal) return;
    cbModal.classList.add("open");
  }

  document.getElementById("navBookDemoBtn")?.addEventListener("click", openCallbackModal);
  document.getElementById("heroRegisterBtn")?.addEventListener("click", openCallbackModal);
  document.getElementById("closeCallbackModalBtn")?.addEventListener("click", () => cbModal?.classList.remove("open"));
  cbModal?.addEventListener("click", (e) => {
    if (e.target === cbModal) cbModal.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      projModal?.classList.remove("open");
      cbModal?.classList.remove("open");
    }
  });

  cbForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cbName").value.trim();
    const phone = document.getElementById("cbPhone").value.trim();
    const school = document.getElementById("cbSchool").value.trim();
    const prog = document.getElementById("cbProgram").value;

    const msgText = `Hello Vigyantra Team! Please call back regarding ${prog}.\nSchool: ${school}\nName: ${name}\nPhone: ${phone}`;
    const waLink = `https://wa.me/919591817004?text=${encodeURIComponent(msgText)}`;
    const mailLink = `mailto:vigyantra27@gmail.com?subject=${encodeURIComponent(`Callback Request — ${school}`)}&body=${encodeURIComponent(msgText)}`;

    cbSuccess.innerHTML = `
      <strong>Callback Request Ready for ${school}!</strong><br/>
      Thank you, ${name}. Tap below to send this directly to Vigyantra on WhatsApp or Email:
      <div class="dispatch-actions">
        <a class="btn btn-whatsapp btn-sm" href="${waLink}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
        <a class="btn btn-navy btn-sm" href="${mailLink}">Send via Email</a>
      </div>
    `;
    cbSuccess.classList.add("show");
    cbForm.reset();
  });

  // Floating Scroll-to-Top Button Visibility & Action
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  function toggleScrollTopBtn() {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("visible", window.scrollY > 360);
  }
  window.addEventListener("scroll", toggleScrollTopBtn, { passive: true });
  toggleScrollTopBtn();
  scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
