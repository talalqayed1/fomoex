// Content Storage System for fomo8 Website
// Manages all website content using localStorage

export interface PageContent {
  title: string
  description: string
  content?: string
}

export interface ContactInfo {
  title: string
  email: string
  whatsapp: string
  whatsappMessage: string
  address: string
  workingHours: string
}

export interface SocialLinks {
  title: string
  facebook: string
  twitter: string
  instagram: string
  youtube: string
  linkedin: string
}

export interface AppLinks {
  title: string
  androidUrl: string
  iosUrl: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface HelpSection {
  title: string
  description: string
  content: string
  icon: string
}

// Default content for initialization
const defaultContent = {
  about: {
    title: "حول fomo8",
    description: "نحن شركة رائدة في مجال تتبع الشحنات والخدمات اللوجستية",
    content:
      "تأسست fomo8 لتقديم أفضل خدمات تتبع الشحنات في المنطقة العربية. نحن نوفر منصة موثوقة وسهلة الاستخدام لتتبع شحناتك من جميع شركات الشحن الرئيسية.",
  },
  aboutUs: {
    title: "معلومات عنا",
    description: "تعرف على قصة fomo8 ورؤيتنا للمستقبل",
    content:
      "نحن فريق من المتخصصين في التكنولوجيا والخدمات اللوجستية، نعمل بشغف لتقديم أفضل تجربة تتبع للشحنات. رؤيتنا هي أن نكون الخيار الأول لتتبع الشحنات في العالم العربي.",
  },
  privacy: {
    title: "سياسة الخصوصية",
    description: "كيف نحمي بياناتك ونحافظ على خصوصيتك",
    content:
      "نحن في fomo8 نلتزم بحماية خصوصيتك وأمان بياناتك. هذه السياسة توضح كيف نجمع ونستخدم ونحمي معلوماتك الشخصية.",
  },
  terms: {
    title: "شروط الاستخدام",
    description: "الشروط والأحكام لاستخدام خدمات fomo8",
    content: "باستخدام خدمات fomo8، فإنك توافق على هذه الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام خدماتنا.",
  },
  contact: {
    title: "اتصل بنا",
    email: "8foo.moo@gmail.com",
    whatsapp: "967713006222",
    whatsappMessage: "تواصل مع مسؤول الشحنة في اليمن",
    address: "اليمن، صنعاء",
    workingHours: "الأحد - الخميس: 8:00 ص - 6:00 م",
  },
  social: {
    title: "انضم إلينا على وسائل التواصل الاجتماعي",
    facebook: "https://facebook.com/fomo8tracking",
    twitter: "https://twitter.com/fomo8tracking",
    instagram: "https://instagram.com/fomo8tracking",
    youtube: "https://youtube.com/@fomo8tracking",
    linkedin: "https://linkedin.com/company/fomo8tracking",
  },
  apps: {
    title: "تطبيقات fomo8",
    androidUrl: "https://play.google.com/store/apps/details?id=com.fomo8.tracking",
    iosUrl: "https://apps.apple.com/app/fomo8-tracking/id123456789",
  },
  help: {
    title: "مركز المساعدة",
    description: "نحن هنا لمساعدتك في استخدام خدمات fomo8 بأفضل طريقة ممكنة",
    sections: [
      {
        title: "كيفية تتبع الشحنات",
        description: "تعلم كيفية استخدام نظام التتبع",
        content: "لتتبع شحنتك، قم بإدخال رقم التتبع في المربع المخصص في الصفحة الرئيسية واضغط على زر البحث.",
        icon: "Search",
      },
    ],
  },
  faq: {
    title: "الأسئلة الشائعة",
    description: "إجابات سريعة للأسئلة الأكثر تكراراً حول خدمات fomo8",
    items: [
      {
        question: "كيف يمكنني تتبع شحنتي؟",
        answer: "يمكنك تتبع شحنتك بإدخال رقم التتبع في المربع المخصص في الصفحة الرئيسية.",
      },
    ],
  },
}

// Content Storage Operations
export class ContentStorage {
  // Initialize default content if not exists
  static initializeContent() {
    Object.entries(defaultContent).forEach(([key, content]) => {
      const storageKey = `${key}-content`
      if (!localStorage.getItem(storageKey)) {
        localStorage.setItem(storageKey, JSON.stringify(content))
      }
    })
  }

  // Get content by key
  static getContent(key: string): any {
    const content = localStorage.getItem(`${key}-content`)
    return content ? JSON.parse(content) : defaultContent[key as keyof typeof defaultContent]
  }

  // Save content by key
  static saveContent(key: string, content: any): void {
    localStorage.setItem(`${key}-content`, JSON.stringify(content))
  }

  // Get all content
  static getAllContent(): Record<string, any> {
    const allContent: Record<string, any> = {}
    Object.keys(defaultContent).forEach((key) => {
      allContent[key] = this.getContent(key)
    })
    return allContent
  }

  // Reset content to defaults
  static resetContent(key?: string): void {
    if (key) {
      localStorage.setItem(`${key}-content`, JSON.stringify(defaultContent[key as keyof typeof defaultContent]))
    } else {
      Object.entries(defaultContent).forEach(([key, content]) => {
        localStorage.setItem(`${key}-content`, JSON.stringify(content))
      })
    }
  }

  // Export all content
  static exportContent(): string {
    return JSON.stringify(this.getAllContent(), null, 2)
  }

  // Import content
  static importContent(contentJson: string): boolean {
    try {
      const content = JSON.parse(contentJson)
      Object.entries(content).forEach(([key, value]) => {
        this.saveContent(key, value)
      })
      return true
    } catch (error) {
      console.error("Error importing content:", error)
      return false
    }
  }
}

// Initialize content on module load
if (typeof window !== "undefined") {
  ContentStorage.initializeContent()
}
