function About() {
  return (
    <div className="about">
      <h1 className="about__title">关于 ZZZ</h1>
      <div className="about__content">
        <p>
          <strong>ZZZ 大模型中转站</strong> 是一个统一的大模型 API 网关平台，
          旨在帮助开发者和企业以最低成本、最快速度接入各类主流大语言模型。
        </p>
        <h2>我们的愿景</h2>
        <p>
          让每一行调用大模型的代码都更简单。通过标准化的 API 接口和智能路由策略，
          开发者无需关心底层模型差异，专注于业务创新。
        </p>
        <h2>核心优势</h2>
        <ul>
          <li>统一 API 格式，兼容 OpenAI 协议</li>
          <li>支持 20+ 主流模型，覆盖文本、视觉、多模态</li>
          <li>智能路由与负载均衡，保障高可用</li>
          <li>灵活的计费与用量管理</li>
          <li>企业级安全与合规</li>
        </ul>
      </div>
    </div>
  )
}

export default About
