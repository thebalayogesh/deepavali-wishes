// const params = new URLSearchParams(window.location.search);
// const from = params.get('from') || 'Your Friend';
// document.getElementById('nameDisplay').textContent = `From, ${from} 🪔`;

// const bgMusic = document.getElementById('bgMusic');
// const crackerSound = document.getElementById('crackerSound');
// const startScreen = document.getElementById('startScreen');
// const mainCard = document.getElementById('mainCard');

// // Affiliate gifts (replace with your own Amazon or affiliate links)
// const AFFILIATE_GIFTS = [
//   { title: 'LED Fairy Lights 10m', url: 'https://amzn.to/YOUR_AFF_LINK_1' },
//   {
//     title: 'Handmade Clay Diyas (Set of 10)',
//     url: 'https://amzn.to/YOUR_AFF_LINK_2',
//   },
//   { title: 'Premium Sweets Box', url: 'https://amzn.to/YOUR_AFF_LINK_3' },
//   { title: 'Scented Candle Gift Set', url: 'https://amzn.to/YOUR_AFF_LINK_4' },
//   { title: 'Home Rangoli Kit', url: 'https://amzn.to/YOUR_AFF_LINK_5' },
// ];

// // Pick 3 random gifts
// function renderAffiliateGifts() {
//   const shuffled = AFFILIATE_GIFTS.sort(() => 0.5 - Math.random()).slice(0, 3);
//   const container = document.getElementById('giftLinks');
//   container.innerHTML = shuffled
//     .map(
//       (g) =>
//         `<a href="${g.url}" target="_blank" class="bg-yellow-500 hover:bg-yellow-600 text-black py-2 px-3 rounded-lg font-semibold text-sm">${g.title}</a>`
//     )
//     .join('');
//   document.getElementById('affiliateBox').classList.remove('hidden');
// }

// document.getElementById('generateLink').addEventListener('click', () => {
//   const name = document.getElementById('yourName').value.trim();
//   if (!name) return alert('Enter your name!');
//   const link = `${window.location.origin}?from=${encodeURIComponent(name)}`;

//   // show share buttons
//   document.getElementById('shareLinks').classList.remove('hidden');

//   // Render affiliate gifts
//   renderAffiliateGifts();

//   // Build WhatsApp message with gifts
//   const giftTitles = AFFILIATE_GIFTS.sort(() => 0.5 - Math.random())
//     .slice(0, 3)
//     .map((g) => g.title)
//     .join(' | ');

//   const waMessage = `🪔 Happy Diwali! ${name} sends you wishes 🎇\nCheck these gifts: ${giftTitles}\nTap 👉 ${link}`;
//   document.getElementById('whatsappShare').href =
//     `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

//   // Copy link
//   document.getElementById('copyLink').onclick = () => {
//     navigator.clipboard.writeText(link);
//     confetti();
//     alert('Copied! Share your link on WhatsApp or Instagram 🎇');
//   };
// });

// document.getElementById('startBtn').addEventListener('click', () => {
//   startScreen.classList.add('hidden');
//   mainCard.classList.remove('hidden');
//   bgMusic.play();
//   startFireworks();
//   crackerSound.play();
//   triggerConfetti();
// });

// // Confetti
// function triggerConfetti() {
//   const duration = 3000;
//   const end = Date.now() + duration;
//   const frame = () => {
//     confetti({
//       particleCount: 5,
//       spread: 80,
//       origin: { x: Math.random(), y: Math.random() - 0.2 },
//     });
//     if (Date.now() < end) requestAnimationFrame(frame);
//   };
//   frame();
// }

// // Fireworks
// function startFireworks() {
//   const canvas = document.getElementById('fireworks');
//   const ctx = canvas.getContext('2d');
//   canvas.width = window.innerWidth;
//   canvas.height = window.innerHeight;
//   let particles = [];

//   function Particle(x, y, color) {
//     this.x = x;
//     this.y = y;
//     this.color = color;
//     this.radius = Math.random() * 2;
//     this.speedX = Math.random() * 5 - 2.5;
//     this.speedY = Math.random() * 5 - 2.5;
//     this.alpha = 1;
//   }
//   Particle.prototype.update = function () {
//     this.x += this.speedX;
//     this.y += this.speedY;
//     this.alpha -= 0.01;
//   };
//   Particle.prototype.draw = function () {
//     ctx.globalAlpha = this.alpha;
//     ctx.fillStyle = this.color;
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
//     ctx.fill();
//   };

//   function loop() {
//     requestAnimationFrame(loop);
//     ctx.fillStyle = 'rgba(0,0,0,0.2)';
//     ctx.fillRect(0, 0, canvas.width, canvas.height);
//     if (Math.random() < 0.05) {
//       const x = Math.random() * canvas.width;
//       const y = Math.random() * canvas.height * 0.5;
//       for (let i = 0; i < 60; i++)
//         particles.push(
//           new Particle(x, y, `hsl(${Math.random() * 360},100%,60%)`)
//         );
//     }
//     particles.forEach((p, i) => {
//       p.update();
//       p.draw();
//       if (p.alpha <= 0) particles.splice(i, 1);
//     });
//   }
//   loop();
// }

// // Generate Personalized Link
// document.getElementById('generateLink').addEventListener('click', () => {
//   const name = document.getElementById('yourName').value.trim();
//   if (!name) return alert('Enter your name!');
//   const link = `${window.location.origin}?from=${encodeURIComponent(name)}`;
//   document.getElementById('shareLinks').classList.remove('hidden');
//   document.getElementById('whatsappShare').href =
//     `https://wa.me/?text=🪔 Light up your screen with Diwali joy! Tap 👉 ${link}`;
//   document.getElementById('copyLink').onclick = () => {
//     navigator.clipboard.writeText(link);
//     confetti();
//     alert('Copied! Share your link on WhatsApp or Instagram 🎇');
//   };
// });
