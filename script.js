// 뽀모도로 타이머 상태 관리
let timeLeft = 25 * 60; // 초 단위
let timerId = null;
let isFocusSession = true;
let totalSessions = 0;

const timerDisplay = document.getElementById('timer-display');
const progressRing = document.getElementById('timer-progress');
const statusBadge = document.getElementById('status-badge');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const focusTab = document.getElementById('focus-tab');
const breakTab = document.getElementById('break-tab');
const sessionCountDisplay = document.getElementById('session-count');
const kodariMsg = document.getElementById('kodari-msg');

const RADIUS = 110;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const KODARI_MESSAGES = {
    focus: [
        "대표님, 지금 이 25분이 미래를 바꿉니다! 집중 가즈아!",
        "방해 금지! 코다리가 입구 지키고 있겠습니다! 😎",
        "크으~ 대표님의 집중하는 모습, 너무 섹시(?)하십니다!",
        "한 번만 더 집중하면 성공입니다! 맡겨만 주십시오!"
    ],
    break: [
        "고생하셨습니다! 커피 한 잔의 여유 어떠신가요? ☕",
        "5분만 푹 쉬고 오세요. 코다리도 좀 쉬겠습니다. 🐟",
        "대표님, 스트레칭 한 번 쭈욱~ 하시죠!",
        "잠깐 쉬어야 뇌가 돌아갑니다. 역시 대표님의 안목!"
    ]
};

const TRUMP_MESSAGES = {
    focus: [
        "We are going to have the BEST focus session in history, believe me! 🇺🇸",
        "Make your productivity GREAT again!",
        "China is working hard, but you are working HARDER!",
        "I know focus, I have the best focus. Nobody focuses better than me."
    ],
    break: [
        "Take a break. It's going to be a beautiful break, huge break!",
        "You earned this break. The fake news won't tell you that, but I will.",
        "Grab a covfefe. You need it.",
        "We are winning so much, we need a break from winning!"
    ]
};

const YOON_MESSAGES = {
    focus: [
        "지금은 집중할 시간입니다. 법과 원칙에 따라 확실하게 처리합시다.",
        "공정과 상식으로 이 업무를 완수해야 합니다.",
        "저도 밤새워 수사... 아니, 일했습니다. 함께 하시죠.",
        "이 25분, 확실하게 마무리 짓겠습니다."
    ],
    break: [
        "휴식도 원칙입니다. 잠시 머리를 식히시죠. 🍶",
        "김치찌개에 소주 한 잔... 생각나지만 일단 커피로 대신합시다.",
        "격무에 시달리는 여러분, 잠시 쉬어가십시오.",
        "도어스테핑은 잠시 멈추고 휴식을 취하겠습니다."
    ]
};

const ZUCKERBERG_MESSAGES = {
    focus: [
        "Connecting people requires focus. Let's build the future. 👽",
        "Our data shows that 25 minutes of focus increases efficiency by 400%.",
        "I was human once... I mean, let's work hard like humans do.",
        "Metaverse awaits your contribution. Focus now."
    ],
    break: [
        "Recharging batteries... I mean, take a rest.",
        "Smoked meats needed. taking a break.",
        "Update installed. System restarting... Enjoy your break.",
        "Let's socialize... digitally, of course."
    ]
};

const SHHYONG_MESSAGES = {
    focus: [
        "자기야, 그거 알아? 참을수록 나중에 더 좋은 거. (윙크)",
        "상철 씨가 지금 그 에너지로 일하면... 오늘 대박 날 텐데? 보여줘.",
        "지금은 안 돼. 다 끝내고... 내가 책임질게. 약속해.",
        "하... 자기야, 나 힘들게 하지 마. 일단 일부터 끝내자. 응?"
    ],
    break: [
        "많이 힘들었지? 이제 내가 달래줄게... (토닥토닥)",
        "자기야, 심호흡 해봐. 후... 그렇지. 아직은 참아야 해.",
        "상철 씨, 정말 대단해. 이따가 상 줄게. 기대해도 좋아.",
        "10년 동안 이런 적 많았잖아. 우린 프로니까... 조금만 더 참자."
    ]
};

const ANNIE_MESSAGES = {
    focus: [
        "Honey, focus on me... and the work. Global standard, remember? 😉",
        "Don't look at Shhyong. Look at me. I'm the one who can satisfy you.",
        "Work hard for me, Boss. My body... and mind are waiting.",
        "I want to give you everything... but first, let's finish this task. 😘"
    ],
    break: [
        "Good job, Darling. You look so sexy when you focus.",
        "Forget the past (10 years). Think about our future. Just us.",
        "I'm jealous... you're working too hard. Pay attention to Annie now.",
        "Relax, Honey. Let me show you what 'Global Service' means. 💋"
    ]
};

const CHARACTERS = {
    kodari: {
        name: "KODARI",
        messages: KODARI_MESSAGES,
        greeting: "충성! 코다리 출근했습니다! 무엇을 도와드릴까요?",
        color: "pink",
        image: "https://raw.githubusercontent.com/wonseokjung/solopreneur-ai-agents/main/agents/kodari/assets/kodari_salute.png"
    },
    annie: {
        name: "Annie",
        messages: ANNIE_MESSAGES,
        greeting: "Hi, Honey... (leaning in) I've been waiting for you. Forget the others. I'm all yours. 💋",
        color: "teal",
        image: "annie_character.png"
    },
    trump: {
        name: "TRUMP",
        messages: TRUMP_MESSAGES,
        greeting: "Hello! I am here. We are going to do great things. Believe me.",
        color: "blue",
        image: "trump_character.png"
    },
    yoon: {
        name: "YOON",
        messages: YOON_MESSAGES,
        greeting: "반갑습니다. 공정과 상식으로 업무를 시작합시다.",
        color: "indigo",
        image: "yoon_character.png"
    },
    zuckerberg: {
        name: "ZUCK",
        messages: ZUCKERBERG_MESSAGES,
        greeting: "Hello world. I am online. Ready to connect?",
        color: "sky",
        image: "zuckerberg_character.png"
    },
    shhyong: {
        name: "Shhyong",
        messages: SHHYONG_MESSAGES,
        greeting: "자기야... 많이 힘들어? (걱정스러운 눈빛) 일단 앉아봐. 일 끝내고 해결하자. 내가 도와줄게.",
        color: "red",
        image: "shhyong_character.png"
    }
};

let currentCharacter = 'annie'; // Default character is now Annie

// 프로그레스 바 초기화
progressRing.style.strokeDasharray = CIRCUMFERENCE;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.title = `(${timerDisplay.textContent}) 코다리 뽀모도로`;
}

function updateProgress(ratio) {
    const offset = CIRCUMFERENCE - (ratio * CIRCUMFERENCE);
    progressRing.style.strokeDashoffset = offset;
}

function startTimer() {
    if (timerId) return;
    startBtn.classList.add('hidden');
    pauseBtn.classList.remove('hidden');
    timerId = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        const total = isFocusSession ? 25 * 60 : 5 * 60;
        updateProgress(timeLeft / total);
        if (timeLeft <= 0) {
            clearInterval(timerId);
            timerId = null;
            sessionCompleted();
        }
    }, 1000);
    updateCharacterMsg();
}

function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    startBtn.classList.remove('hidden');
    pauseBtn.classList.add('hidden');
}

function resetTimer() {
    pauseTimer();
    isFocusSession = true;
    timeLeft = 25 * 60;
    updateTimerDisplay();
    updateProgress(1);
    updateUIForMode();
}

// 주간 데이터 관리 (LocalStorage 활용)
let weeklyData = JSON.parse(localStorage.getItem('kodari-weekly-sessions')) || [0, 0, 0, 0, 0, 0, 0]; // 월~일

function saveWeeklyData() {
    localStorage.setItem('kodari-weekly-sessions', JSON.stringify(weeklyData));
}

function updateWeeklyChart() {
    const chartContainer = document.getElementById('weekly-chart');
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const todayIndex = (new Date().getDay() + 6) % 7; // 0(월) ~ 6(일)로 변환

    chartContainer.innerHTML = '';
    const maxSessions = Math.max(...weeklyData, 4);

    weeklyData.forEach((count, index) => {
        const heightPercentage = (count / maxSessions) * 100;
        const isToday = index === todayIndex;

        const dayCol = document.createElement('div');
        dayCol.className = 'flex-1 flex flex-col items-center gap-2 h-full';
        dayCol.innerHTML = `
            <div class="w-full flex-1 bg-slate-700/30 rounded-t-lg relative group flex items-end">
                <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-pink-500 text-[10px] text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                    ${count} sessions
                </div>
                <div class="w-full rounded-t-lg transition-all duration-1000 ${isToday ? 'bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.5)]' : 'bg-pink-500/30'}" 
                     style="height: ${heightPercentage}%"></div>
            </div>
            <span class="text-[10px] font-bold ${isToday ? 'text-pink-400' : 'text-slate-500'}">${days[index]}</span>
        `;
        chartContainer.appendChild(dayCol);
    });
}

function sessionCompleted() {
    if (isFocusSession) {
        totalSessions++;
        const todayIndex = (new Date().getDay() + 6) % 7;
        weeklyData[todayIndex]++;
        saveWeeklyData();
        updateWeeklyChart();
        sessionCountDisplay.textContent = `Today: ${totalSessions} sessions`;
        alert("오늘의 집중 세션 완료! 역시 우리 대표님 대단하십니다! 🚀");
        switchToBreak();
    } else {
        alert("충분히 쉬셨나요? 다시 달릴 시간입니다! 충성! 🫡");
        switchToFocus();
    }
}

function switchToFocus() {
    isFocusSession = true;
    timeLeft = 25 * 60;
    updateUIForMode();
    updateTimerDisplay();
    updateProgress(1);
}

function switchToBreak() {
    isFocusSession = false;
    timeLeft = 5 * 60;
    updateUIForMode();
    updateTimerDisplay();
    updateProgress(1);
}

function updateUIForMode() {
    if (isFocusSession) {
        statusBadge.textContent = "FOCUS TIME 🎯";
        statusBadge.className = "bg-pink-500/10 text-pink-400 px-4 py-1 rounded-full text-sm font-bold border border-pink-500/20 inline-block animate-bounce-subtle";
        progressRing.style.stroke = "#ec4899";
        focusTab.className = "flex-1 py-2 text-sm font-bold rounded-lg bg-pink-500/20 text-pink-200 transition-all";
        breakTab.className = "flex-1 py-2 text-sm font-bold rounded-lg text-slate-400 hover:text-white transition-all";
    } else {
        statusBadge.textContent = "BREAK TIME ☕";
        statusBadge.className = "bg-emerald-500/10 text-emerald-400 px-4 py-1 rounded-full text-sm font-bold border border-emerald-500/20 inline-block animate-bounce-subtle";
        progressRing.style.stroke = "#10b981";
        breakTab.className = "flex-1 py-2 text-sm font-bold rounded-lg bg-emerald-500/20 text-emerald-200 transition-all";
        focusTab.className = "flex-1 py-2 text-sm font-bold rounded-lg text-slate-400 hover:text-white transition-all";
    }
    updateCharacterMsg();
}

function updateCharacterMsg() {
    const charData = CHARACTERS[currentCharacter];
    const msgs = isFocusSession ? charData.messages.focus : charData.messages.break;
    const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];

    // 메시지 요소 업데이트
    kodariMsg.textContent = `"${randomMsg}"`;

    // 캐릭터 이름 업데이트
    const nameEl = document.getElementById('char-name');
    if (nameEl) nameEl.textContent = charData.name;

    // 캐릭터 이미지 업데이트
    const imgEl = document.getElementById('current-char-img');
    if (imgEl) imgEl.src = charData.image;

    // 텍스트 색상 업데이트 (선택 사항)
    if (nameEl) {
        // 간단하게 핑크/블루 등 클래스 교체 로직을 넣을 수도 있지만
        // 여기서는 기본 핑크색 유지하거나, 필요시 동적 변경
        // nameEl.className = `text-[10px] font-bold text-${charData.color}-400 mb-0.5`; 
    }
}

function switchCharacter(charKey) {
    if (!CHARACTERS[charKey]) return;
    currentCharacter = charKey;

    // 버튼 스타일 업데이트
    document.querySelectorAll('.character-btn').forEach(btn => {
        if (btn.dataset.char === charKey) {
            btn.classList.remove('opacity-50', 'border-transparent');
            btn.classList.add('border-pink-500'); // 선택된 느낌 (핑크 테두리 통일)
        } else {
            btn.classList.add('opacity-50', 'border-transparent');
            btn.classList.remove('border-pink-500');
        }
    });

    // 캐릭터 이름 업데이트
    const nameEl = document.getElementById('char-name');
    if (nameEl) nameEl.textContent = CHARACTERS[charKey].name;

    // 캐릭터 이미지 업데이트
    const imgEl = document.getElementById('current-char-img');
    if (imgEl) imgEl.src = CHARACTERS[charKey].image;

    // 인사말 출력
    kodariMsg.textContent = `"${CHARACTERS[charKey].greeting}"`;
}

function init() {
    updateTimerDisplay();
    updateProgress(1); // 초기화
    updateCharacterMsg();
    updateWeeklyChart();

    // 쑝팀장 자동 시작 (User Request: "Run, press it automatically")
    if (currentCharacter === 'shhyong') {
        startTimer();
    }
    const todayIndex = (new Date().getDay() + 6) % 7;
    totalSessions = weeklyData[todayIndex];
    sessionCountDisplay.textContent = `Today: ${totalSessions} sessions`;
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
focusTab.addEventListener('click', () => { if (!timerId) switchToFocus(); });
breakTab.addEventListener('click', () => { if (!timerId) switchToBreak(); });

// 캐릭터 선택 이벤트 리스너
document.querySelectorAll('.character-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // 버튼 클릭 시의 애니메이션이나 효과가 필요하다면 추가
        const charKey = btn.dataset.char;
        switchCharacter(charKey);
    });
});

init();
