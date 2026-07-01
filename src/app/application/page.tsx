import { Header } from "@/components/layout/header"
import { ApplicationsSection } from "@/components/sections/applications"

export default function ApplicationPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main>
        <ApplicationsSection />
      </main>
    </div>
  )
}
