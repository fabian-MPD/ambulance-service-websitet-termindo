import { Card } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import Image from "next/image"

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Contáctenos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos disponibles 24/7 para atender tus necesidades de salud
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="mb-8">
              <Image src="/logo.png" alt="IPS Más Vida" width={150} height={150} className="h-20 w-auto mb-4" />
              <h3 className="text-2xl font-bold text-secondary mb-2">IPS Más Vida</h3>
              <p className="text-muted-foreground">Nosotros te cuidamos</p>
            </div>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Líneas de atención</h4>
                  <p className="text-foreground">+57 321 776 6985</p>
                  <p className="text-foreground">+57 322 664 2361</p>
                  <p className="text-foreground">+57 318 703 0640</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Correo electrónico</h4>
                  <p className="text-foreground">simavidaips@gmail.com</p>
                  <p className="text-foreground">calidadipsmasvida@gmail.com</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Dirección</h4>
                  <p className="text-foreground">Calle 20 # 5-39</p>
                  <p className="text-foreground">Centro Comercial Novacentro Oficina 403</p>
                  <p className="text-foreground">Pereira, Risaralda, Colombia</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Horario de atención</h4>
                  <p className="text-foreground font-semibold">Emergencias: 24 horas, 7 días a la semana</p>
                  <p className="text-foreground">Oficinas administrativas:</p>
                  <p className="text-foreground">Lunes a viernes: 8:00 AM - 4:00 PM</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Map */}
          <div>
            <Card className="p-6 h-full">
              <h3 className="text-xl font-semibold text-secondary mb-4">Nuestra ubicación</h3>
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7297822864837!2d-75.69658632503743!3d4.813748641528798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e38874e8b3e76cf%3A0x9e8e8e8e8e8e8e8e!2sCalle%2020%20%235-39%2C%20Pereira%2C%20Risaralda%2C%20Colombia!5e0!3m2!1ses!2sco!4v1234567890123!5m2!1ses!2sco"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación IPS Más Vida - Pereira"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
