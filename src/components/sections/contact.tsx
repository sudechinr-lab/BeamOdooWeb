"use client"

import { motion } from "framer-motion"
import { QRCodeSVG } from "qrcode.react"
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"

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

export function Contact() {
  const { t } = useLanguage()
  const lineId = "sudechin"
  const lineUrl = `https://line.me/ti/p/~${lineId}`

  return (
    <section id="contact" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="relative rounded-xl overflow-hidden mb-8">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                alt="Office"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                {t('contact.getInTouch')}
              </h3>
              <p className="text-muted-foreground mb-8">
                {t('contact.getInTouchDesc')}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.phone')}</h4>
                  <p className="text-muted-foreground">+66 82 378 5168</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.email')}</h4>
                  <p className="text-muted-foreground">info@beamsolution.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.location')}</h4>
                  <p className="text-muted-foreground">Bangkok, Thailand</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* LINE QR Code */}
          <motion.div variants={itemVariants} className="flex flex-col items-center justify-center">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-lg max-w-sm w-full">
              <div className="flex items-center justify-center gap-2 mb-6">
                <MessageCircle className="h-6 w-6 text-[#00B900]" />
                <h3 className="text-xl font-semibold text-foreground">{t('contact.addLine')}</h3>
              </div>
              
              <div className="bg-white rounded-xl p-4 mb-6 flex items-center justify-center">
                <QRCodeSVG
                  value={lineUrl}
                  size={200}
                  level="H"
                  includeMargin={false}
                  className="w-full h-auto"
                />
              </div>

              <p className="text-center text-muted-foreground mb-4">
                {t('contact.scanQr')}
              </p>

              <p className="text-center font-mono text-lg font-semibold text-foreground mb-6">
                {lineId}
              </p>

              <a 
                href={lineUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-transparent bg-[#00B900] px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-[#00B900]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-full"
              >
                {t('contact.openLine')}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
