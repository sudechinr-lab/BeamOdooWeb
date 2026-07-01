"use client"

import { motion } from "framer-motion"
import { MapPin, Zap, Puzzle, Star, Quote, User } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

const whyChooseUs = [
  {
    icon: MapPin,
    titleKey: "whyBeam.localExpertise.title",
    descriptionKey: "whyBeam.localExpertise.description",
  },
  {
    icon: Puzzle,
    titleKey: "whyBeam.customFit.title",
    descriptionKey: "whyBeam.customFit.description",
  },
  {
    icon: Zap,
    titleKey: "whyBeam.fastSupport.title",
    descriptionKey: "whyBeam.fastSupport.description",
  },
]

const testimonials = [
  {
    name: "Mr. Grantarit Ketsumpan",
    role: "CEO, BrandWealth",
    content: "Beam Solution transformed our operations with Odoo. Their local expertise made all the difference in our implementation.",
    rating: 5,
  },
  {
    name: "Mrs. Ajcharaporn Dejvorrasuthi",
    role: "CEO, Intervest89",
    content: "The custom development team delivered exactly what we needed. Fast, professional, and truly understood our business.",
    rating: 5,
  },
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

export function WhyBeam() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('whyBeam.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('whyBeam.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Why Choose Us */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              {t('whyBeam.whyChooseUs')}
            </h3>
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex gap-4 p-6 rounded-xl border border-border hover:border-primary/50 transition-colors bg-card"
              >
                <div className="flex-shrink-0">
                  <div className="inline-flex p-3 rounded-lg bg-primary/10">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {t(item.titleKey)}
                  </h4>
                  <p className="text-muted-foreground">
                    {t(item.descriptionKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Client Testimonials */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              {t('whyBeam.clientTestimonials')}
            </h3>
            <div className="grid gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative p-6 rounded-xl border border-border bg-card hover:shadow-md transition-shadow"
                >
                  <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex p-3 rounded-full bg-primary/10">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-1 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <p className="text-foreground mb-3 italic">
                        "{testimonial.content}"
                      </p>
                      <div>
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
