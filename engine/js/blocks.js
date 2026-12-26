// 블록 모양과 꾸러미 정의
(function () {
  const svgUrl = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  // 블록 속 동그란 아이콘 (진한 바탕 원 + 흰 그림)
  const badge = (bg, inner) => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="${bg}"/><circle cx="16" cy="14" r="12" fill="#fff" opacity=".08"/>${inner}</svg>`);
  const ICON = {
    mouse: badge('#1b9c3c', '<rect x="10.5" y="7" width="11" height="17" rx="5.5" fill="#fff"/><path d="M16 7v6" stroke="#1b9c3c" stroke-width="1.6"/><rect x="15" y="9.5" width="2" height="3.5" rx="1" fill="#1b9c3c"/>'),
    flag: badge('#1b9c3c', '<path d="M12 9l11 7-11 7z" fill="#fff"/>'),
    key: badge('#1b9c3c', '<rect x="6" y="10" width="20" height="13" rx="3" fill="#fff"/><g fill="#1b9c3c"><rect x="9" y="13" width="3" height="3" rx=".6"/><rect x="14.5" y="13" width="3" height="3" rx=".6"/><rect x="20" y="13" width="3" height="3" rx=".6"/><rect x="11" y="18" width="10" height="2.4" rx="1"/></g>'),
    scene: badge('#1b9c3c', '<rect x="7" y="12" width="18" height="12" rx="2" fill="#fff"/><path d="M7 9l17-3 1 4-17 3z" fill="#fff"/><path d="M11 8.3l2 3.4M16 7.4l2 3.4M21 6.5l2 3.4" stroke="#1b9c3c" stroke-width="1.6"/>'),
    signal: badge('#1b9c3c', '<path d="M9 13h4l7-5v16l-7-5H9z" fill="#fff"/><path d="M23 12a5 5 0 0 1 0 8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'),
    sceneGo: badge('#1b9c3c', '<path d="M11 7v19" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M12 8h12l-3 4 3 4H12z" fill="#fff"/>'),
    clone: badge('#0d8cc0', '<circle cx="16" cy="12" r="4.5" fill="#fff"/><path d="M8 24c0-5 3.5-7.5 8-7.5s8 2.5 8 7.5z" fill="#fff"/>'),
    loop: badge('#0d8cc0', '<path d="M10 14a6 6 0 0 1 10.5-3.5M22 18a6 6 0 0 1-10.5 3.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M21.5 6.5v5h-5zM10.5 25.5v-5h5z" fill="#fff"/>'),
    wait: badge('#0d8cc0', '<circle cx="16" cy="16" r="8" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M16 11v5l3 2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
    flow: badge('#0d8cc0', '<circle cx="16" cy="9" r="3" fill="#fff"/><circle cx="9" cy="22" r="3" fill="#fff"/><circle cx="23" cy="22" r="3" fill="#fff"/><path d="M16 12v4M16 16l-6 4M16 16l6 4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'),
    move: badge('#7c3ec4', '<path d="M8 16h14M18 11l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11v10" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".6"/>'),
    rotate: badge('#7c3ec4', '<path d="M16 8a8 8 0 1 1-7.4 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M5 9l4 5 4-4z" fill="#fff"/>'),
    looks: badge('#d8325c', '<path d="M16 7l2.2 5.6L24 15l-5.8 2.4L16 23l-2.2-5.6L8 15l5.8-2.4z" fill="#fff"/>'),
    calc: badge('#d98a00', '<rect x="9" y="7" width="14" height="18" rx="2.5" fill="#fff"/><g fill="#d98a00"><rect x="11.5" y="9.5" width="9" height="4" rx="1"/><circle cx="13" cy="17" r="1.4"/><circle cx="19" cy="17" r="1.4"/><circle cx="13" cy="21.5" r="1.4"/><circle cx="19" cy="21.5" r="1.4"/></g>'),
    sound: badge('#5f9c1f', '<path d="M8 13h4l6-5v16l-6-5H8z" fill="#fff"/><path d="M21 12.5a5 5 0 0 1 0 7M23.5 10a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),
    say: badge('#d8325c', '<path d="M7 9h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H14l-5 4v-4H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" fill="#fff"/>'),
    data: badge('#b43fb0', '<text x="16" y="22" text-anchor="middle" font-size="17" font-weight="900" font-family="Arial" fill="#fff">?</text>')
  };
  const COLORS = { start: '#2fbe55', flow: '#22aee6', move: '#a35ce8', looks: '#ff5c86', sound: '#7cc242', judge: '#4a6cf0', calc: '#ffaa1e', data: '#e05ad8' };
  const IMG = (src, alt) => ({ type: 'field_image', src, width: 28, height: 28, alt });
  const NUM = (name, value, extra) => ({ type: 'field_number', name, value, ...extra });
  const VAL = (name, check) => ({ type: 'input_value', name, check });
  const SIGNALS = [['카드 열기', 'open'], ['반짝반짝', 'spark'], ['깜짝', 'surprise']];
  window.SIGNAL_NAMES = Object.fromEntries(SIGNALS.map(([a, b]) => [b, a]));
  const SOUNDS = [['방울', 'bell'], ['반짝', 'sparkle'], ['딩동', 'chime'], ['뿅', 'pop'], ['박수', 'clap'], ['띠링', 'coin'], ['쿵', 'drum'], ['휘익', 'whoosh']];
  const KEYS = [['스페이스', 'space'], ['위쪽 화살표', 'up'], ['아래쪽 화살표', 'down'], ['왼쪽 화살표', 'left'], ['오른쪽 화살표', 'right']];
  window.KEY_NAMES = Object.fromEntries(KEYS.map(([a, b]) => [b, a]));

  // 지금 고른 오브젝트와 같은 장면에 있는 오브젝트들 (드롭다운용)
  const curObj = () => window.app && app.find(app.selectedId);
  function touchOptions() {
    const me = curObj(), list = [['마우스포인터', 'mouse'], ['벽', 'wall'], ['위쪽 벽', 'wall_up'], ['아래쪽 벽', 'wall_down'], ['왼쪽 벽', 'wall_left'], ['오른쪽 벽', 'wall_right']];
    if (window.app) for (const o of app.objects) if (!o.clone && o.kind === 'sprite' && o !== me && (!me || o.scene === me.scene)) list.push([o.name, o.id]);
    return list;
  }
  function objOptions() {
    const me = curObj(), list = [['마우스포인터', 'mouse']];
    if (window.app) for (const o of app.objects) if (!o.clone && o.kind === 'sprite' && o !== me && (!me || o.scene === me.scene)) list.push([o.name, o.id]);
    return list;
  }
  function costumeOptions() {
    const me = curObj(), list = [['다음', 'next'], ['이전', 'prev']];
    const a = me && ASSETS[me.asset];
    if (a && a.costumes) a.costumes.forEach((c, i) => list.push([ASSETS[c].cname || ASSETS[c].name, 'c' + i]));
    return list;
  }
  function sceneOptions() {
    const list = [['다음', 'next']];
    if (window.app && app.scenes) app.scenes.forEach(s => list.push([s.name, s.id]));
    return list;
  }
  // 저장된 값이 지금 목록에 없어도(다른 오브젝트를 고른 상태 등) 지우지 않는다
  class LooseDropdown extends Blockly.FieldDropdown {
    doClassValidator_(v) { return v; }
    getText_() {
      const o = this.getOptions(false).find(x => x[1] === this.getValue());
      return o ? o[0] : (this.getValue() || '');
    }
  }
  Blockly.fieldRegistry.register('field_loose', class extends LooseDropdown {
    static fromJson(o) { return new this(window[o.optionsFn]); }
  });
  window.touchOptions = touchOptions; window.objOptions = objOptions; window.costumeOptions = costumeOptions; window.sceneOptions = sceneOptions;
  const DYN = (name, fn) => ({ type: 'field_loose', name, optionsFn: fn });

  const st = (o, style) => ({ previousStatement: null, nextStatement: null, style, ...o });
  Blockly.common.defineBlocksWithJsonArray([
    // ---- 시작 ----
    { type: 'when_run', message0: '%1 시작하기 버튼을 클릭했을 때', args0: [IMG(ICON.flag, '시작')], nextStatement: null, style: 'start_blocks' },
    { type: 'when_object_click', message0: '%1 오브젝트를 클릭했을 때', args0: [IMG(ICON.mouse, '마우스')], nextStatement: null, style: 'start_blocks' },
    { type: 'when_key', message0: '%1 %2 키를 눌렀을 때', args0: [IMG(ICON.key, '키보드'), { type: 'field_dropdown', name: 'KEY', options: KEYS }], nextStatement: null, style: 'start_blocks' },
    { type: 'when_scene_start', message0: '%1 장면이 시작되었을 때', args0: [IMG(ICON.scene, '장면')], nextStatement: null, style: 'start_blocks' },
    { type: 'when_signal', message0: '%1 %2 신호를 받았을 때', args0: [IMG(ICON.signal, '신호'), { type: 'field_dropdown', name: 'SIG', options: SIGNALS }], nextStatement: null, style: 'start_blocks' },
    st({ type: 'send_signal', message0: '%1 신호 보내기 %2', args0: [{ type: 'field_dropdown', name: 'SIG', options: SIGNALS }, IMG(ICON.signal, '신호')] }, 'start_blocks'),
    st({ type: 'start_scene', message0: '%1 장면 시작하기 %2', args0: [DYN('SCENE', 'sceneOptions'), IMG(ICON.sceneGo, '장면')] }, 'start_blocks'),
    // ---- 흐름 ----
    st({ type: 'wait_val', message0: '%1 초 기다리기 %2', args0: [VAL('SEC', 'Number'), IMG(ICON.wait, '기다리기')], inputsInline: true }, 'flow_blocks'),
    st({ type: 'wait_secs', message0: '%1 초 기다리기 %2', args0: [NUM('SEC', 1, { min: 0, max: 60, precision: 0.1 }), IMG(ICON.wait, '기다리기')] }, 'flow_blocks'),
    st({ type: 'repeat_basic', message0: '%1 번 반복하기 %2 %3 %4', args0: [NUM('COUNT', 10, { min: 0, max: 1000, precision: 1 }), IMG(ICON.loop, '반복'), { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }] }, 'flow_blocks'),
    { type: 'repeat_forever', message0: '계속 반복하기 %1 %2 %3', args0: [IMG(ICON.loop, '반복'), { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, style: 'flow_blocks' },
    st({ type: 'repeat_until', message0: '%1 이 될 때까지 반복하기 %2 %3 %4', args0: [VAL('COND', 'Boolean'), IMG(ICON.loop, '반복'), { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], inputsInline: true }, 'flow_blocks'),
    st({ type: 'if_then', message0: '만일 %1 (이)라면 %2 %3 %4', args0: [VAL('COND', 'Boolean'), IMG(ICON.flow, '만일'), { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], inputsInline: true }, 'flow_blocks'),
    st({ type: 'stop_code', message0: '%1 코드 멈추기 %2', args0: [{ type: 'field_dropdown', name: 'WHAT', options: [['모든', 'all'], ['자신의', 'self'], ['자신의 다른', 'other']] }, IMG(ICON.flow, '멈추기')] }, 'flow_blocks'),
    st({ type: 'create_clone', message0: '%1 의 복제본 만들기 %2', args0: [{ type: 'field_dropdown', name: 'WHO', options: [['자신', 'self']] }, IMG(ICON.clone, '복제')] }, 'flow_blocks'),
    { type: 'delete_clone', message0: '이 복제본 삭제하기 %1', args0: [IMG(ICON.clone, '복제')], previousStatement: null, style: 'flow_blocks' },
    { type: 'when_clone_start', message0: '%1 복제본이 처음 생성되었을 때', args0: [IMG(ICON.clone, '복제')], nextStatement: null, style: 'flowhat_blocks' },
    // ---- 움직임 ----
    st({ type: 'move_xy_secs', message0: '%1 초 동안 x: %2 y: %3 위치로 이동하기 %4', args0: [NUM('SEC', 2, { min: 0, max: 60, precision: 0.1 }), VAL('X', 'Number'), VAL('Y', 'Number'), IMG(ICON.move, '움직임')], inputsInline: true }, 'move_blocks'),
    st({ type: 'move_to_xy', message0: 'x: %1 y: %2 위치로 이동하기 %3', args0: [VAL('X', 'Number'), VAL('Y', 'Number'), IMG(ICON.move, '움직임')], inputsInline: true }, 'move_blocks'),
    st({ type: 'change_x', message0: 'x 좌표를 %1 만큼 바꾸기 %2', args0: [NUM('N', 10), IMG(ICON.move, '움직임')] }, 'move_blocks'),
    st({ type: 'change_y', message0: 'y 좌표를 %1 만큼 바꾸기 %2', args0: [NUM('N', 10), IMG(ICON.move, '움직임')] }, 'move_blocks'),
    st({ type: 'move_to_obj', message0: '%1 위치로 이동하기 %2', args0: [DYN('WHO', 'objOptions'), IMG(ICON.move, '움직임')] }, 'move_blocks'),
    st({ type: 'look_at', message0: '%1 쪽 바라보기 %2', args0: [DYN('WHO', 'objOptions'), IMG(ICON.rotate, '움직임')] }, 'move_blocks'),
    st({ type: 'move_dir', message0: '이동 방향으로 %1 만큼 움직이기 %2', args0: [NUM('N', 10), IMG(ICON.move, '움직임')] }, 'move_blocks'),
    st({ type: 'rotate_by', message0: '방향을 %1 도 회전하기 %2', args0: [NUM('DEG', 10, { min: -360, max: 360 }), IMG(ICON.rotate, '움직임')] }, 'move_blocks'),
    // ---- 생김새 ----
    st({ type: 'show', message0: '모양 보이기 %1', args0: [IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'hide', message0: '모양 숨기기 %1', args0: [IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'set_costume', message0: '%1 모양으로 바꾸기 %2', args0: [DYN('COSTUME', 'costumeOptions'), IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'change_size', message0: '크기를 %1 만큼 바꾸기 %2', args0: [NUM('N', 10), IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'set_size', message0: '크기를 %1 (으)로 정하기 %2', args0: [NUM('N', 30, { min: 1, max: 1000 }), IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'add_effect', message0: '%1 효과를 %2 만큼 주기 %3', args0: [{ type: 'field_dropdown', name: 'EFFECT', options: [['색깔', 'color'], ['밝기', 'brightness'], ['투명도', 'transparency']] }, NUM('N', 10), IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'erase_effects', message0: '효과 모두 지우기 %1', args0: [IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    // ---- 판단 ----
    { type: 'touching', message0: '%1 에 닿았는가?', args0: [DYN('WHAT', 'touchOptions')], output: 'Boolean', style: 'judge_blocks' },
    { type: 'key_pressed', message0: '%1 키가 눌러져 있는가?', args0: [{ type: 'field_dropdown', name: 'KEY', options: KEYS }], output: 'Boolean', style: 'judge_blocks' },
    { type: 'compare', message0: '%1 %2 %3', args0: [VAL('A', 'Number'), { type: 'field_dropdown', name: 'OP', options: [['>', 'gt'], ['<', 'lt'], ['=', 'eq']] }, VAL('B', 'Number')], inputsInline: true, output: 'Boolean', style: 'judge_blocks' },
    { type: 'bool_true', message0: '참', output: 'Boolean', style: 'judge_blocks' },
    // ---- 계산 ----
    { type: 'random', message0: '%1 부터 %2 사이의 무작위 수', args0: [NUM('A', 0), NUM('B', 10)], output: 'Number', style: 'calc_blocks' },
    { type: 'timer_value', message0: '초시계 값', output: 'Number', style: 'calc_blocks' },
    st({ type: 'timer_ctl', message0: '초시계 %1 %2', args0: [{ type: 'field_dropdown', name: 'ACT', options: [['시작하기', 'start'], ['정지하기', 'stop'], ['초기화하기', 'reset']] }, IMG(ICON.calc, '계산')] }, 'calc_blocks'),
    { type: 'add_op', message0: '%1 + %2', args0: [VAL('A', 'Number'), VAL('B', 'Number')], inputsInline: true, output: 'Number', style: 'calc_blocks' },
    { type: 'num', message0: '%1', args0: [NUM('N', 0)], output: 'Number', style: 'calc_blocks' },
    // ---- 고학년: 더 많은 블록 ----
    { type: 'when_mouse_click', message0: '%1 마우스를 클릭했을 때', args0: [IMG(ICON.mouse, '마우스')], nextStatement: null, style: 'start_blocks' },
    { type: 'if_else', message0: '만일 %1 (이)라면 %2 %3 %4', message1: '아니면 %1', args0: [VAL('COND', 'Boolean'), IMG(ICON.flow, '만일'), { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], args1: [{ type: 'input_statement', name: 'ELSE' }], inputsInline: true, previousStatement: null, nextStatement: null, style: 'flow_blocks' },
    st({ type: 'wait_until', message0: '%1 이(가) 될 때까지 기다리기 %2', args0: [VAL('COND', 'Boolean'), IMG(ICON.wait, '기다리기')], inputsInline: true }, 'flow_blocks'),
    st({ type: 'set_rotation', message0: '방향을 %1 도로 정하기 %2', args0: [NUM('DEG', 0, { min: -360, max: 360 }), IMG(ICON.rotate, '움직임')] }, 'move_blocks'),
    st({ type: 'say_secs', message0: '%1 을(를) %2 초 동안 %3 %4', args0: [VAL('TEXT'), NUM('SEC', 2, { min: 0, max: 60, precision: 0.1 }), { type: 'field_dropdown', name: 'KIND', options: [['말하기', 'say'], ['생각하기', 'think']] }, IMG(ICON.say, '말하기')], inputsInline: true }, 'looks_blocks'),
    st({ type: 'say', message0: '%1 을(를) %2 %3', args0: [VAL('TEXT'), { type: 'field_dropdown', name: 'KIND', options: [['말하기', 'say'], ['생각하기', 'think']] }, IMG(ICON.say, '말하기')], inputsInline: true }, 'looks_blocks'),
    st({ type: 'say_clear', message0: '말하기 지우기 %1', args0: [IMG(ICON.say, '말하기')] }, 'looks_blocks'),
    st({ type: 'set_effect', message0: '%1 효과를 %2 (으)로 정하기 %3', args0: [{ type: 'field_dropdown', name: 'EFFECT', options: [['색깔', 'color'], ['밝기', 'brightness'], ['투명도', 'transparency']] }, NUM('N', 0), IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'layer', message0: '맨 %1 (으)로 옮기기 %2', args0: [{ type: 'field_dropdown', name: 'WHERE', options: [['앞', 'front'], ['뒤', 'back']] }, IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'flip', message0: '좌우 모양 뒤집기 %1', args0: [IMG(ICON.looks, '생김새')] }, 'looks_blocks'),
    st({ type: 'play_sound', message0: '%1 소리 재생하기 %2', args0: [{ type: 'field_dropdown', name: 'SND', options: SOUNDS }, IMG(ICON.sound, '소리')] }, 'sound_blocks'),
    st({ type: 'play_sound_wait', message0: '%1 소리 재생하고 기다리기 %2', args0: [{ type: 'field_dropdown', name: 'SND', options: SOUNDS }, IMG(ICON.sound, '소리')] }, 'sound_blocks'),
    { type: 'and_op', message0: '%1 그리고 %2', args0: [VAL('A', 'Boolean'), VAL('B', 'Boolean')], inputsInline: true, output: 'Boolean', style: 'judge_blocks' },
    { type: 'or_op', message0: '%1 또는 %2', args0: [VAL('A', 'Boolean'), VAL('B', 'Boolean')], inputsInline: true, output: 'Boolean', style: 'judge_blocks' },
    { type: 'not_op', message0: '%1 (이)가 아니다', args0: [VAL('A', 'Boolean')], inputsInline: true, output: 'Boolean', style: 'judge_blocks' },
    { type: 'mouse_down', message0: '마우스를 클릭했는가?', output: 'Boolean', style: 'judge_blocks' },
    { type: 'calc_op', message0: '%1 %2 %3', args0: [VAL('A', 'Number'), { type: 'field_dropdown', name: 'OP', options: [['+', 'add'], ['-', 'sub'], ['×', 'mul'], ['÷', 'div']] }, VAL('B', 'Number')], inputsInline: true, output: 'Number', style: 'calc_blocks' },
    { type: 'self_prop', message0: '자신의 %1', args0: [{ type: 'field_dropdown', name: 'PROP', options: [['x 좌표', 'x'], ['y 좌표', 'y'], ['크기', 'size'], ['방향', 'rot']] }], output: 'Number', style: 'calc_blocks' },
    { type: 'mouse_xy', message0: '마우스 %1 좌표', args0: [{ type: 'field_dropdown', name: 'AX', options: [['x', 'x'], ['y', 'y']] }], output: 'Number', style: 'calc_blocks' },
    { type: 'txt', message0: '%1', args0: [{ type: 'field_input', name: 'T', text: '안녕!' }], output: null, style: 'calc_blocks' },
    // ---- 자료 ----
    { type: 'score_value', message0: '점수', output: 'Number', style: 'data_blocks' },
    st({ type: 'change_score', message0: '점수 에 %1 만큼 더하기 %2', args0: [NUM('N', 1), IMG(ICON.data, '자료')] }, 'data_blocks')
  ]);

  // 블록을 꺼낼 때 숫자 칸·조건 칸에 미리 들어 있는 기본값
  const sh = (t, f) => ({ shadow: { type: t, fields: f } });
  const N = v => sh('num', { N: v }), T = () => sh('bool_true', {});
  window.SHADOWS = {
    move_xy_secs: { X: N(10), Y: N(10) },
    move_to_xy: { X: N(0), Y: N(0) },
    compare: { A: N(10), B: N(10) },
    if_then: { COND: T() },
    repeat_until: { COND: T() },
    wait_val: { SEC: N(1) },
    add_op: { A: N(1), B: N(1) },
    if_else: { COND: T() }, wait_until: { COND: T() },
    say_secs: { TEXT: sh('txt', { T: '안녕!' }) }, say: { TEXT: sh('txt', { T: '메리 크리스마스!' }) },
    and_op: { A: T(), B: T() }, or_op: { A: T(), B: T() }, not_op: { A: T() },
    calc_op: { A: N(10), B: N(2) }
  };

  // 도톰한 블록 모양 (글씨 여백 넉넉히)
  class RoomyConstants extends Blockly.zelos.ConstantProvider {
    constructor() {
      super();
      this.SMALL_PADDING = 6;
      this.MEDIUM_PADDING = 12;
      this.MEDIUM_LARGE_PADDING = 16;
      this.LARGE_PADDING = 20;
      this.MIN_BLOCK_HEIGHT = 54;
      this.TOP_ROW_MIN_HEIGHT = 10;
      this.BOTTOM_ROW_MIN_HEIGHT = 10;
      this.CORNER_RADIUS = 6;
      this.FIELD_BORDER_RECT_HEIGHT = 32;
      this.FIELD_BORDER_RECT_X_PADDING = 12;
      this.FIELD_BORDER_RECT_RADIUS = 8;
      this.FIELD_DROPDOWN_BORDER_RECT_HEIGHT = 32;
      this.STATEMENT_INPUT_PADDING_LEFT = 22;
      this.EMPTY_STATEMENT_INPUT_HEIGHT = 30;
      this.BOTTOM_ROW_AFTER_STATEMENT_MIN_HEIGHT = 26;
      this.START_HAT_HEIGHT = 14;
      this.START_HAT_WIDTH = 80;
    }
  }
  class RoomyRenderer extends Blockly.zelos.Renderer {
    makeConstants_() { return new RoomyConstants(); }
  }
  Blockly.blockRendering.register('roomy', RoomyRenderer);

  const style = (c, s, t, hat) => ({ colourPrimary: c, colourSecondary: s, colourTertiary: t, ...(hat ? { hat: 'cap' } : {}) });
  window.BC_THEME = Blockly.Theme.defineTheme('blockclass', {
    base: Blockly.Themes.Classic,
    blockStyles: {
      start_blocks: style(COLORS.start, '#25a548', '#239c45', true),
      flow_blocks: style(COLORS.flow, '#1597cc', '#1293c7'),
      flowhat_blocks: style(COLORS.flow, '#1597cc', '#1293c7', true),
      move_blocks: style(COLORS.move, '#8c45d6', '#8640d2'),
      looks_blocks: style(COLORS.looks, '#ea4572', '#e6406d'),
      sound_blocks: style(COLORS.sound, '#6aae33', '#65a830'),
      judge_blocks: style(COLORS.judge, '#3554d6', '#3150d2'),
      calc_blocks: style(COLORS.calc, '#e89400', '#e08e00'),
      data_blocks: style(COLORS.data, '#c944c0', '#c440bb')
    },
    categoryStyles: Object.fromEntries(Object.entries(COLORS).map(([k, c]) => [k, { colour: c }])),
    fontStyle: { family: 'Pretendard, sans-serif', weight: '700', size: 17 },
    componentStyles: { workspaceBackgroundColour: '#fbfcfe', toolboxBackgroundColour: '#ffffff', flyoutBackgroundColour: '#f3f6fb', flyoutOpacity: 1, scrollbarColour: '#c9d3e0' }
  });

  // 차시마다 보이는 블록만 담아 꾸러미를 만든다 (항목은 'type' 또는 { type, fields })
  const CATS = { start: '시작', flow: '흐름', move: '움직임', looks: '생김새', sound: '소리', judge: '판단', calc: '계산', data: '자료' };
  window.CAT_NAMES = CATS;
  window.makeToolbox = function (spec) {
    return {
      kind: 'categoryToolbox',
      contents: Object.keys(spec).map(k => ({
        kind: 'category', name: CATS[k], categorystyle: k, toolboxitemid: 'cat_' + k,
        contents: spec[k].map(it => {
          const t = typeof it === 'string' ? { type: it } : it;
          return { kind: 'block', type: t.type, ...(t.fields ? { fields: t.fields } : {}), ...(SHADOWS[t.type] ? { inputs: SHADOWS[t.type] } : {}) };
        })
      }))
    };
  };
  window.BLOCK_CAT = {};
  for (const [c, types] of Object.entries({
    start: 'when_run when_object_click when_mouse_click when_key when_signal send_signal when_scene_start start_scene',
    flow: 'wait_secs wait_val wait_until repeat_basic repeat_forever repeat_until if_then if_else stop_code create_clone delete_clone when_clone_start',
    move: 'move_xy_secs move_to_xy move_to_obj look_at move_dir change_x change_y rotate_by set_rotation',
    looks: 'show hide say_secs say say_clear set_costume change_size set_size add_effect set_effect erase_effects layer flip',
    sound: 'play_sound play_sound_wait',
    judge: 'touching key_pressed mouse_down compare and_op or_op not_op', calc: 'random calc_op add_op self_prop mouse_xy timer_value timer_ctl', data: 'change_score score_value'
  })) for (const t of types.split(' ')) BLOCK_CAT[t] = c;
})();
