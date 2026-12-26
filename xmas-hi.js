// 고학년: 안내 단계는 저학년과 똑같고(xmas.js), 마지막 '자유 꾸미기'만 블록 전부를 쓴다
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
  window.FREE = { toolbox: ALL };
})();
