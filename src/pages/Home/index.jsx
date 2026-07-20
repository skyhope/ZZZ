import { Link } from 'react-router-dom'

function Home() {
  const features = [
    {
      icon: '🔀',
      title: '统一接入',
      desc: '一个 API 接入所有主流大模型，无需逐个对接',
    },
    {
      icon: '⚡',
      title: '智能路由',
      desc: '根据任务类型自动选择最优模型，降低使用成本',
    },
    {
      icon: '🛡️',
      title: '高可用保障',
      desc: '自动故障转移与负载均衡，确保服务稳定运行',
    },
    {
      icon: '📊',
      title: '用量监控',
      desc: '实时查看调用量、费用、延迟等关键指标',
    },
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="home__hero">
        <h1 className="home__title">
          大模型中转站
          <span className="home__title-highlight"> ZZZ</span>
        </h1>
        <p className="home__subtitle">
          一站式接入 GPT、Claude、Gemini、通义千问等主流大模型，
          <br />
          统一 API、智能路由、成本可控
        </p>
        <div className="home__actions">
          <Link to="/models" className="home__btn home__btn--primary">
            探索模型
          </Link>
          <a href="#features" className="home__btn home__btn--secondary">
            了解更多
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="home__features">
        <h2 className="home__section-title">核心能力</h2>
        <div className="home__feature-grid">
          {features.map((f, i) => (
            <div key={i} className="home__feature-card">
              <span className="home__feature-icon">{f.icon}</span>
              <h3 className="home__feature-title">{f.title}</h3>
              <p className="home__feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
