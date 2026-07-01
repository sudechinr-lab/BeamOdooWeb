"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

interface CaseStudy {
  id: string
  titleKey: string
  industryKey: string
  descriptionKey: string
  icon: any
  image: string
  modules: string[]
  implementation: string
  features: string[]
}

interface CaseStudyModalProps {
  isOpen: boolean
  onClose: () => void
  caseId: string | null
  caseStudies: CaseStudy[]
}

export function CaseStudyModal({ isOpen, onClose, caseId, caseStudies }: CaseStudyModalProps) {
  const { t } = useLanguage()
  const caseStudy = caseId ? caseStudies.find(c => c.id === caseId) : null

  if (!caseStudy) return null

  const Icon = caseStudy.icon

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-h-[95vh] overflow-y-auto !max-w-[75vw]"
        style={{ width: '75vw', maxWidth: '75vw' }}
      >
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex p-4 rounded-lg bg-primary/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-3xl">{t(caseStudy.titleKey)}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                {t(caseStudy.industryKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-8">
          {/* Image */}
          <div className="relative rounded-xl overflow-hidden">
            <img
              src={caseStudy.image}
              alt={t(caseStudy.titleKey)}
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">{t('caseStudies.overview')}</h3>
            <p className="text-muted-foreground text-base leading-relaxed">{t(caseStudy.descriptionKey)}</p>
          </div>

          {/* Implementation */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">{t('caseStudies.implementation')}</h3>
            <p className="text-muted-foreground text-base leading-relaxed">
              {caseStudy.implementation}
            </p>
          </div>

          {/* Odoo Modules Used */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">{t('caseStudies.modulesUsed')}</h3>
            <div className="flex flex-wrap gap-3">
              {caseStudy.modules.map((module) => (
                <span
                  key={module}
                  className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-primary/10 text-primary"
                >
                  {module}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">{t('caseStudies.features')}</h3>
            <ul className="grid md:grid-cols-2 gap-3">
              {caseStudy.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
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
