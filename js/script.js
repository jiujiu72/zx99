const gamesData = {
    hotGames: [
        { name: "迷你世界", tags: ["休闲", "创造"] },
        { name: "我的世界", tags: ["沙盒", "创造"] },
        { name: "王者荣耀", tags: ["竞技", "对战"] },
        { name: "和平精英", tags: ["射击", "生存"] },
        { name: "原神", tags: ["冒险", "RPG"] },
        { name: "蛋仔派对", tags: ["休闲", "竞技"] }
    ],
    newGames: [
        { name: "明日方舟", tags: ["策略", "塔防"] },
        { name: "崩坏：星穹铁道", tags: ["回合", "RPG"] },
        { name: "绝区零", tags: ["动作", "冒险"] },
        { name: "鸣潮", tags: ["动作", "开放世界"] },
        { name: "无畏契约", tags: ["射击", "竞技"] },
        { name: "崩坏3", tags: ["动作", "冒险"] }
    ],
    categoryGames: [
        { name: "植物大战僵尸", tags: ["塔防", "策略"] },
        { name: "愤怒的小鸟", tags: ["休闲", "益智"] },
        { name: "消消乐", tags: ["休闲", "消除"] },
        { name: "斗地主", tags: ["棋牌", "休闲"] },
        { name: "五子棋", tags: ["棋牌", "益智"] },
        { name: "象棋", tags: ["棋牌", "策略"] }
    ]
};

const getGameImage = (name, index) => {
    const prompts = [
        "4399小游戏热门游戏封面图标 卡通风格",
        "像素风格游戏图标 沙盒游戏",
        "MOBA竞技游戏图标 王者荣耀风格",
        "射击游戏图标 吃鸡游戏风格",
        "开放世界冒险游戏图标 原神风格",
        "休闲竞技游戏图标 蛋仔派对风格",
        "策略塔防游戏图标 明日方舟风格",
        "回合制RPG游戏图标 星穹铁道风格",
        "动作冒险游戏图标 绝区零风格",
        "开放世界动作游戏图标 鸣潮风格",
        "FPS射击游戏图标 无畏契约风格",
        "动作冒险游戏图标 崩坏3风格",
        "塔防策略游戏图标 植物大战僵尸",
        "休闲益智游戏图标 愤怒的小鸟",
        "消除类游戏图标 消消乐风格",
        "棋牌游戏图标 斗地主风格",
        "棋牌益智游戏图标 五子棋",
        "棋牌策略游戏图标 中国象棋"
    ];
    const promptIndex = index % prompts.length;
    return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompts[promptIndex])}&image_size=square`;
};

class Carousel {
    constructor() {
        this.currentIndex = 0;
        this.totalSlides = 4;
        this.autoPlayInterval = null;
        this.isPlaying = false;
        this.init();
    }
    
    init() {
        this.wrapper = document.querySelector('.carousel-wrapper');
        this.dotsContainer = document.getElementById('carouselDots');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.createDots();
        this.bindEvents();
        this.startAutoPlay();
    }
    
    createDots() {
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.dotsContainer.appendChild(dot);
        }
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        const carousel = document.querySelector('.carousel-container');
        carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlider();
        this.updateDots();
    }
    
    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        this.updateSlider();
        this.updateDots();
    }
    
    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlider();
        this.updateDots();
    }
    
    updateSlider() {
        const offset = -this.currentIndex * 25;
        this.wrapper.style.transform = `translateX(${offset}%)`;
    }
    
    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    startAutoPlay() {
        if (this.isPlaying) return;
        this.isPlaying = true;
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 3000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
            this.isPlaying = false;
        }
    }
}

function createGameCard(game, tags, globalIndex) {
    const card = document.createElement('div');
    card.className = 'game-card';
    
    let tagsHtml = '';
    if (tags && tags.length > 0) {
        tagsHtml = tags.map(tag => {
            let className = 'game-tag';
            if (tag === '热门') className += ' hot';
            else if (tag === '最新') className += ' new';
            else if (tag === '动作') className += ' action';
            else if (tag === '益智') className += ' puzzle';
            else if (tag === '休闲') className += ' casual';
            else if (tag === '双人') className += ' two-player';
            return `<span class="${className}">${tag}</span>`;
        }).join('');
    }
    
    const imageUrl = getGameImage(game.name, globalIndex);
    
    card.innerHTML = `
        <div class="game-image-wrapper">
            <img src="${imageUrl}" alt="${game.name}" class="game-image" onerror="this.src='https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=4399%E5%B0%8F%E6%B8%B8%E6%88%8F%E9%BB%98%E8%AE%A4%E5%9B%BE%E7%89%87&image_size=square'">
            <div class="game-play-btn">开始游戏</div>
        </div>
        <div class="game-info">
            <div class="game-name">${game.name}</div>
            <div class="game-tags">${tagsHtml}</div>
        </div>
    `;
    
    return card;
}

function renderGames() {
    let globalIndex = 0;
    
    const hotContainer = document.getElementById('hotGames');
    const hotTags = ['热门', '休闲'];
    gamesData.hotGames.slice(0, 6).forEach(game => {
        hotContainer.appendChild(createGameCard(game, hotTags, globalIndex++));
    });
    
    const newContainer = document.getElementById('newGames');
    const newTags = ['最新', '动作'];
    gamesData.newGames.slice(0, 6).forEach(game => {
        newContainer.appendChild(createGameCard(game, newTags, globalIndex++));
    });
    
    const categoryContainer = document.getElementById('categoryGames');
    const categoryTags = ['益智', '双人'];
    gamesData.categoryGames.slice(0, 6).forEach(game => {
        categoryContainer.appendChild(createGameCard(game, categoryTags, globalIndex++));
    });
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    const performSearch = () => {
        const keyword = searchInput.value.trim();
        if (keyword) {
            alert(`正在搜索: "${keyword}"\n\n这是演示页面，实际搜索功能需要后端支持。`);
        } else {
            alert('请输入搜索关键词');
        }
    };
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    new Carousel();
    renderGames();
    initSearch();
    
    console.log('4399小游戏门户网站加载完成！');
    console.log('功能说明:');
    console.log('1. 轮播图支持自动播放、左右切换、小圆点指示器');
    console.log('2. 游戏卡片支持hover效果，显示"开始游戏"按钮');
    console.log('3. 搜索框支持点击搜索和回车搜索');
    console.log('4. 广告栏支持点击关闭');
});
