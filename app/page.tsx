"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  MapPin,
  Clock,
  Phone,
  Star,
  ChefHat,
  Beer,
  Menu,
  X,
  MessageCircle,
  Instagram,
  Facebook,
} from "lucide-react"

export default function BarraNortePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const galleryImages = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xhhF0u426VIb2kqiJAl6UEPvXbGaBd.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-tYHQHmPPkIJMOEeirlTZr6fWpA9xYZ.jpeg",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LnOMSX9xiwuOvYszdEjNqddFKxn4lq.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bfa62uoCklULphOpWwvilA6eGmU8As.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nY8FTFsaXJhiacBCSGGQX5WVml4ESM.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oE5Qlzq7c2MXj1JImQG3T12SNWNJne.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rabhvArl6ahNvc6lpXd9TPIs9tbTb5.png",
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 64 // h-16
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({ top: elementPosition, behavior: "smooth" })
    }
  }

  const MENU_URL =
  "https://queresto.com/barranorte?fbclid=PAZXh0bgNhZW0CMTEAAaZNH00oVrB5KENsSB1j_fF2fnvN4knrp44KjLmAdCwyl4l1w8YPHZqUqzI_aem_Efr8y4wKJbLR5Gjzy0s7Fg";


  const openWhatsApp = () => {
    const phoneNumber = "5422524855933" // sin espacios/guiones
    const message = "Hola! Me gustaría hacer una consulta sobre Barra Norte."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-800 text-white">
      {/* Botón flotante WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={openWhatsApp}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-600 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-3">
            <Image src="/barra-norte-logo.png" alt="Barra Norte Logo" width={32} height={32} className="h-8 w-8" />
            <h1 className="text-xl font-bold text-white">Barra Norte</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6 absolute left-1/2 -translate-x-1/2">
            <button onClick={() => scrollToSection("hero")} className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors">
              Inicio
            </button>
            <button onClick={() => scrollToSection("about")} className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors">
              Nosotros
            </button>
            <button onClick={() => scrollToSection("gallery")} className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors">
              Galería
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors">
              Contacto
            </button>
            <button onClick={() => window.open(MENU_URL, "_blank")} className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors">
              Menú
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              className="hidden md:block bg-orange-400 hover:bg-orange-500 text-white"
              onClick={() => scrollToSection("location")}
            >
              Ubicación
            </Button>
            <button
              className="md:hidden p-2 text-gray-300 hover:text-orange-300 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-600 bg-black">
            <nav className="flex flex-col space-y-4 p-4">
              <button
                onClick={() => {
                  scrollToSection("hero")
                  setIsMobileMenuOpen(false)
                }}
                className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors text-left"
              >
                Inicio
              </button>
              <button
                onClick={() => {
                  scrollToSection("about")
                  setIsMobileMenuOpen(false)
                }}
                className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors text-left"
              >
                Nosotros
              </button>
              <button
                onClick={() => {
                  scrollToSection("gallery")
                  setIsMobileMenuOpen(false)
                }}
                className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors text-left"
              >
                Galería
              </button>
              <button
                onClick={() => {
                  scrollToSection("contact")
                  setIsMobileMenuOpen(false)
                }}
                className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors text-left"
              >
                Contacto
              </button>
              <button
                onClick={() => window.open(MENU_URL, "_blank")}
                className="text-sm font-medium text-gray-300 hover:text-orange-300 transition-colors text-left"
              >
                Menú
              </button>
              <Button
                className="bg-orange-400 hover:bg-orange-500 text-white w-full"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  scrollToSection("location")
                }}
              >
                Ubicación
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="hero"
        className="relative h-[70vh] flex items-center justify-center bg-gradient-to-r from-gray-700/50 to-gray-600/30"
      >
        <div className="absolute inset-0 bg-[url('/barra-norte-crowd-bw.png')] bg-cover bg-center opacity-40"></div>
        <div className="relative z-10 text-center space-y-6 px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-balance text-white">
            Barra Norte
            <span className="block text-2xl md:text-3xl font-normal text-gray-300 mt-2">Beer & Grill</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto text-pretty">
            Disfruta de la mejor cerveza artesanal y hamburguesas y pizzas artesanales en un ambiente relajado y acogedor
          </p>
          <div className="flex justify-center">
            <Button
              size="lg"
              variant="outline"
              className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white bg-transparent"
              onClick={() => scrollToSection("location")}
            >
              <MapPin className="mr-2 h-5 w-5" />
              Ubicación
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Nuestra Historia</h2>
            <p className="text-lg text-gray-300 text-pretty">
              Un lugar donde la tradición cervecera se encuentra con la pasión por la parrilla
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="text-center">
                <Beer className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                <CardTitle className="text-white">Cerveza Artesanal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-center text-pretty">
                  Selección cuidadosa de las mejores cervezas artesanales locales e internacionales
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="text-center">
                <ChefHat className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                <CardTitle className="text-white">Comida Variada</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-center text-pretty">
                  Hamburguesas, pizzas, tragos, tapas y más, preparados con ingredientes de primera calidad
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="text-center">
                <Star className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                <CardTitle className="text-white">Ambiente Único</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-center text-pretty">
                  Espacio acogedor y moderno, perfecto para compartir con amigos y familia
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="menu" className="py-16 px-4 bg-gray-700/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Especialidades de la Casa</h2>
            <p className="text-lg text-gray-300 text-pretty">Descubre nuestros platos más populares y cervezas destacadas</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card Pizza -> /menu/pizza */}
            <Link href="/menu/pizza" className="block focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-lg">
              <Card className="bg-gray-700 border-gray-600 overflow-hidden hover:scale-[1.01] transition">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xhhF0u426VIb2kqiJAl6UEPvXbGaBd.png')",
                  }}
                />
                <CardHeader>
                  <CardTitle className="text-lg text-white">Pizza</CardTitle>
                  <CardDescription className="text-pretty text-gray-300">
                    Pizza artesanal con mozzarella fresca, tomate y albahaca
                  </CardDescription>
                  <div className="mt-3">
                    <Button variant="outline" size="sm" className="bg-gray-700/30 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white">
                      Ver más
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            {/* Card Hamburguesa -> /menu/hamburguesa */}
            <Link href="/menu/hamburguesa" className="block focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-lg">
              <Card className="bg-gray-700 border-gray-600 overflow-hidden hover:scale-[1.01] transition">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png')",
                  }}
                />
                <CardHeader>
                  <CardTitle className="text-lg text-white">Old School Burger</CardTitle>
                  <CardDescription className="text-pretty text-gray-300">
                    Hamburguesa gourmet con carne angus, queso ahumado y tocino crujiente
                  </CardDescription>
                  <div className="mt-3">
                    <Button variant="outline" size="sm" className="bg-gray-700/30 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white">
                      Ver más
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            {/* Card Cervezas -> /menu/cerveza */}
            <Link href="/menu/cerveza" className="block focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-lg">
              <Card className="bg-gray-700 border-gray-600 overflow-hidden hover:scale-[1.01] transition">
                <div className="h-48 bg-[url('/craft-beer-flight-with-different-beer-styles.png')] bg-cover bg-center" />
                <CardHeader>
                  <CardTitle className="text-lg text-white">Tabla de Cervezas</CardTitle>
                  <CardDescription className="text-pretty text-gray-300">
                    Degustación de 4 cervezas artesanales seleccionadas por nuestro sommelier
                  </CardDescription>
                  <div className="mt-3">
                    <Button variant="outline" size="sm" className="bg-gray-700/30 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white">
                      Ver más
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          </div>

          {/* Botón de menú externo (dejalo o sacalo) */}
          {/* <div className="text-center mt-8">
            <Button
              variant="outline"
              size="lg"
              className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white bg-transparent"
              onClick={() =>
                window.open(
                  "https://queresto.com/barranorte?fbclid=PAZXh0bgNhZW0CMTEAAaZNH00oVrB5KENsSB1j_fF2fnvN4knrp44KjLmAdCwyl4l1w8YPHZqUqzI_aem_Efr8y4wKJbLR5Gjzy0s7Fg",
                  "_blank",
                )
              }
            >
              Ver Menú Completo
            </Button>
          </div> */}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Galería</h2>
            <p className="text-lg text-gray-300 text-pretty">Descubre el ambiente único de Barra Norte</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((imageUrl, index) => (
              <div key={index} className="aspect-square bg-gray-600 rounded-lg overflow-hidden group cursor-pointer">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundImage: `url('${imageUrl}')` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-16 px-4 bg-gray-700/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Ubicación</h2>
            <p className="text-lg text-gray-300 text-pretty">Encuéntranos en el corazón de la ciudad</p>
          </div>

          <div className="bg-gray-700 rounded-lg overflow-hidden border border-gray-600">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3213.643573993128!2d-56.725633799999954!3d-36.3451873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959c1d6f88101953%3A0x6642030cd7783fd1!2sBarra%20Norte%20-%20Beer%20%26%20Grill%20-!5e0!3m2!1sen!2sar!4v1756498908774!5m2!1sen!2sar"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MapPin className="h-5 w-5 text-orange-400 mr-2" />
                  Dirección
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">Barra Norte - Beer & Grill</p>
                <p className="text-gray-300">Calle 1 esq. 46, San Clemente del Tuyú, Argentina</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Clock className="h-5 w-5 text-orange-400 mr-2" />
                  Horarios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">Miércoles a Domingos</p>
                <p className="text-gray-300">19:00 - 00:30 hs</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image src="/barra-norte-logo.png" alt="Barra Norte Logo" width={32} height={32} className="h-8 w-8" />
                <h3 className="text-xl font-bold text-white">Barra Norte</h3>
              </div>
              <p className="text-gray-300 mb-4 text-pretty">
                Beer & Grill - Donde cada momento se convierte en una experiencia memorable
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                  onClick={() => window.open("https://www.facebook.com/barranortebeer/?ref=_xav_ig_profile_page_web#", "_blank")}
                >
                  <Facebook className="h-4 w-4 mr-2" />
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                  onClick={() => window.open("https://www.instagram.com/barranortebeer?igsh=cTlheDZrYnd5Nzc3", "_blank")}
                >
                  <Instagram className="h-4 w-4 mr-2" />
                  Instagram
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Información</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-orange-400" />
                  <span className="text-sm text-gray-300">Calle 1 esq. 46, San Clemente del Tuyú, Argentina</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-orange-400" />
                  <span className="text-sm text-gray-300">+54 2252 48-5593</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-orange-400" />
                  <span className="text-sm text-gray-300">Mié-Dom: 19:00 - 00:30 hs</span>
                </div>
                <div className="pt-2">
                  <Button onClick={openWhatsApp} className="bg-green-500 hover:bg-green-600 text-white w-full" size="sm">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Consultar por WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400">© 2025 Barra Norte - Beer & Grill. Todos los derechos reservados. <a className="text-blue-400" href="https://www.instagram.com/codela.estudio/?hl=es-la">Codela</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}
