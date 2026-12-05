// 화면 안에서 묻는 창. 브라우저의 confirm 창은 일부 환경(앱 안의 브라우저 등)에서 뜨지 않아 "취소"로 처리되므로 쓰지 않는다.
//   sure(물음) → 버튼을 누른 자리에서 `if (sure('지울까요?')) 지우기();` 처럼 쓴다.
//                처음에는 창을 띄우고 false 를 돌려준다. 창에서 "확인"을 누르면 같은 버튼을 한 번 더 눌러 주고, 그때 true 를 돌려준다.
let pass = false, last = null;
document.addEventListener('click', (e) => { if (!e.target.closest?.('dialog.ask')) last = e.target.closest?.('button, a, [data-act]') ?? e.target; }, true);

export function sure(message) {
  if (pass) { pass = false; return true; }
  const el = last;
  const d = document.createElement('dialog');
  d.className = 'ask';
  const p = document.createElement('p'); p.textContent = message;
  const row = document.createElement('div'); row.className = 'row';
  const btn = (text, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm ' + cls; b.textContent = text; b.onclick = () => { d.close(); d.remove(); fn?.(); }; row.append(b); return b; };
  btn('취소', 'ghost');
  const ok = btn('확인', '', () => { pass = true; try { el?.click(); } finally { pass = false; } });
  d.append(p, row);
  d.addEventListener('cancel', () => d.remove());   // Esc
  document.body.append(d);
  d.showModal(); ok.focus();
  return false;
}
