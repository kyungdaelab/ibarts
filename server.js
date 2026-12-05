// 실제 서버(Supabase)와 주고받는 곳. 연습 모드에서는 이 파일을 쓰지 않는다.
// 표를 직접 읽지 않고, db/0001_ibarts.sql 에 있는 ia_… 함수만 부른다.
import { SERVER } from './config.js';

let sb = null;

export async function connect() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  // 가상미술관과 같은 주소(kyungdaelab.github.io)를 쓰므로, 로그인 정보가 서로 섞이지 않게 저장 이름을 따로 둔다
  sb = createClient(SERVER.url, SERVER.key, { auth: { storageKey: 'ibarts-auth', flowType: 'pkce', persistSession: true, detectSessionInUrl: true } });
  await sb.auth.getSession();   // 구글에서 막 돌아왔다면 여기서 로그인이 마무리된다
}

export async function call(fn, args) {
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(error.message || '잠시 뒤에 다시 해 주세요');
  return data;
}

export const signIn = () => sb.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } },
});
export const signOut = () => sb.auth.signOut({ scope: 'local' });

// 사진 올리기. 저장된 자리(경로)를 돌려준다
export async function upload(bucket, folder, blob) {
  const path = `${folder}/${crypto.randomUUID()}.jpg`;
  const { error } = await sb.storage.from(bucket).upload(path, blob, { contentType: 'image/jpeg' });
  if (error) throw new Error('사진을 올리지 못했어요. 잠시 뒤에 다시 해 주세요');
  return path;
}
export const remove = (bucket, path) => sb.storage.from(bucket).remove([path]).catch(() => {});

// 내가 볼 수 있는 자료를 한 번에 받아, 화면이 쓰는 모양(store.js 의 db 와 같은 모양)으로 맞춘다
export async function snapshot() {
  const s = await call('ia_snapshot');
  const me = s.me;
  if (me && !s.users.some((u) => u.id === me.id)) {   // 로그인만 하고 아직 가입 정보를 안 낸 사람
    s.users.push({ name: '', schoolId: null, schoolText: '', subjects: [], programmes: [], intro: '', role: 'teacher', rejectNote: '', at: new Date().toISOString(), ...me });
  }
  s.me = me ? me.id : null;
  for (const m of s.materials) {   // 표지 사진: 누구나 볼 수 있는 주소
    m.imgPath = m.img;
    m.img = m.img ? `${SERVER.url}/storage/v1/object/public/ia-covers/${m.img}` : '';
  }
  // 표준화 작품 사진: 참여 교사에게만 한 시간 동안 열리는 주소
  const works = s.rooms.flatMap((r) => r.works).filter((w) => w.img);
  if (works.length) {
    const { data } = await sb.storage.from('ia-works').createSignedUrls(works.map((w) => w.img), 3600);
    works.forEach((w, i) => { w.imgPath = w.img; w.img = data?.[i]?.signedUrl || ''; });
  }
  // 수업 도구. db/0004_tools.sql 을 실행하기 전이면 건너뛰고, 화면은 config.js 의 목록을 쓴다
  try {
    s.tools = (await call('ia_tools')).map((t) => (!t.img || t.img.startsWith('tools/') ? { ...t, imgPath: '' }
      : { ...t, imgPath: t.img, img: `${SERVER.url}/storage/v1/object/public/ia-covers/${t.img}` }));
  } catch { /* 아직 설치 전 */ }
  return s;
}
