let current = 0;

const slides = document.querySelectorAll('.slide');
const barOn = document.querySelector('.bar_on');
const pageNum = document.querySelector('.page_num');
const pauseBtn = document.querySelector('.pause');


function startTimer() {
    return setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');

        // 바 길이와 페이지 번호 업데이트
        barOn.style.width = ((current + 1) / slides.length) * 100 + '%';
        pageNum.innerText = current + 1 + ' / 4';
    }, 3000);
}

let timer = startTimer();

// 스크롤 시 섹션이 스르륵 나타나는 효과
window.addEventListener('scroll', function () {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((section) => {
        let windowHeight = window.innerHeight;
        let sectionTop = section.getBoundingClientRect().top;
        let revealPoint = 150; // 이만큼 보였을 때 나타남

        if (sectionTop < windowHeight - revealPoint) {
            section.classList.add('on');
        }
    });
});

document.querySelector('.next').onclick = function () {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
    barOn.style.width = ((current + 1) / slides.length) * 100 + '%';
    pageNum.innerText = current + 1 + ' / 4';
};

document.querySelector('.prev').onclick = function () {
    slides[current].classList.remove('active');
    current = (current - 1 + slides.length) % slides.length;
    slides[current].classList.add('active');
    barOn.style.width = ((current + 1) / slides.length) * 100 + '%';
    pageNum.innerText = current + 1 + ' / 4';
};

// ---정지 버튼 멈춤/재생 ---
pauseBtn.onclick = function () {
    if (pauseBtn.classList.contains('xi-pause')) {
        pauseBtn.classList.remove('xi-pause');
        pauseBtn.classList.add('xi-play');
        clearInterval(timer);
    } else {
        pauseBtn.classList.remove('xi-play');
        pauseBtn.classList.add('xi-pause');
        timer = startTimer();
    }
};

// --- 탭 버튼 & 스페셜 오퍼 슬라이드 기능 ---
// 1. 탭 버튼 클릭 기능 (범위 지정으로 오류 방지)
const tabBtns = document.querySelectorAll('.special .tab_btns button');
const tabContents = document.querySelectorAll('.special .content_box');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 버튼 초기화
        tabBtns.forEach(b => b.classList.remove('active'));
        // 콘텐츠 초기화
        tabContents.forEach(c => c.classList.remove('active'));
        // 버튼 활성화
        btn.classList.add('active');

        // 연결된 탭 보여주기
        const targetId = btn.dataset.tab;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            targetEl.classList.add('active');
        }
    });
});

// 2. 스페셜 오퍼 슬라이드 기능
const offerList = document.querySelector('.offer_list');
const offerPrevBtn = document.querySelector('.prev_offer');
const offerNextBtn = document.querySelector('.next_offer');
const offerBarFill = document.querySelector('.offer_bar_fill');

let offerIndex = 0;
const moveSize = 470;
const maxIndex = 3;  

function updateOfferSlide() {
    if (offerList && offerBarFill) {
        offerList.style.transform = `translateX(-${offerIndex * moveSize}px)`;
        let progress = ((offerIndex + 1) / (maxIndex + 1)) * 100;
        offerBarFill.style.width = `${progress}%`;
    }
}
// 요소가 있을 때만 실행 (에러 방지)
if (offerNextBtn && offerPrevBtn) {
    
    // [수정] 오른쪽 버튼: 마지막이면 처음으로 돌아감
    offerNextBtn.onclick = function() {
        if (offerIndex < maxIndex) {
            offerIndex++;
        } else {
            offerIndex = 0; // 0번(맨 처음)으로 리셋
        }
        updateOfferSlide();
    };

    // [수정] 왼쪽 버튼: 처음이면 마지막으로 감 (순환)
    offerPrevBtn.onclick = function() {
        if (offerIndex > 0) {
            offerIndex--;
        } else {
            offerIndex = maxIndex; // 맨 끝으로 이동
        }
        updateOfferSlide();
    };

    updateOfferSlide();
}

/* //////////////////////////////////////////////////////////////////////////////// */
/* =================================================================
   [4] 멤버십 섹션 (인터컨티넨탈 스타일: 부드러운 페이드 전환)
   ================================================================= */
(function() {
    const slides = document.querySelectorAll('.mem_slide');
    const pageNum = document.querySelector('.current_num'); // 숫자 1
    const totalNum = document.querySelector('.total_num');   // 숫자 / 2
    let index = 0;

    if (slides.length === 0) return;
    if (totalNum) totalNum.innerText = '/ ' + slides.length;

    function changeSlide() {
        slides[index].classList.remove('active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('active');
        if (pageNum) pageNum.innerText = index + 1;
    }
    setInterval(changeSlide, 5000);
})();


/* //////////////////////////////////////////////////////////////////////////////// */
/* =================================================================
   [5] 시그니처 섹션 (지그재그 슬라이드)
   ================================================================= */
(function() {
    const menus = document.querySelectorAll('.sig_nav li');
    const mainView = document.getElementById('sig_main_view');
    const emptyView = document.getElementById('sig_empty_view');

    if (menus.length === 0) return;

    menus.forEach((menu, index) => {
        menu.addEventListener('mouseenter', () => {
            // 1. 메뉴 활성화 처리
            menus.forEach(m => m.classList.remove('active'));
            menu.classList.add('active');

            // 2. 컨텐츠 전환 처리
            if (index === 0) {
                // 첫 번째 메뉴('라이프스타일')면 -> 메인 슬라이드 보여주기
                if (mainView) mainView.classList.add('active');
                if (emptyView) emptyView.classList.remove('active');
            } else {
                // 나머지 메뉴면 -> 준비중 화면 보여주기
                if (mainView) mainView.classList.remove('active');
                if (emptyView) emptyView.classList.add('active');
            }
        });
    });
})();

(function() {
    const list = document.querySelector('.sig_list');
    const bar = document.querySelector('.sig_bar_fill');
    const prev = document.querySelector('.prev_sig');
    const next = document.querySelector('.next_sig');

    let index = 0;
    const itemWidth = 456;
    const gap = 17; 
    const moveSize = itemWidth + gap; 
    
    const totalItems = 6;
    const viewCount = 2; 
    const maxIndex = totalItems - viewCount; 

    function updateSig() {
        if (list) {
            list.style.transform = `translateX(-${index * moveSize}px)`;
        }
        if (bar) {
            bar.style.width = `${((index + viewCount) / totalItems) * 100}%`;
        }
    }

    if (next) {
        next.addEventListener('click', () => {
            if (index < maxIndex) {
                index++; // 계속 다음으로
            } else {
                index = 0; // 끝에 오면 처음으로
            }
            updateSig();
        });
    }

    if (prev) {
        prev.addEventListener('click', () => {
            if (index > 0) {
                index--; // 계속 이전으로
            } else {
                index = maxIndex; // 처음에 오면 맨 끝으로
            }
            updateSig();
        });
    }
    
    // 초기 실행
    updateSig();
})();

/* //////////////////////////////////////////////////////////////////////////////// */
/* =================================================================
   [7] Rooms 섹션 (데이터 바인딩) - 위치 변경 대응 버전
   ================================================================= */
(function() {
    // 1. 객실 데이터 (이미지 파일명 room1, room2, room3 확인 완료)
    const roomData = [
        { name: "SUPERIOR DOUBLE", active: false },
        { name: "DELUXE TWIN", active: false },
        { name: "DELUXE TRIPLE", active: false },
        { 
            name: "STANDARD DOUBLE", active: true, title: "Standard Double",
            img: "images/room1_standard_double.jpg", 
            desc: ["아늑한 인테리어와 포근한 침구,", "합리적인 공간 구성이 돋보이는 객실로", "비즈니스 고객과 실속파 여행객에게", "가장 이상적인 휴식을 제안합니다."]
        },
        { 
            name: "EXECUTIVE DELUXE", active: true, title: "Executive Deluxe",
            img: "images/room2_executive_deluxe.jpg",
            desc: ["여유로운 공간에서 편의에 따른", "베드타입 변경이 가능한 서비스를 통해", "보다 실용적이고 편안한 여행의", "만족감을 느낄 수 있습니다."]
        },
        { 
            name: "SUITE DOUBLE", active: true, title: "Suite Double",
            img: "images/room3_suite_double.jpg",
            desc: ["세련된 감각의 리빙룸과 침실이", "분리된 스위트룸은 품격 있는 휴식과", "여유로운 비즈니스 업무를 위한", "최상의 환경을 제공합니다."]
        }
    ];

    let currentIdx = 4; // 시작: Executive Deluxe

    // 요소 찾기
    const mainView = document.getElementById('room_content_view');
    const emptyView = document.getElementById('room_empty_view');
    const roomImg = document.getElementById('room_img');
    
    // [중요] 바뀐 HTML 구조에 맞춰서 클래스로 찾기!
    const roomTitle = mainView.querySelector('.room_title_fix');
    const roomDesc = mainView.querySelector('.room_desc_side');
    
    const prevBtn = document.querySelector('.prev_room');
    const nextBtn = document.querySelector('.next_room');
    const prevName = document.getElementById('prev_room_name');
    const nextName = document.getElementById('next_room_name');
    const tabs = document.querySelectorAll('.room_tabs li');

    function updateRoom() {
        const data = roomData[currentIdx];

        // 탭 활성화
        tabs.forEach(t => t.classList.remove('active'));
        if(tabs[currentIdx]) tabs[currentIdx].classList.add('active');

        if (data.active) {
            mainView.classList.add('active');
            emptyView.classList.remove('active');

            if (roomImg) roomImg.src = data.img;
            // 타이틀과 설명글 업데이트
            if (roomTitle) roomTitle.innerText = data.title;
            if (roomDesc) {
                roomDesc.innerHTML = data.desc.map(text => `<p>${text}</p>`).join('');
            }
        } else {
            mainView.classList.remove('active');
            emptyView.classList.add('active');
        }

        // 화살표 텍스트 업데이트
        const prevIdx = currentIdx - 1;
        if (prevName) prevName.innerText = (prevIdx >= 0) ? roomData[prevIdx].name : "";

        const nextIdx = currentIdx + 1;
        if (nextName) nextName.innerText = (nextIdx < roomData.length) ? roomData[nextIdx].name : "";
    }

    // 클릭 이벤트
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIdx > 0) { currentIdx--; updateRoom(); }
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIdx < roomData.length - 1) { currentIdx++; updateRoom(); }
        });
    }
    tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => { currentIdx = idx; updateRoom(); });
    });

    updateRoom();
})();

/* //////////////////////////////////////////////////////////////////////////////// */
/* =================================================================
   [8] Location 섹션 (시간, 드롭다운, 지도 전환)
   ================================================================= */
(function() {
    // 1. 실시간 날짜/시간 업데이트
    const timeEl = document.getElementById('current_time');

    function updateTime() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const date = now.getDate();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        // 2025년 12월 17일 12:17 형식
        if(timeEl) {
            timeEl.innerText = `${year}년 ${month}월 ${date}일 ${hours}:${minutes}`;
        }
    }
    setInterval(updateTime, 1000); // 1초마다 갱신
    updateTime(); // 즉시 실행

    // 2. 호텔 선택 드롭다운 기능
    const locSelect = document.querySelector('.loc_select');
    const selectedText = document.getElementById('hotel_name');
    const hotelList = document.querySelector('.hotel_list');
    const hotelItems = document.querySelectorAll('.hotel_list li');
    
    // 지도 뷰
    const mapReal = document.getElementById('map_real');
    const mapEmpty = document.getElementById('map_empty');

    // 드롭다운 열기/닫기
    if (locSelect) {
        locSelect.addEventListener('click', (e) => {
            // 이벤트 버블링 방지 (리스트 클릭 시 닫히도록)
            e.stopPropagation(); 
            locSelect.classList.toggle('active');
        });
    }

    // 화면 아무데나 클릭 시 드롭다운 닫기
    document.addEventListener('click', () => {
        if(locSelect) locSelect.classList.remove('active');
    });

    // 호텔 선택 시 로직
    hotelItems.forEach(item => {
        item.addEventListener('click', () => {
            const name = item.innerText;
            
            // 텍스트 변경
            if(selectedText) selectedText.innerText = name;
            
            // 활성화 스타일 변경
            hotelItems.forEach(li => li.classList.remove('active'));
            item.classList.add('active');

            // 지도 전환 로직
            if (name.trim() === '서울 신라호텔') {
                if(mapReal) mapReal.classList.add('active');
                if(mapEmpty) mapEmpty.classList.remove('active');
            } else {
                if(mapReal) mapReal.classList.remove('active');
                if(mapEmpty) mapEmpty.classList.add('active');
            }
        });
    });

    // 3. 주소 복사 기능 (보너스!)
    const copyBtn = document.querySelector('.btn_copy');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const address = "서울특별시 중구 동호로 249";
            navigator.clipboard.writeText(address).then(() => {
                alert("주소가 복사되었습니다!");
            });
        });
    }
    // 4. 지도 이미지 확대/축소 (줌 기능)
    const mapContainer = document.getElementById('map_real');
    const mapImg = mapContainer ? mapContainer.querySelector('img') : null;
    let scale = 1; // 기본 배율

    if (mapContainer && mapImg) {
        mapContainer.addEventListener('wheel', function(e) {
            // [중요] 지도 위에서 휠 굴릴 때 페이지 스크롤 막기
            e.preventDefault(); 

            // 휠을 올리면(확대) deltaY가 음수, 내리면(축소) 양수
            if (e.deltaY < 0) {
                scale += 0.1; // 0.1씩 확대
            } else {
                scale -= 0.1; // 0.1씩 축소
            }

            // 최소 1배 ~ 최대 2배까지만 제한
            scale = Math.min(Math.max(1, scale), 2);

            // 이미지에 적용
            mapImg.style.transform = `scale(${scale})`;
        });
    }
})();

/* //////////////////////////////////////////////////////////////////////////////// */
const header = document.querySelector('header');
const fullNav = document.querySelector('.full_nav');
const closeBtn = document.querySelector('.close_btn');
// 모든 햄버거 버튼을 한꺼번에 찾음
const hamburgerBtns = document.querySelectorAll('.hamburger_btn');

// 스크롤 시 배경색 바꾸기
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('on');
    } else {
        header.classList.remove('on');
    }
});

// 어떤 햄버거를 누르든 메뉴 열기
hamburgerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        fullNav.classList.add('active');
    });
});

// 닫기 버튼
closeBtn.addEventListener('click', () => {
    fullNav.classList.remove('active');
});