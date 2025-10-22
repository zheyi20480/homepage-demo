import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 animate-gradient">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-16 animate-fade-in-up">
          <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl animate-float animate-pulse-glow">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 animate-gradient flex items-center justify-center text-white text-4xl font-bold">
              平
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-4">
            平元
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-2 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            一个喜欢历史的程序员
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            AI 智能体工程师 · AI 工具使用经验分享
          </p>
        </header>

        <main className="max-w-4xl mx-auto">

          <section className="mb-16 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
              我的成就
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/80 dark:bg-slate-800/80 glass-effect rounded-2xl shadow-lg p-6 card-hover">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                    公众号变现
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  公众号写作半年，接到两个商单，成功变现过千元
                </p>
              </div>

              <div className="bg-white/80 dark:bg-slate-800/80 glass-effect rounded-2xl shadow-lg p-6 card-hover">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                    专业认证
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  通过中国软件行业协会《AI智能体应用开发工程师》高级认证考试
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16 animate-fade-in-up" style={{animationDelay: '1s'}}>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
              联系我
            </h2>
            <div className="bg-white/80 dark:bg-slate-800/80 glass-effect rounded-2xl shadow-lg p-8 card-hover">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-4 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                      公众号
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      平元AI工具
                    </p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mr-4 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                      微信
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      pingyuanxiaoji
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="text-center py-8 animate-fade-in-up" style={{animationDelay: '1.2s'}}>
          <p className="text-gray-500 dark:text-gray-400">
            © 2024 平元. 一个喜欢历史的程序员
          </p>
        </footer>
      </div>
    </div>
  );
}
