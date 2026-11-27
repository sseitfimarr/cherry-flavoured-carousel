const totalFeed = {
    feed: [
        { name: 'cover', url: 'assets/cover.png' },
        { name: 'slide-1', url: 'assets/slide-1.png' },
        { name: 'slide-2', url: 'assets/slide-2.png' },
        { name: 'slide-3', url: 'assets/slide-3.png' },
        { name: 'slide-4', url: 'assets/slide-4.png' },
        { name: 'slide-5', url: 'assets/slide-5.png' },
        { name: 'slide-6', url: 'assets/slide-6.png' },
        { name: 'slide-7', url: 'assets/slide-7.png' },
    ]
}

const lengthFeed = totalFeed.feed.length;
const feedContainer = document.querySelector('.feed-container');
const folder = document.querySelector('.folder');

let nextTranslateX = 260;
let prevTranslateX = 150;

let nextRotateY = -30;
let prevRotateY = -15;

for (i = 0; i < lengthFeed; i++) {
    folder.innerHTML += `
        <div class="box-feed">
            <div class="feed" style="
            background-image: url(${totalFeed.feed[i].url});
            background-size: cover;
            transform: translateX(${nextTranslateX * i}px) scale(${1 + (i / 2)}) rotateY(${nextRotateY * i}deg);
            filter: blur(${1 * i}px")></div>
        </div>
    `;
};

const feeds = document.querySelectorAll('.box-feed');

const music = new Audio('assets/cherry-flavoured.MP3');
const lyrichs = [
    ['chasing love we never knew', 0],
    ['running after something sweet', 65],
    ['but it melts before you hold on', 55],
    ["sympathy's not what we need", 50],
    ['to breathe and feel like we belong', 48],
    ['we are here together', 47],
    ['with cherry flavoured love inside your heart', 43],
];
const lyrich = document.querySelector('.lyrich');

feeds.forEach((feed) => {
    for (const child of feed.children) {
        child.style.transitionDelay = '1.5s';
    };
});

feeds[1].addEventListener("click", () => {
    setTimeout(() => {
        feeds.forEach((feed) => {
            for (const child of feed.children) {
                child.style.transitionDelay = '0s';
            };
        });
    }, 3000);

    setTimeout(() => {
        lyrichs.forEach((text, i) => {
            setTimeout(() => {
                lyrich.innerHTML = `
                    <p>${text[0]}</p>`;
            }, text[1] * 100 * i);
        });
    }, 2000);

    setTimeout(() => {
        lyrich.style.display = 'none';
    }, 33000);

    music.play();
});

feeds.forEach((feed, position) => {
    if (feed.classList.contains("active")) return;

    feed.addEventListener("click", () => {
        feeds.forEach((item) => item.classList.remove("active"));
        feed.classList.add("active");

        feeds.forEach((item, index) => {
            const delta = index - position;
            const absDelta = Math.abs(delta);

            for (const child of item.children) {
                if (delta === 0) {
                    child.style.transform = `translateX(0px) scale(1) rotateY(0deg)`;

                    child.style.filter = `blur(0px)`;
                } else if (delta > 0) {
                    const tx = nextTranslateX * delta;
                    const sc = 1 + delta / 2;
                    const ry = nextRotateY * delta;

                    child.style.transform = `translateX(${tx}px) scale(${sc}) rotateY(${ry}deg)`;
                    child.style.filter = `blur(${absDelta}px)`;

                } else {
                    const tx = prevTranslateX * delta;
                    const sc = Math.max(0.5, 1 + delta / 4);
                    const ry = prevRotateY * delta;

                    child.style.transform = `translateX(${tx}px) scale(${sc}) rotateY(${ry}deg)`;
                    child.style.filter = `blur(${absDelta}px)`;

                    const shadowX = delta * 18;
                    const shadowY = 16 + absDelta * 6;
                    const shadowBlur = 28 + absDelta * 10;

                    child.style.boxShadow = `
                        ${shadowX}px ${shadowY}px ${shadowBlur}px -6px rgba(0, 0, 0, 0.38),
                        inset 0 1px 1px rgba(255, 255, 255, 0.2)
                    `;
                };
            };
        });
    });
});

gsap.registerPlugin(SplitText);

const title = document.querySelector('.title');
const author = document.querySelector('.author');

let titleH = SplitText.create(title.children[0], title.children[1], { type: "words, chars" });
let titleP = SplitText.create(title.children[1], { type: "words, chars" });
let authorH = SplitText.create(author.children, { type: "words, chars" });

gsap.from(titleH.words, {
    duration: 1,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

gsap.from(titleP.chars, {
    duration: 0.5,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

gsap.from(authorH.chars, {
    duration: 0.5,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

const disc = document.querySelector('.disc');
disc.style.transform = "translateX(0)";