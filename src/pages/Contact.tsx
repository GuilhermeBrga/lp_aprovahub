import ContactForm from '../components/ContactForm'
import Header from "../components/HeaderPages";
import Footer from "../components/Footer";


export default function Contact() {
    return (
        <div className="min-h-screen flex flex-col bg-white">

            <Header/>

            <section className="relative py-20 bg-gradient-to-r from-[rgb(1,71,93)] to-[rgb(1,100,130)] text-white overflow-hidden">
                <div className="container relative z-10">
                    <div className="text-center animate-slide-in-down">
                        <h1 className="display-large text-white mb-4">
                            Fale Conosco
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                            Estamos aqui para ajudar e responder suas dúvidas
                        </p>
                    </div>
                </div>

                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgb(243,146,0)]/10 rounded-full -ml-48 -mb-48" />
            </section>

            {/* Contact Form Section */}
            <ContactForm />

            <Footer/>
        </div>
    )
}
