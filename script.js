window.onload = () => {
  
  const papersContainer = document.getElementById("papers");

  const decorations = [
    "assets/bunny.png",
    "assets/rose_red.png",
    "assets/rose_black.png",
    "assets/orchid_blue.png",
    "assets/dandelion.png"
  ];

  // ALL YOUR PAGES (ORDER FIXED)
  const notes = [

    // PAGE 1
    `I know aapko ye nhi chahiy that per 
    phir bhi mere ko lga kuch special hona chahiye
    aapka birthday h na es liye🥰🥰`,

    // PAGE 2
    `So enjoy your day heheh,
    mere ko cake chahiye...
    just joking 😂
    Hope aap theek ho,
    ache ache se padhna NEET ke liye ❤️`,

    // PAGE 3
    `I wrote something hehe,
    I know phle wale bhi link me tha, koi na
    aapko ye shna hi hoga hehe 😅`,

    // PAGE 4
    `"Not even the most expensive cameras can capture you the way my eyes do."`,

    // PAGE 5
    `It is grey which lies,
    between black and white.
    But what lies,
    between death and life,
    are those brownish eyes of yours.`,

    // PAGE 6
    `You left your name on my lips,
    everyone I meet knows I loved you..`,

    // PAGE 7
    `I tried to unlove you,
    I swear I tried.
    But how can I forget,
    Forget the eyes that feel like the ocean.
    That drown me deep inside.
    Forget your glance,
    That makes me shiver.
    And how can I avoid the urge,
    Urge to find you in a hall full of people.
    And when I do… I just can't take my eyes off you.`,

    // PAGE 8
    `Happy birthday to the one who means THE WORLD TO ME! ❤️
    I can't put into words how thankful I am for you—
    for walking into my life and filling it with so much light.
    Thank you for being the reason behind my smiles,
    for understanding me like no one else can,
    and for standing by my side no matter what life throws our way.
    You are my blessing from the universe.
    My proof that miracles happen.
    Today is all about celebrating you.
    Have the most amazing birthday—you deserve nothing less.`,

    // PAGE 9
    `Enough yrr… zyada ho gaya 😅
    me aapka mood nhi kharab karunga — sorry,
    phle hi bahut kar liya 😂
    Phir se Happy Birthday ❤️
    Stay safe,
    all the best for your future
    and yaad rakhna —
    me hamesha rhnuga.
    Jab bhi need ho, call or message 😁
    May God bless you…
    I love you Nishu ❤️`
  ];

  // CREATE PAPERS (top = page 1)
  notes.slice().reverse().forEach((text, i) => {

    const paper = document.createElement("div");
    paper.className = "paper";

    // Position
    paper.style.top = (40 + i * 30) + "px";
    paper.style.left = (40 + i * 50) + "px";
    paper.style.zIndex = i + 1;

    // TEXT
    const p = document.createElement("p");
    p.innerText = text;
    paper.appendChild(p);

    // RANDOM STICKER
    const sticker = document.createElement("img");
    sticker.src = decorations[Math.floor(Math.random() * decorations.length)];
    sticker.className = "sticker";
    sticker.style.top = (Math.random() * 120) + "px";
    sticker.style.left = (Math.random() * 150) + "px";

    paper.appendChild(sticker);
    papersContainer.appendChild(paper);

    enableDrag(paper);
  });
};

// DRAG ENABLE
function enableDrag(el) {

  let offsetX, offsetY;

  el.addEventListener("mousedown", (e) => {
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;

    const move = (ev) => {
      el.style.left = ev.clientX - offsetX + "px";
      el.style.top = ev.clientY - offsetY + "px";
    };

    document.addEventListener("mousemove", move);

    document.addEventListener("mouseup", () => {
      document.removeEventListener("mousemove", move);
    }, { once: true });
  });
}

// START SCREEN HIDE
document.getElementById("start-screen").addEventListener("click", () => {

  const s = document.getElementById("start-screen");
  s.style.transition = "0.5s";
  s.style.opacity = "0";

  setTimeout(() => {
    s.style.display = "none";
  }, 500);
});
