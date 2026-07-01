"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import odooApps from "@/lib/odoo_apps.json"

interface OdooApp {
  id: number
  title: string
  description: string
  techName: string
  iconUrl: string
  new_url: string
}

const colors = [
  "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "bg-green-500/10 text-green-600 dark:text-green-400",
  "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  "bg-red-500/10 text-red-600 dark:text-red-400",
  "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  "bg-lime-500/10 text-lime-600 dark:text-lime-400",
  "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "bg-stone-500/10 text-stone-600 dark:text-stone-400",
  "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400",
  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
]

const applications = (odooApps as OdooApp[]).map((app, index) => ({
  id: app.id,
  techName: app.techName,
  icon: app.new_url,
  titleKey: `applications.${app.id}.title`,
  descriptionKey: `applications.${app.id}.description`,
  color: colors[index % colors.length]
}))

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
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

export function ApplicationsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            {t('applications.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('applications.subtitle')}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {applications.map((app) => (
            <motion.div
              key={app.id}
              variants={itemVariants}
              className={`p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-all hover:border-primary/50 group ${app.id === 4 ? 'cursor-pointer' : ''}`}
              onClick={() => {
                if (app.id === 4) {
                  window.open('https://www.odoo.com/th_TH/slides/crm-16', '_blank')
                }
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`inline-flex p-4 rounded-xl ${app.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <img
                    src={app.icon}
                    alt={t(app.titleKey)}
                    className="h-8 w-8"
                    onError={(e) => {
                      e.currentTarget.src = "/app_icon/base.png"
                    }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t(app.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(app.descriptionKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
