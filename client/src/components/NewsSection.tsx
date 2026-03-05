import { Button } from "@/components/ui/button";
import { Sparkles, Gift } from "lucide-react";

export default function NewsSection() {
  return (
    <section id="novidades" className="relative py-20 bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[rgb(243,146,0)] opacity-10 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgb(1,71,93)] opacity-10 rounded-full -ml-48 -mb-48" />

      <div className="container relative z-10">
        {/* Main Announcement Banner */}
        <div className="animate-slide-in-down">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[rgb(1,71,93)] via-[rgb(1,100,130)] to-[rgb(243,146,0)]" />

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32" />

            {/* Content */}
            <div className="relative z-10 px-8 py-16 md:py-20 text-center">
              {/* Icon */}
              <div className="flex justify-center mb-6 animate-float">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                  <Gift className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Main Text */}
              <h2 className="display-medium text-white mb-4">
                Cadastre-se Agora
              </h2>
              <p className="text-2xl md:text-3xl font-bold text-white mb-6">
                Ganhe 3 Cursos Grátis!
              </p>

              {/* Description */}
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
                Aproveite essa oportunidade especial e ganhe 3 cursos
                gratuitamente ao se cadastrar agora. Oferta válida por tempo
                limitado!
              </p>

              {/* Benefits List */}
              <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Sparkles className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">Acesso Imediato</p>
                  <p className="text-white/80 text-sm">Comece a estudar hoje</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Gift className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">3 Cursos Grátis</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Sparkles className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">Um mundo de opções</p>
                  <p className="text-white/80 text-sm">Venha descobrir o caminho para sua aprovação!</p>
                </div>
              </div>

              {/* CTA Button */}
              <a href="https://aprovahub.estudali.com.br/auth/register"><Button className="bg-white text-[rgb(1,71,93)] hover:bg-gray-100 font-bold text-lg px-10 py-6 rounded-lg shadow-lg animate-pulse-soft">
                Aproveitar Oferta Agora
              </Button></a>

              {/* Timer */}
              <p className="text-white/80 text-sm mt-6">
                ⏰ Oferta válida por tempo limitado!
              </p>
            </div>
          </div>
        </div>

        {/* Secondary News Cards */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 animate-fade-in">
          {[
            {
              title: "Cursos Especializados",
              description:
                "Aulas completas e materiais didáticos de alta qualidade para seus estudos.",
              icon: "📚",
            },
            {
              title: "Análise de Desempenho",
              description:
                "Relatórios detalhados para acompanhar seu progresso e identificar áreas de melhoria",
              icon: "📊",
            },
            {
              title: "Flexibilidade Total",
              description:
                "Estude no seu próprio ritmo, quando e onde quiser, sem limitações",
              icon: "⏰",
            },
             {
                 title: "Suporte 24/7",
                 description:
                     "Equipe de suporte sempre disponível para ajudar com dúvidas técnicas ou pedagógicas",
                 icon: "🚀",
             },
          ].map((news, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-[rgb(243,146,0)]"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="text-4xl mb-4">{news.icon}</div>
              <h3 className="heading-medium text-[rgb(1,71,93)] mb-2">
                {news.title}
              </h3>
              <p className="text-gray-600">{news.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
