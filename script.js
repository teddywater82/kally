// 英语口语学习平台 - 核心功能
// 关卡数据已移至 level_data.js 文件

// 年级数据
const grades = [
    { id: 'grade5', name: '小学五年级', displayName: '五年级', color: '#FF6B6B' },
    { id: 'grade6', name: '小学六年级', displayName: '六年级', color: '#4ECDC4' },
    { id: 'grade7', name: '初中一年级', displayName: '初一', color: '#45B7D1' },
    { id: 'grade8', name: '初中二年级', displayName: '初二', color: '#96CEB4' },
    { id: 'grade9', name: '初中三年级', displayName: '初三', color: '#FFEAA7' },
    { id: 'grade10', name: '高中一年级', displayName: '高一', color: '#DDA0DD' },
    { id: 'grade11', name: '高中二年级', displayName: '高二', color: '#98D8C8' },
    { id: 'grade12', name: '高中三年级', displayName: '高三', color: '#F7DC6F' }
];

// 全局变量
let currentLevel = null;
let currentGrade = null;
let completedLevels = JSON.parse(localStorage.getItem('completedLevels')) || [1];
let isRecording = false;
let audioContext = null;
let mediaRecorder = null;
let recordedChunks = [];

// DOM元素
const gradeSelector = document.getElementById('grade-selector');
const levelSelector = document.getElementById('level-selector');
const levelContent = document.getElementById('level-content');
const gradesGrid = document.querySelector('.grades-grid');
const levelsGrid = document.querySelector('.levels-grid');
const levelTitle = document.getElementById('level-title');
const contentDisplay = document.getElementById('content-display');
const listenBtn = document.getElementById('listen-btn');
const practiceBtn = document.getElementById('practice-btn');
const backBtn = document.getElementById('back-btn');
const backToGradeBtn = document.getElementById('back-to-grade-btn');
const nextBtn = document.getElementById('next-btn');
const resultArea = document.getElementById('result-area');
const scoreDisplay = document.getElementById('score-display');
const characterImg = document.getElementById('character-img');

// 使用allLevels数组（来自level_data.js）
const levels = allLevels;

// 初始化应用
function init() {
    renderGrades();
    setupEventListeners();
}

// 渲染年级列表
function renderGrades() {
    gradesGrid.innerHTML = '';
    
    grades.forEach(grade => {
        const gradeCard = document.createElement('div');
        gradeCard.className = 'grade-card';
        gradeCard.style.background = `linear-gradient(135deg, ${grade.color} 0%, ${adjustBrightness(grade.color, -20)} 100%)`;
        
        gradeCard.innerHTML = `
            <div class="grade-number">${grade.displayName}</div>
            <div class="grade-name">${grade.name}</div>
        `;
        
        gradeCard.addEventListener('click', () => selectGrade(grade.id));
        gradesGrid.appendChild(gradeCard);
    });
}

// 调整颜色亮度
function adjustBrightness(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// 选择年级
function selectGrade(gradeId) {
    currentGrade = gradeId;
    renderLevels();
    gradeSelector.classList.add('hidden');
    levelSelector.classList.remove('hidden');
}

// 渲染关卡列表
function renderLevels() {
    levelsGrid.innerHTML = '';
    
    // 根据当前年级筛选关卡
    const filteredLevels = levels.filter(level => level.difficulty === currentGrade);
    
    console.log('当前年级:', currentGrade);
    console.log('筛选后的关卡数量:', filteredLevels.length);
    console.log('所有关卡:', levels.length);
    
    filteredLevels.forEach(level => {
        const levelCard = document.createElement('div');
        // 检查是否为第一个关卡或已完成的关卡
        const isFirstLevel = level.id === filteredLevels[0].id;
        levelCard.className = `level-card ${completedLevels.includes(level.id) ? 'completed' : (isFirstLevel ? '' : 'locked')}`;
        
        levelCard.innerHTML = `
            <div class="level-number">${level.id}</div>
            <div class="level-name">${level.name}</div>
        `;
        
        if (completedLevels.includes(level.id) || isFirstLevel) {
            levelCard.addEventListener('click', () => openLevel(level.id));
        }
        
        levelsGrid.appendChild(levelCard);
    });
}

// 设置事件监听器
function setupEventListeners() {
    listenBtn.addEventListener('click', playAudio);
    practiceBtn.addEventListener('click', toggleRecording);
    backBtn.addEventListener('click', backToLevelSelector);
    backToGradeBtn.addEventListener('click', backToGradeSelector);
    nextBtn.addEventListener('click', goToNextLevel);
}

// 打开关卡
function openLevel(levelId) {
    currentLevel = levels.find(level => level.id === levelId);
    if (!currentLevel) return;
    
    levelTitle.textContent = `关卡 ${currentLevel.id}: ${currentLevel.name}`;
    
    // 显示学习内容
    contentDisplay.innerHTML = `
        <div style="margin-bottom: 15px;">${currentLevel.content}</div>
        <div style="font-size: 0.9em; color: #666; margin-top: 15px;">
            <strong>发音指南：</strong><br>
            ${Object.entries(currentLevel.pronunciationGuide)
                .map(([word, phonetic]) => `${word}: ${phonetic}`)
                .join(', ')}
        </div>
    `;
    
    // 重置UI状态
    resultArea.classList.add('hidden');
    practiceBtn.textContent = '🎤 练一练';
    isRecording = false;
    
    // 更新角色图片
    updateCharacterImage(currentLevel.type);
    
    // 切换显示
    levelSelector.classList.add('hidden');
    levelContent.classList.remove('hidden');
}

// 返回关卡选择
function backToLevelSelector() {
    levelContent.classList.add('hidden');
    levelSelector.classList.remove('hidden');
    currentLevel = null;
}

// 返回年级选择
function backToGradeSelector() {
    levelSelector.classList.add('hidden');
    gradeSelector.classList.remove('hidden');
    currentGrade = null;
}

// 播放音频
function playAudio() {
    if (!currentLevel) return;
    
    const utterance = new SpeechSynthesisUtterance(currentLevel.content);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    utterance.pitch = 1.0;
    
    speechSynthesis.speak(utterance);
}

// 切换录音状态
async function toggleRecording() {
    if (!currentLevel) return;
    
    if (isRecording) {
        // 停止录音
        mediaRecorder.stop();
        practiceBtn.textContent = '🎤 练一练';
    } else {
        // 开始录音
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            recordedChunks = [];
            
            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    recordedChunks.push(event.data);
                }
            };
            
            mediaRecorder.onstop = () => {
                // 录音停止后自动评分
                submitScore();
            };
            
            mediaRecorder.start();
            practiceBtn.textContent = '⏹️ 停止录音';
        } catch (error) {
            alert('无法访问麦克风，请检查权限设置！');
            console.error('录音错误:', error);
        }
    }
    isRecording = !isRecording;
}

// 提交评分
function submitScore() {
    if (!currentLevel) return;
    
    // 模拟评分结果
    const score = Math.floor(Math.random() * 40) + 60; // 60-100分
    const errors = generateMockErrors();
    
    // 显示评分结果
    displayScore(score, errors);
    
    // 更新完成的关卡
    if (!completedLevels.includes(currentLevel.id)) {
        completedLevels.push(currentLevel.id);
        localStorage.setItem('completedLevels', JSON.stringify(completedLevels));
    }
    
    // 根据评分发出赞美声
    let praiseText = "";
    if (score >= 80) {
        praiseText = "你是天才";
    } else if (score > 60) {
        praiseText = "太棒了";
    } else {
        praiseText = "加油";
    }
    
    // 使用语音合成API播放赞美
    const utterance = new SpeechSynthesisUtterance(praiseText);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    speechSynthesis.speak(utterance);
}

// 生成模拟错误
function generateMockErrors() {
    const words = currentLevel.content.split(/\s+/);
    const errorCount = Math.floor(Math.random() * 3) + 1; // 1-3个错误
    const errors = [];
    
    for (let i = 0; i < errorCount; i++) {
        const randomIndex = Math.floor(Math.random() * words.length);
        const word = words[randomIndex].replace(/[^a-zA-Z]/g, '');
        
        if (word && currentLevel.pronunciationGuide[word]) {
            errors.push({
                word: word,
                userPronunciation: currentLevel.pronunciationGuide[word].replace(/[əʊ]/g, 'o'), // 模拟错误
                correctPronunciation: currentLevel.pronunciationGuide[word]
            });
        }
    }
    
    return errors;
}

// 显示评分结果
function displayScore(score, errors) {
    let scoreHtml = `
        <div class="score-item">
            <strong>总分：</strong> <span style="font-size: 1.5em; color: ${score >= 90 ? '#28a745' : score >= 80 ? '#ffc107' : '#dc3545'}">${score}</span>/100
        </div>
    `;
    
    if (errors.length > 0) {
        scoreHtml += `
            <div class="score-item">
                <strong>需要改进的发音：</strong>
                <ul style="margin-top: 10px; padding-left: 20px;">
        `;
        
        errors.forEach(error => {
            scoreHtml += `
                <li>
                    <span class="pronunciation-error">${error.word}</span>: 
                    你的发音: ${error.userPronunciation} → 
                    正确发音: <span class="correct-pronunciation">${error.correctPronunciation}</span>
                </li>
            `;
        });
        
        scoreHtml += `
                </ul>
            </div>
        `;
    } else {
        scoreHtml += `
            <div class="score-item" style="color: #28a745;">
                <strong>🎉 太棒了！</strong> 所有发音都很标准！
            </div>
        `;
    }
    
    scoreDisplay.innerHTML = scoreHtml;
    resultArea.classList.remove('hidden');
    
    // 自动播放需要改进的发音内容
    if (errors.length > 0) {
        // 创建语音队列，确保顺序播放
        const utterances = [];
        
        // 1. 添加提示语
        const promptUtterance = new SpeechSynthesisUtterance('需要改进的发音：');
        promptUtterance.lang = 'zh-CN';
        promptUtterance.rate = 0.8;
        utterances.push(promptUtterance);
        
        // 2. 为每个错误单词添加语音
        errors.forEach(error => {
            const wordUtterance = new SpeechSynthesisUtterance(error.word);
            wordUtterance.lang = 'en-US';
            wordUtterance.rate = 0.6;
            wordUtterance.pitch = 1.0;
            utterances.push(wordUtterance);
        });
        
        // 3. 顺序播放所有语音
        let index = 0;
        
        // 播放下一个语音
        function playNext() {
            if (index < utterances.length) {
                const utterance = utterances[index];
                utterance.onend = () => {
                    index++;
                    playNext();
                };
                speechSynthesis.speak(utterance);
            }
        }
        
        // 开始播放队列
        playNext();
    }
}

// 进入下一关
function goToNextLevel() {
    if (!currentLevel) return;
    
    // 找到当前年级的所有关卡
    const gradeLevels = levels.filter(level => level.difficulty === currentLevel.difficulty);
    // 找到当前关卡在年级中的索引
    const currentIndex = gradeLevels.findIndex(level => level.id === currentLevel.id);
    // 找到下一个关卡
    const nextLevelInGrade = gradeLevels[currentIndex + 1];
    
    if (nextLevelInGrade) {
        openLevel(nextLevelInGrade.id);
    } else {
        alert('🎉 恭喜你完成了该年级的所有关卡！');
        backToLevelSelector();
    }
    
    // 更新关卡列表
    renderLevels();
}

// 初始化应用
document.addEventListener('DOMContentLoaded', init);

// 模拟角色表情变化（根据关卡类型）
function updateCharacterImage(levelType) {
    const images = {
        english: 'assets/character.png',
        news: 'assets/character.png',
        story: 'assets/character.png',
        picture_book: 'assets/character.png',
        chinese_history: 'assets/character.png',
        chinese_geography: 'assets/character.png',
        world_culture: 'assets/character.png'
    };
    
    // 确保元素存在后再设置src
    if (characterImg) {
        characterImg.src = images[levelType] || images.english;
        console.log('设置角色图片:', images[levelType] || images.english);
    } else {
        console.error('characterImg元素未找到');
    }
}