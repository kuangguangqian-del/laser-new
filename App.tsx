
import React, { useState, useCallback, useMemo } from 'react';
import Layout from './components/Layout';
import CustomsChart from './components/CustomsChart';
import { fetchCustomsData } from './services/geminiService';
import { TradeAnalysisResult, AppTab } from './types';

// Mock news data for industry intelligence
const newsItems = [
  { title: "德国通快集团发布 2024 年度激光产业趋势报告", date: "2024-10-20", icon: "fa-file-alt", url: "https://www.trumpf.com" },
  { title: "IPG 光子高功率激光器全球供应链优化计划启动", date: "2024-11-15", icon: "fa-truck-fast", url: "https://www.ipgphotonics.com" },
  { title: "锐科激光在东南亚市场份额增长突破 30%", date: "2024-12-05", icon: "fa-chart-line", url: "https://www.raycuslaser.com" },
  { title: "新型超快激光在精密半导体制造中的应用突破", date: "2025-01-10", icon: "fa-microchip", url: "https://www.laserfocusworld.com" },
  { title: "2025 全球光博会 (Photonics West) 展会预告", date: "2025-01-25", icon: "fa-calendar-check", url: "https://spie.org/conferences-and-exhibitions/photonics-west" },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.QUERY);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TradeAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const tabConfig = useMemo(() => {
    switch (activeTab) {
      case AppTab.COMMUNITY:
        return {
          title: "全球激光人脉与需求线索检索",
          desc: "实时检索 LinkedIn、专业论坛中关于激光产品的采购评论与技术咨询。找到‘谁在求购’，直接链接到人。",
          placeholder: "输入产品或话题：如‘寻找 10kW 激光源’、‘IPG 竞品讨论’",
          tags: ['求购评论', '技术咨询人', 'LinkedIn 线索', '代理招募']
        };
      case AppTab.LINKEDIN_TRENDS:
        return {
          title: "领英行业动态深度剖析",
          desc: "分析领英热点、高管变动与企业动态。",
          placeholder: "搜关键词：如‘通快人事变动’",
          tags: ['大厂财报', '高层任免', '展会剧透']
        };
      case AppTab.CUSTOMER_SEARCH:
        return {
          title: "全球激光买家精准画像",
          desc: "利用海关流向分析挖掘高购买力客户。",
          placeholder: "输入您的产品：如‘激光切割机’",
          tags: ['北美买家', '东南亚分销商', '头部集成商']
        };
      default:
        return {
          title: "激光产业：全球海关数据实时查询",
          desc: "结合实时联网检索获取激光产业相关产品在全球范围内的贸易走势。",
          placeholder: "搜索关键词...",
          tags: ['激光芯片', '光纤激光器', 'HS 8456']
        };
    }
  }, [activeTab]);

  const highPotentialLeads = useMemo(() => [
    { name: "Ahmed M.", tag: "求购 100W 紫外激光器", loc: "土耳其", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Buyer" },
    { name: "John S.", tag: "寻找光纤泵浦源现货", loc: "美国", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Procurement" },
    { name: "Li Wei", tag: "找光纤切割海外代理", loc: "中国", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Exporter" },
    { name: "Grace K.", tag: "咨询超快激光医疗应用", loc: "韩国", url: "https://www.linkedin.com/search/results/all/?keywords=Medical+Laser" },
    { name: "Robert P.", tag: "3D打印激光头替换件", loc: "德国", url: "https://www.linkedin.com/search/results/all/?keywords=Additive+Manufacturing+Laser" },
    { name: "Sanjay D.", tag: "求购激光二极管模块", loc: "印度", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Diode+Import" },
    { name: "Elena V.", tag: "高功率合束器批量需求", loc: "俄罗斯", url: "https://www.linkedin.com/search/results/all/?keywords=Fiber+Combiner" },
    { name: "Kenji T.", tag: "寻求精密光学元件代工", loc: "日本", url: "https://www.linkedin.com/search/results/all/?keywords=Optics+OEM" },
    { name: "Mark H.", tag: "询问手持焊出口关税", loc: "澳大利亚", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Welding" },
    { name: "Sofia L.", tag: "实验室激光安全围栏采购", loc: "巴西", url: "https://www.linkedin.com/search/results/all/?keywords=Laser+Safety" },
  ], []);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCustomsData(query, activeTab);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '查询出错');
    } finally {
      setLoading(false);
    }
  }, [query, activeTab]);

  const renderCommunityContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2.5rem] border-2 border-slate-50 shadow-sm">
           <div className="relative mb-8">
             <div className="w-20 h-20 border-4 border-blue-100 rounded-full animate-spin-slow"></div>
             <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
             <i className="fab fa-linkedin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 text-2xl"></i>
           </div>
           <p className="text-slate-800 font-black text-xl tracking-tighter">正在穿透全球社交网络...</p>
           <p className="text-slate-400 text-sm mt-2 font-medium">正在定位激光产业求购评论与发言人...</p>
        </div>
      );
    }

    if (result && activeTab === AppTab.COMMUNITY) {
      return (
        <div className="space-y-6">
          <div className="bg-white p-10 rounded-[3rem] border-2 border-blue-50 shadow-2xl shadow-blue-500/5">
             <div className="flex items-center gap-4 mb-8">
               <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                  <i className="fas fa-users-viewfinder text-2xl"></i>
               </div>
               <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tighter">实时线索匹配：{query}</h3>
                  <p className="text-sm text-slate-500 font-medium">已找到以下关键讨论与联系渠道</p>
               </div>
             </div>
             <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed font-medium mb-12">
                {result.text}
             </div>
             {result.sources.length > 0 && (
                <div className="mt-10 pt-8 border-t-2 border-slate-50">
                  <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <i className="fas fa-id-card text-blue-500"></i> 直接联系发言人/查看来源
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {result.sources.map((source, idx) => (
                      <a key={idx} href={source.uri} target="_blank" className="flex items-center gap-4 p-4 bg-slate-50 border-2 border-transparent hover:border-blue-500 hover:bg-white transition-all group rounded-2xl">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <i className="fab fa-linkedin-in text-lg"></i>
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block text-sm font-black text-slate-800 truncate group-hover:text-blue-600">{source.title}</span>
                          <span className="block text-[10px] text-slate-400 truncate mt-0.5">点击访问个人主页</span>
                        </div>
                        <i className="fas fa-arrow-right text-[10px] text-slate-300 group-hover:text-blue-500 transition-colors"></i>
                      </a>
                    ))}
                  </div>
                </div>
             )}
          </div>
          <button onClick={() => {setResult(null); setQuery('');}} className="w-full py-5 bg-slate-100 text-slate-500 font-black rounded-3xl hover:bg-slate-200 transition-all text-sm uppercase tracking-widest shadow-inner">发起新的线索检索</button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 -mr-20 -mt-20 rounded-full opacity-50"></div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 relative z-10 tracking-tight">线索检索雷达</h3>
            <p className="text-slate-500 text-sm mb-10 relative z-10 font-medium">输入任何激光产品或品牌，AI 将为您检索全球社交媒体中隐藏的求购评论与潜在决策者。</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
              <div className="p-6 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-500/20 group hover:-translate-y-1 transition-all">
                <i className="fas fa-search-dollar text-3xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity"></i>
                <h4 className="font-black mb-2">精准求购检索</h4>
                <p className="text-xs opacity-80 leading-relaxed font-medium">寻找在 LinkedIn 动态下评论“Interested”或询问价格的潜在买家。</p>
              </div>
              <div className="p-6 bg-slate-900 rounded-3xl text-white shadow-xl shadow-slate-900/20 group hover:-translate-y-1 transition-all">
                <i className="fas fa-link text-3xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity"></i>
                <h4 className="font-black mb-2">直接对话决策人</h4>
                <p className="text-xs opacity-80 leading-relaxed font-medium">自动识别发言人身份，并提供直达其 LinkedIn 个人主页的跳转链接。</p>
              </div>
            </div>
            
            <div className="mt-12 p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
               <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">推荐搜索指令</h4>
               <div className="space-y-3">
                 {["谁在领英上求购高功率光纤激光器？", "检索关于 Trumpf 激光切割机替代方案的评论", "寻找东南亚地区的激光设备代理商咨询动态"].map((cmd, i) => (
                   <button key={i} onClick={() => setQuery(cmd)} className="w-full text-left p-4 bg-white hover:border-blue-500 border-2 border-transparent rounded-2xl text-sm font-bold text-slate-700 transition-all flex items-center justify-between group shadow-sm">
                      {cmd}
                      <i className="fas fa-chevron-right text-[10px] text-slate-300 group-hover:text-blue-600"></i>
                   </button>
                 ))}
               </div>
            </div>
          </div>
        </div>
        
        {/* Right Sidebar */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <h4 className="font-black text-slate-900 flex items-center gap-2">
                  <i className="fas fa-bolt text-amber-500"></i> 近期高潜力线索 (10)
                </h4>
             </div>
             <div className="space-y-3">
                {highPotentialLeads.map((item, i) => (
                  <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 hover:border-blue-100 border border-transparent rounded-2xl transition-all group">
                    <div className="min-w-0">
                      <p className="text-xs font-black text-slate-800 flex items-center gap-2">
                        {item.name}
                        <span className="text-[9px] bg-white text-slate-400 px-1.5 py-0.5 rounded border font-bold uppercase">{item.loc}</span>
                      </p>
                      <p className="text-[10px] text-blue-600 font-bold mt-1 truncate">{item.tag}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                       <i className="fab fa-linkedin-in text-[10px]"></i>
                    </div>
                  </a>
                ))}
             </div>
             <button className="w-full mt-6 py-3 bg-slate-100 text-slate-400 font-bold text-[10px] uppercase tracking-widest rounded-xl">加载更多全球线索</button>
          </div>
          
          <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 className="font-black text-lg mb-4 flex items-center gap-3">检索小贴士</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              尝试搜索具体的型号或品牌（如：Raycus vs IPG），AI 会深入挖掘全球讨论这些产品对比的专业评论，往往这些评论者就是最有潜力的替换客户。
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout activeTab={activeTab} onTabChange={(tab) => {setActiveTab(tab); setResult(null); setError(null); setQuery('');}}>
      <div className="space-y-8 animate-in fade-in duration-500 pb-20">
        
        {/* Search Header */}
        <section className="bg-white p-8 md:p-14 rounded-[3rem] border-2 border-slate-50 shadow-sm text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-blue-50/50 rounded-full blur-[80px]"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">{tabConfig.title}</h2>
            <p className="text-slate-500 mb-12 max-w-2xl mx-auto text-lg font-medium leading-relaxed">{tabConfig.desc}</p>
            
            <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto group">
              <div className="absolute inset-y-0 left-0 pl-7 flex items-center pointer-events-none">
                <i className="fas fa-search text-slate-300 group-focus-within:text-blue-600 transition-colors text-xl"></i>
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tabConfig.placeholder}
                className="w-full pl-16 pr-48 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:bg-white focus:border-blue-500 focus:ring-8 focus:ring-blue-500/5 outline-none transition-all shadow-2xl shadow-slate-200/50 text-slate-800 font-bold text-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-3 top-3 bottom-3 px-10 bg-[#0f172a] text-white font-black rounded-3xl hover:bg-blue-600 hover:scale-105 active:scale-95 disabled:bg-slate-300 transition-all flex items-center gap-3 text-sm shadow-xl shadow-blue-900/10"
              >
                {loading ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-wand-magic-sparkles text-amber-400"></i>}
                {loading ? '检索中' : '执行指令'}
              </button>
            </form>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] self-center mr-3">Intelligence Tags:</span>
              {tabConfig.tags.map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-2.5 bg-white border-2 border-slate-100 text-slate-600 text-xs font-black rounded-2xl hover:border-blue-600 hover:text-blue-600 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {activeTab === AppTab.COMMUNITY ? renderCommunityContent() : (
          <>
            {loading && (
              <div className="flex flex-col items-center justify-center py-24 space-y-8">
                 <div className="relative">
                   <div className="w-24 h-24 border-4 border-slate-100 rounded-[2rem] animate-spin-slow"></div>
                   <div className="w-24 h-24 border-4 border-blue-600 border-t-transparent rounded-[2rem] animate-spin absolute top-0 left-0"></div>
                   <i className="fas fa-atom absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 text-2xl animate-pulse"></i>
                 </div>
                 <div className="text-center">
                   <p className="text-slate-900 font-black text-2xl tracking-tighter">AI 代理正在深度扫描产业链...</p>
                   <p className="text-slate-400 text-sm mt-3 font-bold uppercase tracking-widest">Grounding with Real-time Web Data</p>
                 </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border-2 border-red-100 p-10 rounded-[3rem] flex items-center gap-8 text-red-700 animate-in shake-x duration-500">
                <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center shrink-0 shadow-lg shadow-red-500/10">
                   <i className="fas fa-triangle-exclamation text-3xl"></i>
                </div>
                <div>
                  <h4 className="text-2xl font-black tracking-tight">服务响应异常</h4>
                  <p className="text-base font-medium opacity-80 mt-1">{error}</p>
                  <button onClick={() => handleSearch()} className="mt-5 px-6 py-2 bg-red-600 text-white rounded-xl text-xs font-black shadow-xl shadow-red-500/20 hover:bg-red-700 transition-colors uppercase tracking-widest">重新连接</button>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <CustomsChart />
                </div>
                <div className="space-y-8">
                  <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-50/50 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                    <h3 className="font-black text-slate-900 mb-8 flex items-center gap-3 relative z-10 text-xl tracking-tight">
                      <i className="fas fa-tower-broadcast text-orange-500"></i> 行业情报简报
                    </h3>
                    <div className="space-y-6 relative z-10">
                      {newsItems.slice(0, 5).map((news, i) => (
                        <a key={i} href={news.url} target="_blank" className="flex items-start gap-5 group/item">
                          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 group-hover/item:bg-blue-600 transition-all duration-300 shadow-sm">
                            <i className={`fas ${news.icon} text-sm text-slate-400 group-hover/item:text-white`}></i>
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-black text-slate-700 leading-tight group-hover/item:text-blue-600 transition-colors mb-2">{news.title}</p>
                            <div className="flex items-center gap-3">
                               <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-1 rounded-lg uppercase tracking-tighter">{news.date}</span>
                               <span className="text-[10px] text-blue-500 font-black flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">EXPLORE <i className="fas fa-arrow-right text-[8px]"></i></span>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-[#0f172a] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group border border-slate-800">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-500"></div>
                    <div className="flex items-center gap-5 mb-8">
                      <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40 group-hover:rotate-[15deg] transition-transform duration-500">
                         <i className="fas fa-crosshairs text-xl"></i>
                      </div>
                      <h4 className="font-black text-xl tracking-tight">获客罗盘建议</h4>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-10 font-medium">
                      根据最新进出口热力图，越南制造业对‘1kW-3kW’手持式激光焊接设备展现出极强进口需求，建议立即触达胡志明市周边的五金加工集群。
                    </p>
                    <button 
                      onClick={() => setActiveTab(AppTab.CUSTOMER_SEARCH)}
                      className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-sm transition-all shadow-2xl shadow-blue-500/30 uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                    >
                      精准锁定买家 <i className="fas fa-chevron-right text-[10px]"></i>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {result && (
              <div className="bg-white p-12 md:p-20 rounded-[4rem] border border-slate-100 shadow-2xl animate-in slide-in-from-bottom-16 duration-1000 relative">
                <div className="absolute top-0 right-16 -translate-y-1/2 flex gap-4">
                    <button onClick={() => window.print()} className="w-16 h-16 flex items-center justify-center bg-white hover:bg-slate-50 rounded-2xl shadow-2xl border border-slate-50 transition-all active:scale-90 hover:-translate-y-1"><i className="fas fa-file-pdf text-slate-800 text-xl"></i></button>
                    <button onClick={() => setResult(null)} className="w-16 h-16 flex items-center justify-center bg-white hover:bg-slate-50 rounded-2xl shadow-2xl border border-slate-50 transition-all text-slate-400 active:scale-90 hover:-translate-y-1"><i className="fas fa-close text-xl"></i></button>
                </div>

                <div className="mb-16 pb-12 border-b-2 border-slate-50">
                  <div className="flex items-center gap-4 mb-6">
                      <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black rounded-xl uppercase tracking-[0.3em] shadow-lg shadow-blue-500/20">Deep Intel Report</span>
                      <div className="h-0.5 flex-1 bg-slate-50"></div>
                  </div>
                  <h3 className="text-4xl font-black text-slate-900 capitalize tracking-tighter leading-tight">{activeTab.toLowerCase().replace('_', ' ')}: {query}</h3>
                  <div className="flex items-center gap-6 mt-6">
                      <p className="text-sm text-slate-400 font-black flex items-center gap-2">
                        <i className="far fa-calendar-alt text-blue-500"></i> {new Date(result.timestamp).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-slate-400 font-black flex items-center gap-2">
                        <i className="far fa-clock text-blue-500"></i> {new Date(result.timestamp).toLocaleTimeString()}
                      </p>
                  </div>
                </div>

                <div className="prose prose-slate max-w-none mb-20">
                  <div className="text-slate-700 leading-[2] text-lg whitespace-pre-wrap font-medium">
                    {result.text}
                  </div>
                </div>

                {result.sources.length > 0 && (
                  <div className="bg-slate-50/50 -mx-12 md:-mx-20 -mb-12 md:-mb-20 p-12 md:p-20 border-t-2 border-slate-50 rounded-b-[4rem]">
                    <div className="flex items-center justify-between mb-10">
                       <h4 className="text-[12px] font-black text-slate-400 flex items-center gap-4 uppercase tracking-[0.3em]">
                           <i className="fas fa-fingerprint text-blue-600 text-xl"></i> 数据验证与验证节点 ({result.sources.length})
                       </h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {result.sources.map((source, idx) => (
                        <a key={idx} href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-[2rem] hover:border-blue-500 hover:shadow-[0_20px_50px_-12px_rgba(59,130,246,0.15)] hover:-translate-y-2 transition-all group overflow-hidden relative">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-sm font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner shrink-0">0{idx + 1}</div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors leading-tight mb-1">{source.title}</p>
                                <p className="text-[11px] text-slate-400 truncate font-bold">{source.uri.split('/')[2]}</p>
                            </div>
                            <i className="fas fa-external-link-alt text-xs text-slate-200 group-hover:text-blue-600 transition-colors"></i>
                        </a>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default App;
