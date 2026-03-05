import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
        setError('')
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validação básica
        if (!formData.name.trim()) {
            setError('Por favor, informe seu nome')
            return
        }
        if (!formData.email.trim()) {
            setError('Por favor, informe seu email')
            return
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Por favor, informe um email válido')
            return
        }
        if (!formData.message.trim()) {
            setError('Por favor, escreva uma mensagem')
            return
        }

        setLoading(true)

        // Simular envio (em produção, seria uma chamada à API)
        setTimeout(() => {
            setLoading(false)
            setSubmitted(true)
            setFormData({ name: '', email: '', message: '' })

            // Resetar mensagem de sucesso após 5 segundos
            setTimeout(() => {
                setSubmitted(false)
            }, 5000)
        }, 1000)
    }

    return (
        <section className="py-20 bg-gray-50">
            <div className="container">
                <div className="text-center mb-16 animate-slide-in-down">
                    <h2 className="heading-large text-[rgb(1,71,93)] mb-4">
                        Entre em Contato
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Tem dúvidas? Quer saber mais sobre nossos cursos? Envie uma mensagem e nossa equipe responderá em breve.
                    </p>
                </div>

                {/* Contact Form */}
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12 animate-fade-in">
                    {submitted ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="heading-medium text-green-600 mb-2">
                                Mensagem Enviada com Sucesso!
                            </h3>
                            <p className="text-gray-600">
                                Obrigado por entrar em contato. Nossa equipe responderá em breve.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold text-[rgb(1,71,93)] mb-2">
                                    Nome Completo
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Seu nome"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[rgb(243,146,0)] focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-[rgb(1,71,93)] mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="seu.email@exemplo.com"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[rgb(243,146,0)] focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Message Field */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold text-[rgb(1,71,93)] mb-2">
                                    Mensagem
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Escreva sua mensagem aqui..."
                                    rows={6}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[rgb(243,146,0)] focus:outline-none transition-colors resize-none"
                                />
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                                    <p className="text-red-700 text-sm">{error}</p>
                                </div>
                            )}

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[rgb(243,146,0)] hover:bg-[rgb(220,130,0)] text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Enviando...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Enviar Mensagem
                                    </>
                                )}
                            </Button>

                            <p className="text-center text-gray-500 text-sm">
                                Responderemos sua mensagem em até 24 horas.
                            </p>
                        </form>
                    )}
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16 mt-20">
                    {/* Contact Info Cards */}
                    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all text-center animate-slide-in-up">
                        <div className="w-16 h-16 bg-[rgb(243,146,0)] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="heading-medium text-[rgb(1,71,93)] mb-2">Email</h3>
                        <p className="text-gray-600">
                            <a href="mailto:contato@aprovahub.com" className="hover:text-[rgb(243,146,0)] transition-colors">
                                contato@aprovahub.com
                            </a>
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all text-center animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="w-16 h-16 bg-[rgb(1,71,93)] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Phone className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="heading-medium text-[rgb(1,71,93)] mb-2">Telefone</h3>
                        <p className="text-gray-600">
                            <a href="tel:+5511999999999" className="hover:text-[rgb(243,146,0)] transition-colors">
                                (11) 99999-9999
                            </a>
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all text-center animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="w-16 h-16 bg-[rgb(243,146,0)] rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="heading-medium text-[rgb(1,71,93)] mb-2">Localização</h3>
                        <p className="text-gray-600">
                            São Paulo, SP<br />Brasil
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
