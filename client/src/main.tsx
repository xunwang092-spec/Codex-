import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Health = { status: string; app: string; database: string };

function App() {
  const [health, setHealth] = useState<Health | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then(setHealth)
      .catch(() => setHealth({ status: 'error', app: 'Team Drawing Hub', database: 'offline' }));
  }, []);

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo">Team Drawing Hub</div>
        <nav>
          <a className="active">🏠 首页</a>
          <a>📁 项目</a>
          <a>📄 图纸</a>
          <a>⬆ 上传</a>
          <a>👤 我的上传</a>
          <a>⚙ 用户管理</a>
        </nav>
      </aside>
      <main className="content">
        <section className="login-card">
          <h1>团队图纸中心</h1>
          <p>像百度网盘一样简单，像 SolidWorks PDM 一样适合机械团队。</p>
          <form>
            <label>用户名<input placeholder="admin" /></label>
            <label>密码<input placeholder="123456" type="password" /></label>
            <button type="button">登录</button>
          </form>
        </section>
        <section className="panel">
          <div className="toolbar"><input placeholder="搜索图纸编号、名称或项目" /><button>上传图纸</button></div>
          <div className="drawing-row header"><span>图号</span><span>图纸名称</span><span>版本</span><span>上传人</span><span>操作</span></div>
          <div className="drawing-row"><span>DWG-001</span><strong>轴承座</strong><span>V3（最新）</span><span>张三</span><span><button>下载</button><button>查看</button><button>更新图纸</button></span></div>
          <div className="drawing-row"><span>DWG-002</span><strong>输入轴</strong><span>V2（最新）</span><span>李四</span><span><button>下载</button><button>查看</button><button>更新图纸</button></span></div>
          <p className="status">后端：{health?.status ?? 'checking'}；数据库：{health?.database ?? 'checking'}</p>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
