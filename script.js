// 基础状态
const pages = {
    home: document.getElementById('home-page'),
    start: document.getElementById('start-page'),
    memories: document.getElementById('memories-page'),
    promises: document.getElementById('promises-page'),
    surprise: document.getElementById('surprise-page'),
    game: document.getElementById('game-page'),
    ending: document.getElementById('ending-page')
};

const elements = {
    homeGo: document.getElementById('home-go'),
    startBtn: document.getElementById('start-btn'),
    navButtons: document.querySelectorAll('.nav-btn'),
    memoriesGrid: document.getElementById('memories-grid'),
    promiseList: document.getElementById('promise-list'),
    promiseAdd: document.getElementById('promise-add'),
    promiseFormModal: document.getElementById('promise-form-modal'),
    promiseFormBackdrop: document.getElementById('promise-form-backdrop'),
    promiseFormClose: document.getElementById('promise-form-close'),
    promiseFormSubmit: document.getElementById('promise-form-submit'),
    promiseFormTitleLabel: document.getElementById('promise-form-title'),
    promiseFormName: document.getElementById('promise-form-name'),
    promiseFormDetail: document.getElementById('promise-form-detail'),
    promiseFormImgUpload: document.getElementById('promise-form-img-upload'),
    imagePreview: document.getElementById('image-preview'),
    imagePreviewContainer: document.getElementById('image-preview-container'),
    imageRemoveBtn: document.getElementById('image-remove-btn'),
    imageUploadText: document.getElementById('image-upload-text'),
    surpriseCard: document.getElementById('surprise-card'),
    surpriseBtn: document.getElementById('surprise-btn'),
    surpriseText: document.getElementById('surprise-text'),
    // 回忆弹窗
    memoryModal: document.getElementById('memory-modal'),
    memoryBackdrop: document.getElementById('memory-backdrop'),
    memoryClose: document.getElementById('memory-close'),
    modalImage: document.getElementById('modal-image'),
    modalText: document.getElementById('modal-text'),
    // 惊喜弹窗
    giftModal: document.getElementById('gift-modal'),
    giftBackdrop: document.getElementById('gift-backdrop'),
    giftClose: document.getElementById('gift-close'),
    giftImage: document.getElementById('gift-image'),
    giftCaption: document.getElementById('gift-caption'),
    // 心愿弹窗
    planModal: document.getElementById('plan-modal'),
    planBackdrop: document.getElementById('plan-backdrop'),
    planClose: document.getElementById('plan-close'),
    planModalBody: document.getElementById('plan-modal-body'),
    // 转盘元素
    wheelModal: document.getElementById('wheel-modal'),
    wheelBackdrop: document.getElementById('wheel-backdrop'),
    wheelClose: document.getElementById('wheel-close'),
    wheel: document.getElementById('wheel'),
    wheelSpinBtn: document.getElementById('wheel-spin-btn'),
    wheelResult: document.getElementById('wheel-result'),
    // 礼包元素
    giftBoxModal: document.getElementById('gift-box-modal'),
    giftBoxBackdrop: document.getElementById('gift-box-backdrop'),
    giftBox: document.getElementById('gift-box'),
    giftBoxContainer: document.getElementById('gift-box-container'),
    giftBoxOpening: document.getElementById('gift-box-opening'),
    giftBoxResult: document.getElementById('gift-box-result'),
    giftBoxClose: document.getElementById('gift-box-close'),
    // 游戏元素
    progressBar: document.getElementById('progress-bar'),
    currentLevel: document.getElementById('current-level'),
    totalLevels: document.getElementById('total-levels'),
    score: document.getElementById('score'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    hintText: document.getElementById('hint-text'),
    effectArea: document.getElementById('effect-area'),
    finalMessage: document.getElementById('final-message'),
    loveLetter: document.getElementById('love-letter'),
    finalImage: document.getElementById('final-image'),
    backBtn: document.getElementById('back-btn'),
    restartBtn: document.getElementById('restart-btn'),
    goToMemoriesBtn: document.getElementById('go-to-memories-btn'),
    musicToggle: document.getElementById('music-toggle')
};

let gameState = {
    currentLevel: 1,
    score: 0,
    selectedOptions: []
};

// 音乐控制
let backgroundMusic = null;
let isMusicPlaying = false;

// 数据
const memoryMoments = [
    {
        title: '春',
        desc: '阳光落在你脸上，我看到世界最好看的光。',
        tag: '2024 春',
        img: 'images/chun.jpg',
        detail: '阳光落在你脸上，我看到世界最好看的光'
    },
    {
        title: '夏',
        desc: '雨滴敲着伞面，我们的距离在一点点变近。',
        tag: '2024 夏',
        img: 'images/xia.jpg',
        detail: '他们说向日葵总是向着光，但我的眼睛，只想朝你的方向生长'
    },
    {
        title: '秋',
        desc: '半糖少冰的奶茶和你的笑，是我的心头好。',
        tag: '固定口味',
        img: 'images/qiu.jpg',
        detail: '我的心事，像秋天的叶子，越是想你，就越是缤纷满地'
    },
    {
        title: '冬',
        desc: '把星星数成你的名字，一颗一颗都是心事。',
        tag: '夜晚',
        img: 'images/dong.jpg',
        detail: '今朝若是同淋雪，此生也算共白头'
    }
];

let promiseItems = [
    {
        id: crypto.randomUUID(),
        title: '陪你吃遍好吃的',
        detail: '一起探索美味，找到最懂你的味道。',
        steps: ['想吃什么吃什么！', '去尝试一些新美味！', '不许在乎价钱！'],
        img: 'images/meishi.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '给你不间断的惊喜',
        detail: '节日、纪念日、小确幸，频率拉满。',
        steps: ['每次纪念都要给你准备礼物！', '让宝宝生活在幸福中！', '日常也要有小惊喜！'],
        img: 'images/liwu.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '工作顺心',
        detail: '过好我们人生的四分之一',
        steps: ['上班认真工作！期待宝宝给我买沃尔沃S90！', '下班不许内耗，享受生活！', '不顺心就要第一个想对方倾诉！'],
        img: 'images/gongzuo.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '多拍照，多纪念',
        detail: '做你的专属摄影师，记录每个甜甜瞬间。',
        steps: ['提高齐哥拍照技术', '丰富宝宝拍照动作', '拍各种意义的照片'],
        img: 'images/hezhao.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '旅行计划官',
        detail: '规划我们的未来旅行！',
        steps: ['每年都要出去旅行', '在不同的城市都要留下我们的痕迹', '去看海，去爬山，去get各种我们两人的第一次'],
        img: 'images/lvxing.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '这条宝宝来写！',
        detail: '',
        steps: ['', '', ''],
        img: 'images/jiehun.jpg'
    }
];

let editingPromiseId = null;
const surpriseTips = [
    '今天的好运送给你，来一个大大的抱抱！',
    '想你了，等下发个可爱自拍给你看。',
    '给你一张兑换券：随时召唤我陪你吃饭逛街。',
    '偷偷告诉你，我又喜欢你多了一点点。'
];

// 转盘配置 - 可以自定义4个选项
const wheelOptions = [
    {
        text: '再奖励一个亲亲',
        icon: 'fas fa-heart',
        color: '#ff4d7e'
    },
    {
        text: '手写信一封',
        icon: 'fas fa-utensils',
        color: '#ff7bac'
    },
    {
        text: '谢谢惠顾',
        icon: 'fas fa-star',
        color: '#ff9fbe'
    },
    {
        text: '惊喜礼物',
        icon: 'fas fa-gift',
        color: '#ffb3d6'
    }
];

let isWheelSpinning = false;

// 初始化
function init() {
    elements.navButtons.forEach(btn => {
        btn.addEventListener('click', () => showPage(btn.dataset.target));
    });
    elements.homeGo.addEventListener('click', () => showPage('start'));
    elements.startBtn.addEventListener('click', startGame);
    elements.promiseAdd.addEventListener('click', () => openPromiseForm());
    elements.promiseFormSubmit.addEventListener('click', handlePromiseSubmit);
    elements.backBtn.addEventListener('click', goBackInGame);
    elements.restartBtn.addEventListener('click', restartGame);
    elements.goToMemoriesBtn.addEventListener('click', () => showPage('memories'));

    renderMemories();
    renderPromises();
    bindSurprise();
    bindModalClose();
    bindMusicControl();
    initWheel();
    showPage('home');
}

// 页面切换
function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    if (pages[pageName]) pages[pageName].classList.add('active');
    elements.navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === pageName);
    });
}

// 回忆渲染与弹窗
function renderMemories() {
    if (!elements.memoriesGrid) return;
    elements.memoriesGrid.innerHTML = '';
    memoryMoments.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'memory-card heart-card';
        card.innerHTML = `
            <div class="memory-photo" style="background-image:url('${item.img}')"></div>
            <div class="memory-info">
                <div class="memory-tag">${item.tag}</div>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
            <div class="memory-placeholder">
                <i class="fas fa-heart"></i>
                <span>点击查看回忆</span>
            </div>
        `;
        card.addEventListener('click', () => {
            card.classList.add('revealed');
            focusMemoryCard(card);
            setTimeout(() => openMemoryModal(item), 300);
        });
        elements.memoriesGrid.appendChild(card);
    });
}

function openMemoryModal(item) {
    elements.modalImage.src = item.img;
    elements.modalText.innerHTML = `<h4>${item.title}</h4><p>${item.detail}</p>`;
    elements.memoryModal.classList.add('show');
}

function focusMemoryCard(card) {
    document.querySelectorAll('.memory-card').forEach(c => {
        c.classList.remove('active');
        // 移除其他卡片的revealed状态（可选，如果希望只显示一个）
        // c.classList.remove('revealed');
    });
    card.classList.add('active');
    // 在移动设备上平滑滚动
    if (window.innerWidth <= 768) {
        setTimeout(() => {
            card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'center' });
        }, 100);
    } else {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
}

// 心愿列表与计划
function renderPromises() {
    if (!elements.promiseList) return;
    elements.promiseList.innerHTML = '';
    promiseItems.forEach((item) => {
        // 如果图片是base64但不在item中，尝试从storage加载
        if (!item.img || (item.img && !item.img.startsWith('data:') && !item.img.startsWith('images/') && !item.img.startsWith('http'))) {
            const storedImage = getImageFromStorage(item.id);
            if (storedImage) {
                item.img = storedImage;
            }
        }

        const pill = document.createElement('div');
        pill.className = 'promise-pill selectable pure';
        pill.innerHTML = `
            <div class="pill-blank" aria-label="${item.title}"></div>
            <div class="pill-actions">
                <button class="pill-btn edit"><i class="fas fa-pen"></i></button>
                <button class="pill-btn delete"><i class="fas fa-trash"></i></button>
            </div>
        `;
        pill.querySelector('.pill-blank').addEventListener('click', () => openPlanModal(item, pill));
        pill.querySelector('.pill-btn.edit').addEventListener('click', (e) => { e.stopPropagation(); openPromiseForm(item); });
        pill.querySelector('.pill-btn.delete').addEventListener('click', (e) => { e.stopPropagation(); deletePromise(item.id); });
        elements.promiseList.appendChild(pill);
    });
}

function openPlanModal(item, pill) {
    document.querySelectorAll('.promise-pill').forEach(el => el.classList.remove('active'));
    pill.classList.add('active');
    elements.planModalBody.innerHTML = `
        <div class="plan-cover" style="background-image:url('${item.img || ''}')"></div>
        <h3>${item.title}</h3>
        <p class="plan-detail">${item.detail}</p>
        <div class="plan-title">执行清单</div>
        <ul class="plan-steps">
            ${item.steps.map(step => `<li><i class="fas fa-heart"></i>${step}</li>`).join('')}
        </ul>
    `;
    elements.planModal.classList.add('show');
}

function handlePromiseSubmit() {
    try {
        if (!elements.promiseFormName || !elements.promiseFormDetail) {
            console.error('表单元素未找到');
            alert('表单加载失败，请刷新页面重试');
            return;
        }

        const title = elements.promiseFormName.value.trim();
        const detail = elements.promiseFormDetail.value.trim();
        const stepsRaw = elements.promiseFormSteps ? elements.promiseFormSteps.value.trim() : '';

        if (!title || !detail) {
            alert('请填写标题和描述');
            return;
        }

        const steps = stepsRaw ? stepsRaw.split('\n').map(s => s.trim()).filter(Boolean) : ['准备好心情', '和你一起完成'];

        // 获取图片（优先使用上传的图片）
        let img = '';
        if (elements.imagePreview && elements.imagePreview.src) {
            if (elements.imagePreview.src.startsWith('data:')) {
                // 使用上传的base64图片
                img = elements.imagePreview.src;
            } else if (elements.imagePreview.src.startsWith('images/') || elements.imagePreview.src.startsWith('http')) {
                // 使用本地路径或URL
                img = elements.imagePreview.src;
            }
        }

        if (editingPromiseId) {
            const idx = promiseItems.findIndex(p => p.id === editingPromiseId);
            if (idx !== -1) {
                promiseItems[idx] = { ...promiseItems[idx], title, detail, img, steps };
                // 更新localStorage中的图片
                if (img && img.startsWith('data:')) {
                    saveImageToStorage(editingPromiseId, img);
                }
            }
        } else {
            const newId = crypto.randomUUID();
            promiseItems.push({ id: newId, title, detail, img, steps });
            // 保存图片到localStorage
            if (img && img.startsWith('data:')) {
                saveImageToStorage(newId, img);
            }
        }

        // 保存心愿列表到localStorage
        savePromisesToStorage();

        closePromiseForm();
        renderPromises();
    } catch (e) {
        console.error('提交心愿失败:', e);
        alert('保存失败，请重试。错误：' + e.message);
    }
}

function deletePromise(id) {
    promiseItems = promiseItems.filter(p => p.id !== id);
    // 删除localStorage中的图片
    try {
        localStorage.removeItem(`promise_image_${id}`);
        localStorage.removeItem(`promise_image_${id}_type`);
    } catch (e) {
        console.error('删除图片失败:', e);
    }
    // 更新localStorage
    savePromisesToStorage();
    renderPromises();
}

function openPromiseForm(item) {
    try {
        editingPromiseId = item ? item.id : null;
        if (elements.promiseFormTitleLabel) {
            elements.promiseFormTitleLabel.textContent = item ? '修改心愿' : '新增心愿';
        }
        if (elements.promiseFormName) {
            elements.promiseFormName.value = item ? item.title : '';
        }
        if (elements.promiseFormDetail) {
            elements.promiseFormDetail.value = item ? item.detail : '';
        }
        if (elements.promiseFormSteps) {
            elements.promiseFormSteps.value = item ? item.steps.join('\n') : '';
        }

        // 处理图片显示
        if (item && item.img) {
            if (item.img.startsWith('data:')) {
                // base64图片，直接显示
                showImagePreview(item.img);
            } else if (item.img.startsWith('images/')) {
                // 本地图片路径，直接显示
                showImagePreview(item.img);
            } else {
                // URL，显示预览
                showImagePreview(item.img);
            }
        } else {
            // 清空图片预览
            hideImagePreview();
        }

        // 清空文件输入
        if (elements.promiseFormImgUpload) {
            elements.promiseFormImgUpload.value = '';
        }

        if (elements.promiseFormModal) {
            elements.promiseFormModal.classList.add('show');
        }
    } catch (e) {
        console.error('打开心愿表单失败:', e);
        alert('打开表单失败，请刷新页面重试');
    }
}

function closePromiseForm() {
    elements.promiseFormModal.classList.remove('show');
    editingPromiseId = null;
    // 清空表单
    elements.promiseFormName.value = '';
    elements.promiseFormDetail.value = '';
    elements.promiseFormSteps.value = '';
    hideImagePreview();
    if (elements.promiseFormImgUpload) {
        elements.promiseFormImgUpload.value = '';
    }
}

// 图片上传功能
function bindImageUpload() {
    if (!elements.promiseFormImgUpload) return;

    // 文件选择事件
    elements.promiseFormImgUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // 检查文件大小（限制5MB）
            if (file.size > 5 * 1024 * 1024) {
                alert('图片大小不能超过5MB，请选择更小的图片');
                return;
            }

            // 检查文件类型
            if (!file.type.startsWith('image/')) {
                alert('请选择图片文件');
                return;
            }

            // 读取文件并转换为base64
            const reader = new FileReader();
            reader.onload = function(e) {
                const base64Image = e.target.result;
                showImagePreview(base64Image);
            };
            reader.onerror = function() {
                alert('图片读取失败，请重试');
            };
            reader.readAsDataURL(file);
        }
    });

    // 移除图片按钮
    if (elements.imageRemoveBtn) {
        elements.imageRemoveBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideImagePreview();
            if (elements.promiseFormImgUpload) {
                elements.promiseFormImgUpload.value = '';
            }
        });
    }
}

function showImagePreview(imageSrc) {
    if (elements.imagePreview && elements.imagePreviewContainer) {
        elements.imagePreview.src = imageSrc;
        elements.imagePreviewContainer.style.display = 'block';
        if (elements.imageUploadText) {
            elements.imageUploadText.textContent = '重新上传图片';
        }
    }
}

function hideImagePreview() {
    if (elements.imagePreviewContainer) {
        elements.imagePreviewContainer.style.display = 'none';
    }
    if (elements.imagePreview) {
        elements.imagePreview.src = '';
    }
    if (elements.imageUploadText) {
        elements.imageUploadText.textContent = '点击上传封面图片';
    }
}

// localStorage存储功能
function saveImageToStorage(promiseId, base64Image) {
    try {
        const key = `promise_image_${promiseId}`;
        // 只存储base64数据部分（去掉data:image/...;base64,前缀）
        const base64Data = base64Image.split(',')[1];
        localStorage.setItem(key, base64Data);
        // 存储图片类型
        const imageType = base64Image.match(/data:image\/([^;]+);/)?.[1] || 'jpeg';
        localStorage.setItem(`${key}_type`, imageType);
    } catch (e) {
        console.error('保存图片失败:', e);
        // localStorage可能已满，提示用户
        if (e.name === 'QuotaExceededError') {
            alert('存储空间不足，图片可能无法保存。请清理浏览器缓存或删除一些心愿。');
        }
    }
}

function getImageFromStorage(promiseId) {
    try {
        const key = `promise_image_${promiseId}`;
        const base64Data = localStorage.getItem(key);
        const imageType = localStorage.getItem(`${key}_type`) || 'jpeg';
        if (base64Data) {
            return `data:image/${imageType};base64,${base64Data}`;
        }
    } catch (e) {
        console.error('读取图片失败:', e);
    }
    return null;
}

function savePromisesToStorage() {
    try {
        localStorage.setItem('promise_items', JSON.stringify(promiseItems));
    } catch (e) {
        console.error('保存心愿列表失败:', e);
    }
}

function loadPromisesFromStorage() {
    try {
        const stored = localStorage.getItem('promise_items');
        if (stored) {
            const loaded = JSON.parse(stored);
            // 合并加载的数据，恢复图片
            loaded.forEach(item => {
                if (item.img && !item.img.startsWith('data:') && !item.img.startsWith('images/') && !item.img.startsWith('http')) {
                    // 可能是旧的base64引用，尝试从storage恢复
                    const storedImage = getImageFromStorage(item.id);
                    if (storedImage) {
                        item.img = storedImage;
                    }
                }
            });
            promiseItems = loaded;
        }
    } catch (e) {
        console.error('加载心愿列表失败:', e);
    }
}

// ============== 小游戏 ==============
function startGame() {
    gameState = { currentLevel: 1, score: 0, selectedOptions: [] };
    elements.score.textContent = '0';
    elements.totalLevels.textContent = gameData.totalLevels;
    showPage('game');
    loadLevel(gameState.currentLevel);
}

function loadLevel(levelId) {
    const level = gameData.levels.find(l => l.id === levelId);
    if (!level) {
        showEnding();
        return;
    }
    elements.currentLevel.textContent = levelId;
    elements.questionText.textContent = level.question;
    elements.hintText.textContent = level.hint || '';
    elements.optionsContainer.innerHTML = '';

    level.options.forEach((option, index) => {
        const button = document.createElement('div');
        button.className = 'option';
        button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
        button.dataset.nextLevel = option.nextLevel;
        button.dataset.correct = option.correct;
        button.dataset.score = option.score || 0;
        button.dataset.hint = option.hint || '';
        button.addEventListener('click', () => selectOption(button));
        elements.optionsContainer.appendChild(button);
    });

    if (level.effect && effects[level.effect]) {
        effects[level.effect](elements.effectArea);
    } else {
        elements.effectArea.innerHTML = '';
    }

    updateProgress();
}

function selectOption(optionElement) {
    const isCorrect = optionElement.dataset.correct === 'true';
    const nextLevel = parseInt(optionElement.dataset.nextLevel, 10);
    const score = parseInt(optionElement.dataset.score, 10);
    const hint = optionElement.dataset.hint;

    elements.hintText.textContent = hint;
    if (isCorrect && score > 0) {
        gameState.score += score;
        elements.score.textContent = gameState.score;
    }

    optionElement.classList.add(isCorrect ? 'correct' : 'wrong');
    document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents = 'none');

    gameState.selectedOptions.push({
        level: gameState.currentLevel,
        option: optionElement.textContent,
        correct: isCorrect,
        score
    });

    setTimeout(() => {
        if (nextLevel > gameData.totalLevels) {
            gameState.currentLevel = nextLevel;
            showEnding();
        } else {
            gameState.currentLevel = nextLevel;
            loadLevel(nextLevel);
        }
    }, 1200);
}

function showEnding() {
    showPage('ending');
    const ending = gameState.currentLevel === 7
        ? gameData.endings.find(e => e.id === 7)
        : gameData.endings.find(e => e.id === 6);
    if (!ending) return;
    elements.finalMessage.innerHTML = `
        <h3>${ending.title || ''}</h3>
        <p>${ending.message.replace(/\n/g, '<br>')}</p>
    `;
    elements.loveLetter.innerHTML = ending.letter.replace(/\n/g, '<br>');
    elements.finalImage.innerHTML = '';
}

function updateProgress() {
    const progress = ((gameState.currentLevel - 1) / gameData.totalLevels) * 100;
    elements.progressBar.style.width = progress + '%';
}

function goBackInGame() {
    if (gameState.selectedOptions.length > 0) {
        gameState.selectedOptions.pop();
        gameState.currentLevel = Math.max(1, gameState.currentLevel - 1);
        gameState.score = 0;
        gameState.selectedOptions.forEach(sel => {
            if (sel.correct && sel.score) gameState.score += Number(sel.score);
        });
        elements.score.textContent = gameState.score;
        loadLevel(gameState.currentLevel);
    } else {
        showPage('start');
    }
}

function restartGame() {
    startGame();
}

// 惊喜交互
function bindSurprise() {
    if (!elements.surpriseBtn) return;
    elements.surpriseBtn.addEventListener('click', openWheelModal);
}

// 已移除未使用的函数 openSurpriseModal 和 pullAnimation

// 通用弹窗关闭
function bindModalClose() {
    const closeMemory = () => elements.memoryModal.classList.remove('show');
    const closeGift = () => elements.giftModal.classList.remove('show');
    const closePlan = () => elements.planModal.classList.remove('show');
    const closePromiseFormModal = () => closePromiseForm();
    elements.memoryClose.addEventListener('click', closeMemory);
    elements.memoryBackdrop.addEventListener('click', closeMemory);
    elements.giftClose.addEventListener('click', closeGift);
    elements.giftBackdrop.addEventListener('click', closeGift);
    elements.planClose.addEventListener('click', closePlan);
    elements.planBackdrop.addEventListener('click', closePlan);
    elements.promiseFormClose.addEventListener('click', closePromiseFormModal);
    elements.promiseFormBackdrop.addEventListener('click', closePromiseFormModal);
    // 转盘关闭已在initWheel中绑定
}

function openGiftModal() {
    elements.giftModal.classList.add('show');
}

// 礼包初始化
function initGiftBox() {
    if (elements.giftBoxBackdrop) {
        elements.giftBoxBackdrop.addEventListener('click', closeGiftBoxModal);
    }
}

// 转盘功能
function initWheel() {
    // 初始化转盘选项
    updateWheelOptions();

    // 绑定转盘关闭事件
    if (elements.wheelClose) {
        elements.wheelClose.addEventListener('click', closeWheelModal);
    }
    if (elements.wheelBackdrop) {
        elements.wheelBackdrop.addEventListener('click', closeWheelModal);
    }

    // 绑定抽奖按钮
    if (elements.wheelSpinBtn) {
        elements.wheelSpinBtn.addEventListener('click', spinWheel);
    }
}

function updateWheelOptions() {
    // 更新转盘上的文字和图标
    wheelOptions.forEach((option, index) => {
        const itemText = document.getElementById(`wheel-item-${index}`);
        if (itemText) {
            itemText.textContent = option.text;
        }
        const itemContent = document.querySelector(`.wheel-item[data-index="${index}"] .wheel-item-content i`);
        if (itemContent) {
            itemContent.className = option.icon;
        }
    });
}

function openWheelModal() {
    if (elements.wheelModal) {
        elements.wheelModal.classList.add('show');
        // 重置转盘状态
        if (elements.wheel) {
            elements.wheel.style.transform = 'rotate(0deg)';
            elements.wheel.style.transition = 'none';
        }
        if (elements.wheelResult) {
            elements.wheelResult.innerHTML = '';
            elements.wheelResult.classList.remove('show');
        }
        if (elements.wheelSpinBtn) {
            elements.wheelSpinBtn.disabled = false;
            elements.wheelSpinBtn.innerHTML = '<i class="fas fa-magic"></i> 开始抽奖';
        }
        isWheelSpinning = false;
    }
}

function closeWheelModal() {
    if (elements.wheelModal) {
        elements.wheelModal.classList.remove('show');
    }
}

function spinWheel() {
    if (isWheelSpinning) return;

    isWheelSpinning = true;
    if (elements.wheelSpinBtn) {
        elements.wheelSpinBtn.disabled = true;
        elements.wheelSpinBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 抽奖中...';
    }

    if (elements.wheelResult) {
        elements.wheelResult.innerHTML = '';
        elements.wheelResult.classList.remove('show');
    }

    // 随机选择一个选项（0-3）
    const selectedIndex = Math.floor(Math.random() * 4);

    // 计算旋转角度
    // 每个选项占90度，加上多圈旋转（5-8圈）让效果更明显
    const baseRotation = selectedIndex * 90;
    const extraRotations = 5 + Math.random() * 3; // 5-8圈
    const totalRotation = 360 * extraRotations + (360 - baseRotation);

    // 应用旋转动画
    if (elements.wheel) {
        elements.wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        elements.wheel.style.transform = `rotate(${totalRotation}deg)`;
    }

    // 4秒后显示结果
    setTimeout(() => {
        showWheelResult(selectedIndex);
        isWheelSpinning = false;
        if (elements.wheelSpinBtn) {
            elements.wheelSpinBtn.disabled = false;
            elements.wheelSpinBtn.innerHTML = '<i class="fas fa-redo"></i> 再抽一次';
        }
    }, 4000);
}

function showWheelResult(index) {
    const option = wheelOptions[index];
    if (elements.wheelResult && option) {
        // 如果抽中"惊喜礼物"，显示礼包按钮
        if (option.text === '惊喜礼物') {
            elements.wheelResult.innerHTML = `
                <div class="wheel-result-content">
                    <i class="${option.icon}" style="color: ${option.color};"></i>
                    <h4>恭喜你！</h4>
                    <p>你抽中了：<strong>${option.text}</strong></p>
                    <button class="btn wheel-gift-box-btn" id="open-gift-box-btn" style="margin-top: 15px;">
                        <i class="fas fa-gift"></i> 打开礼包
                    </button>
                    <div class="wheel-result-confetti">🎉✨🎊</div>
                </div>
            `;
            elements.wheelResult.classList.add('show');

            // 绑定礼包打开事件
            setTimeout(() => {
                const openGiftBoxBtn = document.getElementById('open-gift-box-btn');
                if (openGiftBoxBtn) {
                    openGiftBoxBtn.addEventListener('click', openGiftBox);
                }
            }, 100);
        } else {
            // 其他选项显示普通结果
            elements.wheelResult.innerHTML = `
                <div class="wheel-result-content">
                    <i class="${option.icon}" style="color: ${option.color};"></i>
                    <h4>恭喜你！</h4>
                    <p>你抽中了：<strong>${option.text}</strong></p>
                    <div class="wheel-result-confetti">🎉✨🎊</div>
                </div>
            `;
            elements.wheelResult.classList.add('show');
        }
    }
}

// 礼包功能
function initGiftBox() {
    // 点击背景关闭
    if (elements.giftBoxBackdrop) {
        elements.giftBoxBackdrop.addEventListener('click', (e) => {
            e.stopPropagation();
            closeGiftBoxModal(e);
        });
    }

    // 点击关闭按钮关闭 - 使用onclick确保能触发
    if (elements.giftBoxClose) {
        // 先移除可能存在的旧事件
        elements.giftBoxClose.onclick = null;
        // 使用onclick直接绑定
        elements.giftBoxClose.onclick = function(e) {
            e = e || window.event;
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            console.log('X按钮被点击');
            closeGiftBoxModal(e);
            return false;
        };
    }

    // 点击结果区域也可以关闭（但点击图片本身不关闭）
    if (elements.giftBoxResult) {
        elements.giftBoxResult.addEventListener('click', (e) => {
            // 如果点击的不是图片，则关闭
            const image = elements.giftBoxResult.querySelector('.gift-box-image');
            if (image && e.target !== image && !image.contains(e.target)) {
                e.stopPropagation();
                closeGiftBoxModal(e);
            }
        });
    }

    // 防止点击弹窗内容区域时关闭
    const modalContent = document.querySelector('.gift-box-modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

function openGiftBox() {
    if (elements.giftBoxModal) {
        // 先关闭转盘弹窗（但保留在后台）
        if (elements.wheelModal) {
            elements.wheelModal.style.display = 'none';
        }

        // 打开礼包弹窗
        elements.giftBoxModal.classList.add('show');

        // 重置状态
        if (elements.giftBoxContainer) {
            elements.giftBoxContainer.style.display = 'block';
        }
        if (elements.giftBoxOpening) {
            elements.giftBoxOpening.classList.remove('opening');
        }
        if (elements.giftBoxResult) {
            elements.giftBoxResult.classList.remove('show');
        }

        // 重新绑定关闭按钮事件（确保每次打开时都绑定）
        if (elements.giftBoxClose) {
            // 使用onclick直接绑定，更可靠
            elements.giftBoxClose.onclick = function(e) {
                e = e || window.event;
                if (e) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                console.log('点击了关闭按钮');
                closeGiftBoxModal(e);
                return false;
            };
        }

        // 绑定礼包点击事件
        if (elements.giftBox) {
            elements.giftBox.onclick = startGiftBoxAnimation;
        }
    }
}

function startGiftBoxAnimation() {
    if (!elements.giftBox || !elements.giftBoxContainer || !elements.giftBoxOpening) return;

    // 隐藏礼包容器
    elements.giftBoxContainer.style.display = 'none';

    // 显示拆包动画
    elements.giftBoxOpening.classList.add('opening');

    // 3秒后显示结果
    setTimeout(() => {
        if (elements.giftBoxOpening) {
            elements.giftBoxOpening.classList.remove('opening');
        }
        if (elements.giftBoxResult) {
            elements.giftBoxResult.classList.add('show');
        }
    }, 3000);
}

function closeGiftBoxModal(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    console.log('关闭礼包弹窗'); // 调试用

    // 关闭礼包弹窗
    if (elements.giftBoxModal) {
        elements.giftBoxModal.classList.remove('show');
    }

    // 重置所有状态
    if (elements.giftBoxContainer) {
        elements.giftBoxContainer.style.display = 'block';
    }
    if (elements.giftBoxOpening) {
        elements.giftBoxOpening.classList.remove('opening');
    }
    if (elements.giftBoxResult) {
        elements.giftBoxResult.classList.remove('show');
    }
    if (elements.giftBox) {
        elements.giftBox.onclick = startGiftBoxAnimation;
    }

    // 重新显示转盘弹窗
    if (elements.wheelModal) {
        elements.wheelModal.style.display = 'flex';
        elements.wheelModal.classList.add('show');
    }
}

// 音乐控制
function bindMusicControl() {
    if (!elements.musicToggle) return;
    elements.musicToggle.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    // 注意：由于浏览器自动播放策略，需要用户交互后才能播放音频
    // 这里只是提供一个占位功能，实际使用时需要添加音频文件
    if (!backgroundMusic) {
        // 如果需要添加背景音乐，可以在这里初始化Audio对象
        // backgroundMusic = new Audio('sounds/background.mp3');
        // backgroundMusic.loop = true;
        console.log('音乐功能：需要添加音频文件才能使用');
        return;
    }

    if (isMusicPlaying) {
        backgroundMusic.pause();
        isMusicPlaying = false;
        elements.musicToggle.innerHTML = '<i class="fas fa-music"></i> 背景音乐';
    } else {
        backgroundMusic.play().catch(err => {
            console.log('播放音乐失败:', err);
        });
        isMusicPlaying = true;
        elements.musicToggle.innerHTML = '<i class="fas fa-pause"></i> 暂停音乐';
    }
}

window.addEventListener('DOMContentLoaded', init);
