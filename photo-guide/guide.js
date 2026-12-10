(() => {
  const compare = {
    before: ['screen-before.webp', '未导入：大屏左侧显示默认人像，右侧显示 17 分及其他统计。', '未导入：左侧是默认人像。点击画面可放大。'],
    after: ['screen-after.webp', '已导入：大屏左侧是示例球员的照片，右侧显示 17 分及其他统计。', '已导入：左侧显示球员照片，右侧仍是原来的技术统计。点击画面可放大。']
  };
  const buttons = Array.from(document.querySelectorAll('[data-screen]'));
  const image = document.getElementById('screen-image');
  const link = document.getElementById('screen-full');
  const caption = document.getElementById('screen-caption');
  for (const button of buttons) button.addEventListener('click', () => {
    const [file, alt, label] = compare[button.dataset.screen];
    image.src = file;
    image.alt = alt;
    link.href = file;
    caption.textContent = label;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  });
})();
