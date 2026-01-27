"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileSpreadsheet, ExternalLink, FolderOpen, Calendar } from "lucide-react"

export function FinancialSection() {
  const previousYearsUrl = process.env.NEXT_PUBLIC_ONEDRIVE_PREVIOUS_YEARS_URL
  const currentYearUrl = process.env.NEXT_PUBLIC_ONEDRIVE_CURRENT_YEAR_URL

  console.log("[v0] OneDrive URLs configured:", {
    previousYears: previousYearsUrl ? "✓ Configured" : "✗ Missing",
    currentYear: currentYearUrl ? "✓ Configured" : "✗ Missing",
  })

  return (
    <section id="financieros" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <FileSpreadsheet className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Estados Financieros</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Consulta y descarga nuestros estados financieros en cumplimiento de la transparencia institucional
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Card para el año actual */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3">Año Actual</h3>
                <p className="text-muted-foreground mb-6">
                  Accede a los estados financieros más recientes del año en curso
                </p>
                {currentYearUrl ? (
                  <Button
                    size="lg"
                    onClick={() => window.open(currentYearUrl, "_blank")}
                    className="bg-primary hover:bg-primary/90 w-full"
                  >
                    <ExternalLink className="h-5 w-5 mr-2" />
                    Ver Estados Actuales
                  </Button>
                ) : (
                  <Button size="lg" disabled className="w-full">
                    URL no configurada
                  </Button>
                )}
              </div>
            </Card>

            {/* Card para años anteriores */}
            <Card className="p-8 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="bg-secondary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FolderOpen className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3">Años Anteriores</h3>
                <p className="text-muted-foreground mb-6">
                  Consulta el histórico completo de estados financieros de años pasados
                </p>
                {previousYearsUrl ? (
                  <Button
                    size="lg"
                    onClick={() => window.open(previousYearsUrl, "_blank")}
                    className="bg-secondary hover:bg-secondary/90 w-full"
                    variant="secondary"
                  >
                    <ExternalLink className="h-5 w-5 mr-2" />
                    Ver Históricos
                  </Button>
                ) : (
                  <Button size="lg" disabled className="w-full" variant="secondary">
                    URL no configurada
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Información adicional */}
          <Card className="p-6 bg-muted/50">
            <div className="text-center">
              <p className="text-sm text-muted-foreground text-justify">
                Los estados financieros están disponibles de acuerdo con las normas de transparencia y rendición de
                cuentas establecidas por la ley colombiana. Para más información o aclaraciones, contáctenos.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
