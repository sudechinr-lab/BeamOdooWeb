import { Header } from "@/components/layout/header"
import { CaseStudiesSection } from "@/components/sections/case-studies"

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main>
        <CaseStudiesSection />
      </main>
    </div>
  )
}
