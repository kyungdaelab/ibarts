// IB 예술교류 설정. 여기 값만 바꾸면 된다.

// 화면 왼쪽 위에 보이는 이름 (임시 이름, 자유롭게 바꾸면 된다)
export const SITE_NAME = 'IB 예술교류';

// 가입할 때 고르는 담당 과목과 프로그램
export const SUBJECTS = ['시각예술', '음악', '연극', '무용', '미디어', '통합예술'];
export const PROGRAMMES = ['PYP', 'MYP', 'DP'];

// 교류 게시판 말머리
export const CATEGORIES = ['자유', '질문', '연수·행사'];

// ───────── 서버 연결 ─────────
// 가상미술관과 같은 Supabase 프로젝트를 쓴다 (표와 함수 이름은 ia_ 로 시작해서 따로 논다).
// 여기 적는 열쇠는 공개용이라 사이트에 들어 있어도 된다. 비밀 열쇠(service_role)는 절대 적지 않는다.
export const SERVER = {
  url: 'https://tizvsfquglhefuhqjzdp.supabase.co',
  key: 'sb_publishable_0adsPL0-oozb4GWTbGfHCw_taSuQ9wy',
};

// ───────── 소개 화면 ─────────
// 로그인 없이 누구나 보는 화면이다. 아래 글을 선생님 내용으로 바꿔 적으면 된다.
// 공개하고 싶지 않은 항목은 '' 로 비워 두면 화면에서 빠진다.
export const PROFILE = {
  name: '경대쌤',
  role: '미술',
  school: '전북특별자치도 회현중학교(MYP)',
  statement: '',   // 수업에서 중요하게 여기는 것 (적으면 화면에 나온다)
  history: [],     // 이력: ['연도', '내용'] 한 줄에 하나씩 (적으면 화면에 나온다)
  // 연락 방법. 이메일은 광고 메일 수집 프로그램이 못 읽게 @ 앞뒤를 나눠 적는다: ['아이디', '주소']
  // 문의 양식을 쓸 때는 링크를 그대로 적는다: 'https://...'
  contact: ['kyungdaelab', 'gmail.com'],
};
// ───────── 수업 도구 화면 ─────────
// 직접 만든 게임과 사이트. link 를 비워 두면 "준비 중"으로 보인다. img 는 카드에 보이는 실제 화면 사진(tools 폴더), 없으면 도형 그림이 들어간다.
export const TOOLS = [
  { title: '가상미술관', kind: '전시', desc: '학생 작품을 3D 전시실에 걸고, 링크나 QR로 들어와 함께 감상합니다.', link: 'https://kyungdaelab.github.io/museum/', img: 'tools/museum.jpg' },
  { title: '움직이는 교실', kind: '몸으로 하는 게임', desc: '카메라 앞에서 몸을 움직여 벽을 통과하고 퀴즈를 푸는 활동입니다.', link: 'https://kyungdaelab.github.io/museum/play/', img: 'tools/play.jpg' },
  { title: '와르르 아트', kind: '보드게임', desc: '기우는 판 위에 점을 놓으며 조형요소와 원리를 익힙니다.', link: 'https://kyungdaelab.github.io/museum/waruru/', img: 'tools/waruru.jpg' },
  { title: '탐구 홀덤', kind: '카드게임', desc: '주요 개념과 맥락 카드를 모아 탐구 진술문을 만들어 봅니다.', link: '' },
  { title: 'IB 전사', kind: '게임', desc: '학습자상 전사와 학습 접근 방법 무기로 살아남는 2D 게임입니다.', link: '' },
  // group: 'pick' 은 다른 곳에서 만든 추천 도구(에듀테크). 수업 도구 화면 아래쪽 '추천 도구'에 놓인다.
  { group: 'pick', title: '구글 아트 앤 컬처', kind: '감상', desc: '세계 미술관의 작품을 크게 확대해 보고, 전시실을 걸어 다니듯 둘러봅니다.', link: 'https://artsandculture.google.com/' },
  { group: 'pick', title: '크롬 뮤직 랩', kind: '음악', desc: '리듬, 화음, 선율을 눈으로 보며 만들어 보는 음악 실험 도구입니다.', link: 'https://musiclab.chromeexperiments.com/' },
  { group: 'pick', title: '캔바', kind: '디자인', desc: '포스터, 발표 자료, 영상을 쉽게 만들고 학생과 함께 편집합니다.', link: 'https://www.canva.com/' },
  { group: 'pick', title: '패들렛', kind: '협업 게시판', desc: '학생 작품과 생각을 한 벽에 모아 서로 보고 댓글을 답니다.', link: 'https://padlet.com/' },
  { group: 'pick', title: '포토피아', kind: '이미지 편집', desc: '설치 없이 브라우저에서 쓰는 사진 편집 도구입니다.', link: 'https://www.photopea.com/' },
];