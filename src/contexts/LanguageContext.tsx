"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'th'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const COOKIE_NAME = 'beam-language'

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null
  return null
}

function setCookie(name: string, value: string, days: number = 365) {
  if (typeof document === 'undefined') return
  const expires = new Date()
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`
}

const translations = {
  en: {
    header: {
      logo: "BS",
      brandName: "Beam Solution",
      services: "Services",
      applications: "Applications",
      caseStudies: "Case Studies",
      aboutUs: "About Us",
      contact: "Contact",
      getConsultation: "Get a Consultation"
    },
    hero: {
      title: "Transform Your Business with Beam Solution: Odoo ERP Experts",
      subtitle: "Comprehensive Odoo ERP implementation, customization, and support for businesses in Thailand.",
      viewServices: "View Services",
      requestDemo: "Request Demo"
    },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive Odoo solutions to transform your business operations",
      odooImplementation: {
        title: "Odoo ERP Implementation",
        description: "End-to-end setup and configuration of Odoo ERP systems tailored to your business needs."
      },
      customDevelopment: {
        title: "Custom Development",
        description: "API integration and workflow customization to extend Odoo's capabilities for your unique requirements."
      },
      managedServices: {
        title: "Managed Services",
        description: "Comprehensive support, maintenance, and training to ensure your team maximizes Odoo's potential."
      }
    },
    whyBeam: {
      title: "Why Beam Solution?",
      subtitle: "Your trusted partner for Odoo ERP excellence in Thailand",
      whyChooseUs: "Why Choose Us",
      localExpertise: {
        title: "Local Expertise",
        description: "Deep understanding of Thai business landscape and regulatory requirements."
      },
      customFit: {
        title: "100% Custom-Fit Solutions",
        description: "Tailored Odoo implementations that align perfectly with your business processes."
      },
      fastSupport: {
        title: "Fast Support",
        description: "Responsive local support team with quick turnaround times for all your needs."
      },
      clientTestimonials: "Client Testimonials"
    },
    contact: {
      title: "Contact Us",
      subtitle: "Get in touch with our team for Odoo ERP consultation and support",
      getInTouch: "Get in Touch",
      getInTouchDesc: "Ready to transform your business with Odoo ERP? Contact us today for a free consultation.",
      phone: "Phone",
      email: "Email",
      location: "Location",
      addLine: "Add us on LINE",
      scanQr: "Scan QR code to add LINE ID",
      openLine: "Open LINE"
    },
    caseStudies: {
      title: "Case Studies",
      subtitle: "See how we've helped businesses across different industries transform their operations with Odoo ERP",
      viewDetails: "View Details",
      realEstate: {
        title: "Real Estate Agency",
        industry: "Real Estate",
        description: "Complete property management system for leading real estate firm"
      },
      apartment: {
        title: "Apartment Management",
        industry: "Property Management",
        description: "Efficient apartment rental and tenant management system"
      },
      wholesale: {
        title: "Wholesale Distribution",
        industry: "Wholesale",
        description: "End-to-end wholesale and distribution management"
      },
      logistics: {
        title: "Logistics Management",
        industry: "Logistics",
        description: "Complete fleet and delivery management system for logistics company"
      },
      overview: "Overview",
      implementation: "Implementation Approach",
      modulesUsed: "Odoo Modules Used",
      features: "Complete System Features"
    },
    modules: {
      analytics: {
        title: "Analytics & Reporting",
        description: "Comprehensive business intelligence and reporting tools"
      },
      database: {
        title: "Database Management",
        description: "Centralized data management and integration"
      },
      sales: {
        title: "Sales & CRM",
        description: "Complete sales cycle and customer relationship management"
      },
      hr: {
        title: "Human Resources",
        description: "End-to-end HR management and employee engagement"
      },
      inventory: {
        title: "Inventory Management",
        description: "Advanced inventory control and warehouse operations"
      },
      settings: {
        title: "System Configuration",
        description: "Flexible system settings and customization options"
      },
      growth: {
        title: "Business Growth",
        description: "Tools to scale and optimize your business operations"
      },
      security: {
        title: "Security & Compliance",
        description: "Enterprise-grade security and regulatory compliance"
      },
      crm: {
        title: "Customer Relationship Management (CRM)",
        description: "Complete customer relationship management system"
      },
      completeFeatures: "Complete Module Features"
    },
    applications: {
      title: "Odoo Applications",
      subtitle: "Discover the full range of Odoo applications to power your business",
      1: {
        title: "Sales",
        description: "Complete sales management from quotations to invoicing"
      },
      2: {
        title: "Restaurant",
        description: "POS extension for restaurant management"
      },
      3: {
        title: "Invoicing",
        description: "Manage payments, track balances, and connect to banks"
      },
      4: {
        title: "CRM",
        description: "Track sales opportunities and close deals systematically"
      },
      5: {
        title: "MRP II",
        description: "Plan production and manage stock reports"
      },
      6: {
        title: "Website",
        description: "Website builder and manager for businesses"
      },
      7: {
        title: "Inventory",
        description: "Manage stock and logistics processes"
      },
      8: {
        title: "Accounting",
        description: "Manage financial accounts and analyze accounting data"
      },
      9: {
        title: "Data Warehouse",
        description: "Centralize organizational data for management and sharing"
      },
      10: {
        title: "Purchase",
        description: "Handle purchasing, quotations, and vendor contracts"
      },
      11: {
        title: "Point of Sale",
        description: "Easy and fast POS interface for retail stores"
      },
      12: {
        title: "Project",
        description: "Planning tools and project status tracking"
      },
      13: {
        title: "Ecommerce",
        description: "Open online store and manage sales in one place"
      },
      14: {
        title: "Manufacturing",
        description: "Control production orders and manage BOMs"
      },
      15: {
        title: "Marketing",
        description: "Design campaigns, send emails, and track performance"
      },
      16: {
        title: "Timesheet",
        description: "Track actual working hours of employees"
      },
      17: {
        title: "Expenses",
        description: "Manage reimbursements and verify employee expenses"
      },
      18: {
        title: "Studio",
        description: "Customize and build apps in Odoo without coding"
      },
      19: {
        title: "Leave",
        description: "Allocate leave days and track employee leave requests"
      },
      20: {
        title: "Recruitment",
        description: "Track applicant pipeline and selection process"
      },
      21: {
        title: "Field Service",
        description: "Manage field teams, time, and materials"
      },
      22: {
        title: "Employees",
        description: "Central database for employee data management"
      },
      23: {
        title: "Data Recycle",
        description: "Find and manage old data for archiving or deletion"
      },
      24: {
        title: "Maintenance",
        description: "Track status and manage equipment repair requests"
      },
      25: {
        title: "Business Card",
        description: "Create shareable digital business cards"
      },
      26: {
        title: "Sign",
        description: "Send documents online for signing and store filled copies"
      },
      27: {
        title: "Helpdesk",
        description: "Manage support tickets and resolve customer issues"
      },
      28: {
        title: "Membership",
        description: "Manage membership system and automatic billing"
      },
      29: {
        title: "Quality Management",
        description: "Control and verify product quality standards"
      },
      30: {
        title: "Elearning",
        description: "Platform to publish lessons and train employees/customers"
      },
      31: {
        title: "Planning",
        description: "Schedule employee work efficiently"
      },
      32: {
        title: "Events",
        description: "Manage events and ticket sales"
      },
      33: {
        title: "Chat",
        description: "Internal organizational communication and email integration"
      },
      34: {
        title: "Contacts",
        description: "Central address book for customers and partners"
      },
      35: {
        title: "PLM",
        description: "Manage engineering changes and material lists"
      },
      36: {
        title: "Calendar",
        description: "Manage meeting schedules and work time"
      },
      37: {
        title: "Social Marketing",
        description: "Manage social media and track visitors"
      },
      38: {
        title: "Appraisal",
        description: "Employee performance evaluation tools"
      },
      39: {
        title: "Fleet Management",
        description: "Track vehicle usage and costs"
      },
      40: {
        title: "Automated Marketing",
        description: "Create conditional email campaigns automatically"
      },
      41: {
        title: "Live Chat",
        description: "Real-time conversation with customers on website"
      },
      42: {
        title: "Appointment",
        description: "Self-service appointment booking system for customers"
      },
      43: {
        title: "Survey",
        description: "Send surveys and process data in real-time"
      },
      44: {
        title: "Mobile",
        description: "Connect Odoo usage via smartphones"
      },
      45: {
        title: "Repair",
        description: "Repair service management for damaged products"
      },
      46: {
        title: "Attendance",
        description: "Record employee check-in and check-out times"
      },
      47: {
        title: "SMS Marketing",
        description: "Send promotional messages and track results"
      },
      48: {
        title: "Barcode",
        description: "Use barcode scanners to process logistics operations"
      },
      49: {
        title: "To-Do",
        description: "Record and manage personal to-do lists"
      },
      50: {
        title: "Skills Management",
        description: "Store employee skills and resume data"
      },
      51: {
        title: "VoIP",
        description: "Make and receive calls directly through Odoo"
      },
      52: {
        title: "Lunch",
        description: "Employee lunch ordering system"
      },
      53: {
        title: "Online Jobs",
        description: "Manage digital hiring processes"
      },
      54: {
        title: "Amazon Connector",
        description: "Connect sales and shipping from Amazon"
      },
      55: {
        title: "Employee Contracts",
        description: "Manage employee contract documents"
      }
    }
  },
  th: {
    header: {
      logo: "BS",
      brandName: "Beam Solution",
      services: "บริการ",
      applications: "แอปพลิเคชั่น",
      caseStudies: "กรณีศึกษา",
      aboutUs: "เกี่ยวกับเรา",
      contact: "ติดต่อเรา",
      getConsultation: "ปรึกษาฟรี"
    },
    hero: {
      title: "พัฒนาธุรกิจของคุณกับ Beam Solution: ผู้เชี่ยวชาญ Odoo ERP",
      subtitle: "การนำ Odoo ERP มาใช้งาน ปรับแต่ง และสนับสนุนแบบครบวงจรสำหรับธุรกิจในประเทศไทย",
      viewServices: "ดูบริการ",
      requestDemo: "ขอดูตัวอย่าง"
    },
    services: {
      title: "บริการของเรา",
      subtitle: "โซลูชัน Odoo ที่ครบครันเพื่อเปลี่ยนแปลงการดำเนินงานธุรกิจของคุณ",
      odooImplementation: {
        title: "การนำ Odoo ERP มาใช้งาน",
        description: "การติดตั้งและกำหนดค่า Odoo ERP แบบครบวงจรที่ปรับแต่งให้เหมาะกับความต้องการทางธุรกิจของคุณ"
      },
      customDevelopment: {
        title: "การพัฒนาเฉพาะทาง",
        description: "การเชื่อมต่อ API และปรับแต่งเวิร์กโฟลว์เพื่อขยายความสามารถของ Odoo ให้ตรงกับความต้องการเฉพาะของคุณ"
      },
      managedServices: {
        title: "บริการจัดการ",
        description: "การสนับสนุน บำรุงรักษา และอบรมแบบครบวงจรเพื่อให้ทีมของคุณใช้ประโยชน์จาก Odoo ได้สูงสุด"
      }
    },
    whyBeam: {
      title: "ทำไมต้อง Beam Solution?",
      subtitle: "พาร์ทเนอร์ที่เชื่อถือได้สำหรับความเป็นเลิศด้าน Odoo ERP ในประเทศไทย",
      whyChooseUs: "ทำไมต้องเลือกเรา",
      localExpertise: {
        title: "ความเชี่ยวชาญในท้องถิ่น",
        description: "ความเข้าใจลึกซึ้งเกี่ยวกับภูมิทัศน์ธุรกิจไทยและข้อกำหนดด้านกฎระเบียบ"
      },
      customFit: {
        title: "โซลูชันปรับแต่ง 100%",
        description: "การนำ Odoo มาใช้งานที่ปรับแต่งให้สอดคล้องกับกระบวนการทางธุรกิจของคุณอย่างสมบูรณ์"
      },
      fastSupport: {
        title: "การสนับสนุนที่รวดเร็ว",
        description: "ทีมสนับสนุนในท้องถิ่นที่ตอบสนองได้รวดเร็วด้วยเวลาดำเนินการที่สั้นสำหรับทุกความต้องการของคุณ"
      },
      clientTestimonials: "เสียงจากลูกค้า"
    },
    contact: {
      title: "ติดต่อเรา",
      subtitle: "ติดต่อทีมของเราเพื่อรับคำปรึกษาและการสนับสนุนด้าน Odoo ERP",
      getInTouch: "ติดต่อเรา",
      getInTouchDesc: "พร้อมเปลี่ยนแปลงธุรกิจของคุณด้วย Odoo ERP หรือยัง? ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี",
      phone: "โทรศัพท์",
      email: "อีเมล",
      location: "ที่ตั้ง",
      addLine: "เพิ่มเราใน LINE",
      scanQr: "สแกน QR Code เพื่อเพิ่ม LINE ID",
      openLine: "เปิด LINE"
    },
    caseStudies: {
      title: "กรณีศึกษา",
      subtitle: "ดูว่าเราช่วยธุรกิจในอุตสาหกรรมต่างๆ เปลี่ยนแปลงการดำเนินงานด้วย Odoo ERP ได้อย่างไร",
      viewDetails: "ดูรายละเอียด",
      realEstate: {
        title: "นายหน้าอสังหาริมทรัพย์",
        industry: "อสังหาริมทรัพย์",
        description: "ระบบจัดการอสังหาริมทรัพย์ครบวงจรสำหรับบริษัทนายหน้าอสังหาริมทรัพย์ชั้นนำ"
      },
      apartment: {
        title: "การจัดการอพาร์ตเมนต์",
        industry: "การจัดการอสังหาริมทรัพย์",
        description: "ระบบจัดการการเช่าและผู้เช่าอพาร์ตเมนต์ที่มีประสิทธิภาพ"
      },
      wholesale: {
        title: "ร้านค้าส่ง",
        industry: "ค้าส่ง",
        description: "การจัดการค้าส่งและกระจายสินค้าแบบครบวงจร"
      },
      logistics: {
        title: "การจัดการโลจิสติกส์",
        industry: "โลจิสติกส์",
        description: "ระบบจัดการขนส่งและยานพาหนะครบวงจรสำหรับบริษัทโลจิสติกส์"
      },
      overview: "ภาพรวม",
      implementation: "แนวทางการนำไปใช้งาน",
      modulesUsed: "โมดูล Odoo ที่ใช้",
      features: "คุณสมบัติระบบทั้งหมด"
    },
    modules: {
      analytics: {
        title: "วิเคราะห์และรายงาน",
        description: "เครื่องมือ Business Intelligence และรายงานที่ครบครัน"
      },
      database: {
        title: "การจัดการฐานข้อมูล",
        description: "การจัดการและบูรณาการข้อมูลแบบรวมศูนย์"
      },
      sales: {
        title: "การขายและ CRM",
        description: "การจัดการวงจรการขายและความสัมพันธ์ลูกค้าแบบครบวงจร"
      },
      hr: {
        title: "ทรัพยากรบุคคล",
        description: "การจัดการ HR และการมีส่วนร่วมของพนักงานแบบครบวงจร"
      },
      inventory: {
        title: "การจัดการสินค้าคงคลัง",
        description: "การควบคุมสินค้าคงคลังขั้นสูงและการดำเนินงานคลังสินค้า"
      },
      settings: {
        title: "การตั้งค่าระบบ",
        description: "การตั้งค่าระบบที่ยืดหยุ่นและตัวเลือกการปรับแต่ง"
      },
      growth: {
        title: "การเติบโตทางธุรกิจ",
        description: "เครื่องมือในการขยายและปรับปรุงการดำเนินงานธุรกิจ"
      },
      security: {
        title: "ความปลอดภัยและการปฏิบัติตามกฎระเบียบ",
        description: "ความปลอดภัยระดับองค์กรและการปฏิบัติตามกฎระเบียบ"
      },
      crm: {
        title: "การจัดการลูกค้าสัมพันธ์ (CRM)",
        description: "ระบบจัดการความสัมพันธ์กับลูกค้าแบบครบวงจร"
      },
      completeFeatures: "คุณสมบัติของโมดูลทั้งหมด"
    },
    applications: {
      title: "แอปพลิเคชั่น Odoo",
      subtitle: "ค้นพบแอปพลิเคชั่น Odoo ทั้งหมดเพื่อขับเคลื่อนธุรกิจของคุณ",
      1: {
        title: "การขาย",
        description: "ตั้งแต่ใบเสนอราคาไปจนถึงใบแจ้งหนี้"
      },
      2: {
        title: "ร้านอาหาร",
        description: "ส่วนขยายร้านอาหารสำหรับการขายหน้าร้าน (POS)"
      },
      3: {
        title: "ใบแจ้งหนี้",
        description: "ใบแจ้งหนี้ การชำระเงิน การติดตามผลและการซิงโครไนซ์ร่วมกับธนาคาร"
      },
      4: {
        title: "CRM",
        description: "ติดตามลูกค้าเป้าหมายและปิดดีลกับผู้ที่มีโอกาสจะซื้อ"
      },
      5: {
        title: "MRP II",
        description: "การสั่งงาน การวางแผน รายงานสต็อก"
      },
      6: {
        title: "เว็บไซต์",
        description: "โปรแกรมสร้างเว็บไซต์สำหรับองค์กร"
      },
      7: {
        title: "สินค้าคงคลัง",
        description: "จัดการสต็อกและกิจกรรมลอจิสติกส์ของคุณ"
      },
      8: {
        title: "ระบบบัญชี",
        description: "จัดการบัญชีการเงินและการวิเคราะห์บัญชี"
      },
      9: {
        title: "คลังข้อมูล",
        description: "รวมศูนย์ จัดการ แบ่งปัน และขยายคลังข้อมูลของคุณ"
      },
      10: {
        title: "การจัดซื้อ",
        description: "จัดการใบสั่งซื้อ ใบเสนอราคา และสัญญาข้อตกลง"
      },
      11: {
        title: "การขายหน้าร้าน",
        description: "อินเทอร์เฟซ PoS ที่ใช้งานง่ายสำหรับร้านค้าและร้านอาหาร"
      },
      12: {
        title: "โปรเจ็กต์",
        description: "จัดระเบียบและวางแผนโปรเจ็กต์ของคุณ"
      },
      13: {
        title: "อีคอมเมิร์ซ",
        description: "ขายสินค้าของคุณทางออนไลน์"
      },
      14: {
        title: "การผลิต",
        description: "ใบสั่งผลิตและ BOM"
      },
      15: {
        title: "การตลาด",
        description: "ออกแบบ ส่ง และติดตามอีเมล"
      },
      16: {
        title: "ระบบบันทึกเวลา",
        description: "ติดตามเวลาของพนักงานในการทำงาน"
      },
      17: {
        title: "บัญชีรายจ่าย",
        description: "ส่ง ตรวจสอบ และออกใบแจ้งหนี้ค่าใช้จ่ายพนักงานอีกครั้ง"
      },
      18: {
        title: "สตูดิโอ",
        description: "สร้างและปรับแต่งแอป Odoo ของคุณ"
      },
      19: {
        title: "การลา",
        description: "จัดสรรการลางานแบบได้รับค่าจ้างและติดตามการคำขอการลางาน"
      },
      20: {
        title: "การรับสมัคร",
        description: "ติดตามไปป์ไลน์การสรรหาบุคลากรของคุณ"
      },
      21: {
        title: "การบริการภาคสนาม",
        description: "กำหนดเวลาและติดตามการปฏิบัติงานนอกสถานที่ เวลา และวัสดุ"
      },
      22: {
        title: "พนักงาน",
        description: "รวมศูนย์ข้อมูลพนักงานของคุณ"
      },
      23: {
        title: "รีไซเคิลข้อมูล",
        description: "ค้นหารายการแล้วเก็บถาวรหรือลบทิ้ง"
      },
      24: {
        title: "การซ่อมบำรุง",
        description: "ติดตามอุปกรณ์และจัดการคำขอการซ่อมบำรุง"
      },
      25: {
        title: "นามบัตร",
        description: "สร้างนามบัตรที่สามารถแชร์ได้แบบไดนามิก"
      },
      26: {
        title: "การเซ็น",
        description: "ส่งเอกสารเพื่อลงนามออนไลน์และจัดการสำเนาที่กรอกแล้ว"
      },
      27: {
        title: "Helpdesk",
        description: "ติดตาม จัดลำดับความสำคัญ และแก้ไขทิกเก็ตของลูกค้า"
      },
      28: {
        title: "การสมัครสมาชิก",
        description: "สร้างใบแจ้งหนี้ที่เกิดซ้ำและจัดการการต่ออายุ"
      },
      29: {
        title: "ระบบจัดการคุณภาพ",
        description: "ควบคุมคุณภาพสินค้าของคุณ"
      },
      30: {
        title: "อบรมออนไลน์",
        description: "จัดการและเผยแพร่แพลตฟอร์มอบรมออนไลน์"
      },
      31: {
        title: "การวางแผน",
        description: "จัดการตารางเวลาของพนักงานของคุณ"
      },
      32: {
        title: "กิจกรรม",
        description: "เผยแพร่กิจกรรมและขายบัตรกิจกรรม"
      },
      33: {
        title: "แชท",
        description: "แชท เมลเกตเวย์ และช่องทางส่วนตัว"
      },
      34: {
        title: "รายชื่อผู้ติดต่อ",
        description: "รวมศูนย์สมุดที่อยู่ของคุณ"
      },
      35: {
        title: "PLM",
        description: "จัดการคำสั่งเปลี่ยนแปลงทางวิศวกรรมเกี่ยวกับผลิตภัณฑ์หรือรายการวัสดุ"
      },
      36: {
        title: "ปฏิทิน",
        description: "ตั้งกำหนดเวลา ของการประชุมพนักงาน"
      },
      37: {
        title: "การตลาดผ่านโซเชียล",
        description: "จัดการโซเชียลมีเดียและผู้เยี่ยมชมเว็บไซต์ของคุณ"
      },
      38: {
        title: "การประเมิน",
        description: "ประเมินพนักงานของคุณ"
      },
      39: {
        title: "ระบบจัดการยานพาหนะ",
        description: "จัดการค่าใช้จ่ายและติดตามยานพาหนะของคุณ"
      },
      40: {
        title: "การตลาดอัตโนมัติ",
        description: "สร้างแคมเปญการส่งจดหมายอัตโนมัติ"
      },
      41: {
        title: "ไลฟ์แชท",
        description: "สนทนากับผู้เยี่ยมชมเว็บไซต์ของคุณ"
      },
      42: {
        title: "การนัดหมาย",
        description: "อนุญาตให้ผู้อื่นจองการประชุมในกำหนดการประชุมของคุณ"
      },
      43: {
        title: "แบบสอบถาม",
        description: "ส่งแบบสอบถามของคุณหรือแชร์แบบไลฟ์"
      },
      44: {
        title: "มือถือ",
        description: "โมดูล Odoo Mobile Core"
      },
      45: {
        title: "การซ่อมแซม",
        description: "ซ่อมแซมผลิตภัณฑ์ที่ชำรุดหรือเสียหาย"
      },
      46: {
        title: "ระบบลงเวลาทำงาน",
        description: "ติดตามการเข้างานของพนักงาน"
      },
      47: {
        title: "การตลาดผ่าน SMS",
        description: "ออกแบบ ส่ง และติดตาม SMS"
      },
      48: {
        title: "บาร์โค้ด",
        description: "ใช้เครื่องสแกนบาร์โค้ดเพื่อประมวลผลการดำเนินการด้านโลจิสติกส์"
      },
      49: {
        title: "To-Do",
        description: "จัดระเบียบงานของคุณด้วยบันทึกช่วยจำและรายการที่ต้องทำ"
      },
      50: {
        title: "การจัดการทักษะ",
        description: "จัดการทักษะ ความรู้ และเรซูเม่ของพนักงานของคุณ"
      },
      51: {
        title: "VoIP",
        description: "โทรออกและรับสายจากภายใน Odoo"
      },
      52: {
        title: "อาหารกลางวัน",
        description: "จัดการออเดอร์อาหารกลางวันของพนักงานของคุณ"
      },
      53: {
        title: "งานออนไลน์",
        description: "จัดการกระบวนการจ้างงานออนไลน์ของคุณ"
      },
      54: {
        title: "Amazon Connector",
        description: "นำเข้าคำสั่งของ Amazon และซิงค์การจัดส่ง"
      },
      55: {
        title: "สัญญาของพนักงาน",
        description: ""
      }
    }
  }
}

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((o, p) => o?.[p], obj) || path
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLanguage = getCookie(COOKIE_NAME)
    if (savedLanguage === 'en' || savedLanguage === 'th') {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    setCookie(COOKIE_NAME, lang)
  }

  const t = (key: string) => {
    return getNestedValue(translations[language], key)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
