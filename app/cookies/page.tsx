import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function CookiesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              Cookie <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-sm text-muted-foreground mb-8">Last updated: January 27, 2026</p>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>What Are Cookies</h2>
              <p>
                Cookies are small text files that are stored on your device when you visit our
                website. They help us provide you with a better experience by remembering your
                preferences and understanding how you use our Service.
              </p>

              <h2>How We Use Cookies</h2>
              <p>We use cookies for several purposes:</p>

              <h3>Essential Cookies</h3>
              <p>These cookies are necessary for the Service to function properly:</p>
              <ul>
                <li>Authentication - Keep you logged in</li>
                <li>Security - Protect against fraud and abuse</li>
                <li>Session management - Remember your progress</li>
              </ul>

              <h3>Preference Cookies</h3>
              <p>These cookies remember your settings and preferences:</p>
              <ul>
                <li>Theme selection (light/dark mode)</li>
                <li>Language preferences</li>
                <li>AI tutor avatar selection</li>
                <li>Volume and display settings</li>
              </ul>

              <h3>Analytics Cookies</h3>
              <p>These cookies help us understand how you use our Service:</p>
              <ul>
                <li>Page views and navigation patterns</li>
                <li>Feature usage statistics</li>
                <li>Error tracking and diagnostics</li>
                <li>Performance monitoring</li>
              </ul>

              <h3>Marketing Cookies</h3>
              <p>These cookies are used to show you relevant content:</p>
              <ul>
                <li>Track campaign effectiveness</li>
                <li>Personalize marketing messages</li>
                <li>Remember referral sources</li>
              </ul>

              <h2>Third-Party Cookies</h2>
              <p>We may use third-party services that also use cookies:</p>
              <ul>
                <li>Google Analytics for usage analysis</li>
                <li>Authentication providers (Google OAuth)</li>
                <li>Payment processors</li>
                <li>Customer support tools</li>
              </ul>

              <h2>Managing Cookies</h2>
              <p>You can control cookies through your browser settings:</p>

              <h3>Browser Controls</h3>
              <ul>
                <li>Most browsers allow you to refuse or accept cookies</li>
                <li>You can delete existing cookies</li>
                <li>You can set preferences for specific websites</li>
              </ul>

              <h3>Our Controls</h3>
              <p>
                You can manage non-essential cookies through our cookie consent banner
                when you first visit the site, or through your account settings.
              </p>

              <h2>Impact of Disabling Cookies</h2>
              <p>
                If you disable cookies, some features of our Service may not function
                properly:
              </p>
              <ul>
                <li>You may need to log in more frequently</li>
                <li>Your preferences won&apos;t be saved</li>
                <li>Some interactive features may not work</li>
                <li>We won&apos;t be able to remember your progress</li>
              </ul>

              <h2>Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time. Any changes will be
                posted on this page with an updated revision date.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have questions about our use of cookies, please contact us at:
                privacy@aienglish.com
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
