import React from 'react';
import Navbar from './components/Navbar';
import StickyButton from './components/StickyButton';
import ComparisonSlider from './components/ComparisonSlider';
import { ShieldCheck, ChevronRight, Download, Star } from 'lucide-react';
import { FEATURES, PAIN_POINTS, PROCESS_STEPS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-medical-light selection:text-medical-dark">
      <Navbar />
      <StickyButton />

      {/* 1. Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-medical-dark text-white">
        {/* Abstract Background Element */}
        <div className="absolute inset-0 z-0 opacity-20">
             <img 
               src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop" 
               alt="Medical Background" 
               className="w-full h-full object-cover"
             />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-medical-dark via-medical-dark/90 to-medical-dark/60 z-10"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-medical-light/20 border border-medical-light/30 text-medical-accent text-sm font-semibold mb-6 tracking-wide">
             專為醫學領域打造的設計服務
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            讓您的學術發表，<br className="md:hidden" />配得上您的<span className="text-action">專業研究</span>。
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
            專注醫學領域 PPT 代寫與美化。您專心救治病患與研究，我們來拯救您的簡報時間與視覺呈現。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button className="bg-action hover:bg-action-hover text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-orange-900/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
              <span>立即諮詢報價</span>
              <ChevronRight size={20} />
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-medical-dark text-white font-semibold py-4 px-8 rounded-full transition-colors flex items-center justify-center">
              查看成功案例
            </button>
          </div>
        </div>
      </header>

      {/* 2. Pain Points Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">醫務繁忙，還要為了排版熬夜嗎？</h2>
            <div className="w-16 h-1 bg-action mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {PAIN_POINTS.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="w-14 h-14 bg-medical-light/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-medical-dark group-hover:text-white transition-colors text-medical-dark">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Value Proposition (Why Us) */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-action font-bold uppercase tracking-wider text-sm mb-2 block">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                為什麼醫學簡報<br/>要找專門團隊？
              </h2>
              <p className="text-gray-600 mb-10 text-lg">
                一般設計師不懂 PICO，不懂什麼是顯著性差異。我們團隊包含具備生醫背景的設計師，能精準解讀您的需求。
              </p>
              
              <div className="space-y-8">
                {FEATURES.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-medical-accent flex items-center justify-center text-medical-dark">
                        <feature.icon size={20} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-medical-accent rounded-3xl transform rotate-2"></div>
              <img 
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1600&auto=format&fit=crop" 
                alt="Medical Team Meeting" 
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-action hidden md:block">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <span className="font-bold text-gray-900">好評回饋</span>
                </div>
                <p className="text-sm text-gray-600 italic">"這次在年會的發表非常順利，圖表清晰讓在座的前輩們印象深刻！"</p>
                <p className="text-xs text-gray-400 mt-2 font-semibold">- 台大醫院 陳醫師</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Portfolio (Before/After) - Slider */}
      <section id="portfolio" className="py-24 bg-medical-dark relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-action/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-medical-light/10 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">作品展示：從文字海到視覺化傑作</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              拖曳下方拉桿，親眼見證我們如何將雜亂的文字轉化為專業、具備說服力的醫學簡報。
            </p>
          </div>

          <div className="mb-12">
            <ComparisonSlider 
              beforeImage="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1600&auto=format&fit=crop" 
              afterImage="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1600&auto=format&fit=crop" 
            />
          </div>

          <div className="text-center">
            <a href="#" className="inline-flex items-center gap-2 text-white border-b border-action hover:text-action transition-colors pb-1">
              <span>查看更多案例集 (Behance)</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Trust & Confidentiality */}
      <section className="bg-medical-accent/50 py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
          <div className="bg-white p-3 rounded-full shadow-sm">
            <ShieldCheck size={32} className="text-medical-dark" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">您的研究數據，我們嚴格保密</h3>
            <p className="text-gray-600 text-sm mt-1">所有資料僅用於製作簡報，結案後即刻刪除，並可簽署保密協定 (NDA)。</p>
          </div>
        </div>
      </section>

      {/* 6. Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">簡單 4 步驟，把時間留給更重要的事</h2>
            <p className="text-gray-500">流程透明，溝通高效，急件可議</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.id} className="relative flex flex-col items-center text-center p-6 rounded-xl hover:bg-gray-50 transition-colors duration-300">
                 {/* Connecting Line (Desktop) */}
                {index !== PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-[2px] bg-gray-200"></div>
                )}
                
                <div className="w-16 h-16 rounded-2xl bg-medical-dark text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-blue-900/20 z-10 relative">
                  {step.id}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold text-white mb-4">MediSlide</div>
              <p className="text-sm leading-relaxed text-slate-400 mb-6">
                致力於為醫療專業人士提供高品質的簡報設計服務。讓學術交流更具影響力，讓醫學知識傳播更清晰。
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">服務項目</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">學術研討會 PPT 設計</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Report 排版美化</a></li>
                <li><a href="#" className="hover:text-white transition-colors">衛教簡報設計</a></li>
                <li><a href="#" className="hover:text-white transition-colors">醫學圖表重繪 (Redraw)</a></li>
              </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">聯絡我們</h4>
               <p className="text-sm mb-2">服務時間：週一至週日 09:00 - 22:00</p>
               <button className="mt-4 bg-[#06C755] hover:bg-[#05b34c] text-white px-6 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-colors">
                  <span className="font-bold">LINE</span>
                  <span>官方帳號諮詢</span>
               </button>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} MediSlide Design Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;