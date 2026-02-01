import Link from "next/link"
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon
} from "@heroicons/react/24/outline"
import {
  AcademicCapIcon,
  ChatBubbleBottomCenterTextIcon,
  MicrophoneIcon,
  BookOpenIcon
} from "@heroicons/react/24/solid"
import { FooterThemeToggle } from "@/components/footer-theme-toggle"

const navigation = {
  product: [
    { name: "Features", href: "/#features" },
    { name: "Pricing", href: "/pricing" },
    { name: "AI Tutor", href: "/tutor" },
    { name: "Progress Tracking", href: "/progress" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "Documentation", href: "/docs" },
    { name: "Help Center", href: "/help" },
    { name: "Community", href: "/community" },
    { name: "API", href: "/api-docs" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
}

const features = [
  {
    name: "Grammar Correction",
    icon: ChatBubbleBottomCenterTextIcon,
    description: "AI-powered grammar checking",
  },
  {
    name: "Pronunciation",
    icon: MicrophoneIcon,
    description: "Perfect your accent",
  },
  {
    name: "Vocabulary",
    icon: BookOpenIcon,
    description: "Build your word bank",
  },
  {
    name: "Lessons",
    icon: AcademicCapIcon,
    description: "Structured learning",
  },
]

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        {/* Top section with features */}
        <div className="mb-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col items-center text-center">
              <div className="rounded-lg bg-gradient-primary p-3 text-white mb-3">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{feature.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-12">
          <div className="grid grid-cols-2 gap-8 xl:grid-cols-5 xl:gap-8">
            {/* Brand */}
            <div className="col-span-2">
              <Link href="/" className="flex items-start">
                <span className="text-2xl font-bold gradient-text">AI English</span>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground max-w-xs">
                Master English with AI-powered learning. Grammar correction, pronunciation practice,
                and personalized lessons at your fingertips.
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <EnvelopeIcon className="h-5 w-5 mr-2 text-primary" />
                  support@aienglish.com
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <PhoneIcon className="h-5 w-5 mr-2 text-primary" />
                  +91 (905) 887-6687
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPinIcon className="h-5 w-5 mr-2 text-primary" />
                  Delhi, India
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-foreground">Product</h3>
              <ul className="mt-6 space-y-3">
                {navigation.product.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Company</h3>
              <ul className="mt-6 space-y-3">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Resources</h3>
              <ul className="mt-6 space-y-3">
                {navigation.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-12 border-t border-border pt-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <p className="text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} AI English Learning. All rights reserved.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex gap-6">
                  {navigation.legal.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <FooterThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
