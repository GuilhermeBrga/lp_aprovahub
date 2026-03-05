import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/assets/logo branca.png";
import {useState} from "react";
import PrivacityModal from "@/components/PrivacityModal.tsx"
import TermsModal from "@/components/TermsModal.tsx"


export default function Footer() {
    const currentYear = new Date().getFullYear();
    const [openPrivacy, setOpenPrivacy] = useState(false);
    const [openTerms, setOpenTerms] = useState(false);

    const handleScroll = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

  return (
    <footer className="bg-[rgb(1,71,93)] text-white">

      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="animate-slide-in-up">
            <div className="flex items-center mb-4">
                <a href={"/"}><img src={Logo} alt="logo" /></a>
            </div>
            <p className="text-gray-300 mb-4">
              O caminho certo para aprovação!
            </p>
            {/* Social Media */}
            <div className="flex gap-4">
              <a
                // href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[rgb(243,146,0)] rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/aprovahub_cursos/"
                className="w-10 h-10 bg-white/10 hover:bg-[rgb(243,146,0)] rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                // href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[rgb(243,146,0)] rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                // href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[rgb(243,146,0)] rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-bold text-lg mb-4 text-[rgb(243,146,0)]">Produto</h4>
            <ul className="space-y-2">
              <li>
                <a onClick={() => handleScroll("planos")} className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                  Planos
                </a>
              </li>
              <li>
                <a onClick={() => handleScroll("cursos")} className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                  Cursos
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-bold text-lg mb-4 text-[rgb(243,146,0)]">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                  Quem somos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-slide-in-up" style={{ animationDelay: "0.3s" }}>
            <h4 className="font-bold text-lg mb-4 text-[rgb(243,146,0)]">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[rgb(243,146,0)]" />
                <a href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  contato@aprovahub.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[rgb(243,146,0)]" />
                <a className="text-gray-300 hover:text-white transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[rgb(243,146,0)] flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  São Paulo, SP
                  <br />
                  Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-300 text-sm">
          <p>
            &copy; {currentYear} AprovaHub. Todos os direitos reservados.
          </p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <button
                    onClick={() => setOpenPrivacy(true)}
                    className="hover:text-white transition-colors"
                >
                    Política de Privacidade
                </button>

                <button
                    onClick={() => setOpenTerms(true)}
                    className="hover:text-white transition-colors"
                >
                    Termos de Serviço
                </button>
            </div>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="bg-[rgb(243,146,0)] py-4">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-semibold text-white">
            Pronto para transformar seu futuro?
          </p>
          <a
            href="https://aprovahub.estudali.com.br/auth/register"
            className="px-8 py-2 bg-white text-[rgb(1,71,93)] font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Começar Agora
          </a>
        </div>
      </div>
        <PrivacityModal
            open={openPrivacy}
            onClose={() => setOpenPrivacy(false)}
            title="Política de Privacidade"
        >
            <p>
                Suas informações são utilizadas apenas para melhorar a experiência na
                plataforma AprovaHub e não são compartilhadas com terceiros sem consentimento.
            </p>
        </PrivacityModal>


        <TermsModal
            open={openTerms}
            onClose={() => setOpenTerms(false)}
            title="Termos de Uso"
        >
            <p>
                Ao utilizar a plataforma AprovaHub você concorda com nossos termos de uso
                e políticas da plataforma.
            </p>
        </TermsModal>

    </footer>
  );
}
