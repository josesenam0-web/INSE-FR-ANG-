// ===== INSE FR ANG - ELEGANCE JS - Mouvements =====

// 1. Quand on pointe une carte, elle fait un petit saut
document.addEventListener('mouseover', function(e){
  var card = e.target.closest('.card, .book, .doc');
  if(card){
    card.style.transition = 'transform .25s';
  }
});

// 2. Effet ripple sur les boutons - comme sur Android
document.addEventListener('click', function(e){
  var btn = e.target.closest('button');
  if(!btn) return;
  var ripple = document.createElement('span');
  ripple.style.cssText = 'position:absolute;background:rgba(255,255,255,.6);border-radius:50%;transform:scale(0);animation:ripple .6s linear;pointer-events:none;';
  var rect = btn.getBoundingClientRect();
  var size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(function(){ ripple.remove(); }, 600);
});
var style = document.createElement('style');
style.innerHTML = '@keyframes ripple{to{transform:scale(2);opacity:0}}';
document.head.appendChild(style);

// 3. Révélation au scroll - les cartes apparaissent en douceur
function revealOnScroll(){
  var els = document.querySelectorAll('.card');
  els.forEach(function(el){
    var top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 30){
      el.classList.add('visible');
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
setInterval(revealOnScroll, 1000);

// 4. Le header change quand tu scrolls - il devient plus petit
window.addEventListener('scroll', function(){
  var h = document.querySelector('header');
  if(!h) return;
  if(window.scrollY > 50){
    h.style.padding = '12px 15px 10px';
    h.style.boxShadow = '0 8px 25px rgba(0,0,0,.7)';
  } else {
    h.style.padding = '24px 15px 20px';
  }
});

// 5. Confettis quand tu publies un document
function celebrate(){
  for(var i=0;i<30;i++){
    var c = document.createElement('div');
    c.innerText = ['🎉','✨','🔥','📚','🎓'][Math.floor(Math.random()*5)];
    c.style.cssText = 'position:fixed;left:'+(Math.random()*100)+'vw;top:-20px;font-size:20px;z-index:999;pointer-events:none;transition:all 1.5s ease;';
    document.body.appendChild(c);
    setTimeout(function(el){
      el.style.top = '100vh';
      el.style.transform = 'rotate(360deg)';
      setTimeout(function(){ el.remove(); }, 1500);
    }, 50, c);
  }
}
// On branche la célébration sur le bouton Publier si il existe
document.addEventListener('click', function(e){
  if(e.target && e.target.innerText && e.target.innerText.indexOf('Publier')!==-1){
    setTimeout(celebrate, 800);
  }
});

// 6. Petit message de bienvenue qui glisse
setTimeout(function(){
  if(document.getElementById('dashBox') && !document.getElementById('dashBox').classList.contains('hidden')){
    var toast = document.createElement('div');
    toast.innerText = '👋 Bienvenue sur INSE FR ANG !';
    toast.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%) translateY(-60px);background:#22c55e;color:#fff;padding:12px 20px;border-radius:20px;font-weight:700;z-index:999;transition:.5s;box-shadow:0 10px 25px rgba(0,0,0,.4);';
    document.body.appendChild(toast);
    setTimeout(function(){ toast.style.transform = 'translateX(-50%) translateY(0)'; }, 100);
    setTimeout(function(){ toast.style.opacity='0'; setTimeout(function(){ toast.remove(); }, 500); }, 3000);
  }
}, 2000);

console.log('✨ INSE Elegance activée !');
