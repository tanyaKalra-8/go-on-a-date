const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"
]

const noMessages = [
    "Are you positive? 🤔",
    "Pookie please... 🥺",
    "If you say no, I will be really sad...",
    "I will be very sad... 😢",
    "Please??? 💔",
    "Don't do this to me...",
    "Last chance! 😭",
    "You can't catch me anyway 😜"
]

const yesTeasePokes = [
    "try saying no first... I bet you want to know what happens 😏",
    "go on, hit no... just once 👀",
    "you're missing out 😈",
    "click no, I dare you 😏",
    "kyu baat nhi maante meri 😭",
    "ok fine, do whatever you want 😢",
    "You can't go forward without my permission 😜"
]

let yesTeasedCount = 0
let noClickCount = 0
let runawayEnabled = false
let musicPlaying = true

const catGif = document.getElementById('cat-gif')
const yesBtn = document.getElementById('yes-btn')
const noBtn = document.getElementById('no-btn')
const music = document.getElementById('bg-music')

// 🎵 music autoplay fix
music.muted = true
music.volume = 0.3
music.play().then(() => {
    music.muted = false
}).catch(() => {
    document.addEventListener('click', () => {
        music.muted = false
        music.play().catch(() => {})
    }, { once: true })
})

function toggleMusic() {
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.muted = false
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🔊'
    }
}

// 💘 YES click
function handleYesClick() {
    if (!runawayEnabled) {
        const msg = yesTeasePokes[Math.min(yesTeasedCount, yesTeasePokes.length - 1)]
        yesTeasedCount++
        showTeaseMessage(msg)
        return
    }
    window.location.href = 'yes.html'
}

// 💬 tease popup
function showTeaseMessage(msg) {
    let toast = document.getElementById('tease-toast')
    toast.textContent = msg
    toast.classList.add('show')
    clearTimeout(toast._timer)
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2500)
}

// ❌ NO click
function handleNoClick() {
    noClickCount++

    const msgIndex = Math.min(noClickCount - 1, noMessages.length - 1)
    noBtn.textContent = noMessages[msgIndex]

    // ✅ YES growth limited
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize)
    const newSize = Math.min(currentSize * 1.2, 40)
    yesBtn.style.fontSize = `${newSize}px`

    const padY = Math.min(18 + noClickCount * 4, 40)
    const padX = Math.min(45 + noClickCount * 6, 80)
    yesBtn.style.padding = `${padY}px ${padX}px`

    // shrink NO
    if (noClickCount >= 2) {
        const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize)
        noBtn.style.fontSize = `${Math.max(noSize * 0.85, 10)}px`
    }

    // GIF change
    const gifIndex = Math.min(noClickCount, gifStages.length - 1)
    if (gifStages[gifIndex]) {
        swapGif(gifStages[gifIndex])
    }

    // enable runaway AFTER all messages
    if (noClickCount >= noMessages.length && !runawayEnabled) {
        enableRunaway()
        runawayEnabled = true
    }
}

// 🐱 GIF swap
function swapGif(src) {
    catGif.style.opacity = '0'
    setTimeout(() => {
        catGif.src = src
        catGif.style.opacity = '1'
    }, 200)
}

// 🏃 runaway enable
function enableRunaway() {
    noBtn.addEventListener('mouseover', runAway)
    noBtn.addEventListener('touchstart', runAway, { passive: true })
}

// 🏃‍♂️ smart runaway (avoid YES button)
function runAway() {
    const margin = 20
    const btnW = noBtn.offsetWidth
    const btnH = noBtn.offsetHeight

    const yesRect = yesBtn.getBoundingClientRect()

    let randomX, randomY

    do {
        randomX = Math.random() * (window.innerWidth - btnW - margin)
        randomY = Math.random() * (window.innerHeight - btnH - margin)
    } while (
        randomX < yesRect.right &&
        randomX + btnW > yesRect.left &&
        randomY < yesRect.bottom &&
        randomY + btnH > yesRect.top
    )

    noBtn.style.position = 'fixed'
    noBtn.style.left = `${randomX}px`
    noBtn.style.top = `${randomY}px`
    noBtn.style.zIndex = '1'
}