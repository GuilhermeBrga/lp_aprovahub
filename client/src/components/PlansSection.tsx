import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import AprovaEnem from "../assets/Capa horizontal Aprova ENEM.jpg"
import ResolveEnem from "../assets/Capa horizontal Resolve Enem 2.jpg"

interface Course {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
}

interface Plan {
  id: string;
  name: string;
  period: string;
  description: string;
  courses: Course[];
  highlighted?: boolean;
}

const courses: Record<string, Course> = {
  resolve: {
    id: "resolve",
    name: "ResolveENEM",
    description: "Domine técnicas de resolução de questões",
    image: ResolveEnem,
    features: [
      "Resolução de questões ENEM",
      "Técnicas e estratégias"
    ],
  },
  aprova: {
    id: "aprova",
    name: "AprovaENEM",
    description: "Prepare-se completamente para sua aprovação no ENEM",
    image: AprovaEnem,
    features: [
      "Aulas completas de todas as disciplinas",
      "Material didático exclusivo"
    ],
  },
};

const plans: Plan[] = [
  {
    id: "monthly",
    name: "Plano Mensal",
    period: "mês",
    description: "Acesso completo a todos os cursos por um mês",
    courses: [courses.resolve, courses.aprova],
  },
  {
    id: "annual",
    name: "Plano Anual",
    period: "ano",
    description: "Acesso completo a todos os cursos por 12 meses",
    courses: [courses.resolve, courses.aprova],
    highlighted: true,
  },
];

export default function PlansSection() {
  const [selectedPlan, setSelectedPlan] = useState<string>("annual");

  return (
    <section id="planos" className="relative py-20 bg-white overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-[rgb(243,146,0)] opacity-5 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgb(1,71,93)] opacity-5 rounded-full -ml-48 -mb-48" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-in-down">
          <h2 className="display-medium text-[rgb(1,71,93)] mb-4">
            Escolha seu Plano
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acesso ilimitado a todos os nossos cursos com diferentes opções de pagamento
          </p>
        </div>

        <div className="flex justify-center mb-12 animate-fade-in">
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            {plans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`px-6 py-3 rounded-md font-semibold transition-all ${
                  selectedPlan === plan.id
                    ? 'bg-[rgb(243,146,0)] text-white shadow-lg'
                    : 'text-gray-700 hover:text-[rgb(243,146,0)]'
                }`}
              >
                {plan.name}
              </button>
            ))}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                selectedPlan === plan.id
                  ? 'ring-2 ring-[rgb(243,146,0)] shadow-2xl scale-105'
                  : 'shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Card Background */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'url(https://d2xsxph8kpxj0f.cloudfront.net/310419663028876568/86j8DjrUqcc4AtoauZj2fB/pricing-background-FKxXTnRWCP4pSJ5PwKFW.webp)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="absolute inset-0 bg-white/95" />

              {/* Highlighted Badge */}
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-[rgb(243,146,0)] text-white px-4 py-2 rounded-bl-lg font-bold text-sm">
                  MAIS POPULAR
                </div>
              )}

              {/* Card Content */}
              <div className="relative z-10 p-8">
                <h3 className="heading-large text-[rgb(1,71,93)] mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                {/* CTA Button */}
                <a href={"https://aprovahub.estudali.com.br/auth/register"}><Button
                  className={`w-full py-6 mb-8 font-semibold text-lg rounded-lg transition-all ${
                    selectedPlan === plan.id
                      ? 'bg-[rgb(243,146,0)] hover:bg-[rgb(220,130,0)] text-white'
                      : 'bg-[rgb(1,71,93)] hover:bg-[rgb(1,50,70)] text-white'
                  }`}
                >
                  Começar Agora
                </Button></a>

                {/* Courses */}
                <div id="cursos" className="space-y-4">
                  <p className="font-semibold text-[rgb(1,71,93)] mb-4">
                    Cursos Inclusos:
                  </p>
                  {plan.courses.map((course) => (
                    <div key={course.id} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[rgb(243,146,0)] flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-gray-800">{course.name}</p>
                        <p className="text-sm text-gray-600">{course.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="heading-large text-[rgb(1,71,93)] text-center mb-12 animate-slide-in-down">
            Nossos Cursos
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.values(courses).map((course, index) => (
              <div
                key={course.id}
                className={`group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  index === 0 ? 'animate-slide-in-up' : 'animate-slide-in-up'
                }`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Course Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                {/* Course Info */}
                <div className="p-6 bg-white">
                  <h4 className="heading-medium text-[rgb(1,71,93)] mb-2">
                    {course.name}
                  </h4>
                  <p className="text-gray-600 mb-4">{course.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-2 h-2 bg-[rgb(243,146,0)] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
