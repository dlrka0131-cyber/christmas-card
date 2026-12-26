// 카드 저장소 (Firebase turtle-coding 프로젝트의 xmascards 모음)
(function () {
  const cfg = {
    apiKey: 'AIzaSyAhg3BDuDCz-AfRtS87De1hv8gfZgzmCv8',
    authDomain: 'turtle-coding.firebaseapp.com',
    projectId: 'turtle-coding',
    storageBucket: 'turtle-coding.firebasestorage.app',
    messagingSenderId: '198857698614',
    appId: '1:198857698614:web:d9efa609440752a848d797'
  };
  let db = null;
  const fs = () => { if (!db) { if (!firebase.apps.length) firebase.initializeApp(cfg); db = firebase.firestore(); } return db; };
  const COL = 'xmascards';
  // 짐작할 수 없는 16자리 카드 번호
  function newId() {
    const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', a = new Uint32Array(16);
    crypto.getRandomValues(a); return Array.from(a, n => ch[n % ch.length]).join('');
  }
  window.STORE = {
    newId,
    save: (id, card) => fs().collection(COL).doc(id).set({ ...card, updated: firebase.firestore.FieldValue.serverTimestamp() }),
    get: async id => { const d = await fs().collection(COL).doc(id).get(); return d.exists ? d.data() : null; },
    list: async () => (await fs().collection(COL).get()).docs.map(d => ({ id: d.id, ...d.data() })),
    // 새 카드가 들어오면 바로 알려 줌 (돌려주는 함수를 부르면 그만 지켜봄)
    watch: (onCards, onError) => fs().collection(COL).onSnapshot(q => onCards(q.docs.map(d => ({ id: d.id, ...d.data() }))), onError),
    remove: id => fs().collection(COL).doc(id).delete(),
    auth: () => { fs(); return firebase.auth(); },
    viewUrl: id => new URL('view.html?c=' + id, location.href).href
  };
})();
