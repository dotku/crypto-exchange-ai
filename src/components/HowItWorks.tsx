export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: '創建賬戶',
      description: '使用電子郵件或社交帳戶快速註冊，完成身份驗證'
    },
    {
      number: '2',
      title: '充值資金',
      description: '支持銀行轉帳、信用卡、加密貨幣等多種充值方式'
    },
    {
      number: '3',
      title: '設定策略',
      description: '使用 AI 助手設定您的交易策略和風險偏好'
    },
    {
      number: '4',
      title: '開始交易',
      description: 'AI 自動執行交易，24/7 監控市場機會'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            工作流程
          </h2>
          <p className="text-xl text-gray-400">
            簡單四步，開啟您的 AI 交易之旅
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-center mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-center text-sm">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
