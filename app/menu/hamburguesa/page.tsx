"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock, Phone, Menu as MenuIcon, X, MessageCircle } from "lucide-react"

const MENU_URL =
  "https://queresto.com/barranorte?fbclid=PAZXh0bgNhZW0CMTEAAaZNH00oVrB5KENsSB1j_fF2fnvN4knrp44KjLmAdCwyl4l1w8YPHZqUqzI_aem_Efr8y4wKJbLR5Gjzy0s7Fg"

const items = [
  { name: "SIDEKICK", desc: "Cheddar o Dambo · Cebolla · Rúcula · Panceta · Salsa tártara · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "OLD-SCHOOL BURGER", desc: "Cheddar o Dambo · Lechuga · Tomate · Cebolla · Pepinos · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "CAVOK", desc: "Pan de papa · Carne · Cheddar · Huevo · Tomate · Cebolla crispy · Pepinos · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "BACON CHEESE", desc: "Pan artesanal · Cheddar o Dambo · Bacon · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "BARRA NORTE", desc: "Pan artesanal · Cheddar o Dambo · Jamón o Bacon · Cebolla caramelizada · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "LACHIS", desc: "Cheddar · Bacon · Cebolla crispy · Pepinos · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "WING FOIL", desc: "Cheddar · Bacon · Queso azul · Rúcula · Pepinos · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "HANDLE PASS", desc: "Dambo · Repollo coleslaw · Tomate · Cebolla · Pepinos · +Papas", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
  { name: "CHEESE BURGER", desc: "Cheddar x4", price: 10000, img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SepEOJzUN0Ta5iPhL71nBWK0CWHblc.png" },
]

export default function HamburguesaPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const openWhatsApp = () => {
    const phoneNumber = "5422524855933"
    const message = "Hola! Quiero consultar por el menú de hamburguesas."
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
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

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-700 bg-black">
            <nav className="flex flex-col space-y-4 p-4">
              <Link href="/" className="text-sm font-medium text-white hover:text-orange-300" onClick={() => setIsMobileMenuOpen(false)}>
                Inicio
              </Link>
              <a
                href={MENU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white hover:text-orange-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Menú
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  openWhatsApp()
                }}
                className="text-left text-sm font-medium text-white hover:text-orange-300"
              >
                WhatsApp
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex items-center justify-center h-[35vh] bg-gradient-to-br from-gray-800 to-gray-700">
        <div className="absolute inset-0 opacity-25 bg-[url('/barra-norte-crowd-bw.png')] bg-cover bg-center" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Hamburguesas</h1>
          <p className="mt-3 text-white max-w-2xl mx-auto">
            Pan artesanal, ingredientes de primera y ese toque Barra Norte.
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
              {/* IMAGEN ARRIBA — ocupa todo el ancho, pegada al borde superior */}
              <Image
                src={it.img}
                alt={it.name}
                width={800}
                height={600}
                className="w-full h-48 object-cover"
                priority={false}
              />

              {/* Contenido debajo */}
              <CardHeader>
                <CardTitle className="mt-2 text-lg text-white">{it.name}</CardTitle>
                <CardDescription className="mt-1 text-sm leading-6 text-white">{it.desc}</CardDescription>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-white">desde</span>
                  <span className="font-semibold text-white">$ {it.price.toLocaleString("es-AR")}</span>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black py-12 px-4">
        <div className="container mx-auto max-w-6xl text-center text-white">
          <p className="text-sm text-gray-400">© 2025 Barra Norte - Beer & Grill. Todos los derechos reservados. <a className="text-blue-400" href="https://www.instagram.com/codela.estudio/?hl=es-la">Codela</a></p>
        </div>
      </footer>

      {/* Botón WhatsApp */}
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
