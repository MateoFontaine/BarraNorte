"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Menu as MenuIcon, X, MessageCircle } from "lucide-react"

const MENU_URL =
  "https://queresto.com/barranorte?fbclid=PAZXh0bgNhZW0CMTEAAaZNH00oVrB5KENsSB1j_fF2fnvN4knrp44KjLmAdCwyl4l1w8YPHZqUqzI_aem_Efr8y4wKJbLR5Gjzy0s7Fg"

const PIZZA_IMG =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xhhF0u426VIb2kqiJAl6UEPvXbGaBd.png"

const items = [
  { name: "MUZZARELLA", price: 12000, desc: "Muzzarella, salsa de tomate natural, masa de larga fermentación." },
  { name: "FUGAZZA", price: 12000, desc: "Cebolla caramelizada suave y oliva." },
  { name: "FUGAZZA CON MUZZA", price: 14000, desc: "Base de muzza con corona de cebolla." },
  { name: "MUZZA CON JAMÓN", price: 16000, desc: "Muzzarella + jamón cocido." },
  { name: "Napo con Jamón", price: 18000, desc: "Napolitana con jamón y oliva." },
  { name: "Napolitana", price: 16000, desc: "Salsa de tomate natural, muzza, rodajas de tomate y ajo." },
  { name: "CALABRESA", price: 19000, desc: "Rodajas de longaniza calabresa, muzza y tomate." },
  { name: "CANTIMPALO", price: 19000, desc: "Cantimpalo, muzza y toque de orégano." },
  { name: "BIANCA", price: 19000, desc: "Base blanca, muzza fresca y cebolla." },
  { name: "RÚCULA & JAMÓN CRUDO", price: 22000, desc: "Muzza, rúcula fresca y jamón crudo." },
  { name: "RÚCULA & PANCETA", price: 22000, desc: "Muzza, rúcula y panceta crocante." },
  { name: "CUATRO QUESOS", price: 22000, desc: "Blend de quesos seleccionados." },
].map((it) => ({ ...it, img: PIZZA_IMG }))

export default function PizzaPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const openWhatsApp = () => {
    const phoneNumber = "5422524855933"
    const message = "Hola! Quiero consultar por el menú de pizzas."
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header (mismo que home) */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-700 bg-black/95">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-3">
            <Image src="/barra-norte-logo.png" alt="Barra Norte Logo" width={32} height={32} className="h-8 w-8" />
            <Link href="/" className="text-xl font-bold text-white">Barra Norte</Link>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-white hover:text-orange-300">Inicio</Link>
            <a href={MENU_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-orange-300">Menú</a>
            <button onClick={openWhatsApp} className="text-sm font-medium text-white hover:text-orange-300">WhatsApp</button>
          </nav>

          <button
            className="md:hidden p-2 text-white hover:text-orange-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Abrir menú"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Hero minimal */}
      <section className="relative flex items-center justify-center h-[35vh] bg-gradient-to-br from-gray-800 to-gray-700">
        <div className="absolute inset-0 opacity-25 bg-[url('/barra-norte-crowd-bw.png')] bg-cover bg-center" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Pizzas</h1>
          <p className="mt-3 text-white max-w-2xl mx-auto">
            Masa de larga fermentación, salsa de tomate natural y los mejores toppings.
          </p>
        </div>
      </section>

      {/* Grid */}
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Clásicas & Especiales</h2>
          <a href={MENU_URL} target="_blank" rel="noopener noreferrer" className="text-sm underline text-orange-300 hover:text-orange-200">
            Ver menú completo →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <Card key={it.name} className="bg-gray-800 border-gray-700 overflow-hidden hover:border-gray-600 transition">
              {/* imagen arriba a borde */}
              <Image
                src={it.img}
                alt={it.name}
                width={800}
                height={600}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle className="mt-2 text-lg text-white">{it.name}</CardTitle>
                <CardDescription className="mt-1 text-sm leading-6 text-white">
                  {it.desc}
                </CardDescription>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-white">precio</span>
                  <span className="font-semibold text-white">$ {it.price.toLocaleString("es-AR")}</span>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-sm">¿Dudas o pedidos? Escribinos por WhatsApp.</div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white"
              onClick={() => window.open(MENU_URL, "_blank")}
            >
              Ver menú completo
            </Button>
            <Button className="bg-green-500 hover:bg-green-600" onClick={openWhatsApp}>
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </main>

      {/* Footer simple */}
      <footer className="bg-black py-12 px-4">
        <div className="container mx-auto max-w-6xl text-center text-white">
          <p className="text-sm text-gray-400">© 2025 Barra Norte - Beer & Grill. Todos los derechos reservados. <a className="text-blue-400" href="https://www.instagram.com/codela.estudio/?hl=es-la">Codela</a></p>
        </div>
      </footer>

      {/* Botón flotante WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={openWhatsApp}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg"
          size="icon"
          aria-label="Abrir WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    </div>
  )
}
