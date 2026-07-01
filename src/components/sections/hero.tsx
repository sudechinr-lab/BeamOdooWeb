"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ModuleModal } from "./module-modal"
import { useLanguage } from "@/contexts/LanguageContext"
import {
  BarChart3,
  Database,
  ShoppingCart,
  Users,
  Package,
  Settings,
  TrendingUp,
  Shield,
  MessageCircle
} from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function Hero() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { t } = useLanguage()

  const handleModuleClick = (moduleId: string) => {
    setSelectedModule(moduleId)
    setIsModalOpen(true)
  }

  const modules = [
    { id: "analytics", icon: BarChart3, label: "Analytics", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
    { id: "database", icon: Database, label: "Database", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
    { id: "sales", icon: ShoppingCart, label: "Sales", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
    { id: "hr", icon: Users, label: "HR", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
    { id: "inventory", icon: Package, label: "Inventory", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
    { id: "settings", icon: Settings, label: "Settings", color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
    { id: "growth", icon: TrendingUp, label: "Growth", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { id: "security", icon: Shield, label: "Security", color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
    { id: "crm", icon: MessageCircle, label: "CRM", color: "bg-pink-500/10 text-pink-600 dark:text-pink-400" },
  ]

  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
          alt="Business analytics dashboard"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/80" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
            >
              {t('hero.title')}
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl"
            >
              {t('hero.subtitle')}
            </motion.p>
            
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#services">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  {t('hero.viewServices')}
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="outline">
                  {t('hero.requestDemo')}
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Abstract Odoo Modules Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative grid grid-cols-3 gap-4 max-w-lg mx-auto">
              {/* Module Cards */}
              {modules.map((module, index) => (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="relative"
                >
                  <button
                    onClick={() => handleModuleClick(module.id)}
                    className="w-full text-left bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group"
                  >
                    <div className={`inline-flex p-3 rounded-lg ${module.color} mb-3 group-hover:scale-110 transition-transform`}>
                      <module.icon className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{module.label}</p>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"
            />
          </motion.div>
        </div>
      </div>

      <ModuleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        moduleId={selectedModule}
      />
    </section>
  )
}
