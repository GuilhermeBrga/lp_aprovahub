import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Banner from "../assets/Banner login 2.jpg"

export default function HeroBanner() {

    const handleScroll = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

  return (
    <section id="home" className="relative w-full h-screen min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            `url(${Banner})`,
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 container flex flex-col items-center justify-center text-center gap-8 py-20">
        <div className="animate-slide-in-down space-y-6">
          <h1 className="display-large text-white drop-shadow-lg">
            AprovaHub
          </h1>
          <p className="text-xl md:text-2xl text-white drop-shadow-md max-w-2xl mx-auto font-light">
            O caminho certo para aprovação!
          </p>
        </div>

        <div className="animate-slide-in-up flex flex-col sm:flex-row gap-4 justify-center">
          <a href={"https://aprovahub.estudali.com.br/auth/register"}><Button className="bg-[rgb(243,146,0)] hover:bg-[rgb(243,146,0)] text-white font-semibold text-lg px-8 py-6 rounded-lg flex items-center gap-2 shadow-lg">
            Começar Agora
            <ArrowRight className="w-5 h-5" />
          </Button></a>
          <Button
            variant="outline"
            className="bg-[rgb(1,71,93)] text-white border-0 hover:bg-[hover:rgb(1,71,93] font-semibold text-lg px-8 py-6 rounded-lg flex items-center gap-2 shadow-lg "
            onClick={() => handleScroll("cursos")}
          >
            Conhecer Cursos
          </Button>
        </div>

        <div className="animate-fade-in mt-12 grid grid-cols-3 gap-8 max-w-2xl">
          <div className="text-center">
            <p className="text-3xl font-bold text-[rgb(243,146,0)] drop-shadow-md">Cursos</p>
            <p className="text-white text-sm drop-shadow-md">Exclusivos</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-[rgb(243,146,0)] drop-shadow-md">Um time</p>
            <p className="text-white text-sm drop-shadow-md">completo pronto para te atender</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-[rgb(243,146,0)] drop-shadow-md">Destaque</p>
            <p className="text-white text-sm drop-shadow-md">no mercado</p>
          </div>
        </div>
      </div>
    </section>
  );
}
