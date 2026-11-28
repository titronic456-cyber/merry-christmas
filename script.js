* { box-sizing: border-box; }
[hidden] { display: none !important; }

body {
  margin: 0;
  min-height: 100vh;
  font-family: Georgia, "Times New Roman", serif;
  color: #3b1d1d;
  background: radial-gradient(circle at 50% 0%, #c62828, #7f0f1a 55%, #1b3d2a);
  overflow-x: hidden;
}

/* ---------- Snow ---------- */
#snow { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.flake {
  position: absolute;
  top: -30px;
  color: #fff;
  opacity: .8;
  animation: fall linear infinite;
}
@keyframes fall {
  to { transform: translateY(110vh) translateX(40px) rotate(360deg); }
}

.scene {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 24px 80px;
  text-align: center;
}

/* ---------- Envelope ---------- */
.hint-top { color: #ffe9b0; font-size: 20px; margin-bottom: 40px; font-style: italic; }
.hint { color: #fff; opacity: .85; margin-top: 30px; animation: blink 1.6s infinite; }
@keyframes blink { 50% { opacity: .35; } }

.envelope {
  position: relative;
  width: 300px;
  height: 200px;
  background: #b71c1c;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 15px 40px rgba(0, 0, 0, .5);
  animation: bob 2.5s ease-in-out infinite;
}
@keyframes bob { 50% { transform: translateY(-10px); } }

.letter {
  position: absolute;
  left: 20px; right: 20px; bottom: 10px;
  height: 160px;
  background: #fffaf0;
  border-radius: 6px;
  transition: transform .8s ease .3s;
}
.flap {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 115px;
  background: #d32f2f;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top;
  transition: transform .6s ease;
  z-index: 3;
}
.seal {
  position: absolute;
  top: 88px; left: 50%;
  transform: translateX(-50%);
  font-size: 34px;
  z-index: 4;
  transition: opacity .3s;
}
.envelope.open { animation: none; }
.envelope.open .flap { transform: rotateX(180deg); z-index: 1; }
.envelope.open .seal { opacity: 0; }
.envelope.open .letter { transform: translateY(-90px); }

/* ---------- Card ---------- */
.card {
  position: relative;
  width: 100%;
  max-width: 540px;
  margin-top: 30px;
  padding: 34px 28px;
  background: #fffaf0;
  border: 4px double #d4a62a;
  border-radius: 18px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, .5);
  animation: cardIn .9s ease;
}
@keyframes cardIn {
  from { opacity: 0; transform: translateY(40px) scale(.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.tree { font-size: 60px; animation: sway 3s ease-in-out infinite; }
@keyframes sway { 50% { transform: rotate(6deg) scale(1.08); } }

h1 {
  margin: 6px 0 14px;
  font-family: "Brush Script MT", "Segoe Script", cursive;
  font-size: 46px;
  color: #b71c1c;
  line-height: 1.15;
}

.wish { font-size: 19px; font-weight: bold; color: #1b5e20; margin: 10px 0 18px; }
.poem p { font-size: 17px; line-height: 1.75; font-style: italic; margin: 0 0 16px; }
.poem p:last-child { font-weight: bold; color: #b71c1c; font-size: 20px; }
.signature { margin-top: 20px; color: #8a6d1b; }

/* ---------- Card decorations ---------- */
.lights {
  position: absolute;
  top: -14px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
}
.lights::before {
  content: "";
  position: absolute;
  top: 2px;
  left: 0;
  right: 0;
  height: 2px;
  background: #2e5d34;
}
.lights i {
  position: relative;
  display: block;
  width: 12px;
  height: 18px;
  margin-top: 4px;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  background: var(--c);
  box-shadow: 0 0 12px var(--c);
  animation: bulb 1.4s ease-in-out infinite;
}
.lights i:nth-child(4n+1) { --c: #ff3b3b; }
.lights i:nth-child(4n+2) { --c: #ffd54f; animation-delay: .35s; }
.lights i:nth-child(4n+3) { --c: #3ddc84; animation-delay: .7s; }
.lights i:nth-child(4n+4) { --c: #4fc3f7; animation-delay: 1.05s; }
@keyframes bulb { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }

.deco { position: absolute; font-size: 34px; pointer-events: none; z-index: 2; }

.bell-l, .bell-r {
  top: -22px;
  transform-origin: top center;
  animation: ring 2s ease-in-out infinite;
}
.bell-l { left: -14px; }
.bell-r { right: -14px; animation-delay: .5s; }
@keyframes ring { 0%, 100% { transform: rotate(-18deg); } 50% { transform: rotate(18deg); } }

.gift-l, .gift-r { bottom: -24px; font-size: 44px; }
.gift-l { left: -16px; }
.gift-r { right: -16px; }

.star-l, .star-r { top: 45%; font-size: 24px; animation: starPulse 2s ease-in-out infinite; }
.star-l { left: -14px; }
.star-r { right: -14px; animation-delay: 1s; }
@keyframes starPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: .6; }
}

.holly { margin-top: 22px; font-size: 24px; letter-spacing: 6px; text-align: center; }

/* ---------- Boxes, inputs, buttons ---------- */
.box { margin-top: 20px; padding: 16px; background: #f6ecd2; border-radius: 12px; }
.box p { margin: 0 0 12px; }
.row { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }

input {
  flex: 1 1 160px;
  padding: 12px 14px;
  font-size: 17px;
  font-family: inherit;
  border: 2px solid #d4a62a;
  border-radius: 10px;
  outline: none;
  background: #fff;
}
input:focus { box-shadow: 0 0 10px rgba(212, 166, 42, .8); }

button {
  padding: 12px 22px;
  font-size: 17px;
  font-weight: bold;
  font-family: inherit;
  color: #fff;
  background: #c62828;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transition: transform .15s;
}
button:hover { transform: scale(1.05); }
button:active { transform: scale(.95); }
.whatsapp { background: #25d366; color: #063d1a; }
.link-btn {
  margin-top: 12px;
  background: none;
  color: #1b5e20;
  text-decoration: underline;
  font-weight: normal;
  padding: 4px;
}

.error { color: #c62828; min-height: 20px; margin: 8px 0 0 !important; }
.note { font-size: 14px; margin: 8px 0 0 !important; word-break: break-all; }

/* ---------- Footer ---------- */
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  padding: 10px 16px;
  text-align: center;
  font-size: 14px;
  color: #ffe9b0;
  background: rgba(0, 0, 0, .55);
}
.footer p { margin: 0; }
.footer a { color: #ffd54f; text-decoration: none; font-weight: bold; }

@media (max-width: 480px) {
  h1 { font-size: 36px; }
  .envelope { transform: scale(.9); }
  .card { padding: 26px 18px; }
  .deco { font-size: 26px; }
  .gift-l, .gift-r { font-size: 34px; }
  .lights i { width: 9px; height: 14px; }
}
