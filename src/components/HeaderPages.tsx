import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "../assets/logo original.png"
import About from "../pages/About.tsx"

export default function HeaderPages() {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="container flex items-center justify-between py-4">
                <div className="flex items-center gap-2">
                    <a href={"/"}><img src={Logo} alt="logo" /></a>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    <a href="/public"><button
                        className="text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium"
                    >
                        Home
                    </button></a>
                    <a href="/about"><button
                        className="text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium"
                    >
                        Quem somos
                    </button></a>
                    <a href="/contact"><button
                        className="text-left text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium py-2"
                    >
                        Fale conosco
                    </button></a>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <a href={"https://aprovahub.estudali.com.br/auth/login"}><Button
                        variant="outline"
                        className="bg-[rgb(1,71,93)] text-white hover:bg-[rgb(1,71,97)] font-semibold"
                    >
                        Área do Aluno
                    </Button></a>
                    <a href={"https://aprovahub.estudali.com.br/auth/register"}><Button className="bg-[rgb(243,146,0)] border-0 hover:bg-[rgb(243,146,0)] text-white font-semibold">
                        Criar Conta
                    </Button></a>
                </div>

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    {mobileMenuOpen ? (
                        <X className="w-6 h-6 text-[rgb(1,71,93)]" />
                    ) : (
                        <Menu className="w-6 h-6 text-[rgb(1,71,93)]" />
                    )}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white animate-slide-in-down">
                    <nav className="container py-4 flex flex-col gap-4">
                        <a href="/public" ><button
                            className="text-left text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium py-2"
                        >
                            Home
                        </button></a>
                        <a href="/about"><button
                            className="text-left text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium py-2"
                        >
                            Quem somos
                        </button></a>
                        <a href="/contact"><button
                            className="text-left text-gray-700 hover:text-[rgb(1,71,97)] transition-colors font-medium py-2"
                        >
                            Fale conosco
                        </button></a>
                        <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                            <a href={"https://aprovahub.estudali.com.br/auth/login"}><Button
                                variant="outline"
                                className="w-full bg-[rgb(1,71,93)] text-white"
                            >
                                Área do Aluno
                            </Button></a>
                            <a href={"https://aprovahub.estudali.com.br/auth/register"}><Button className="w-full bg-[rgb(243,146,0)] hover:bg-[rgb(220,130,0)] text-white font-semibold">
                                Criar Conta
                            </Button></a>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
