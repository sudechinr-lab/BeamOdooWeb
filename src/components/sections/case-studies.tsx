"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Building2, Building, Package, ArrowRight, Truck } from "lucide-react"
import { CaseStudyModal } from "./case-study-modal"
import { useLanguage } from "@/contexts/LanguageContext"

const caseStudies = [
  {
    id: "real-estate",
    titleKey: "caseStudies.realEstate.title",
    industryKey: "caseStudies.realEstate.industry",
    descriptionKey: "caseStudies.realEstate.description",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    modules: ["Sales", "CRM", "Project Management", "Accounting"],
    implementation: "Implemented Odoo Sales and CRM to manage property listings, client relationships, and sales pipeline. Integrated with property portals for automated listing synchronization.",
    features: [
      "Property listing management with photo galleries",
      "Lead tracking and automated follow-ups",
      "Commission calculation and agent performance tracking",
      "Contract management and document generation",
      "Integration with property listing websites",
      "Sales pipeline visualization and forecasting",
      "Customer relationship management (CRM)",
      "Automated email marketing campaigns",
      "Property valuation and price comparison tools",
      "Multi-agent collaboration and task assignment",
      "Document templates and automated generation",
      "Reporting and analytics dashboard",
      "Mobile app for field agents",
      "Calendar integration for viewings and appointments",
      "Payment tracking and invoice management",
      "Tax calculation and financial reporting"
    ]
  },
  {
    id: "apartment",
    titleKey: "caseStudies.apartment.title",
    industryKey: "caseStudies.apartment.industry",
    descriptionKey: "caseStudies.apartment.description",
    icon: Building,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    modules: ["Rental", "Accounting", "Invoicing", "Maintenance"],
    implementation: "Deployed Odoo Rental module for apartment management, integrated with accounting for automated billing and payment tracking. Added custom maintenance request system.",
    features: [
      "Unit availability calendar and booking system",
      "Automated rent invoicing and payment reminders",
      "Tenant portal for payments and requests",
      "Maintenance request tracking and scheduling",
      "Utility bill calculation and tracking",
      "Deposit management and refund processing",
      "Lease agreement management and renewal",
      "Tenant screening and background checks",
      "Multi-building and multi-unit management",
      "Common area maintenance tracking",
      "Vendor and contractor management",
      "Financial reporting and budget tracking",
      "Automated late fee calculation",
      "Payment gateway integration",
      "Tenant communication center",
      "Move-in and move-out checklists",
      "Insurance and compliance tracking"
    ]
  },
  {
    id: "wholesale",
    titleKey: "caseStudies.wholesale.title",
    industryKey: "caseStudies.wholesale.industry",
    descriptionKey: "caseStudies.wholesale.description",
    icon: Package,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
    modules: ["Inventory", "Sales", "Purchase", "Accounting"],
    implementation: "Implemented comprehensive Odoo system for wholesale operations including multi-warehouse inventory, B2B sales portal, and automated procurement based on stock levels.",
    features: [
      "Multi-warehouse inventory management",
      "B2B customer portal with tiered pricing",
      "Automated purchase order generation",
      "Batch and lot tracking for products",
      "Sales analytics and customer insights",
      "Integration with shipping providers",
      "Supplier relationship management",
      "Price list and discount management",
      "Order fulfillment automation",
      "Return and refund processing",
      "Quality control and inspection tracking",
      "Demand forecasting and planning",
      "Multi-currency and multi-language support",
      "Barcode and RFID scanning",
      "Cross-docking and transfer management",
      "Customer credit management",
      "Automated reordering based on stock levels"
    ]
  },
  {
    id: "logistics",
    titleKey: "caseStudies.logistics.title",
    industryKey: "caseStudies.logistics.industry",
    descriptionKey: "caseStudies.logistics.description",
    icon: Truck,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
    modules: ["Fleet", "Inventory", "Sales", "Purchase"],
    implementation: "Implemented Odoo Fleet module for vehicle management, integrated with inventory and sales for automated delivery scheduling. Added custom route optimization and driver management system.",
    features: [
      "Vehicle fleet management and maintenance tracking",
      "Delivery route optimization and planning",
      "Multi-vehicle load allocation and scheduling",
      "Driver assignment and performance tracking",
      "Real-time delivery status updates",
      "Fuel consumption and cost analysis",
      "GPS tracking and geofencing",
      "Vehicle inspection and compliance management",
      "Driver shift scheduling and time tracking",
      "Load planning and weight distribution",
      "Proof of delivery (POD) with digital signatures",
      "Automated maintenance reminders",
      "Insurance and documentation management",
      "Fuel card and expense tracking",
      "Customer delivery preferences management",
      "Delivery exception handling and alerts",
      "Fleet utilization and efficiency reporting"
    ]
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export function CaseStudiesSection() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { t } = useLanguage()

  const handleCaseClick = (caseId: string) => {
    setSelectedCase(caseId)
    setIsModalOpen(true)
  }

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            {t('caseStudies.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('caseStudies.subtitle')}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {caseStudies.map((caseStudy) => (
            <motion.div
              key={caseStudy.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => handleCaseClick(caseStudy.id)}
                className="w-full text-left bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={caseStudy.image}
                    alt={t(caseStudy.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="inline-flex p-2 rounded-lg bg-primary/10 backdrop-blur-sm">
                      <caseStudy.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {t(caseStudy.titleKey)}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-3">
                    {t(caseStudy.industryKey)}
                  </p>
                  <p className="text-muted-foreground mb-4">
                    {t(caseStudy.descriptionKey)}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {caseStudy.modules.map((module) => (
                      <span
                        key={module}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                    {t('caseStudies.viewDetails')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>

        <CaseStudyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          caseId={selectedCase}
          caseStudies={caseStudies}
        />
      </div>
    </section>
  )
}
