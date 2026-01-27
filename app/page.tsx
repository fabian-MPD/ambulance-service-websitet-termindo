import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { PoliciesSection } from "@/components/policies-section"
import { PatientRightsSection } from "@/components/patient-rights-section"
import { FinancialSection } from "@/components/financial-section"
import { SurveySection } from "@/components/survey-section"
import { PQRSSection } from "@/components/pqrs-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <AboutSection />
        <PoliciesSection />
        <PatientRightsSection />
        <FinancialSection />
        <SurveySection />
        <PQRSSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
