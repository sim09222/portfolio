// 1. 햄버거 메뉴
const hamburgerBtn = document.querySelector('#hamburger-btn');
const menu = document.querySelector('#menu');

hamburgerBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
  hamburgerBtn.classList.toggle('active');
});

// 메뉴 링크를 누르면 메뉴 닫기
const menuLinks = document.querySelectorAll('.menu a');

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
    hamburgerBtn.classList.remove('active');
  });
});


// 2. 스크롤하면 헤더에 그림자, 맨 위로 버튼 보이기
const header = document.querySelector('header');
const topBtn = document.querySelector('#top-btn');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
  topBtn.classList.toggle('show', window.scrollY > 500);
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// 3. 작품 카드 → 상세 모달
const modal = document.querySelector('#modal');
const mImg = document.querySelector('#m-img');
const mTitle = document.querySelector('#m-title');
const mDesc = document.querySelector('#m-desc');
const mTool = document.querySelector('#m-tool');
const closeBtn = document.querySelector('.close');
const cards = document.querySelectorAll('.card');

function closeModal() {
  modal.classList.remove('show');
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    mImg.src = img.src;
    mImg.alt = img.alt;

    mTitle.textContent = card.dataset.title;
    mDesc.textContent = card.dataset.desc;
    mTool.textContent = `사용: ${card.dataset.tool}`;

    modal.classList.add('show');
  });
});

// 닫기 ① ✕ 버튼
closeBtn.addEventListener('click', closeModal);

// 닫기 ② 어두운 배경 클릭
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// 닫기 ③ ESC 키
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});


// 4. AOS 라이브러리 시작
AOS.init({
  duration: 800,
  once: true,
});