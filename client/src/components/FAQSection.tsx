import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


const faqs = [
  {
    id: "1",
    question: "Como funciona a plataforma AprovaHub?",
    answer:
      "A AprovaHub é uma plataforma educacional online que oferece cursos especializados para preparação em vestibulares. Você pode acessar as aulas e materiais didáticos a qualquer hora, de qualquer lugar. Nossa plataforma utiliza inteligência artificial para personalizar sua experiência de aprendizado.",
  },
  {
    id: "2",
    question: "Qual é a diferença entre os planos mensal e anual?",
    answer:
      "O plano mensal oferece acesso completo a todos os cursos por um mês. O plano anual oferece o mesmo acesso por 12 meses. Ambos incluem os cursos ResolveENEM e AprovaENEM.",
  },
  {
    id: "3",
    question: "Posso cancelar minha assinatura a qualquer momento?",
    answer:
      "Sim, você pode cancelar sua assinatura a qualquer momento sem penalidades e não será cobrado novamente.",
  },
  {
    id: "4",
    question: "Existe suporte ao aluno?",
    answer:
      "Absolutamente! Oferecemos suporte via whatsapp e email. Nossos especialistas estão disponíveis para ajudar com dificuldades técnicas.",
  },
  {
    id: "5",
    question: "Há garantia de aprovação no ENEM?",
    answer:
      "Embora não possamos garantir aprovação, nossos cursos e materiais são desenvolvidos por professores especialistas que estudaram a Matriz de Referência do ENEM para desenvolvê-los. O sucesso depende do seu comprometimento e dedicação aos estudos.",
  },
  {
    id: "6",
    question: "Posso acessar os cursos no celular?",
    answer:
      "Sim! A plataforma AprovaHub é totalmente responsiva e funciona perfeitamente em smartphones, tablets e computadores. Você pode estudar no seu próprio ritmo, onde e quando quiser.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[rgb(1,71,93)] opacity-5 rounded-full -ml-48 -mt-48" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[rgb(243,146,0)] opacity-5 rounded-full -mr-48 -mb-48" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-in-down">
          <h2 className="display-medium text-[rgb(1,71,93)] mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre a plataforma AprovaHub
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto animate-fade-in mb-10">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border border-gray-200 rounded-lg px-6 bg-white hover:border-[rgb(243,146,0)] transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-[rgb(1,71,93)] hover:text-[rgb(243,146,0)] py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-slide-in-up">
          <p className="text-lg text-gray-600 mb-4">
            Ainda tem dúvidas? Entre em contato com nosso suporte
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-[rgb(243,146,0)] text-white font-semibold rounded-lg hover:bg-[rgb(220,130,0)] transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  );
}
