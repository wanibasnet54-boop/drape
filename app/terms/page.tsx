import type { Metadata } from 'next'
import { LegalPage, LegalSection } from '@/components/drape/legal-page'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the Drapé public beta.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Beta · Terms"
      title="Terms of Use"
      intro="By using Drapé you agree to these terms. Drapé is a free public beta, so features may change, and things may occasionally not work as expected."
    >
      <LegalSection title="What Drapé does">
        <p>
          Drapé reads an outfit inspiration photo with AI and suggests searches on Indian fashion retailers. It is a style
          discovery tool, not a shop: we don’t sell products, take payments or handle orders.
        </p>
      </LegalSection>

      <LegalSection title="Retailer links and listings">
        <ul>
          <li>
            <strong>Live product listings are not yet integrated.</strong> Drapé doesn’t show product names, images or
            prices.
          </li>
          <li>
            Each retailer link opens an external search on that retailer’s own website in a new tab. Results, prices,
            stock and delivery are controlled by the retailer, and any purchase is between you and them under their terms.
          </li>
          <li>
            Drapé is not affiliated with, endorsed by or sponsored by Myntra, AJIO, Amazon, Flipkart, Tata CLiQ or Nykaa
            Fashion. Their names are used only to identify where a link goes.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="AI analysis">
        <p>
          Style descriptions are generated automatically and can be inaccurate, for example by misreading a fabric or
          colour. Treat them as a starting point and check details on the retailer’s site before buying.
        </p>
      </LegalSection>

      <LegalSection title="Your uploads">
        <ul>
          <li>Only upload images you own or have permission to use.</li>
          <li>Don’t upload unlawful, explicit or harmful content, or images that infringe someone else’s rights.</li>
          <li>Uploads must be JPG, PNG or WebP images up to 10 MB.</li>
        </ul>
        <p>
          You keep any rights you have in your images. You allow Drapé to process them only to produce the style analysis
          you asked for. See our <a href="/privacy">Privacy Policy</a> for how uploads are handled.
        </p>
      </LegalSection>

      <LegalSection title="Saved looks">
        <p>
          Saved looks are stored only in your browser on your device. We can’t recover them if your browser data is
          cleared or your device is lost.
        </p>
      </LegalSection>

      <LegalSection title="Fair use">
        <p>
          Please don’t misuse the service, for example by sending automated bulk requests, trying to disrupt it, or
          accessing it in ways it isn’t designed for. We may limit access to protect the service.
        </p>
      </LegalSection>

      <LegalSection title="The beta, as is">
        <p>
          Drapé is provided free and “as is” during the beta, without guarantees that it will always be available,
          accurate or error-free. To the extent permitted by law, we aren’t liable for losses arising from your use of
          Drapé or of retailer websites you visit through it.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms as Drapé develops and will change the date at the top when we do. Questions? Email{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
