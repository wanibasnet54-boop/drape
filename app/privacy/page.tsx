import type { Metadata } from 'next'
import { LegalPage, LegalSection } from '@/components/drape/legal-page'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Drapé handles the photos you upload, the looks you save, and basic usage data.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Beta · Privacy"
      title="Privacy Policy"
      intro="Drapé is in public beta. We keep data collection to the minimum needed to read an outfit photo and show you where to shop for it. There are no accounts, and we don’t sell your data."
    >
      <LegalSection title="Photos you upload">
        <p>
          When you tap <strong>Find My Look</strong>, your photo is sent securely to our server so an AI model can
          describe the outfit: its type, silhouette, fabric, pattern, colours and occasion.
        </p>
        <ul>
          <li>
            The photo is processed by an AI model through <strong>Vercel AI Gateway</strong> and is not stored on our
            servers after the analysis finishes.
          </li>
          <li>
            To avoid re-analysing the same image, our server may briefly keep a short fingerprint of the image (not the
            image itself) and the resulting style description in temporary memory.
          </li>
          <li>Please only upload images you have the right to use, and avoid photos that show other people’s faces without their consent.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Saved looks stay on your device">
        <p>
          Looks you save are stored <strong>only in this browser on this device</strong>, using your browser’s built-in
          storage (IndexedDB). They are never uploaded to Drapé.
        </p>
        <ul>
          <li>They won’t appear on your other devices or browsers.</li>
          <li>Clearing your browser’s site data, or using a private window, removes them.</li>
          <li>You can delete any saved look at any time from the Saved section.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Retailer links">
        <p>
          Retailer links open a search on that retailer’s own website (Myntra, AJIO, Amazon Fashion, Flipkart, Tata CLiQ
          or Nykaa Fashion) in a new tab. Only the search words are included in the link. Once you’re on their site, their
          own privacy policy applies. Drapé is not affiliated with these retailers and doesn’t earn commission from them.
        </p>
      </LegalSection>

      <LegalSection title="Usage analytics">
        <p>
          We use <strong>Vercel Web Analytics</strong> to count page views and see which pages are popular. It doesn’t use
          cookies or build a profile of you, and the data is aggregated.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <ul>
          <li>You can use Drapé without uploading anything by trying the sample look.</li>
          <li>You can remove saved looks at any time, or clear them all by clearing site data in your browser.</li>
          <li>
            Questions or requests about your data? Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          As Drapé moves through beta we may update this policy, for example if we add accounts or live product listings.
          We’ll change the date at the top of this page when we do.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
