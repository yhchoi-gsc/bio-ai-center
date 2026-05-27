const APPS_SCRIPT_API_URL = 'https://script.google.com/macros/s/AKfycbw0NkbwZMMZENAl0nHdN2AsTyi_69UoiNkDvxAzEl24wUWe9BdvHiDi-mRiapRKXeE/exec';

let DATA = {
  courses: [],
  curriculum: [],
  sessions: [],
  partners: [],
  notices: [],
  faq: [],
  inquiries: []
};

let selectedCenter = 'ewha';
let selectedMapType = 'google';
let selectedCategory = 'AX일반훈련';
let selectedCourseId = '';
let selectedNotice = '공지사항';
let partnerPage = 1;
const pageSize = 10;

const FACILITY_IMAGES = {
  ewha: [
    { title: '시설사진1', url: '' }, // 이화의료아카데미 시설사진1 URL
    { title: '시설사진2', url: '' }, // 이화의료아카데미 시설사진2 URL
    { title: '시설사진3', url: '' }, // 이화의료아카데미 시설사진3 URL
    { title: '시설사진4', url: '' }  // 이화의료아카데미 시설사진4 URL
  ],
  gsc: [
    { title: '시설사진1', url: '' }, // GSC 시설사진1 URL
    { title: '시설사진2', url: '' }, // GSC 시설사진2 URL
    { title: '시설사진3', url: '' }, // GSC 시설사진3 URL
    { title: '시설사진4', url: '' }  // GSC 시설사진4 URL
  ]
};

document.addEventListener('DOMContentLoaded', function () {
  bindMainNavigation();
  renderAll();
  loadData();
});

function bindMainNavigation() {
  document.querySelectorAll('[data-page]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showPage(btn.getAttribute('data-page'));
    });
  });

  document.getElementById('homeLogo').addEventListener('click', function () {
    showPage('business');
  });
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(function (page) {
    page.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');

  document.querySelectorAll('[data-page]').forEach(function (btn) {
    btn.classList.remove('active');
  });

  const activeBtn = document.querySelector('[data-page="' + id + '"]');
  if (activeBtn) activeBtn.classList.add('active');
}

function loadData() {
  fetch(APPS_SCRIPT_API_URL + '?action=getData')
    .then(res => res.json())
    .then(data => {
      DATA = data || DATA;
      renderAll();
    })
    .catch(error => {
      console.error(error);
      alert('데이터를 불러오지 못했습니다.');
    });
}

function renderAll() {
  renderBusiness();
  renderCenter();
  renderTraining();
  renderPartners();
  renderNotice();
}

function renderBusiness() {
  document.getElementById('business').innerHTML = `
    <div class="hero">
      <h1>바이오메디컬 AI 특화 공동훈련센터</h1>
      <p>AI와 데이터 기반의 바이오메디컬 산업 혁신을 지원하는 AX 전문 교육 플랫폼입니다.</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>📌 국가인적자원개발컨소시엄 사업 소개</h2>
        <p>중소·중견기업의 직업능력개발 훈련을 지원하는 공동훈련 사업입니다.</p>
      </div>

      <div class="card">
        <h2>🤖 AI 특화 공동훈련센터 사업 소개</h2>
        <p>협약기업의 AI 전환 및 디지털 혁신을 지원하기 위한 AX 기반 공동훈련센터입니다.</p>
      </div>
    </div>
  `;
}

function renderCenter() {
  document.getElementById('center').innerHTML = `
    <div class="tabs">
      <button type="button" class="tab-btn ${selectedCenter === 'ewha' ? 'active' : ''}" data-center="ewha">
        🏥 이화의료아카데미
      </button>
      <button type="button" class="tab-btn ${selectedCenter === 'gsc' ? 'active' : ''}" data-center="gsc">
        💻 글로벌소프트웨어캠퍼스
      </button>
    </div>
    <div id="centerContent"></div>
  `;

  document.querySelectorAll('[data-center]').forEach(btn => {
    btn.addEventListener('click', function () {
      selectedCenter = btn.getAttribute('data-center');
      selectedMapType = 'google';
      renderCenter();
    });
  });

  renderCenterContent();
}

function renderCenterContent() {
  const c = selectedCenter === 'ewha'
    ? {
        title: '이화의료아카데미',
        desc1: '의료·바이오 기반 AI 융합 교육과정을 운영합니다.',
        desc2: '임상데이터 및 의료 전문가 기반 AI 실증·검증을 지원합니다.',
        homepage: 'https://part.eumc.ac.kr/dept/hubig/index.do',
        address: '서울특별시 강서구 공항대로 260 이대서울병원',
        googleMap: 'https://maps.google.com/maps?q=' + encodeURIComponent('서울특별시 강서구 공항대로 260 이대서울병원') + '&z=15&output=embed',
        naverMap: 'https://map.naver.com/p/search/' + encodeURIComponent('서울특별시 강서구 공항대로 260 이대서울병원'),
        images: FACILITY_IMAGES.ewha
      }
    : {
        title: '글로벌소프트웨어캠퍼스',
        desc1: 'AI·SW 기반 실무형 융합인재 양성기관입니다.',
        desc2: '생성형 AI 활용, 임상 데이터 분석 등 실무형 교육을 제공합니다.',
        homepage: 'https://gscampus.net',
        address: '서울특별시 서대문구 연세로 8-1 버티고빌딩 11층',
        googleMap: 'https://maps.google.com/maps?q=' + encodeURIComponent('서울특별시 서대문구 연세로 8-1 버티고빌딩 11층') + '&z=15&output=embed',
        naverMap: 'https://map.naver.com/p/search/' + encodeURIComponent('서울특별시 서대문구 연세로 8-1 버티고빌딩 11층'),
        images: FACILITY_IMAGES.gsc
      };

  const mapSrc = selectedMapType === 'google' ? c.googleMap : c.naverMap;

  const photos = c.images.map(img => {
    const style = img.url ? `style="background-image:url('${img.url}')"` : '';
    return `<div class="facility-photo" ${style}><span>${img.title}</span></div>`;
  }).join('');

  document.getElementById('centerContent').innerHTML = `
    <div class="card">
      <h2>${c.title}</h2>
      <p>${c.desc1}</p>
      <p>${c.desc2}</p>

      <div class="button-row">
        <a class="primary" href="${c.homepage}" target="_blank">홈페이지 바로가기</a>
      </div>

      <h3>🖼 시설 소개</h3>
      <div class="facility-grid">${photos}</div>

      <h3>📍 오시는 길</h3>
      <p>${c.address}</p>

      <div class="button-row">
        <button type="button" class="${selectedMapType === 'google' ? 'primary' : 'secondary'}" id="googleBtn">구글지도 보기</button>
        <button type="button" class="${selectedMapType === 'naver' ? 'primary' : 'secondary'}" id="naverBtn">네이버지도 보기</button>
      </div>

      <div class="map-box">
        <iframe class="map-frame" src="${mapSrc}" loading="lazy"></iframe>
      </div>

      <p style="font-size:13px;color:#6b7280;">
        ※ 네이버 지도는 보안정책에 따라 일부 브라우저에서 iframe 표시가 제한될 수 있습니다.
      </p>
    </div>
  `;

  document.getElementById('googleBtn').addEventListener('click', function () {
    selectedMapType = 'google';
    renderCenterContent();
  });

  document.getElementById('naverBtn').addEventListener('click', function () {
    selectedMapType = 'naver';
    renderCenterContent();
  });
}

function renderTraining() {
  document.getElementById('training').innerHTML = `
    <h1>📚 훈련신청</h1>

    <div class="tabs">
      <button type="button" class="tab-btn ${selectedCategory === 'AX일반훈련' ? 'active' : ''}" data-cat="AX일반훈련">📘 AX 일반훈련</button>
      <button type="button" class="tab-btn ${selectedCategory === 'AX전문훈련' ? 'active' : ''}" data-cat="AX전문훈련">🧪 AX 전문훈련</button>
      <button type="button" class="tab-btn ${selectedCategory === 'AX확산행사' ? 'active' : ''}" data-cat="AX확산행사">🎤 AX 확산행사</button>
    </div>

    <div id="courseList"></div>
  `;

  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', function () {
      selectedCategory = btn.getAttribute('data-cat');
      selectedCourseId = '';
      renderTraining();
    });
  });

  renderCourseList();
}

function renderCourseList() {
  const courses = DATA.courses.filter(c => String(c['구분'] || '').trim() === selectedCategory);

  if (!selectedCourseId && courses.length > 0) selectedCourseId = courses[0]['과정ID'];

  if (courses.length === 0) {
    document.getElementById('courseList').innerHTML = '<div class="card">등록된 과정이 없습니다.</div>';
    return;
  }

  const course = courses.find(c => c['과정ID'] === selectedCourseId) || courses[0];

  const courseButtons = courses.map(c => `
    <button type="button" class="tab-btn ${course['과정ID'] === c['과정ID'] ? 'active' : ''}" data-course="${c['과정ID']}">
      📋 ${c['과정명']}
    </button>
  `).join('');

  const curriculum = DATA.curriculum
    .filter(r => r['과정ID'] === course['과정ID'])
    .sort((a, b) => Number(a['정렬순서']) - Number(b['정렬순서']));

  let totalHours = 0;
  let curriculumRows = '';

  curriculum.forEach((row, index) => {
    const hour = parseFloat(String(row['시간'] || '0').replace(/[^0-9.]/g, ''));
    if (!isNaN(hour)) totalHours += hour;

    const currentDay = row['일차'] || '';
    const prevDay = index > 0 ? curriculum[index - 1]['일차'] : null;

    curriculumRows += '<tr>';

    if (currentDay !== prevDay) {
      const rowSpan = curriculum.filter(x => x['일차'] === currentDay).length;
      curriculumRows += `<td rowspan="${rowSpan}">${currentDay}</td>`;
    }

    curriculumRows += `
      <td>${row['주제'] || ''}</td>
      <td class="detail-text">${row['세부내용'] || ''}</td>
      <td>${row['시간'] || ''}</td>
    </tr>`;
  });

  if (curriculum.length > 0) {
    curriculumRows += `<tr class="total-row"><td colspan="3">총 훈련시간</td><td>${totalHours}</td></tr>`;
  }

  const sessionRows = DATA.sessions
    .filter(s => s['과정ID'] === course['과정ID'])
    .map(s => {
      const applyPeriod = s['신청시작일'] || s['신청마감일']
        ? `${s['신청시작일'] || ''} ~ ${s['신청마감일'] || ''}`
        : '-';

      return `
        <tr>
          <td>${s['회차'] || ''}회차</td>
          <td>${s['시작일'] || ''} ~ ${s['종료일'] || ''}</td>
          <td>${s['시간표기'] || ''}</td>
          <td>${applyPeriod}</td>
          <td><span class="badge">${s['상태'] || '모집중'}</span></td>
          <td><button type="button" class="primary" data-apply="${s['회차ID']}">신청하기</button></td>
        </tr>`;
    }).join('');

  document.getElementById('courseList').innerHTML = `
    <div class="tabs">${courseButtons}</div>

    <h2>🧾 훈련개요</h2>
    <div class="card">
      <h2>${course['과정명']}</h2>

      <div class="table-wrap">
        <table class="info-table">
          <tbody>
            <tr><th>훈련시간</th><td class="detail-text">${course['훈련시간'] || ''}</td></tr>
            <tr><th>정원</th><td class="detail-text">${course['정원'] || ''}</td></tr>
            <tr><th>훈련장소</th><td class="detail-text">${course['훈련장소'] || ''}</td></tr>
            <tr><th>운영기관</th><td class="detail-text">${course['운영기관'] || ''}</td></tr>
            <tr><th>훈련대상</th><td class="detail-text">${course['훈련대상'] || ''}</td></tr>
            <tr><th>사전지식</th><td class="detail-text">${course['사전지식'] || ''}</td></tr>
            <tr><th>훈련목표</th><td class="detail-text">${course['훈련목표'] || ''}</td></tr>
            <tr><th>특전사항</th><td class="detail-text">${course['특전사항'] || ''}</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <h2>📋 커리큘럼</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>일차</th>
            <th>주제</th>
            <th>세부내용</th>
            <th>시간</th>
          </tr>
        </thead>
        <tbody>${curriculumRows || '<tr><td colspan="4">등록된 커리큘럼이 없습니다.</td></tr>'}</tbody>
      </table>
    </div>

    <h2>📝 회차별 신청</h2>
    <div class="table-wrap">
      <table class="session-table">
        <thead>
          <tr>
            <th>회차</th>
            <th>교육기간</th>
            <th>시간</th>
            <th>모집기간</th>
            <th>모집상태</th>
            <th>신청하기</th>
          </tr>
        </thead>
        <tbody>${sessionRows || '<tr><td colspan="6">등록된 회차가 없습니다.</td></tr>'}</tbody>
      </table>
    </div>
  `;

  document.querySelectorAll('[data-course]').forEach(btn => {
    btn.addEventListener('click', function () {
      selectedCourseId = btn.getAttribute('data-course');
      renderCourseList();
    });
  });

  document.querySelectorAll('[data-apply]').forEach(btn => {
    btn.addEventListener('click', function () {
      openApply(btn.getAttribute('data-apply'));
    });
  });
}

function renderPartners() {
  document.getElementById('partners').innerHTML = `
    <h1>🤝 협약기업</h1>

    <div class="card">
      <h2>📌 협약안내</h2>
      <p>협약기업은 AI 특화 공동훈련센터와 협약을 체결한 기업입니다.</p>
      <a class="primary" href="#" target="_blank">협약서류 다운로드</a>
    </div>

    <div class="card">
      <h2>🔎 협약기업 리스트 확인</h2>
      <input id="partnerSearch" placeholder="회사명을 검색하세요">
      <div id="partnerTable"></div>
    </div>
  `;

  document.getElementById('partnerSearch').addEventListener('input', function () {
    partnerPage = 1;
    renderPartnerTable();
  });

  renderPartnerTable();
}

function renderPartnerTable() {
  const keyword = document.getElementById('partnerSearch')
    ? document.getElementById('partnerSearch').value
    : '';

  const list = DATA.partners.filter(p =>
    String(p['기업명'] || '').includes(keyword)
  );

  const totalPage = Math.max(1, Math.ceil(list.length / pageSize));
  const start = (partnerPage - 1) * pageSize;
  const end = partnerPage * pageSize;

  const rows = list.slice(start, end).map(p => `
    <tr>
      <td>${p['기업명'] || ''}</td>
      <td>${p['업종'] || ''}</td>
      <td>${p['상시근로자수'] || ''}</td>
      <td>${p['구분'] || ''}</td>
      <td>${p['협약상태'] || ''}</td>
    </tr>
  `).join('');

  document.getElementById('partnerTable').innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>기업명</th>
            <th>업종</th>
            <th>상시근로자수</th>
            <th>구분</th>
            <th>협약상태</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="5">검색 결과가 없습니다.</td></tr>'}</tbody>
      </table>
    </div>

    <div class="button-row">
      <button type="button" class="secondary" id="prevPartner">이전</button>
      <span>${partnerPage} / ${totalPage}</span>
      <button type="button" class="secondary" id="nextPartner">다음</button>
    </div>
  `;

  document.getElementById('prevPartner').addEventListener('click', function () {
    partnerPage = Math.max(1, partnerPage - 1);
    renderPartnerTable();
  });

  document.getElementById('nextPartner').addEventListener('click', function () {
    partnerPage = Math.min(totalPage, partnerPage + 1);
    renderPartnerTable();
  });
}

function renderNotice() {
  document.getElementById('notice').innerHTML = `
    <h1>📋 공지사항</h1>

    <div class="tabs">
      <button type="button" class="tab-btn ${selectedNotice === '공지사항' ? 'active' : ''}" data-notice="공지사항">📢 공지사항</button>
      <button type="button" class="tab-btn ${selectedNotice === 'FAQ' ? 'active' : ''}" data-notice="FAQ">❓ FAQ</button>
      <button type="button" class="tab-btn ${selectedNotice === '문의하기' ? 'active' : ''}" data-notice="문의하기">✉️ 문의하기</button>
    </div>

    <div id="noticeContent"></div>
  `;

  document.querySelectorAll('[data-notice]').forEach(btn => {
    btn.addEventListener('click', function () {
      selectedNotice = btn.getAttribute('data-notice');
      renderNotice();
    });
  });

  renderNoticeContent();
}

function renderNoticeContent() {
  if (selectedNotice === '공지사항') {
    const html = DATA.notices.map(n => `
      <div class="card">
        <span class="badge">${n['상단고정'] === 'Y' ? '중요' : '공지'}</span>
        <h3>${n['제목'] || ''}</h3>
        <p>${n['작성일'] || ''}</p>
        <p class="detail-text">${n['내용'] || ''}</p>
      </div>
    `).join('');

    document.getElementById('noticeContent').innerHTML =
      html || '<div class="card">등록된 공지사항이 없습니다.</div>';
    return;
  }

  if (selectedNotice === 'FAQ') {
    const faq = DATA.faq.map(f => `
      <div class="card">
        <button type="button" class="secondary faq-btn" data-faq="${f['FAQID']}">
          Q. ${f['질문'] || ''}
        </button>
        <p id="faq-${f['FAQID']}" class="detail-text" style="display:none;">
          A. ${f['답변'] || ''}
        </p>
      </div>
    `).join('');

    document.getElementById('noticeContent').innerHTML =
      faq || '<div class="card">등록된 FAQ가 없습니다.</div>';

    document.querySelectorAll('.faq-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const el = document.getElementById('faq-' + btn.getAttribute('data-faq'));
        if (el) {
          el.style.display = el.style.display === 'none' ? 'block' : 'none';
        }
      });
    });

    return;
  }

  const inquiries = DATA.inquiries.map(q => `
    <div class="card">
      <h3>${q['문의제목'] || ''}</h3>
      <p>${q['문의내용'] || ''}</p>
      <p><b>답변:</b> ${q['답변'] || '답변 대기중입니다.'}</p>
    </div>
  `).join('');

  document.getElementById('noticeContent').innerHTML = `
    <div class="card">
      <h2>✉️ 문의 접수하기</h2>
      <input id="inqTitle" placeholder="문의제목">
      <input id="inqName" placeholder="성함">
      <input id="inqPhone" placeholder="연락처">
      <input id="inqEmail" placeholder="이메일">
      <textarea id="inqContent" placeholder="문의내용"></textarea>
      <button type="button" class="primary" id="submitInquiry">문의 접수하기</button>
    </div>

    <h2>공개 문의 리스트</h2>
    ${inquiries || '<div class="card">공개된 문의가 없습니다.</div>'}
  `;

  document.getElementById('submitInquiry').addEventListener('click', submitInquiryForm);
}

function openApply(sessionId) {
  const session = DATA.sessions.find(s => s['회차ID'] === sessionId);

  if (!session) {
    alert('회차 정보를 찾을 수 없습니다.');
    return;
  }

  const course = DATA.courses.find(c => c['과정ID'] === session['과정ID']);

  if (!course) {
    alert('과정 정보를 찾을 수 없습니다.');
    return;
  }

  const modal = document.getElementById('modal');
  modal.classList.add('active');

  modal.innerHTML = `
    <div class="modal-box">
      <h2>교육신청</h2>
      <p><b>${course['과정명']}</b></p>
      <p>${session['회차']}회차 / ${session['시작일']} ~ ${session['종료일']}</p>

      <input id="name" placeholder="이름">
      <input id="phone" placeholder="핸드폰번호">
      <input id="rrn" placeholder="주민등록번호 13자리">
      <input id="email" placeholder="이메일 주소">
      <input id="companyTel" placeholder="회사 전화번호">
      <input id="company" placeholder="소속 기업">
      <input id="department" placeholder="소속 부서">
      <input id="position" placeholder="직위">
      <textarea id="motivation" placeholder="지원동기"></textarea>

      <label>재직증명서 업로드</label>
      <input id="file" type="file">

      <div class="button-row">
        <button type="button" class="primary" id="submitApply">제출하기</button>
        <button type="button" class="secondary" id="closeModal">닫기</button>
      </div>
    </div>
  `;

  document.getElementById('closeModal').addEventListener('click', closeModal);

  document.getElementById('submitApply').addEventListener('click', function () {
    submitApply(sessionId);
  });
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

function submitApply(sessionId) {
  const session = DATA.sessions.find(s => s['회차ID'] === sessionId);
  const course = DATA.courses.find(c => c['과정ID'] === session['과정ID']);
  const fileInput = document.getElementById('file');

  const form = {
    action: 'submitApplication',
    sessionId: sessionId,
    courseTitle: course['과정명'],
    round: session['회차'],
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    rrn: document.getElementById('rrn').value,
    email: document.getElementById('email').value,
    companyTel: document.getElementById('companyTel').value,
    company: document.getElementById('company').value,
    department: document.getElementById('department').value,
    position: document.getElementById('position').value,
    motivation: document.getElementById('motivation').value
  };

  if (!form.name || !form.phone || !form.rrn || !form.email || !form.company) {
    alert('이름, 핸드폰번호, 주민등록번호, 이메일, 소속기업은 필수입니다.');
    return;
  }

  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      form.fileName = file.name;
      form.fileMimeType = file.type;
      form.fileBase64 = e.target.result.split(',')[1];
      saveApplication(form);
    };

    reader.readAsDataURL(file);
  } else {
    saveApplication(form);
  }
}

function saveApplication(form) {
  fetch(APPS_SCRIPT_API_URL, {
    method: 'POST',
    body: JSON.stringify(form)
  })
    .then(res => res.json())
    .then(result => {
      alert(result.message || '신청이 접수되었습니다.');
      closeModal();
    })
    .catch(error => {
      console.error(error);
      alert('신청 저장 중 오류가 발생했습니다.');
    });
}

function submitInquiryForm() {
  const form = {
    action: 'submitInquiry',
    title: document.getElementById('inqTitle').value,
    name: document.getElementById('inqName').value,
    phone: document.getElementById('inqPhone').value,
    email: document.getElementById('inqEmail').value,
    content: document.getElementById('inqContent').value
  };

  if (!form.title || !form.name || !form.phone || !form.email || !form.content) {
    alert('문의 정보를 모두 입력해주세요.');
    return;
  }

  fetch(APPS_SCRIPT_API_URL, {
    method: 'POST',
    body: JSON.stringify(form)
  })
    .then(res => res.json())
    .then(result => {
      alert(result.message || '문의가 접수되었습니다.');
      location.reload();
    })
    .catch(error => {
      console.error(error);
      alert('문의 저장 중 오류가 발생했습니다.');
    });
}
