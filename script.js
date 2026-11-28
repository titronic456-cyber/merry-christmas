// ---------- The poetic message ----------
const poemLines = [
  "Tonight the stars lean close to Earth, and softly sing of hope and worth; the world is wrapped in silver light, and peace comes down this holy night.",
  "May warmth fill every room you're in, may laughter bloom and joy begin; may those you love be gathered near, and every heart hold only cheer.",
  "And as the old year folds its wings, and the new one wakes with golden things, may it bring you dreams that rise and stay, and kindness walking all your way.",
  "Merry Christmas, and a Happy New Year. 🎄"
];

const $ = id => document.getElementById(id);

// Clean a name: trim spaces, limit length
function clean(text) {
  return (text || "").trim().replace(/\s+/g, " ").slice(0, 25);
}

// Read names from the link (used when someone receives a card)
const params = new URLSearchParams(location.search);
const from = clean(params.get("from"));
const to = clean(params.get("to"));
let myName = "";

// ---------- Falling snow ----------
(function makeSnow() {
  const snow = $("snow");
  for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 10 + Math.random() * 18 + "px";
    flake.style.animationDuration = 6 + Math.random() * 8 + "s";
    flake.style.animationDelay = -Math.random() * 10 + "s";
    flake.style.opacity = 0.4 + Math.random() * 0.5;
    snow.appendChild(flake);
  }
})();

// ---------- Show the poem ----------
function showPoem() {
  const box = $("poem");
  box.innerHTML = "";
  poemLines.forEach(line => {
    const p = document.createElement("p");
    p.textContent = line;
    box.appendChild(p);
  });
  $("message").hidden = false;
}

// ---------- Receiver: someone opened a forwarded card ----------
function showReceiverCard() {
  $("heading").textContent = "Merry Christmas! 🎄";
  $("nameStep").hidden = true;
  $("wish").textContent =
    from + " wishes " + (to || "you") + " a merry merry Christmas and a happy new year.";
  showPoem();
  $("replyBox").hidden = false;
}

// ---------- Sender: person typed their own name ----------
function showSenderCard() {
  const name = clean($("nameInput").value);
  if (!name) {
    $("nameError").textContent = "Please type your name first 🎅";
    return;
  }
  myName = name;
  $("nameError").textContent = "";
  $("heading").textContent = "Merry Christmas, " + name + "! 🎄";
  $("nameStep").hidden = true;
  $("wish").textContent =
    "Dear " + name + ", may your Christmas be merry and your New Year be happy.";
  showPoem();
  $("shareBox").hidden = false;
}

// ---------- Build the link to send ----------
function buildLink() {
  const base = location.href.split("?")[0].split("#")[0];
  const friend = clean($("friendInput").value);
  let link = base + "?from=" + encodeURIComponent(myName);
  if (friend) link += "&to=" + encodeURIComponent(friend);
  return link;
}

function sendOnWhatsApp() {
  const friend = clean($("friendInput").value);
  const text =
    "🎄 Hi" + (friend ? " " + friend : "") + "! " + myName +
    " sent you a Christmas card. Open it here 🎁\n" + buildLink();
  const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(text);

  const win = window.open(url, "_blank");
  if (!win) {
    window.location.href = url; // pop-up was blocked, so open in this tab
  }
}

async function copyLink() {
  const link = buildLink();
  try {
    await navigator.clipboard.writeText(link);
    $("copyNote").textContent = "Link copied! ✅";
  } catch (e) {
    $("copyNote").textContent = link;
  }
}

// ---------- Open the envelope ----------
if (from) {
  $("hintTop").textContent = from + " has sent you a little something…";
}

$("envelope").addEventListener("click", () => {
  $("envelope").classList.add("open");
  setTimeout(() => {
    $("envelopeScene").hidden = true;
    $("cardScene").hidden = false;
    if (from) {
      showReceiverCard();
    } else {
      $("nameInput").focus();
    }
  }, 1200);
}, { once: true });

// ---------- Buttons ----------
$("showBtn").addEventListener("click", showSenderCard);
$("nameInput").addEventListener("keydown", e => { if (e.key === "Enter") showSenderCard(); });
$("whatsappBtn").addEventListener("click", sendOnWhatsApp);
$("copyBtn").addEventListener("click", copyLink);
$("ownBtn").addEventListener("click", () => {
  location.href = location.href.split("?")[0];
});
