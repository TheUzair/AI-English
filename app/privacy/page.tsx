import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-sm text-muted-foreground mb-8">Last updated: January 27, 2026</p>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, including your name, email address,
                and learning preferences when you create an account.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Personalize your learning experience</li>
                <li>Send you technical notices and support messages</li>
                <li>Analyze usage patterns to improve our AI models</li>
              </ul>

              <h2>3. Audio and Video Data</h2>
              <p>
                When you use our AI tutor features, we process audio and video data to provide
                pronunciation feedback and conversational practice. This data is:
              </p>
              <ul>
                <li>Processed in real-time for immediate feedback</li>
                <li>Stored temporarily (30 days default) for progress tracking</li>
                <li>Can be deleted at any time from your account settings</li>
                <li>Never shared with third parties without your consent</li>
              </ul>

              <h2>4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your
                personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2>5. Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Export your data</li>
                <li>Opt-out of marketing communications</li>
              </ul>

              <h2>6. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to improve your experience.
                See our Cookie Policy for more details.
              </p>

              <h2>7. Children&apos;s Privacy</h2>
              <p>
                Our service is not intended for children under 13. We do not knowingly collect
                personal information from children under 13.
              </p>

              <h2>8. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any
                changes by posting the new policy on this page.
              </p>

              <h2>9. Contact Us</h2>
              <p>
                If you have questions about this privacy policy, please contact us at:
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
