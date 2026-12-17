// 크리스마스 카드: 표지 클릭 → 신호 → 나·편지 팝업 → 눈 내리기 → 나만의 꾸미기
(function () {
  const TB = {
    start: ['when_run', 'when_object_click', 'when_signal', 'send_signal'],
    flow: ['wait_secs', 'repeat_basic', 'repeat_forever', 'create_clone', 'when_clone_start', 'delete_clone'],
    move: ['move_to_xy', 'change_y'],
    looks: ['show', 'hide', 'set_size', 'change_size'],
    calc: ['random']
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

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, range, run, stop, final, card, idea, who } = g;
    const cover = () => obj('card_cover'), me = () => obj('card_me'), letter = () => obj('card_letter'), snow = () => obj('card_snow');
    const opened = () => app.runtime.log.some(e => e.type === 'signal' && e.sig === 'open');
    const BG = 'card_bg';
    const ME = ['when_signal', 'show', 'repeat_basic'], LT = ['when_signal', 'wait_secs', 'show', 'repeat_basic'];
    const CL = ['when_clone_start', 'move_to_xy', 'repeat_basic'];
    return [
      card({ bg: BG, sprites: [['card_me', 8, 14, 30], ['card_letter', 50, 16, 42, 3]], badge: '오늘 할 일', title: '엄마 아빠께 보낼 크리스마스 카드',
        text: '표지를 누르면 <b>내가 뿅!</b> 나타나고 <b>편지가 짠!</b> 펼쳐지는 카드를 코딩으로 만들어요.', ok: '시작!' }),

      // ---- 1. 표지 ----
      card({ bg: 'card_cover', badge: '먼저 할 일', title: '표지를 누르면 카드가 열려요', text: '표지를 <b>클릭하면</b> 표지가 사라지고 <b>카드 열기 신호</b>를 보내게 해요.' }),
      blk(cover, ['when_run'], { why: '시작하면 표지가 보이게 해요.' }),
      blk(cover, ['when_run', 'show']),
      blk(cover, ['when_object_click'], { why: '이제 표지를 눌렀을 때를 만들어요.' }),
      blk(cover, ['when_object_click', 'hide']),
      blk(cover, ['when_object_click', 'hide', 'send_signal']),
      run(() => opened() ? '표지가 사라졌어요!' : '무대의 <b>표지</b>를 눌러 보세요.', () => opened(), () => opened() ? [] : ['stage']), stop(),
      card({ bg: BG, sprites: [['card_me', 34, 12, 30]], badge: '잘했어요!', title: '표지가 열려요', text: '이제 <b>나</b>를 만들 차례예요. 표지에 가려 안 보이니까 표지를 <b>잠깐 숨겨요</b>.' }),
      { msg: () => `${who(cover(), '의', '의')} <b>눈 버튼</b>을 눌러서 잠깐 숨겨요. 시작하면 다시 보여요.`, check: () => cover() && !cover().visible,
        glow: () => cover() ? ['eye:' + cover().id] : [], solve: () => { cover().visible = false; app.changed(); } },

      // ---- 2. 나 ----
      card({ bg: BG, sprites: [['card_me', 34, 12, 30]], badge: '먼저 할 일', title: '내가 뿅! 나타나요', text: '처음엔 <b>작게 숨어 있다가</b>, 카드 열기 신호를 받으면 <b>점점 커지며</b> 나타나게 해요.' }),
      blk(me, ['when_run'], { why: '시작하면 나를 숨겨요.' }),
      blk(me, ['when_run', 'hide']),
      blk(me, ['when_run', 'hide', 'set_size']),
      num(me, ['when_run', 'hide', 'set_size'], 'N', 50, { what: '크기', why: '작게 시작해요.' }),
      blk(me, ['when_signal'], { why: '신호를 받으면 나타나게 해요.' }),
      blk(me, ['when_signal', 'show']),
      blk(me, ME),
      blk(me, [...ME, '/DO', 'change_size']),
      run(() => opened() ? '내가 뿅! 나타났어요!' : '무대의 <b>표지</b>를 눌러 보세요.', () => opened() && me() && me().visible && me().size >= 140, () => opened() ? [] : ['stage']), stop(),
      card({ bg: BG, sprites: [['card_me', 8, 14, 30], ['card_letter', 50, 16, 42, 3]], badge: '잘했어요!', title: '이번엔 편지가 짠!', text: '편지도 똑같이 만들어요. 대신 내가 나온 <b>다음에</b> 나오게 <b>1초 기다려요</b>.' }),

      // ---- 3. 편지 ----
      blk(letter, ['when_run'], { why: '편지도 처음엔 숨겨요.' }),
      blk(letter, ['when_run', 'hide']),
      blk(letter, ['when_run', 'hide', 'set_size']),
      blk(letter, ['when_signal'], { why: '신호를 받으면 나타나게 해요.' }),
      blk(letter, ['when_signal', 'wait_secs']),
      blk(letter, ['when_signal', 'wait_secs', 'show']),
      blk(letter, LT),
      blk(letter, [...LT, '/DO', 'change_size']),
      num(letter, [...LT, '/DO', 'change_size'], 'N', 20, { what: '크기', why: '편지는 더 크게 펼쳐져야 해요.' }),
      run(() => opened() ? '편지가 짠! 펼쳐졌어요.' : '무대의 <b>표지</b>를 눌러 보세요.', () => opened() && letter() && letter().visible && letter().size >= 200, () => opened() ? [] : ['stage']), stop(),
      card({ bg: BG, sprites: [['card_snow', 20, 20, 6], ['card_snow', 60, 40, 5], ['card_snow', 40, 70, 7], ['card_snow', 80, 18, 4]], badge: '잘했어요!', title: '이제 눈이 내려요',
        text: '눈송이를 <b>계속 복제</b>해서 하늘에서 펑펑 내리게 해요.' }),

      // ---- 4. 눈 ----
      blk(snow, ['when_run'], { why: '시작하면 눈송이를 계속 만들어요.' }),
      blk(snow, ['when_run', 'repeat_forever']),
      blk(snow, ['when_run', 'repeat_forever', '/DO', 'create_clone']),
      blk(snow, ['when_run', 'repeat_forever', '/DO', 'create_clone', 'wait_secs']),
      num(snow, ['when_run', 'repeat_forever', '/DO', 'create_clone', 'wait_secs'], 'SEC', 0.3, { why: '조금씩 자주 만들어요.' }),
      card({ bg: BG, sprites: [['card_snow', 30, 20, 7], ['card_snow', 64, 34, 6]], badge: '다음에 할 일', title: '복제본이 떨어지게 해요', text: '새로 생긴 눈송이는 <b>아무 곳</b>에서 나타나 <b>아래로</b> 떨어져요.' }),
      blk(snow, ['when_clone_start'], { why: '복제본이 생기면 움직이게 해요.' }),
      blk(snow, ['when_clone_start', 'move_to_xy']),
      blk(snow, ['when_clone_start', 'move_to_xy', '=X', 'random'], { why: 'x 자리를 아무렇게나 정해요.' }),
      range(snow, ['when_clone_start', 'move_to_xy', '=X', 'random'], -230, 230),
      num(snow, ['when_clone_start', 'move_to_xy'], 'Y', 150, { what: '<b>y</b>', why: '150은 화면 <b>맨 위</b>예요.' }),
      blk(snow, CL),
      num(snow, CL, 'COUNT', 60, { what: '반복', why: '60번 내려가요.' }),
      blk(snow, [...CL, '/DO', 'change_y']),
      num(snow, [...CL, '/DO', 'change_y'], 'N', -5, { what: '<b>y</b>', why: '빼기(-)는 <b>아래로</b>예요.' }),
      blk(snow, [...CL, 'delete_clone'], { why: '다 내려간 눈송이는 지워요.' }),
      run(() => opened() ? '눈이 펑펑 내려요!' : '표지를 눌러서 카드를 열어 봐요.', () => app.runtime.log.filter(e => e.type === 'clone').length >= 8), stop(),
      card({ bg: BG, sprites: [['card_me', 8, 14, 30], ['card_letter', 50, 16, 42, 3], ['star', 86, 6, 10], ['card_snow', 40, 10, 5]], badge: '카드 완성!', title: '이제 나만의 카드로 꾸며요',
        text: '그림을 더 넣고, 배운 블록을 <b>마음껏</b> 써서 나만의 카드를 만들어요.', ok: '좋아요!' }),
      final('크리스마스 카드', [
        idea('별 반짝이기', () => `${C.ADD}로 <b>반짝이</b>나 <b>별</b>을 넣고, <b>클릭했을 때</b> 커졌다 작아지게 해 볼까요?`, 'when_object_click'),
        idea('루돌프 달리기', () => `<b>루돌프</b>를 넣고 <b>계속 반복하기</b>로 화면을 가로질러 달리게 해 볼까요?`, 'repeat_forever'),
        idea('깜짝 선물', () => `<b>반짝반짝 신호</b>를 보내면 선물이 <b>빙글빙글</b> 돌게 해 볼까요?`, 'send_signal'),
        idea('불빛 색깔', () => `<b>색깔 효과</b>로 트리나 장식볼 색이 계속 바뀌게 해 볼까요?`, 'add_effect'),
        idea('눈 더 많이', () => `눈송이가 <b>더 많이, 더 빠르게</b> 내리게 숫자를 바꿔 볼까요?`),
        idea('2쪽 카드', () => `${C.PLUS}로 장면을 더 만들어서 <b>두 번째 쪽</b>을 만들어 볼까요?`)
      ], EXT, {
        msg: () => `<b>카드 완성!</b> 이제 <b>나만의 아이디어</b>로 꾸며요. 다 꾸몄으면 <b>선생님께 보내기</b>를 눌러요.`,
        glow: () => []
      })
    ];
  }

  const KIT = ['x_snowman', 'x_rudolph', 'x_tree', 'x_bell', 'x_ball', 'x_candle', 'x_heart', 'x_sparkle', 'x_ginger', 'x_flake', 'sock', 'gift', 'cane', 'star'];
  window.LESSON = { id: 'xmascard', title: '크리스마스 카드', toolbox: TB, scenes: true, kit: KIT, steps };
})();
