import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-sm text-muted-foreground mb-8">Last updated: January 27, 2026</p>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using AI English Learning (&quot;the Service&quot;), you accept and agree to be
                bound by the terms and provision of this agreement.
              </p>

              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily access the Service for personal, non-commercial
                use only. This is the grant of a license, not a transfer of title, and under this
                license you may not:
              </p>
              <ul>
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software</li>
                <li>Remove any copyright or proprietary notations</li>
              </ul>

              <h2>3. Account Terms</h2>
              <p>
                You are responsible for maintaining the security of your account and password.
                We cannot and will not be liable for any loss or damage from your failure to
                comply with this security obligation.
              </p>

              <h2>4. User Content</h2>
              <p>
                You retain all rights to any content you submit, post or display on or through
                the Service. By submitting content, you grant us a worldwide, non-exclusive,
                royalty-free license to use, copy, reproduce, process, adapt, modify, publish,
                and display such content for the purpose of providing the Service.
              </p>

              <h2>5. AI-Generated Content</h2>
              <p>
                Our Service uses artificial intelligence to provide grammar corrections,
                pronunciation feedback, and learning recommendations. While we strive for
                accuracy, AI-generated content may contain errors. You acknowledge that:
              </p>
              <ul>
                <li>AI feedback is for educational purposes only</li>
                <li>We do not guarantee 100% accuracy of AI corrections</li>
                <li>You should verify important information independently</li>
              </ul>

              <h2>6. Payment and Billing</h2>
              <p>
                Certain features require a paid subscription. You agree to pay all fees
                associated with your subscription. All fees are non-refundable except as
                required by law or stated in our refund policy.
              </p>

              <h2>7. Cancellation and Termination</h2>
              <p>
                You may cancel your subscription at any time. Upon cancellation, you will
                retain access to premium features until the end of your billing period.
                We reserve the right to suspend or terminate your account for violations
                of these terms.
              </p>

              <h2>8. Disclaimer</h2>
              <p>
                The Service is provided &quot;as is&quot;. We make no warranties, expressed or implied,
                and hereby disclaim all warranties including implied warranties of merchantability
                and fitness for a particular purpose.
              </p>

              <h2>9. Limitations of Liability</h2>
              <p>
                In no event shall AI English Learning or its suppliers be liable for any
                damages arising out of the use or inability to use the Service.
              </p>

              <h2>10. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will notify users
                of any material changes via email or through the Service.
              </p>

              <h2>11. Contact Information</h2>
              <p>
                Questions about the Terms of Service should be sent to: legal@aienglish.com
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
