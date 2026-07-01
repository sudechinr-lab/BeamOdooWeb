"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { BarChart3, Database, ShoppingCart, Users, Package, Settings, TrendingUp, Shield, MessageCircle } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

const moduleDetails = {
  analytics: {
    icon: BarChart3,
    titleKey: "modules.analytics.title",
    descriptionKey: "modules.analytics.description",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    features: [
      "Real-time dashboards with customizable KPIs",
      "Advanced reporting with drill-down capabilities",
      "Data visualization with charts and graphs",
      "Scheduled automated reports",
      "Cross-module data analysis",
      "Export to Excel, PDF, and other formats",
      "Custom report builder with drag-and-drop",
      "Predictive analytics and forecasting",
      "Mobile-friendly dashboards",
      "Data warehousing and historical analysis",
      "Performance benchmarking tools",
      "Automated alerts and notifications",
      "Multi-dimensional data slicing",
      "Collaborative reporting and sharing",
      "Integration with external data sources",
      "Advanced filtering and search capabilities"
    ]
  },
  database: {
    icon: Database,
    titleKey: "modules.database.title",
    descriptionKey: "modules.database.description",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    features: [
      "Unified database for all business operations",
      "Data integrity and security controls",
      "Backup and recovery solutions",
      "API integrations with third-party systems",
      "Data migration and import tools",
      "Multi-company data architecture",
      "Real-time data synchronization",
      "Data validation and quality checks",
      "Automated data archiving",
      "Database performance optimization",
      "Custom data models and fields",
      "Data lineage and tracking",
      "Cloud and on-premise deployment",
      "High availability and clustering",
      "Data governance and compliance"
    ]
  },
  sales: {
    icon: ShoppingCart,
    titleKey: "modules.sales.title",
    descriptionKey: "modules.sales.description",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    features: [
      "Lead and opportunity management",
      "Quotation and proposal generation",
      "Sales orders and invoicing",
      "Customer portal and self-service",
      "Sales forecasting and pipeline tracking",
      "Commission and incentive management",
      "Email marketing automation",
      "Customer segmentation and targeting",
      "Sales team collaboration tools",
      "Mobile CRM for field sales",
      "Contract management and renewals",
      "Pricing rules and discounts",
      "Customer communication history",
      "Sales performance analytics",
      "Integration with marketing platforms"
    ]
  },
  hr: {
    icon: Users,
    titleKey: "modules.hr.title",
    descriptionKey: "modules.hr.description",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    features: [
      "Employee records and document management",
      "Recruitment and applicant tracking",
      "Time and attendance tracking",
      "Payroll and benefits administration",
      "Performance reviews and goals",
      "Training and development programs",
      "Employee self-service portal",
      "Leave and absence management",
      "Expense reporting and approval",
      "Organizational chart management",
      "Employee engagement surveys",
      "Compliance and certification tracking",
      "Onboarding workflows",
      "Shift scheduling and planning",
      "HR analytics and reporting"
    ]
  },
  inventory: {
    icon: Package,
    titleKey: "modules.inventory.title",
    descriptionKey: "modules.inventory.description",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    features: [
      "Multi-warehouse management",
      "Real-time stock tracking",
      "Barcode and RFID scanning",
      "Automated reorder points",
      "Lot and serial number tracking",
      "Inventory valuation and reporting",
      "Pick, pack, and ship workflows",
      "Supplier and vendor management",
      "Quality control and inspection",
      "Inventory forecasting and planning",
      "Cross-docking and transfers",
      "Bin location management",
      "Cycle counting and audits",
      "Mobile warehouse operations",
      "Integration with shipping carriers"
    ]
  },
  settings: {
    icon: Settings,
    titleKey: "modules.settings.title",
    descriptionKey: "modules.settings.description",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    features: [
      "User access and permission controls",
      "Multi-language and multi-currency support",
      "Automated workflows and rules",
      "Email and notification templates",
      "API configuration and webhooks",
      "Custom field and model creation",
      "UI customization and branding",
      "Integration with external services",
      "Scheduled task automation",
      "Audit trail and logging",
      "Company and user preferences",
      "Security policy management",
      "Backup and restore configuration",
      "System monitoring and health checks",
      "Developer tools and debugging"
    ]
  },
  growth: {
    icon: TrendingUp,
    titleKey: "modules.growth.title",
    descriptionKey: "modules.growth.description",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    features: [
      "Performance metrics and benchmarking",
      "Process optimization recommendations",
      "Scalability planning tools",
      "Market analysis integration",
      "Business intelligence insights",
      "Growth tracking and projections",
      "Resource allocation optimization",
      "Cost analysis and reduction",
      "Revenue growth strategies",
      "Customer lifetime value analysis",
      "Market opportunity identification",
      "Competitive analysis tools",
      "Strategic planning modules",
      "KPI dashboards for executives",
      "Scenario planning and simulation"
    ]
  },
  security: {
    icon: Shield,
    titleKey: "modules.security.title",
    descriptionKey: "modules.security.description",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    features: [
      "Role-based access control",
      "Two-factor authentication",
      "Audit logs and activity tracking",
      "Data encryption at rest and in transit",
      "GDPR and compliance tools",
      "Security monitoring and alerts",
      "Password policies and enforcement",
      "Session management and timeout",
      "IP whitelisting and restrictions",
      "Data retention policies",
      "Security incident response",
      "Vulnerability scanning and patching",
      "Compliance reporting and documentation",
      "User activity analytics",
      "Secure file sharing and storage"
    ]
  },
  crm: {
    icon: MessageCircle,
    titleKey: "modules.crm.title",
    descriptionKey: "modules.crm.description",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    features: [
      "Lead and opportunity tracking",
      "Customer communication history",
      "Email integration and tracking",
      "Sales pipeline management",
      "Customer segmentation",
      "Automated follow-ups and reminders",
      "Customer portal access",
      "Document management",
      "Meeting scheduling and calendar",
      "Social media integration",
      "Customer support ticketing",
      "Live chat integration",
      "Mobile CRM access",
      "Custom fields and workflows",
      "Reporting and analytics",
      "Multi-channel communication"
    ]
  }
}

interface ModuleModalProps {
  isOpen: boolean
  onClose: () => void
  moduleId: string | null
}

export function ModuleModal({ isOpen, onClose, moduleId }: ModuleModalProps) {
  const { t } = useLanguage()
  const module = moduleId ? moduleDetails[moduleId as keyof typeof moduleDetails] : null

  if (!module) return null

  const Icon = module.icon

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-h-[95vh] overflow-y-auto !max-w-[75vw]"
        style={{ width: '75vw', maxWidth: '75vw' }}
      >
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex p-3 rounded-lg bg-primary/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-3xl">{t(module.titleKey)}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                {t(module.descriptionKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-8">
          {/* Image */}
          <div className="relative rounded-xl overflow-hidden">
            <img
              src={module.image}
              alt={t(module.titleKey)}
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">{t('modules.completeFeatures')}</h3>
            <ul className="grid md:grid-cols-2 gap-3">
              {module.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground text-base">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
