import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { LegalSection } from "../components/LegalSection";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  breadcrumbHome,
  createBreadcrumbStructuredData,
} from "../lib/structured-data";
import { createPageMetadata } from "../lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | TriDream Coaching",
  description: "Privacy policy for TriDream Coaching.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbStructuredData([
          breadcrumbHome,
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 pt-28 pb-20 md:px-12 md:pt-36 md:pb-28">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          This privacy policy explains how personal data is handled when you
          visit the TriDream Coaching website and use its services.
        </p>

        <div className="mt-12 max-w-2xl space-y-10">
          <LegalSection title="Responsible person">
            <p className="text-foreground">Andreas Schoenherr</p>
            <p>TriDream Coaching</p>
            <p>Böndlerstrasse 3A</p>
            <p>8803 Rüschlikon</p>
            <p>Switzerland</p>
            <p>
              <a
                href="mailto:Andreas.Schoenherr@tridot.com"
                className="text-foreground transition-colors hover:text-muted"
              >
                Andreas.Schoenherr@tridot.com
              </a>
            </p>
          </LegalSection>

          <LegalSection title="Personal data collected">
            <p>
              When you use this website, the following categories of personal
              data may be processed:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>Contact details you provide when requesting information</li>
              <li>
                Information submitted through scheduling or contact requests
              </li>
              <li>
                Technical data required to deliver the website, such as IP
                address, browser type and access time
              </li>
              <li>
                Advertising measurement data, if you consent to OpenAI
                advertising measurement
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="Contact requests">
            <p>
              If you contact TriDream Coaching or book a consultation, the
              information you provide will be used solely to respond to your
              enquiry and to provide coaching-related services.
            </p>
          </LegalSection>

          <LegalSection title="Meeting Scheduling">
            <p>
              When you book a coaching or discovery call through this website,
              you are directed to the TriDot meeting scheduling service. The
              information you enter there is processed for the purpose of
              arranging the requested meeting.
            </p>
          </LegalSection>

          <LegalSection title="OpenAI advertising measurement">
            <p>
              If you accept advertising measurement, this website loads the
              OpenAI Ads measurement pixel. It records page visits and
              successfully completed call bookings so that visits and bookings
              can be attributed to ads in ChatGPT. A booking is recorded only
              after the scheduling service confirms that the meeting was booked.
              Opening the booking panel is not treated as a booking.
            </p>
            <p>
              The pixel uses first-party cookies named __oppref and __obref.
              __oppref stores an advertising click reference for up to 30 days.
              __obref stores a browser reference for up to 365 days. Your consent
              choice is stored in this browser&apos;s local storage.
            </p>
            <p>
              Booking contact details, including name and email address, are not
              sent to OpenAI. The measurement events contain the page path, the
              page title, and confirmation that a call was booked.
            </p>
            <p>
              The pixel is not loaded, and no advertising measurement events are
              sent, unless you accept. You can decline, and you can change or
              withdraw your choice later using Advertising settings in the
              footer. Further information is available in the OpenAI Privacy
              Policy:{" "}
              <a
                href="https://openai.com/policies/services-communications-privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-muted"
              >
                https://openai.com/policies/services-communications-privacy-policy/
              </a>
            </p>
          </LegalSection>

          <LegalSection title="Vercel Hosting">
            <p>
              This website is hosted by Vercel Inc. Technical information such
              as IP address, browser type and access logs may be processed to
              ensure the secure and reliable operation of the website. Further
              information is available in the Vercel Privacy Policy:{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-muted"
              >
                https://vercel.com/legal/privacy-policy
              </a>
            </p>
          </LegalSection>

          <LegalSection title="Links to TriDot and RunDot">
            <p>
              This website contains links to TriDot and RunDot. If you follow
              these links, your data will be processed by the respective
              provider under their own terms and privacy policies. TriDream
              Coaching does not control data processing on external platforms.
            </p>
          </LegalSection>

          <LegalSection title="Data Retention">
            <p>
              Personal data is retained only for as long as necessary to
              respond to your enquiry, provide coaching services, fulfil
              contractual obligations or comply with applicable legal
              requirements.
            </p>
          </LegalSection>

          <LegalSection title="Your rights under Swiss data protection law">
            <p>
              Under the Swiss Federal Act on Data Protection, you have the right
              to request information about your personal data, as well as
              correction or deletion where applicable. You may also object to
              certain processing or request restriction of processing.
            </p>
            <p className="mt-2">
              To exercise your rights, please contact the responsible person
              using the contact details above.
            </p>
          </LegalSection>

          <LegalSection title="Contact">
            <p className="text-foreground">Andreas Schoenherr, TriDream Coaching</p>
            <p>Böndlerstrasse 3A</p>
            <p>8803 Rüschlikon</p>
            <p>Switzerland</p>
            <p>
              <a
                href="mailto:Andreas.Schoenherr@tridot.com"
                className="text-foreground transition-colors hover:text-muted"
              >
                Andreas.Schoenherr@tridot.com
              </a>
            </p>
          </LegalSection>

          <LegalSection title="Updates to this policy">
            <p>
              This privacy policy will be updated whenever additional services
              are introduced or the way personal data is handled changes.
            </p>
          </LegalSection>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
