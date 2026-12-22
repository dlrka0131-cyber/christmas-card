// 크리스마스 카드: 표지 클릭 → 신호 → 나·편지 나타나기 → 전구 색 바뀌기 → 별 반짝이기 → 나만의 꾸미기
(function () {
  const TB = {
    start: ['when_run', 'when_object_click', 'when_signal', 'send_signal'],
    flow: ['wait_secs', 'repeat_forever'],
    looks: ['show', 'hide', 'set_costume']
  };
  // 꾸미기: 지금까지 배운 블록 전부
  const EXT = {
    start: ['when_run', 'when_object_click', 'when_key', 'when_signal', 'send_signal', 'when_scene_start', 'start_scene'],
    flow: ['wait_secs', 'repeat_basic', 'repeat_forever', 'repeat_until', 'if_then', 'stop_code', 'create_clone', 'when_clone_start', 'delete_clone'],
    move: ['move_xy_secs', 'move_to_xy', 'move_to_obj', 'look_at', 'move_dir', 'change_x', 'change_y', 'rotate_by'],
    looks: ['show', 'hide', 'set_costume', 'change_size', 'set_size', 'add_effect', 'erase_effects'],
    judge: ['touching', 'key_pressed', 'compare'],
    calc: ['random', 'add_op']
  };
  // 덩어리마다 '지금 만드는 것'을 안내 줄 위에 보여 준다
  const part = (goal, list) => list.map(s => (s.card ? s : { ...s, goal }));

  function steps(app) {
    const g = GUIDE(app), { C, pill, obj, blk, num, drop, run, stop, final, card, idea, who } = g;
    // 팝업 하나에 한 단계: 이름표 + 한 문장 + 이번에 쓸 블록
    const pop = (badge, title, blocks = [], ok) => card({ badge, title, text: blocks.map(pill).join(''), ok });
    const cover = () => obj('card_cover'), me = () => obj('card_me'),
      lights = () => obj('card_lights'), star = () => obj('card_star');
    const opened = () => app.runtime.log.some(e => e.type === 'signal' && e.sig === 'open');
    const bright = () => app.runtime.log.some(e => e.type === 'signal' && e.sig === 'surprise');
    const LF = ['when_run', 'repeat_forever', '/DO', 'set_costume'], SF = LF;
    const G1 = '만드는 것 ① 표지를 누르면 카드가 열려요', G2 = '만드는 것 ② 어둠 속에서 전구가 반짝여요',
      G4 = '만드는 것 ③ 불이 켜지면 내가 짠! 나타나요';
    const openRun = (done, msg) => run(() => opened() ? msg : '무대의 <b>표지</b>를 눌러 보세요.', done, () => opened() ? [] : ['stage']);
    return [
      pop('오늘 만들 것', '엄마 아빠께 보낼 카드를 만들어요', [], '시작!'),

      // ---- 1. 표지 ----
      pop('1. 표지', '표지를 누르면 사라지고 "카드 열기!" 신호를 보내요', ['when_object_click', 'hide', 'send_signal']),
      ...part(G1, [
        blk(cover, ['when_object_click'], { why: '엄마 아빠가 표지를 <b>눌렀을 때</b> 할 일이에요.' }),
        blk(cover, ['when_object_click', 'hide'], { why: '표지가 사라져야 카드 속이 보여요.' }),
        blk(cover, ['when_object_click', 'hide', 'send_signal'], { why: '신호는 <b>방송</b>이에요. 다른 그림들이 이 방송을 듣고 움직여요.' }),
        openRun(() => bright(), '캄캄해졌다가 불이 켜져요!'), stop(),
      ]),

      // ---- 2. 전구 ----
      pop('2. 전구', '전구 모양이 계속 바뀌면 반짝반짝해요', ['repeat_forever', 'set_costume', 'wait_secs']),
      ...part(G2, [
        blk(lights, ['when_run'], { why: '시작하자마자 전구가 반짝여야 해요.' }),
        blk(lights, ['when_run', 'repeat_forever'], { why: '전구는 <b>멈추지 않고</b> 계속 반짝여요.' }),
        blk(lights, LF, { why: '전구는 <b>모양이 2개</b>예요. 켜지는 전구가 번갈아 바뀌어요.' }),
        blk(lights, [...LF, 'wait_secs'], { why: '조금 기다려야 바뀌는 게 눈에 보여요.' }),
        num(lights, [...LF, 'wait_secs'], 'SEC', 0.3, { why: '0.3초마다 불이 바뀌어요.' }),
        openRun(() => bright(), '캄캄한 데서 전구가 반짝이나요?'), stop(),
      ]),

      // ---- 3. 나 ----
      pop('3. 나', '불이 켜지면 "깜짝" 신호가 와요. 그때 내가 나타나요', ['when_signal', 'show']),
      ...part(G4, [
        blk(me, ['when_signal'], { why: '어둠이 사라지면 <b>깜짝</b> 신호가 와요.' }),
        drop(me, ['when_signal'], 'SIG', 'surprise', '깜짝', { why: '<b>깜짝</b> 신호를 기다려요.' }),
        blk(me, ['when_signal?SIG=surprise', 'show'], { why: '숨어 있던 내가 짠! 나타나요.' }),
        openRun(() => bright() && me() && me().visible, '불이 켜지고 내가 나타났어요!'), stop(),
      ]),
      pop('카드 완성!', '이제 마음껏 꾸며요', [], '좋아요!'),
      window.FREE ? final('크리스마스 카드', FREE.ideas(g), FREE.toolbox, { msg: FREE.msg, glow: () => [] }) : final('크리스마스 카드', [
        idea('반짝이 별', () => `${C.ADD}로 <b>반짝이 별</b>을 넣고, 전구처럼 <b>다음 모양으로 바꾸기</b>로 반짝이게 해 볼까요?`, 'set_costume'),
        idea('트리 불빛', () => `<b>트리</b>나 <b>장식볼</b>을 넣고 <b>색깔 효과</b>로 계속 색이 바뀌게 해 볼까요?`, 'add_effect'),
        idea('루돌프 달리기', () => `<b>루돌프</b>를 넣고 <b>계속 반복하기</b>로 화면을 가로질러 달리게 해 볼까요?`, 'repeat_forever'),
        idea('깜짝 선물', () => `<b>선물</b>을 넣고 눌렀을 때 <b>빙글빙글</b> 돌게 해 볼까요?`, 'when_object_click'),
        idea('눈 내리기', () => `<b>눈 결정</b>을 넣고 <b>복제본</b>으로 눈이 펑펑 내리게 해 볼까요?`, 'create_clone'),
        idea('2쪽 카드', () => `${C.PLUS}로 장면을 더 만들어서 <b>두 번째 쪽</b>을 만들어 볼까요?`)
      ], EXT, {
        msg: () => `<b>카드 완성!</b> 이제 <b>나만의 아이디어</b>로 꾸며요. 다 꾸몄으면 <b>선생님께 보내기</b>를 눌러요.`,
        glow: () => []
      })
    ];
  }

  const KIT = ['x_snowman', 'x_rudolph', 'x_tree', 'x_bell', 'x_ball', 'x_candle', 'x_heart', 'x_sparkle', 'x_ginger', 'x_flake', 'card_star', 'sock', 'gift', 'cane', 'star'];
  window.LESSON = { id: window.FREE ? 'xmascard-hi' : 'xmascard', title: '크리스마스 카드', toolbox: TB, scenes: true, kit: KIT, focus: true, steps };
})();
