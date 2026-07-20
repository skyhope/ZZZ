function Models() {
  const models = [
    { name: 'GPT-4o', provider: 'OpenAI', type: '文本 / 视觉', status: '可用' },
    { name: 'Claude 3.5 Sonnet', provider: 'Anthropic', type: '文本 / 视觉', status: '可用' },
    { name: 'Gemini 1.5 Pro', provider: 'Google', type: '文本 / 视觉 / 音频', status: '可用' },
    { name: '通义千问-Max', provider: '阿里云', type: '文本', status: '可用' },
    { name: 'DeepSeek-V3', provider: 'DeepSeek', type: '文本', status: '可用' },
    { name: 'GLM-4', provider: '智谱 AI', type: '文本 / 视觉', status: '可用' },
  ]

  return (
    <div className="models">
      <h1 className="models__title">模型广场</h1>
      <p className="models__subtitle">已接入的主流大模型，统一 API 格式，即开即用</p>

      <div className="models__grid">
        {models.map((m, i) => (
          <div key={i} className="models__card">
            <div className="models__card-header">
              <h3 className="models__card-name">{m.name}</h3>
              <span className="models__card-status">{m.status}</span>
            </div>
            <p className="models__card-provider">{m.provider}</p>
            <p className="models__card-type">{m.type}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Models
