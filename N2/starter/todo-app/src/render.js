const { overdue } = require('./filters');
function renderTitle(tasks, now = new Date()) {
  const n = overdue(tasks, now).length;
  return `Việc của nhóm · ${n} quá hạn`;
}
module.exports = { renderTitle };
