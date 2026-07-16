const drawings = [
  { id: 'DWG-2026-001', name: 'A区一层给排水平面图', project: '总部园区改造', discipline: '给排水', owner: '李工', version: 'V3.1', status: '已发布', updatedAt: '2026-07-12', visibility: '项目组可见', tags: ['A区', '一层', '施工版'], description: '整合现场复核意见，更新阀门井与主管线定位。' },
  { id: 'DWG-2026-014', name: 'B栋钢结构节点深化图', project: '智能制造车间', discipline: '结构', owner: '王工', version: 'V2.0', status: '待审核', updatedAt: '2026-07-15', visibility: '专业组可见', tags: ['B栋', '节点', '深化'], description: '新增屋面桁架连接板详图，等待专业负责人确认。' },
  { id: 'DWG-2026-027', name: '综合管线碰撞调整图', project: '市政综合管廊', discipline: '机电', owner: '陈工', version: 'V1.4', status: '修订中', updatedAt: '2026-07-09', visibility: '全团队可见', tags: ['综合管线', '碰撞检查'], description: '根据BIM碰撞报告调整桥架标高与风管走向。' },
];

const $ = (selector) => document.querySelector(selector);
const list = $('#drawing-list');

function renderMetrics() {
  $('#metric-total').textContent = drawings.length;
  $('#metric-shared').textContent = drawings.filter((drawing) => drawing.visibility === '全团队可见').length;
  $('#metric-published').textContent = drawings.filter((drawing) => drawing.status === '已发布').length;
  $('#metric-reviewing').textContent = drawings.filter((drawing) => drawing.status === '待审核').length;
}

function renderDrawings() {
  const query = $('#query').value.trim().toLowerCase();
  const status = $('#status-filter').value;
  const discipline = $('#discipline-filter').value;
  const filtered = drawings.filter((drawing) => {
    const searchText = [drawing.id, drawing.name, drawing.project, drawing.owner, drawing.tags.join(' ')].join(' ').toLowerCase();
    return (!query || searchText.includes(query))
      && (status === '全部状态' || drawing.status === status)
      && (discipline === '全部专业' || drawing.discipline === discipline);
  });

  list.innerHTML = filtered.map((drawing) => `
    <article class="drawing-card">
      <div class="drawing-topline"><span>${drawing.id}</span><span class="status status-${drawing.status}">${drawing.status}</span></div>
      <h3>${drawing.name}</h3>
      <p>${drawing.description}</p>
      <div class="drawing-meta">
        <span>📁 ${drawing.project}</span><span>👤 ${drawing.owner}</span><span>📅 ${drawing.updatedAt}</span><span>🛡️ ${drawing.visibility}</span>
      </div>
      <div class="tag-row"><span class="version">${drawing.version}</span>${drawing.tags.map((tag) => `<span>🏷️ ${tag}</span>`).join('')}</div>
      <button class="download-button">⬇️ 查看/下载</button>
    </article>
  `).join('') || '<p class="empty-state">没有找到匹配的图纸，请调整检索条件。</p>';
}

function render() {
  renderMetrics();
  renderDrawings();
}

$('#upload').addEventListener('submit', (event) => {
  event.preventDefault();
  const nextDrawing = {
    id: `DWG-2026-${String(drawings.length + 1).padStart(3, '0')}`,
    name: $('#name').value,
    project: $('#project').value,
    discipline: $('#discipline').value,
    owner: $('#owner').value,
    version: $('#version').value || 'V1.0',
    status: '待审核',
    updatedAt: new Date().toISOString().slice(0, 10),
    visibility: $('#visibility').value,
    tags: [$('#discipline').value, '新上传'],
    description: $('#description').value || '暂无说明，等待负责人补充图纸修订内容。',
  };
  drawings.unshift(nextDrawing);
  event.target.reset();
  $('#version').value = 'V1.0';
  render();
});

['#query', '#status-filter', '#discipline-filter'].forEach((selector) => $(selector).addEventListener('input', renderDrawings));

render();
