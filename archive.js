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
  const periods = document.createElement('p');
  periods.textContent = '单节比分　' + game.periods.map((scores, i) => '第' + (i + 1) + '节 ' + scores.join('∶')).join('　');
  details.append(periods, columns);
  document.querySelector('#archive').append(details);
}
