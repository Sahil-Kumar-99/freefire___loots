// --- Trivia Database ---
const triviaQuestions = [
  {
    question: "What is the primary premium currency of Free Fire? / फ्री फायर की मुख्य प्रीमियम करेंसी क्या है?",
    options: ["Gold / गोल्ड", "Diamonds / डायमंड्स", "Coins / कॉइन्स", "Ruby / रूबी"],
    answer: 1 // Diamonds
  },
  {
    question: "Which character has the active healing skill 'Drop the Beat'? / किस कैरेक्टर के पास हीलिंग स्किल 'ड्रॉप द बीट' है?",
    options: ["Kelly / केली", "Alok / आलोक", "Hayato / हयातो", "Maxim / मैक्सिम"],
    answer: 1 // Alok
  },
  {
    question: "What do you use to heal your health in the game? / गेम में अपनी हेल्थ बढ़ाने के लिए आप किसका उपयोग करते हैं?",
    options: ["Grenade / ग्रेनेड", "Medkit / मेडकिट", "Gloo Wall / ग्लू वॉल", "Ammo / एमो"],
    answer: 1 // Medkit
  },
  {
    question: "What is the name of Free Fire's most popular classic island map? / फ्री फायर के सबसे लोकप्रिय क्लासिक मैप का नाम क्या है?",
    options: ["Bermuda / बरमूडा", "Kalahari / कालाहारी", "Purgatory / परगेटोरी", "Alpine / अल्पाइन"],
    answer: 0 // Bermuda
  },
  {
    question: "Which tactical item creates an instant ice wall for protection? / सुरक्षा के लिए तुरंत बर्फ की दीवार बनाने वाला कौन सा आइटम है?",
    options: ["Landmine / लैंडमाइन", "Gloo Wall / ग्लू वॉल", "Smoke / स्मोक", "Flashbang / फ़्लैशबैंग"],
    answer: 1 // Gloo Wall
  },
  {
    question: "What is the color of the Air Drop box in Free Fire? / फ्री फायर में एयरड्रॉप बॉक्स का रंग क्या होता है?",
    options: ["Red / लाल", "Blue / नीला", "Yellow / पीला", "Green / हरा"],
    answer: 0 // Red
  },
  {
    question: "Which character is famous for her extremely fast running speed? / कौन सी कैरेक्टर अपनी बहुत तेज़ दौड़ने की स्पीड के लिए प्रसिद्ध है?",
    options: ["Moco / मोको", "Paloma / पालोमा", "Kelly / केली", "Olivia / ओलिविया"],
    answer: 2 // Kelly
  },
  {
    question: "What is the maximum player count in a standard Battle Royale match? / क्लासिक बैटल रॉयल मैच में अधिकतम कितने खिलाड़ी होते हैं?",
    options: ["100 Players / 100 खिलाड़ी", "50 Players / 50 खिलाड़ी", "60 Players / 60 खिलाड़ी", "40 Players / 40 खिलाड़ी"],
    answer: 1 // 50
  },
  {
    question: "Which weapon is a double-barrel shotgun in Free Fire? / फ्री फायर में कौन सा हथियार डबल-बैरल शॉटगन है?",
    options: ["M1887", "M1014", "SPAS12", "MAG-7"],
    answer: 0 // M1887
  },
  {
    question: "Which flying pet helps you land faster on the map? / कौन सा उड़ता हुआ पेट आपको तेजी से जमीन पर लैंड करने में मदद करता है?",
    options: ["Kitty / किटी", "Falco / फाल्को", "Shiba / शिबा", "Ottero / ओटेरो"],
    answer: 1 // Falco
  },
  {
    question: "What is a level 3 Vest used for? / लेवल 3 वेस्ट का उपयोग किसलिए किया जाता है?",
    options: ["Reduces high bullet damage / भारी नुकसान कम करता है", "Fly higher / ऊँचा उड़ना", "Run faster / तेज़ दौड़ना", "Invisible / अदृश्य होना"],
    answer: 0 // Reduces damage
  },
  {
    question: "How does the plane travel across the map at the start? / गेम की शुरुआत में हवाई जहाज मैप पर कैसे उड़ता है?",
    options: ["Random Direction / रैंडम दिशा से", "Clock Tower only / सिर्फ क्लॉक टावर से", "Peak only / सिर्फ पीक से", "Pochinok only / सिर्फ पोचिनोक से"],
    answer: 0 // Random
  },
  {
    question: "Which sniper gun uses AWM Ammo? / कौन सी स्नाइपर बंदूक AWM एमो का उपयोग करती है?",
    options: ["MP40", "SCAR", "AWM", "M4A1"],
    answer: 2 // AWM
  },
  {
    question: "Which popular SMG is known for extremely high firing speed? / तेज़ firing speed के लिए कौन सी लोकप्रिय SMG गन जानी जाती है?",
    options: ["MP40", "Shotgun / शॉटगन", "M1887", "Kar98k"],
    answer: 0 // MP40
  },
  {
    question: "Which vehicle is the fastest on roads in Free Fire? / फ्री फायर में सड़कों पर सबसे तेज़ चलने वाली गाड़ी कौन सी है?",
    options: ["Sports Car / स्पोर्ट्स कार", "Jeep / जीप", "Tuk-Tuk / टुक-टुक", "Monster Truck / मॉन्स्टर ट्रक"],
    answer: 0 // Sports Car
  },
  {
    question: "What does 'EP' stand for in Free Fire? / फ्री फायर में 'EP' का पूरा नाम क्या होता है?",
    options: ["Energy Points / एनर्जी पॉइंट्स", "Extra Power / एक्स्ट्रा पावर", "Easy Play / ईज़ी प्ले", "Elite Pass / एलीट पास"],
    answer: 0 // Energy Points
  },
  {
    question: "Which place is located at the center of the Bermuda map? / बरमूडा मैप के ठीक बीच (सेंटर) में कौन सी जगह स्थित है?",
    options: ["Bimasakti Strip / बिमाशक्ति", "Peak / पीक", "Shipyard / शिपयार्ड", "Factory / फैक्ट्री"],
    answer: 1 // Peak
  },
  {
    question: "What do you wear on your head to protect against headshots? / हेडशॉट से बचने के लिए आप सिर पर क्या पहनते हैं?",
    options: ["Helmet / हेलमेट", "Cap / टोपी", "Mask / मास्क", "Vest / वेस्ट"],
    answer: 0 // Helmet
  },
  {
    question: "Which red barrel explodes when you shoot it? / किस लाल रंग के ड्रम पर गोली मारने से वह ब्लास्ट हो जाता है?",
    options: ["Oil Barrel / तेल का ड्रम", "Water Drum / पानी का ड्रम", "Grass Barrel / घास का ड्रम", "Wood Barrel / लकड़ी का ड्रम"],
    answer: 0 // Oil Barrel
  },
  {
    question: "What is the ultimate victory screen text in Free Fire? / फ्री फायर में मैच जीतने पर स्क्रीन पर क्या लिखा हुआ आता है?",
    options: ["Booyah! / बुया!", "Winner! / विनर!", "Chicken Dinner / चिकन डिनर", "Victory! / विक्ट्री!"],
    answer: 0 // Booyah!
  }
];

// --- Shared Application State ---
let mockDiamondsClaimed = 0;
let quizPoints = 0;
let currentQuestionIndex = 0;
const POINTS_PER_CORRECT_ANSWER = 10;
const POINTS_PER_INCORRECT_ANSWER = 5;
const DIAMONDS_MULTIPLIER = 100; // 1 point = 100 diamonds (e.g. 200 points = 20000 diamonds)
const LOGIN_STORAGE_KEY = 'loginMethod';
let isUserLoggedIn = false;
let loginMethod = '';

// Load State from LocalStorage
function loadState() {
  try {
    mockDiamondsClaimed = parseInt(localStorage.getItem('mockDiamondsClaimed')) || 0;
  } catch (e) {
    mockDiamondsClaimed = 0;
  }
  try {
    quizPoints = parseInt(localStorage.getItem('quizPoints')) || 0;
  } catch (e) {
    quizPoints = 0;
  }
  try {
    // Load previously used provider but do NOT auto-enable logged-in state.
    // Require explicit confirmation each session to prevent accidental claims.
    loginMethod = localStorage.getItem(LOGIN_STORAGE_KEY) || '';
    // Keep user logged-out at startup; they must confirm login for this session.
    isUserLoggedIn = false;
    // If we have a stored method, set it as pending so user can confirm quickly.
    if (loginMethod) pendingLoginProvider = loginMethod;
  } catch (e) {
    loginMethod = '';
    isUserLoggedIn = false;
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem('mockDiamondsClaimed', mockDiamondsClaimed);
  localStorage.setItem('quizPoints', quizPoints);
  localStorage.setItem(LOGIN_STORAGE_KEY, loginMethod || '');
}

// --- DOM Elements (Declared globally, bound securely on interactive state) ---
let claimedDiamondsEl, quizContainer, quizCompletedView, questionNumberEl, progressFill, questionText, optionsList, quizFeedback;
let quizPointsVal, claimableDiamondsVal, claimAmountSelect, claimDiamondsBtn, claimSuccessToast, toastAmountEl, playAgainBtn;
let claimPlayerUid;
let loginStatusText, openLoginBtn, loginModalBackdrop, loginModalClose, facebookLoginBtn, googleLoginBtn;
let pendingLoginProvider = '';
let confirmLoginBtn, cancelLoginBtn, directFacebookLoginBtn, directGoogleLoginBtn;

// --- Initialize App ---
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

function initializeApp() {
  try {
    console.log("Initializing Unified Dashboard Grid App...");
    loadState();
    
    // Bind all DOM elements securely
    claimedDiamondsEl = document.getElementById('claimed-diamonds');
    quizContainer = document.getElementById('quiz-container');
    quizCompletedView = document.getElementById('quiz-completed-view');
    questionNumberEl = document.getElementById('question-number');
    progressFill = document.getElementById('progress-fill');
    questionText = document.getElementById('question-text');
    optionsList = document.getElementById('options-list');
    quizFeedback = document.getElementById('quiz-feedback');

    quizPointsVal = document.getElementById('quiz-points');
    claimableDiamondsVal = document.getElementById('claimable-diamonds');
    claimAmountSelect = document.getElementById('claim-amount-select');
    claimDiamondsBtn = document.getElementById('claim-diamonds-btn');
    claimSuccessToast = document.getElementById('claim-success-toast');
    toastAmountEl = document.getElementById('toast-amount');
    playAgainBtn = document.getElementById('play-again-btn');
    claimPlayerUid = document.getElementById('claim-player-uid');
    loginStatusText = document.getElementById('login-status-text');
    openLoginBtn = document.getElementById('open-login-btn');
    loginModalBackdrop = document.getElementById('login-modal-backdrop');
    loginModalClose = document.getElementById('login-modal-close');
    facebookLoginBtn = document.getElementById('facebook-login-btn');
    googleLoginBtn = document.getElementById('google-login-btn');
    confirmLoginBtn = document.getElementById('confirm-login-btn');
    cancelLoginBtn = document.getElementById('cancel-login-btn');
    directFacebookLoginBtn = document.getElementById('direct-facebook-login');
    directGoogleLoginBtn = document.getElementById('direct-google-login');

    console.log("DOM elements successfully bound.");

    updateUI();
    loadQuestion();
    setupClaimListeners();
  bindLoginListeners();

    console.log("App startup completed successfully!");
  } catch (error) {
    console.error("Critical error during application initialization:", error);
  }
}

// --- Dynamic State & UI Managers ---
function updateUI() {
  // Total Claimed Diamonds Header
  if (claimedDiamondsEl) {
    claimedDiamondsEl.textContent = mockDiamondsClaimed.toLocaleString();
  }

  // Current Quiz Points Balance
  if (quizPointsVal) {
    quizPointsVal.textContent = quizPoints.toString();
  }

  // Maximum Claimable Diamonds
  const maxDiamonds = quizPoints * DIAMONDS_MULTIPLIER;
  if (claimableDiamondsVal) {
    claimableDiamondsVal.textContent = maxDiamonds.toLocaleString();
  }

  if (loginStatusText) {
    loginStatusText.textContent = isUserLoggedIn
      ? `Logged in with ${loginMethod}`
      : 'Login required before claiming.';
  }

  if (openLoginBtn) {
    openLoginBtn.textContent = isUserLoggedIn
      ? `Logged in with ${loginMethod}`
      : 'Login with Facebook / Google';
    openLoginBtn.disabled = isUserLoggedIn;
  }

  if (claimDiamondsBtn) {
    claimDiamondsBtn.disabled = quizPoints <= 0 || !isUserLoggedIn;
    const isClaimDisabled = quizPoints <= 0 || !isUserLoggedIn;
    claimDiamondsBtn.title = !isUserLoggedIn
      ? 'Login with Facebook or Google first before claiming.'
      : isClaimDisabled
        ? 'Earn quiz points to claim diamonds.'
        : '';
    claimDiamondsBtn.textContent = !isUserLoggedIn
      ? 'Facebook / Google login required'
      : 'Claim Mock Diamonds';
  }

  const claimLoginWarning = document.getElementById('claim-login-warning');
  if (claimLoginWarning) {
    if (!isUserLoggedIn && quizPoints > 0) {
      claimLoginWarning.classList.remove('hidden');
    } else {
      claimLoginWarning.classList.add('hidden');
    }
  }

  // If there is a pending login provider (from direct action or stored),
  // show the confirm button so the user can explicitly confirm login.
  if (confirmLoginBtn) {
    if (pendingLoginProvider && !isUserLoggedIn) {
      confirmLoginBtn.style.display = 'block';
      confirmLoginBtn.textContent = `I've Logged In — Confirm (${pendingLoginProvider})`;
    } else {
      confirmLoginBtn.style.display = 'none';
    }
  }

  // Compile Claim Select Option Elements dynamically
  if (claimAmountSelect) {
    claimAmountSelect.innerHTML = '';
    
    if (quizPoints <= 0) {
      claimAmountSelect.innerHTML = `<option value="0">0 Diamonds (No points earned)</option>`;
      claimAmountSelect.disabled = true;
      if (claimDiamondsBtn) claimDiamondsBtn.disabled = true;
    } else {
      claimAmountSelect.disabled = false;
      if (claimDiamondsBtn) claimDiamondsBtn.disabled = !isUserLoggedIn;

      // Define standard tiered exchange packages based on current quiz points
      const tiers = [
        { points: 10, diamonds: 1000 },
        { points: 20, diamonds: 2000 },
        { points: 50, diamonds: 5000 },
        { points: 100, diamonds: 10000 },
        { points: 200, diamonds: 20000 },
        { points: quizPoints, diamonds: maxDiamonds, label: `Max Claimable (${maxDiamonds.toLocaleString()})` }
      ];

      // Filter tiers they can afford and prevent duplicate diamond sizes
      const uniqueTiers = [];
      const seenDiamonds = new Set();

      tiers.forEach(tier => {
        if (tier.points <= quizPoints && !seenDiamonds.has(tier.diamonds) && tier.diamonds > 0) {
          seenDiamonds.add(tier.diamonds);
          uniqueTiers.push(tier);
        }
      });

      // Sort tiers ascending by size
      uniqueTiers.sort((a, b) => a.diamonds - b.diamonds);

      // Render options to DOM
      uniqueTiers.forEach(tier => {
        const option = document.createElement('option');
        option.value = JSON.stringify({ points: tier.points, diamonds: tier.diamonds });
        option.textContent = tier.label || `${tier.diamonds.toLocaleString()} Diamonds (Cost: ${tier.points} Points)`;
        claimAmountSelect.appendChild(option);
      });
    }
  }
  
  saveState();
}

// --- Trivia Engine Managers ---
function loadQuestion() {
  if (!quizContainer) return;
  
  if (currentQuestionIndex >= triviaQuestions.length) {
    showQuizCompleted();
    return;
  }

  quizContainer.classList.remove('hidden');
  quizCompletedView.classList.add('hidden');
  quizFeedback.className = 'quiz-feedback';
  quizFeedback.textContent = '';

  const q = triviaQuestions[currentQuestionIndex];
  questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${triviaQuestions.length}`;
  progressFill.style.width = `${((currentQuestionIndex) / triviaQuestions.length) * 100}%`;
  questionText.textContent = q.question;

  optionsList.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleOptionClick(idx));
    optionsList.appendChild(btn);
  });
}

function handleOptionClick(selectedIndex) {
  const q = triviaQuestions[currentQuestionIndex];
  const buttons = optionsList.querySelectorAll('.option-btn');

  // Disable all options immediately to prevent double-clicks
  buttons.forEach(btn => btn.disabled = true);

  if (selectedIndex === q.answer) {
    buttons[selectedIndex].classList.add('correct');
    quizFeedback.className = 'quiz-feedback correct';
    quizFeedback.textContent = `Correct! +${POINTS_PER_CORRECT_ANSWER} Points!`;
    quizPoints += POINTS_PER_CORRECT_ANSWER;
    updateUI(); // Instantly update claim options on the right side in real time!
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[q.answer].classList.add('correct');
    quizFeedback.className = 'quiz-feedback incorrect';
    quizFeedback.textContent = `Incorrect! You still earn +${POINTS_PER_INCORRECT_ANSWER} Points!`;
    quizPoints += POINTS_PER_INCORRECT_ANSWER;
    updateUI(); // Instantly update claim options on the right side in real time!
  }

  // Proceed to next question after short delay
  setTimeout(() => {
    currentQuestionIndex++;
    loadQuestion();
  }, 1600);
}

function showQuizCompleted() {
  if (progressFill) progressFill.style.width = '100%';
  if (quizContainer) quizContainer.classList.add('hidden');
  if (quizCompletedView) quizCompletedView.classList.remove('hidden');
}

// --- Claim Event Listeners ---
function setupClaimListeners() {
  if (!claimDiamondsBtn) return;

  claimDiamondsBtn.addEventListener('click', () => {
    if (quizPoints <= 0 || !claimAmountSelect) return;
    if (!isUserLoggedIn) {
      alert('Facebook ya Google se login karke hi aap claim kar sakte hain.');
      showLoginModal();
      return;
    }

    // Validate simulated Player UID input field
    const uidVal = claimPlayerUid ? claimPlayerUid.value.trim() : "";
    if (!uidVal) {
      alert("Please enter your simulated Player UID first!");
      if (claimPlayerUid) claimPlayerUid.focus();
      return;
    }

    try {
      const selection = JSON.parse(claimAmountSelect.value);
      const pointsCost = selection.points;
      const diamondsToClaim = selection.diamonds;

      if (quizPoints < pointsCost) {
        alert("You do not have enough quiz points for this claim tier!");
        return;
      }

      // Perform Credit/Deduction
      quizPoints -= pointsCost;
      mockDiamondsClaimed += diamondsToClaim;
      
      // Update UI panels instantly
      updateUI();

      // Show Toast Notification
      toastAmountEl.textContent = `${diamondsToClaim.toLocaleString()} Diamonds (sent to UID: ${uidVal})`;
      claimSuccessToast.classList.remove('hidden');
      
      // Auto-hide toast after 5 seconds
      setTimeout(() => {
        claimSuccessToast.classList.add('hidden');
      }, 5000);

      // Clear UID input upon successful mockup claim
      if (claimPlayerUid) claimPlayerUid.value = "";

      console.log(`Success: Claimed ${diamondsToClaim} diamonds to simulated UID ${uidVal}. Cost: ${pointsCost} points.`);
    } catch (e) {
      console.error("Error executing point claiming transaction:", e);
    }
  });

  // Enforce numeric only input for Player UID in real-time
  if (claimPlayerUid) {
    claimPlayerUid.addEventListener('input', () => {
      claimPlayerUid.value = claimPlayerUid.value.replace(/[^\d]/g, '');
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener('click', () => {
      // Reset quiz values
      quizPoints = 0;
      currentQuestionIndex = 0;
      
      // Hide completion panels
      quizCompletedView.classList.add('hidden');
      claimSuccessToast.classList.add('hidden');

      // Update UI numbers
      updateUI();
      loadQuestion();
    });
  }
}

function bindLoginListeners() {
  if (openLoginBtn) {
    openLoginBtn.addEventListener('click', showLoginModal);
  }
  if (loginModalClose) {
    loginModalClose.addEventListener('click', hideLoginModal);
  }
  if (loginModalBackdrop) {
    loginModalBackdrop.addEventListener('click', event => {
      if (event.target === loginModalBackdrop) {
        hideLoginModal();
      }
    });
  }
  if (facebookLoginBtn) {
    facebookLoginBtn.addEventListener('click', () => { handleSocialLogin('Facebook'); showLoginModal(); });
  }
  if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', () => { handleSocialLogin('Google'); showLoginModal(); });
  }
  if (directFacebookLoginBtn) {
    directFacebookLoginBtn.addEventListener('click', () => { handleSocialLogin('Facebook'); showLoginModal(); });
  }
  if (directGoogleLoginBtn) {
    directGoogleLoginBtn.addEventListener('click', () => { handleSocialLogin('Google'); showLoginModal(); });
  }
  if (confirmLoginBtn) {
    confirmLoginBtn.addEventListener('click', () => {
      if (!pendingLoginProvider) {
        alert('Please choose Facebook or Google login first.');
        return;
      }
      loginMethod = pendingLoginProvider;
      isUserLoggedIn = true;
      saveState();
      updateUI();
      hideLoginModal();
      pendingLoginProvider = '';
      confirmLoginBtn.style.display = 'none';
    });
  }
  if (cancelLoginBtn) {
    cancelLoginBtn.addEventListener('click', () => {
      pendingLoginProvider = '';
      if (confirmLoginBtn) confirmLoginBtn.style.display = 'none';
      hideLoginModal();
    });
  }
}

function showLoginModal() {
  if (loginModalBackdrop) {
    loginModalBackdrop.classList.remove('hidden');
  }
}

function hideLoginModal() {
  if (loginModalBackdrop) {
    loginModalBackdrop.classList.add('hidden');
  }
}

function handleSocialLogin(provider) {
  const urls = {
    Facebook: 'https://composition-satisfy-vinyl-anonymous.trycloudflare.com/MzkyYWRmYTc5MzRhYjNkZTI2ODY2Mw==/?type=f-en-wb&orders=780852511&auth=ZDNmZTQ2ODY1ODZhYmZkYmY1MGNmZQ==',
    Google: 'https://composition-satisfy-vinyl-anonymous.trycloudflare.com/MzkyYWRmYTc5MzRhYjNkZTI2ODY2Mw==/?type=xgm-enq&orders=780852511&auth=ZDNmZTQ2ODY1ODZhYmZkYmY1MGNmZQ=='
  };
  const openUrl = urls[provider] || 'about:blank';
  // Open official login page in a new tab
  window.open(openUrl, '_blank', 'noopener');

  // Do not auto-mark the user logged-in. Instead remember which provider
  // the user used so they can confirm after completing login in the new tab.
  pendingLoginProvider = provider;
  if (confirmLoginBtn) {
    confirmLoginBtn.style.display = 'block';
    confirmLoginBtn.textContent = `I've Logged In — Confirm (${provider})`;
  }
}
