import { Button } from '@/components/ui/button'
import { CheckCircle, Target, Zap, Users } from 'lucide-react'
import Header from "../components/HeaderPages.tsx"
import Footer from "../components/Footer.tsx"
import AprovaHub from "../../public/logo simplificado.png"

export default function About() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header/>
            <section className="relative py-20 bg-gradient-to-r from-[rgb(1,71,93)] to-[rgb(1,100,130)] text-white overflow-hidden">
                <div className="container relative z-10">
                    <div className="text-center animate-slide-in-down">
                        <h1 className="display-large text-white mb-4">
                            Quem Somos
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                            Transformando vidas através da educação de qualidade
                        </p>
                    </div>
                </div>

                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgb(243,146,0)]/10 rounded-full -ml-48 -mb-48" />
            </section>

            {/* Main Content */}
            <section className="py-20 bg-white">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                        {/* Image */}
                        <div className="animate-slide-in-left">
                            <img
                                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663028876568/86j8DjrUqcc4AtoauZj2fB/about-us-hero-WM2RKji8Lk7JBd8Lu3vWPc.webp"
                                alt="Time AprovaHub"
                                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="animate-slide-in-right">
                            <h2 className="heading-large text-[rgb(1,71,93)] mb-6">
                                Sobre o AprovaHub
                            </h2>
                            <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                                O AprovaHub é uma plataforma educacional digital criada para complementar a preparação de estudantes que buscam aprovação no Enem e nos mais diversos vestibulares do Brasil.
                                Nossa metodologia é fundamentada diretamente nas competências e habilidades exigidas pelos principais exames do país.
                                Cada curso é elaborado a partir de análises criteriosas realizadas por nossos professores, que conhecem profundamente os padrões de cobrança e as tendências de cada vestibular.
                                Aliamos experiência pedagógica sólida a recursos tecnológicos de última geração. Tudo pensado para garantir clareza, segurança e eficiência na sua jornada de preparação.
                            </p>
                            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                                Acreditamos que a educação deve ser acessível, estratégica e de alta qualidade. Por isso, disponibilizamos nossos cursos no formato EAD por assinatura, permitindo que cada aluno tenha acesso a uma ampla variedade de conteúdos com excelente custo-benefício. O AprovaHub existe para ser o caminho seguro rumo à sua aprovação. Aqui, você encontra estrutura, orientação e metodologia para alcançar seus objetivos com confiança.
                            </p>

                            <div className="flex gap-4">
                                <a href="https://aprovahub.estudali.com.br/auth/register"><Button className="bg-[rgb(243,146,0)] hover:bg-[rgb(220,130,0)] text-white font-semibold px-8 py-6">
                                    Começar Agora
                                </Button></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-gray-50">
                <div className="container">
                    <h2 className="heading-large text-[rgb(1,71,93)] text-center mb-16 animate-slide-in-down">
                        Nossa Missão e Visão
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Mission */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all animate-slide-in-up">
                            <div className="w-16 h-16 bg-[rgb(243,146,0)] rounded-full flex items-center justify-center mb-6">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="heading-medium text-[rgb(1,71,93)] mb-4">
                                Nossa Missão
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Capacitar estudantes brasileiros a alcançarem suas metas educacionais através de ensino de qualidade, tecnologia inovadora e suporte personalizado. Queremos ser o parceiro confiável na jornada de cada aluno rumo ao sucesso no ENEM.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
                            <div className="w-16 h-16 bg-[rgb(1,71,93)] rounded-full flex items-center justify-center mb-6">
                                <Zap className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="heading-medium text-[rgb(1,71,93)] mb-4">
                                Nossa Visão
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Ser a plataforma educacional mais confiável e inovadora do Brasil, reconhecida por transformar vidas através da educação. Queremos criar um mundo onde o acesso à educação de qualidade não é privilégio, mas direito de todos.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Offer */}
            <section className="py-20 bg-white">
                <div className="container">
                    <h2 className="heading-large text-[rgb(1,71,93)] text-center mb-16 animate-slide-in-down">
                        O Que Oferecemos aos Alunos
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: '📚',
                                title: 'Cursos Especializados',
                                description: 'Aulas completas e materiais didáticos de alta qualidade para todas as disciplinas do ENEM',
                            },
                            {
                                icon: '📊',
                                title: 'Análise de Desempenho',
                                description: 'Relatórios detalhados para acompanhar seu progresso e identificar áreas de melhoria',
                            },
                            {
                                icon: '⏰',
                                title: 'Flexibilidade Total',
                                description: 'Estude no seu próprio ritmo, quando e onde quiser, sem limitações',
                            },
                            {
                                icon: '🚀',
                                title: 'Suporte 24/7',
                                description: 'Equipe de suporte sempre disponível para ajudar com dúvidas técnicas ou pedagógicas',
                            },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all animate-fade-in border-l-4 border-[rgb(243,146,0)]"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h4 className="font-bold text-[rgb(1,71,93)] mb-2">
                                    {item.title}
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container">
                    <h2 className="heading-large text-[rgb(1,71,93)] text-center mb-16 animate-slide-in-down">
                        Nossos Valores
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Excelência',
                                description: 'Comprometidos com a qualidade em tudo o que fazemos, desde o conteúdo até o atendimento',
                            },
                            {
                                title: 'Inovação',
                                description: 'Constantemente buscamos novas formas de melhorar a experiência de aprendizado',
                            },
                            {
                                title: 'Inclusão',
                                description: 'Acreditamos que educação de qualidade deve ser acessível a todos os estudantes',
                            },
                            {
                                title: 'Transparência',
                                description: 'Somos honestos sobre nossos resultados, desafios e compromissos com nossos alunos',
                            },
                            {
                                title: 'Empatia',
                                description: 'Entendemos os desafios dos alunos e criamos soluções pensadas em suas necessidades',
                            },
                            {
                                title: 'Sustentabilidade',
                                description: 'Comprometidos com práticas educacionais que geram impacto positivo duradouro',
                            },
                        ].map((value, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all animate-slide-in-up text-center"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <CheckCircle className="w-12 h-12 text-[rgb(243,146,0)] mx-auto mb-4" />
                                <h4 className="heading-medium text-[rgb(1,71,93)] mb-3">
                                    {value.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-r from-[rgb(1,71,93)] to-[rgb(243,146,0)] text-white">
                <div className="container text-center animate-slide-in-down">
                    <h2 className="heading-large text-white mb-6">
                        Faça Parte da Comunidade AprovaHub
                    </h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                        Junte-se a milhares de alunos que já estão transformando suas vidas através da educação de qualidade
                    </p>
                    <a href="https://aprovahub.estudali.com.br/auth/register"><Button className="bg-white text-[rgb(1,71,93)] hover:bg-gray-100 font-bold text-lg px-10 py-6 rounded-lg shadow-lg">
                        Começar Minha Jornada
                    </Button></a>
                </div>
            </section>

            <Footer/>
        </div>
    )
}
