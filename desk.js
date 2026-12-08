const totals = [0, 0];
const historyStack = [];
const undo = document.querySelector('#undo');
function refresh() {
  document.querySelector('#score').textContent = totals.join(' : ');
  undo.disabled = historyStack.length === 0;
}
for (const [side, team] of ['主队', '客队'].entries()) {
  const card = document.createElement('section');
  card.className = 'card';
  card.innerHTML = '<h3></h3><div class="actions"></div>';
  card.querySelector('h3').textContent = team;
  for (const points of [1, 2, 3]) {
    const button = document.createElement('button');
    button.textContent = '+' + points;
    button.setAttribute('aria-label', team + '加' + points + '分');
    button.onclick = () => {
      totals[side] += points;
      historyStack.push([side, points]);
      refresh();
    };
    card.lastElementChild.append(button);
  }
  document.querySelector('#controls').append(card);
}
undo.onclick = () => {
  const [side, points] = historyStack.pop();
  totals[side] -= points;
  refresh();
};
for (const game of games) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = game.teams[0] + '　' + game.score.join(' : ') + '　' + game.teams[1];
  const meta = document.createElement('small');
  meta.textContent = game.date + ' · 已完赛 · 球员得分';
  summary.append(meta);
  details.append(summary);
  const columns = document.createElement('div');
  columns.className = 'cols';
  game.players.forEach((players, side) => {
    const table = document.createElement('table');
    table.innerHTML = '<caption></caption><thead><tr><th>球衣号码</th><th>得分</th></tr></thead><tbody></tbody>';
    table.caption.textContent = game.teams[side];
    for (const [number, points] of players) {
      const row = table.tBodies[0].insertRow();
      row.insertCell().textContent = number;
      row.insertCell().textContent = points;
    }
    columns.append(table);
  });
  details.append(columns);
  document.querySelector('#archive').append(details);
}
