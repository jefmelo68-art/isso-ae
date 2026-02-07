
import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  XCircle, 
  Download, 
  PlayCircle, 
  Star, 
  ShieldCheck, 
  Lock, 
  Smartphone, 
  Headphones,
  ShoppingBag,
  Gift,
  X,
  ArrowRight,
  Menu,
  Heart,
  HandsPraying,
  BookOpen,
  Calculator,
  Users,
  Hand
} from 'lucide-react';
import { FEATURES, TESTIMONIALS, FAQS } from './constants';

// --- Utility Components ---

const IconWrapper = ({ name, className }: { name: string, className?: string }) => {
  switch (name) {
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Heart': return <Heart className={className} />;
    case 'Hand': return <Hand className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Star': return <Star className={className} />;
    default: return <Star className={className} />;
  }
};

const SectionHeader = ({ title, subtitle, light = false }: { title: string, subtitle: string, light?: boolean }) => (
  <div className="text-center mb-12">
    <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-blue-900'}`}>{title}</h2>
    <p className={`text-lg md:text-xl max-w-3xl mx-auto ${light ? 'text-blue-100' : 'text-gray-600'}`}>{subtitle}</p>
  </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Exit Intent
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 0) {
        setIsPopupVisible(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handlePlanSelection = (plan: string) => {
    alert(`Ótima escolha pelo plano ${plan}! Em uma implementação real, você seria redirecionado para o checkout seguro.`);
  };

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Exit Intent Popup */}
      {isPopupVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsPopupVisible(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-orange-500 transition-colors"
            >
              <X size={28} />
            </button>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg">
                <Gift size={32} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2 font-serif">Espere! Não vá ainda</h3>
              <p className="text-gray-600 mb-6">Leve <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold">50% de desconto</span> no plano anual. Uma oferta especial para você que busca paz espiritual.</p>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-8 text-left">
                <p className="font-medium text-yellow-800 flex items-center gap-2">
                  <PlayCircle size={18} /> Oferta válida apenas pelos próximos 10 minutos
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsPopupVisible(false);
                  const el = document.getElementById('oferta');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-primary-gradient w-full py-4 rounded-full text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform pulse-animation"
              >
                Quero 50% de Desconto
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-gradient rounded-full flex items-center justify-center shadow-md">
               <span className="text-white font-bold">CE</span>
            </div>
            <span className="text-xl font-bold text-blue-900 font-serif hidden sm:block">Companheiro Espiritual</span>
          </div>

          <div className="hidden lg:flex items-center gap-8 text-gray-600 font-medium">
            <a href="#beneficios" className="hover:text-orange-500 transition-colors">Benefícios</a>
            <a href="#funcionalidades" className="hover:text-orange-500 transition-colors">Funcionalidades</a>
            <a href="#depoimentos" className="hover:text-orange-500 transition-colors">Depoimentos</a>
            <a href="#oferta" className="hover:text-orange-500 transition-colors">Preços</a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="#oferta" 
              className="bg-primary-gradient px-6 py-2.5 rounded-full text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
            >
              Testar Grátis
            </a>
            <button 
              className="lg:hidden text-blue-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
            <a href="#beneficios" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-600">Benefícios</a>
            <a href="#funcionalidades" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-600">Funcionalidades</a>
            <a href="#depoimentos" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-600">Depoimentos</a>
            <a href="#oferta" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-600">Preços</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-3/5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold mb-8">
                <Star size={16} className="fill-current" />
                <span>+10.000 cristãos transformados</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-blue-900 leading-[1.1] mb-8 font-serif">
                Encontre Paz Espiritual <span className="text-transparent bg-clip-text bg-primary-gradient">Todos os Dias</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Um aplicativo feito para quem busca uma conexão mais próxima com Deus, sem complicações teológicas. Seu amigo espiritual que caminha com você.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="#oferta" 
                  className="bg-primary-gradient w-full sm:w-auto px-10 py-5 rounded-full text-white font-bold text-lg shadow-2xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <Download size={20} /> Começar Jornada
                </a>
                <a 
                  href="#funcionalidades" 
                  className="bg-blue-900 w-full sm:w-auto px-10 py-5 rounded-full text-white font-bold text-lg shadow-xl hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                >
                  <PlayCircle size={20} /> Ver Como Funciona
                </a>
              </div>
              <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6 text-gray-500 font-medium">
                <span className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500" /> Sem jargões</span>
                <span className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500" /> Interface Simples</span>
                <span className="flex items-center gap-2"><CheckCircle size={18} className="text-green-500" /> Todas as idades</span>
              </div>
            </div>
            <div className="lg:w-2/5 relative">
              <div className="relative floating-animation z-10">
                <img 
                  src="https://picsum.photos/seed/spirit/800/1200" 
                  alt="App Preview" 
                  className="w-full max-w-[320px] mx-auto rounded-[3rem] border-8 border-white shadow-2xl"
                />
                <div className="absolute -bottom-8 -left-8 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-blue-50 max-w-[240px]">
                  <div className="w-12 h-12 bg-primary-gradient rounded-full flex items-center justify-center text-white">
                    <Heart size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-900">Versículo do Dia</p>
                    <p className="text-xs text-gray-500 italic">"Eu estarei com você sempre"</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section id="beneficios" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Você já se sentiu assim?"
            subtitle="Muitos cristãos enfrentam desafios espirituais no dia a dia, mas não têm um apoio acessível e acolhedor."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { color: 'red', title: 'Distante de Deus', desc: 'Sente que sua conexão está fraca e não sabe como restabelecê-la.', icon: 'CloudRain' },
              { color: 'blue', title: 'Dúvidas sobre o Futuro', desc: 'Ansioso sobre o amanhã e busca orientação espiritual clara.', icon: 'HelpCircle' },
              { color: 'yellow', title: 'Não sabe por onde começar', desc: 'A Bíblia parece complexa e você se sente perdido na leitura.', icon: 'Map' },
              { color: 'purple', title: 'Não sabe como orar', desc: 'Quer conversar com Deus mas tem dificuldade em se expressar.', icon: 'MessageCircle' },
              { color: 'green', title: 'Falta de constância', desc: 'Começa com entusiasmo mas perde a regularidade na fé.', icon: 'Calendar' },
              { color: 'orange', title: 'Solidão espiritual', desc: 'Sente que precisa de um amigo, mas não tem com quem compartilhar.', icon: 'User' }
            ].map((item, idx) => (
              <div key={idx} className={`p-8 rounded-2xl border-l-4 border-${item.color}-400 bg-white shadow-lg shadow-gray-100 hover:-translate-y-1 transition-transform`}>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <div className="max-w-4xl mx-auto bg-blue-50 rounded-3xl p-10 md:p-16 border border-blue-100">
              <h3 className="text-3xl font-bold text-blue-900 mb-6 font-serif">E se existisse uma solução simples?</h3>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                Um <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold">companheiro espiritual digital</span> que caminha com você, oferecendo orientação prática, orações guiadas e apoio diário - sem julgamentos.
              </p>
              <a href="#funcionalidades" className="bg-primary-gradient px-12 py-4 rounded-full text-white font-bold text-lg shadow-xl inline-flex items-center gap-2 hover:scale-105 transition-transform">
                Conhecer a Solução <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="funcionalidades" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Funcionalidades Pensadas Para Você"
            subtitle="Cada detalhe foi cuidadosamente desenvolvido para atender às suas necessidades espirituais diárias."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div key={feature.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-16 h-16 bg-primary-gradient rounded-full flex items-center justify-center text-white mb-6 shadow-md">
                  <IconWrapper name={feature.icon} className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="O Que Nossos Usuários Dizem"
            subtitle="Mais de 10.000 cristãos já transformaram sua caminhada espiritual."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border-t-4 border-orange-400 relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${t.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">{t.name}, {t.age} anos</h4>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{t.role} • {t.timeUsed}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-6 text-orange-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed text-lg">"{t.text}"</p>
                <div className="absolute top-8 right-8 text-orange-100 -z-0">
                  <PlayCircle size={64} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-blue-900 rounded-3xl p-12 text-white shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold mb-2">10.000+</p>
                <p className="text-blue-200 text-sm">Cristãos Ativos</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">4,9</p>
                <p className="text-blue-200 text-sm">Nota nas Lojas</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">94%</p>
                <p className="text-blue-200 text-sm">Taxa de Satisfação</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">42%</p>
                <p className="text-blue-200 text-sm">Público 60+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="oferta" className="py-24 bg-blue-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-2 rounded-full font-bold mb-6">
              <ShieldCheck size={20} /> 30 Dias de Garantia Incondicional
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 font-serif">Escolha Seu Plano</h2>
            <p className="text-xl text-gray-600">Invista em sua paz espiritual. Menos de R$ 0,50 por dia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Monthly */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col">
              <div className="bg-gray-50 p-8 text-center border-b border-gray-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">Plano Mensal</h3>
                <p className="text-gray-500">Perfeito para quem quer experimentar</p>
              </div>
              <div className="p-10 flex-grow">
                <div className="text-center mb-10">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-blue-900 font-serif">R$ 14,90</span>
                    <span className="text-gray-400 font-medium">/mês</span>
                  </div>
                  <p className="text-gray-500 mt-2">Menos de R$ 0,50 por dia</p>
                </div>
                <ul className="space-y-4 mb-10">
                  {['Todas as funcionalidades', 'Atualizações semanais', 'Suporte por e-mail', 'Cancelamento a qualquer momento'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle size={20} className="text-green-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handlePlanSelection('Mensal')}
                  className="w-full py-4 rounded-full bg-blue-900 text-white font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg"
                >
                  Escolher Mensal
                </button>
              </div>
            </div>

            {/* Annual */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-orange-400 flex flex-col relative scale-105 md:scale-110">
              <div className="absolute top-4 right-4 bg-orange-400 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                Melhor Valor
              </div>
              <div className="bg-orange-50 p-8 text-center border-b border-orange-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">Plano Anual</h3>
                <p className="text-orange-700 font-medium">Melhor custo-benefício</p>
              </div>
              <div className="p-10 flex-grow">
                <div className="text-center mb-10">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-6xl font-bold text-blue-900 font-serif">R$ 119,90</span>
                    <span className="text-gray-400 font-medium">/ano</span>
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <span className="text-gray-400 line-through">R$ 178,80</span>
                    <span className="bg-green-100 text-green-700 text-xs font-black px-2 py-1 rounded">33% ECONOMIA</span>
                  </div>
                  <p className="text-orange-600 font-bold mt-2">Equivale a R$ 9,99/mês</p>
                </div>
                <ul className="space-y-4 mb-10">
                  {[
                    'Todas as funcionalidades do app', 
                    'Acesso ilimitado Premium', 
                    'Suporte prioritário 24h', 
                    '2 meses de bônus incluídos',
                    'Bônus: Guia de Meditação'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle size={20} className="text-green-500 shrink-0" />
                      <span className={i >= 3 ? "font-bold" : ""}>{item}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handlePlanSelection('Anual')}
                  className="w-full py-4 rounded-full bg-primary-gradient text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform pulse-animation"
                >
                  Escolher Anual (Recomendado)
                </button>
              </div>
            </div>
          </div>

          <div className="mt-24 max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-600 shrink-0">
                <ShoppingBag size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Garantia Risco Zero</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Se em até 30 dias você não estiver satisfeito, devolvemos 100% do seu dinheiro. Sem perguntas. Acreditamos tanto na transformação que oferecemos que o risco é todo nosso.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4 text-sm font-bold text-blue-900">
                  <span className="flex items-center gap-1"><Lock size={14} /> Compra Segura</span>
                  <span className="flex items-center gap-1"><ShieldCheck size={14} /> Dados Protegidos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Perguntas Frequentes"
            subtitle="Tire suas dúvidas e comece sua jornada com tranquilidade."
          />
          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq) => (
              <div 
                key={faq.id} 
                className="border border-gray-100 rounded-2xl overflow-hidden hover:border-orange-200 transition-colors"
              >
                <button 
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span className="text-lg font-bold text-blue-900">{faq.question}</span>
                  {openFaq === faq.id ? <ChevronUp className="text-orange-500" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {openFaq === faq.id && (
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed bg-orange-50/30 animate-in slide-in-from-top duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 font-serif leading-tight">Chegou a hora de transformar <br className="hidden md:block"/>sua vida espiritual.</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Junte-se a milhares de cristãos que encontraram paz e constância na caminhada com Deus.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="#oferta" 
              className="bg-primary-gradient px-12 py-5 rounded-full text-white font-bold text-xl shadow-2xl hover:scale-105 transition-transform w-full sm:w-auto"
            >
              Começar Grátis Agora
            </a>
            <div className="text-blue-200 text-sm font-medium">
              Garantia de 30 dias • Cancelamento fácil
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-blue-300">
            <div className="flex items-center gap-2"><Smartphone size={20} /> Disponível para iOS e Android</div>
            <div className="flex items-center gap-2"><Headphones size={20} /> Suporte dedicado</div>
            <div className="flex items-center gap-2"><Lock size={20} /> 100% Seguro</div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.1)_0%,_transparent_70%)]" />
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-16 border-t border-blue-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary-gradient rounded-full flex items-center justify-center">
                  <span className="font-bold">CE</span>
                </div>
                <span className="text-2xl font-bold font-serif">Companheiro Espiritual</span>
              </div>
              <p className="text-blue-200 max-w-md leading-relaxed">
                Apoiando sua caminhada com Deus de forma simples, acessível e acolhedora. Juntos, todos os dias.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-orange-400">Links Rápidos</h4>
              <ul className="space-y-3 text-blue-200">
                <li><a href="#beneficios" className="hover:text-white transition-colors">Benefícios</a></li>
                <li><a href="#funcionalidades" className="hover:text-white transition-colors">Funcionalidades</a></li>
                <li><a href="#oferta" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-orange-400">Legal</h4>
              <ul className="space-y-3 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-blue-900 text-center">
            <p className="text-blue-400 text-sm mb-4">© 2024 Companheiro Espiritual. Todos os direitos reservados.</p>
            <p className="text-blue-500 text-xs max-w-2xl mx-auto leading-relaxed">
              Este aplicativo não substitui a igreja ou comunidade cristã. É um complemento à sua vida espiritual. Não prometemos milagres, mas oferecemos companhia e apoio na sua caminhada com Deus.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
