// DOM이 완전히 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 부드러운 스크롤 이동 (Smooth Scroll)
    // 네비게이션 링크나 '견적 문의' 버튼 클릭 시 해당 ID 위치로 부드럽게 이동
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 기본 앵커 동작 막기
            e.preventDefault();
            
            // 클릭한 링크의 href 속성값(목표 ID) 가져오기
            const targetId = this.getAttribute('href');
            if(targetId === '#') return; // '#'만 있는 경우 무시

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 헤더 높이만큼 빼고 스크롤 위치 계산 (헤더가 상단에 고정되므로)
                const headerHeight = document.querySelector('#main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth' // 부드러운 스크롤 핵심
                });
            }
        });
    });

    // 2. 스크롤 시 헤더 스타일 변경
    // 스크롤을 내리면 헤더에 그림자를 더 진하게 주어 구분감 부여
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            // 스크롤이 50px 이상 내려갔을 때
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
        } else {
            // 다시 상단으로 올라왔을 때
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
    });

    // TODO: 준호님 도전 과제!
    // 모바일 화면에서 햄버거 버튼(.mobile-menu-toggle)을 클릭했을 때
    // 네비게이션 메뉴(.main-nav)가 나타나고 사라지는 기능을 구현해보세요.
    // CSS에서 @media 쿼리 내의 .main-nav display 속성을 제어하면 됩니다.
});