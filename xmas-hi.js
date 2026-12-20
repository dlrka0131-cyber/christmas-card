// 고학년: 따라 하기 없이 자유롭게 만드는 크리스마스 카드
(function () {
  const ALL = {
    start: ['when_run', 'when_object_click', 'when_mouse_click', 'when_key', 'when_signal', 'send_signal', 'when_scene_start', 'start_scene'],
    flow: ['wait_secs', 'wait_until', 'repeat_basic', 'repeat_forever', 'repeat_until', 'if_then', 'if_else', 'stop_code', 'create_clone', 'when_clone_start', 'delete_clone'],
    move: ['move_xy_secs', 'move_to_xy', 'move_to_obj', 'look_at', 'move_dir', 'change_x', 'change_y', 'rotate_by', 'set_rotation'],
    looks: ['show', 'hide', 'say_secs', 'say', 'say_clear', 'set_costume', 'change_size', 'set_size', 'add_effect', 'set_effect', 'erase_effects', 'layer', 'flip'],
    sound: ['play_sound', 'play_sound_wait'],
    judge: ['touching', 'key_pressed', 'mouse_down', 'compare', 'and_op', 'or_op', 'not_op'],
    calc: ['random', 'calc_op', 'self_prop', 'mouse_xy', 'timer_value', 'timer_ctl']
  };

  function steps(app) {
    const g = GUIDE(app), { pill, final, card } = g;
    const P = (...t) => t.map(pill).join(' ');
    const idea = (name, html) => ({ name, msg: () => html });
    return [
      card({
        badge: '고학년 미션', title: '나만의 크리스마스 카드',
        text: `<p class="mission">① 시작하면 <b>표지</b>가 보이고<br>② 표지를 누르면 <b>카드가 열리게</b> 해요.<br>③ 그다음은 <b>마음대로!</b></p><p class="mission-sub">막히면 위쪽 <b>아이디어</b>를 눌러 보세요. 어떤 블록을 쓰면 되는지만 알려 줘요.</p>`,
        ok: '시작!'
      }),
      final('크리스마스 카드', [
        idea('표지 열기', `<b>표지</b>: ${P('when_run', 'show')} · 누르면 ${P('when_object_click', 'hide', 'send_signal')}`),
        idea('짠! 나타나기', `<b>나·편지</b>: 처음엔 ${P('hide')} · 신호가 오면 ${P('when_signal', 'show')}`),
        idea('어둠 걷히기', `<b>어둠</b>: ${P('repeat_basic', 'add_effect')} 로 투명도를 조금씩 올리고 ${P('hide')}`),
        idea('전구 반짝', `<b>전구</b>: ${P('repeat_forever', 'set_costume', 'wait_secs')}`),
        idea('말풍선', `<b>나</b>: ${P('say_secs')} 로 엄마 아빠께 한마디!`),
        idea('효과음', `${P('play_sound')} — 방울·반짝·딩동·박수… 부모님 휴대폰에서도 소리가 나요`),
        idea('눈 내리기', `<b>눈 결정</b>: ${P('create_clone', 'when_clone_start', 'random', 'change_y', 'delete_clone')}`),
        idea('마우스 따라오기', `<b>별</b>: ${P('repeat_forever', 'move_to_obj')} (마우스포인터)`),
        idea('누르면 반응', `${P('if_else', 'touching', 'mouse_down')} 로 눌렀을 때와 아닐 때를 다르게`)
      ], ALL, {
        msg: () => `<b>자유 코딩</b> · 표지를 누르면 카드가 열리게 하고, 그다음은 마음대로 꾸며요. 다 만들면 <b>선생님께 보내기</b>!`,
        glow: () => []
      })
    ];
  }

  const KIT = ['x_snowman', 'x_rudolph', 'x_tree', 'x_bell', 'x_ball', 'x_candle', 'x_heart', 'x_sparkle', 'x_ginger', 'x_flake', 'card_star', 'sock', 'gift', 'cane', 'star'];
  window.LESSON = { id: 'xmascard-hi', title: '크리스마스 카드', toolbox: ALL, scenes: true, kit: KIT, steps };
})();
