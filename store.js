// 자료를 담아 두는 곳.
// 지금은 연습 모드: 모든 내용이 이 브라우저(localStorage)에만 저장된다.
// 실제 서버(구글 로그인 + 데이터베이스)를 붙일 때는 이 파일이 맡은 일을 서버로 옮긴다.
const KEY = 'ibarts_demo_v2';
const ago = (days) => new Date(Date.now() - days * 86400000).toISOString();
export const newId = (p) => p + Math.random().toString(36).slice(2, 9);

// MYP 예술 평가기준 (각 0~8점)
export const MYP_CRITERIA = [
  { key: 'A', name: '탐구하기', max: 8 },
  { key: 'B', name: '발전시키기', max: 8 },
  { key: 'C', name: '창작·실연하기', max: 8 },
  { key: 'D', name: '평가하기', max: 8 },
];

// 연습용 그림 (실제 학생 작품이 아니라 도형으로 만든 자리 표시)
export function art(i) {
  const P = [['#F4E9D8', '#C8553D', '#28536B'], ['#E8EEF2', '#F2A541', '#3A5A40'], ['#F7F3E3', '#6F1D1B', '#BB9457'], ['#EAE4F2', '#3D348B', '#E6AF2E'], ['#101010', '#FF4B1F', '#F2F2F2'], ['#F6D7E3', '#1B32C8', '#F4E285']];
  const [a, b, c] = P[i % P.length];
  const g = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1][i % 12];
  const shapes = [
    `<circle cx='150' cy='130' r='78' fill='${b}'/><rect x='190' y='95' width='150' height='150' fill='${c}' opacity='.88'/>`,
    `<rect x='40' y='40' width='140' height='220' fill='${b}'/><rect x='210' y='40' width='150' height='100' fill='${c}'/><circle cx='285' cy='210' r='48' fill='${b}' opacity='.8'/>`,
    `<path d='M0 300 L150 60 L300 300Z' fill='${b}'/><path d='M140 300 L290 110 L400 300Z' fill='${c}' opacity='.9'/><circle cx='320' cy='70' r='34' fill='${b}'/>`,
    `<rect x='30' y='170' width='340' height='36' fill='${c}'/><rect x='30' y='110' width='240' height='36' fill='${b}'/><rect x='30' y='50' width='150' height='36' fill='${c}'/><circle cx='320' cy='95' r='44' fill='${b}'/>`,
  ][g];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='${a}'/>${shapes}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
function seed() {
  const T = (id, name, schoolId, subjects, programmes, extra = {}) => ({
    id, name, email: id.replace('u_', '') + '@example.com', schoolId, schoolText: '', subjects, programmes,
    intro: '', status: 'approved', role: 'teacher', rejectNote: '', at: ago(30), ...extra,
  });
  const sc = (vals, memo, d) => ({ vals: { A: vals[0], B: vals[1], C: vals[2], D: vals[3] }, memo, at: ago(d) });
  return {
    v: 1,
    me: null,
    schools: [{ id: 's1', name: '가람중학교' }, { id: 's2', name: '나래중학교' }, { id: 's3', name: '다온고등학교' }],
    users: [
      T('u_admin', '관리자(나)', 's1', ['시각예술'], ['MYP'], { role: 'admin' }),
      T('u_b', '이서연', 's2', ['시각예술'], ['MYP']),
      T('u_c', '한지우', 's3', ['시각예술'], ['MYP', 'DP']),
      T('u_d', '문가은', 's1', ['음악'], ['MYP']),
      T('u_new', '', null, [], [], { status: 'new', email: 'saebom@example.com', at: ago(0) }),
      T('u_p1', '정하람', null, ['연극'], ['MYP'], { status: 'pending', schoolText: '나래중학교', intro: '이서연 선생님 소개로 왔습니다. 연극 단원 평가를 함께 보고 싶어요.', at: ago(1) }),
      T('u_p2', '오윤슬', null, ['시각예술'], ['PYP'], { status: 'pending', schoolText: '바름초등학교', intro: 'IB 후보학교 미술 담당입니다. 연수에서 안내받았어요.', at: ago(0) }),
    ],
    posts: [
      { id: 'p1', cat: '질문', title: '평가기준 B 근거로 과정 포트폴리오를 어디까지 받으시나요?', body: '스케치와 실험 기록을 모두 받으니 양이 너무 많아져서요.\n다른 학교는 분량을 어떻게 정하시는지 궁금합니다.', by: 'u_b', at: ago(2), comments: [{ by: 'u_c', body: '저희는 핵심 장면 6쪽으로 제한하고, 고른 이유를 한 줄씩 쓰게 합니다.', at: ago(1) }] },
      { id: 'p2', cat: '연수·행사', title: '겨울방학 예술과 단원 설계 모임 제안', body: '1월 둘째 주에 온라인으로 단원 설계안을 서로 봐 주는 모임을 열면 어떨까요?', by: 'u_c', at: ago(4), comments: [] },
      { id: 'p3', cat: '자유', title: '처음 인사드립니다', body: '올해 처음 MYP 음악을 맡았습니다. 잘 부탁드립니다.', by: 'u_d', at: ago(6), comments: [] },
    ],
    materials: [
      { id: 'm1', title: '자화상: 나를 이루는 것들', subject: '시각예술', programme: 'MYP', grade: '3학년', unit: '정체성', desc: '탐구 질문, 8차시 흐름, 과정 기록 양식이 들어 있습니다.', link: 'https://drive.google.com/', scope: 'public', by: 'u_b', at: ago(3), taken: ['u_c'], comments: [] },
      { id: 'm2', title: '소리 풍경 만들기', subject: '음악', programme: 'MYP', grade: '1학년', unit: '공간과 소리', desc: '학교 주변 소리를 채집해 짧은 곡으로 구성하는 단원입니다.', link: 'https://drive.google.com/', scope: 'school', by: 'u_d', at: ago(5), taken: [], comments: [] },
      { id: 'm3', title: '비교 연구 안내 자료', subject: '시각예술', programme: 'DP', grade: '고2', unit: '비교 연구', desc: '작품 고르는 기준과 분석 틀을 정리한 발표 자료입니다.', link: 'https://drive.google.com/', scope: 'public', by: 'u_c', at: ago(8), taken: [], comments: [] },
      { id: 'm5', title: '색면으로 말하기', subject: '시각예술', programme: 'MYP', grade: '1학년', unit: '색과 감정', desc: '색면 추상으로 감정을 표현하는 6차시 수업입니다. 활동지와 평가 과제 안내가 들어 있습니다.', link: 'https://drive.google.com/', scope: 'public', by: 'u_admin', at: ago(1), taken: [], comments: [] },
      { id: 'm6', title: '교실 속 즉흥 연극', subject: '연극', programme: 'MYP', grade: '2학년', unit: '관계', desc: '짧은 즉흥 장면으로 인물 관계를 탐구하는 활동 모음입니다.', link: 'https://drive.google.com/', scope: 'all', by: 'u_c', at: ago(2), taken: [], comments: [] },
      { id: 'm4', title: '내년 판화 단원 초안', subject: '시각예술', programme: 'MYP', grade: '2학년', unit: '반복과 변주', desc: '아직 다듬는 중이라 나만 보는 자료로 둡니다.', link: '', scope: 'me', by: 'u_admin', at: ago(1), taken: [], comments: [] },
    ],
    rooms: [
      {
        id: 'r1', title: 'MYP 3학년 자화상 단원 교차 검토', kind: 'cross', schools: ['s1', 's2', 's3'], subject: '시각예술', programme: 'MYP',
        criteria: MYP_CRITERIA, by: 'u_b', at: ago(7),
        works: [
          { id: 'w1', code: '작품 01', img: art(0), link: '', note: '아크릴, 과정 기록 6쪽 포함', by: 'u_admin', at: ago(6), scores: { u_b: sc([6, 5, 6, 5], '탐구 근거가 구체적임', 3), u_c: sc([5, 5, 7, 4], '성찰이 결과 설명에 머묾', 2) }, agreed: null },
          { id: 'w2', code: '작품 02', img: art(1), link: '', note: '혼합 매체', by: 'u_b', at: ago(6), scores: { u_b: sc([7, 6, 7, 6], '재료 실험이 충분함', 5), u_c: sc([5, 6, 5, 6], '탐구가 작가 조사에 그침', 3), u_admin: sc([6, 6, 6, 5], '', 2) }, agreed: null },
          { id: 'w3', code: '작품 03', img: art(2), link: '', note: '콜라주', by: 'u_c', at: ago(6), scores: { u_b: sc([4, 5, 5, 4], '', 5), u_c: sc([4, 4, 5, 4], '', 5), u_admin: sc([4, 5, 5, 3], '', 4) }, agreed: { vals: { A: 4, B: 5, C: 5, D: 4 }, memo: 'B는 실험 기록이 3회 이상이라 5로 합의. D는 구체적 개선점이 있어 4.', by: 'u_b', at: ago(2) } },
        ],
      },
      {
        id: 'r2', title: '가람중 1학기 음악 수행 표준화', kind: 'school', schools: ['s1'], subject: '음악', programme: 'MYP',
        criteria: MYP_CRITERIA, by: 'u_d', at: ago(3),
        works: [{ id: 'w4', code: '작품 01', img: art(3), link: 'https://drive.google.com/', note: '연주 영상은 링크로 확인', by: 'u_d', at: ago(3), scores: {}, agreed: null }],
      },
    ],
    notes: [
      { id: 'n1', title: '2학기 평가 돌아보기', body: '기준 D 과제가 감상문처럼 흘렀다.\n다음에는 자기 작품의 개선점을 먼저 쓰게 하기.', by: 'u_admin', at: ago(2), sharedWith: [] },
      { id: 'n2', title: '교차 검토 진행 순서 메모', body: '작품 올리기 → 각자 채점 → 차이 큰 기준부터 이야기 → 합의 기록', by: 'u_b', at: ago(5), sharedWith: ['u_admin'] },
    ],
  };
}

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) return s;
  } catch { /* 저장된 내용이 깨졌으면 처음 상태로 */ }
  return seed();
}

export let db = read();

// 실제 서버에서 받은 자료로 바꿔 끼운다 (server.js 의 snapshot)
export function use(next) { db = next; }

// 저장. 공간이 모자라면 false
export function commit() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch { return false; }
}

export function reset() {
  localStorage.removeItem(KEY);
  db = seed();
  commit();
}
