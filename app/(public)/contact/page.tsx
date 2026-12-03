import type { Metadata } from "next"
import Link from "next/link"
import { ProfessionFaqAccordion } from "@/components/profession/profession-faq-accordion"
import { LegalPageLayout } from "@/components/legal/legal-page-layout"
import { ContactForm } from "@/components/legal/contact-form"
import { SITE_INFO, LEGAL_ROUTES } from "@/lib/site-info"

const title = "Contact MakeInvo | Account, Billing & Invoice Support"
const description = "Contact MakeInvo about your account, invoices, billing, refunds, privacy or security. Use the form or email support@makeinvo.com — pick a category."
const faqs = [
  {
    "question": "How do I contact MakeInvo?",
    "answer": "Use the contact form on this page, or email support@makeinvo.com. Choose the category that fits best so your message reaches the right place.",
    "answerLinks": [
      {
        "label": "support@makeinvo.com",
        "href": "mailto:support@makeinvo.com"
      }
    ]
  },
  {
    "question": "What should I include in my message?",
    "answer": "Your name, the email you use for MakeInvo, the category, and a short description of what happened. For an invoice or payment question, add the invoice number or transaction reference. Never send your password, full card details, secret keys or confidential client information."
  },
  {
    "question": "When will I get a reply?",
    "answer": "We reply by email to the address you give. We haven't published support hours or a typical reply time yet, so we don't promise one."
  },
  {
    "question": "I can't sign in to my account. What should I do?",
    "answer": "Use the password reset link on the sign-in page (/login) first. If that doesn't help, send us a message with the category \"Account help\" and the email address on your account.",
    "answerLinks": [
      {
        "label": "sign-in page",
        "href": "/login"
      }
    ]
  },
  {
    "question": "How do I ask about a refund or a payment dispute?",
    "answer": "Choose \"Refund request\" or \"Payment dispute\" in the form and include the transaction reference. Our Terms and Conditions explain how billing works.",
    "answerLinks": [
      {
        "label": "Terms and Conditions",
        "href": "/terms"
      }
    ]
  },
  {
    "question": "How do I access or delete my personal data?",
    "answer": "Choose \"Privacy or data request\" in the form, or email support@makeinvo.com. Our Data and Account Deletion page explains the steps, and the Privacy Policy explains how we use your data.",
    "answerLinks": [
      {
        "label": "Data and Account Deletion page",
        "href": "/data-deletion"
      },
      {
        "label": "Privacy Policy",
        "href": "/privacy"
      }
    ]
  },
  {
    "question": "How do I report a security issue?",
    "answer": "Choose \"Security issue\" in the form or email support@makeinvo.com directly. Please read our Security page for responsible-disclosure guidelines first.",
    "answerLinks": [
      {
        "label": "Security page",
        "href": "/security"
      }
    ]
  },
  {
    "question": "Can I ask about the affiliate programme or a partnership?",
    "answer": "Yes. Choose \"Affiliate programme\" in the form, or read about the MakeInvo affiliate programme first.",
    "answerLinks": [
      {
        "label": "MakeInvo affiliate programme",
        "href": "/affiliate-program"
      }
    ]
  },
  {
    "question": "Can MakeInvo give me tax or invoicing advice?",
    "answer": "Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice. For what an invoice must include in the UK, see GOV.UK: invoices – what they must include or ask an accountant.",
    "answerLinks": [
      {
        "label": "GOV.UK: invoices – what they must include",
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include"
      }
    ]
  },
  {
    "question": "Where can I find answers before I get in touch?",
    "answer": "See Features for what MakeInvo does, Pricing for plans, invoice templates to get started, and the MakeInvo blog for plain-English UK invoicing guides.",
    "answerLinks": [
      {
        "label": "Features",
        "href": "/features"
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      },
      {
        "label": "invoice templates",
        "href": "/invoice-templates"
      },
      {
        "label": "MakeInvo blog",
        "href": "/blog"
      }
    ]
  }
]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: LEGAL_ROUTES.contact },
  openGraph: { title, description, url: "https://makeinvo.com/contact", type: "website", images: ["/make-invo-og.png"] },
}

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://makeinvo.com/contact#page",
  url: "https://makeinvo.com/contact",
  name: "Contact MakeInvo",
  description,
  inLanguage: "en-GB",
  isPartOf: { "@type": "WebSite", name: "MakeInvo", url: "https://makeinvo.com" },
  mainEntity: { "@id": "https://makeinvo.com/#organization" },
}
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://makeinvo.com/contact#faq",
  mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
}

export default function ContactPage() {
  return (
    <LegalPageLayout
      title="Contact MakeInvo"
      lastUpdated="3 December 2026"
      path={LEGAL_ROUTES.contact}
      intro="Have a question about your account, an invoice, billing, privacy, or security? Use the form below or email us directly."
      related={[
        { href: LEGAL_ROUTES.privacy, label: "Privacy Policy" },
        { href: LEGAL_ROUTES.security, label: "Security" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([contactSchema, faqSchema]).replace(/</g, "\\u003c") }} />
      <h2>Find an Answer First</h2>
      <ul>
        <li><strong>What MakeInvo does:</strong> <Link href="/features">Features</Link></li>
        <li><strong>Plans and billing:</strong> <Link href="/pricing">Pricing</Link></li>
        <li><strong>Getting started:</strong> <Link href="/invoice-templates">invoice templates</Link> and the <Link href="/">free invoice generator</Link></li>
        <li><strong>Invoicing questions:</strong> the <Link href="/blog">MakeInvo blog</Link> — e.g. <Link href="/blog/what-to-include-on-a-uk-invoice">what to include on a UK invoice</Link></li>
        <li><strong>Your data:</strong> <Link href="/data-deletion">Data and Account Deletion</Link> · <Link href="/privacy">Privacy Policy</Link> · <Link href="/security">Security</Link></li>
      </ul>

      <h2>General support</h2>
      <p>
        For any general question, email <a href={`mailto:${SITE_INFO.supportEmail}`}>{SITE_INFO.supportEmail}</a> or
        use the form below.
      </p>

      <h2>Account support</h2>
      <p>Sign-in, registration, or account-settings issues - select "Account help" in the form below.</p>

      <h2>Billing and subscription support</h2>
      <p>
        For plan, billing, or subscription questions, select "Billing or subscription" below.
      </p>

      <h2>Refunds and payment disputes</h2>
      <p>For a refund or a disputed payment, select "Refund request" or "Payment dispute" below and include the transaction reference. Our <Link href="/terms">Terms and Conditions</Link> explain how billing works.</p>

      <h2>Privacy requests</h2>
      <p>
        To ask about, access, or delete your personal information, select "Privacy or data request" below, or email{" "}
        <a href={`mailto:${SITE_INFO.privacyEmail}`}>{SITE_INFO.privacyEmail}</a>. See also the{" "}
        <Link href={LEGAL_ROUTES.dataDeletion}>Data and Account Deletion page</Link>.
      </p>

      <h2>Security reports</h2>
      <p>
        To report a security issue, select "Security issue" below or email{" "}
        <a href={`mailto:${SITE_INFO.securityEmail}`}>{SITE_INFO.securityEmail}</a> directly - see our{" "}
        <Link href={LEGAL_ROUTES.security}>Security page</Link> for responsible-disclosure guidelines.
      </p>

      <h2>Business or partnership enquiries</h2>
      <p>For the affiliate programme, see the <Link href="/affiliate-program">affiliate programme page</Link>, then select "Affiliate programme" below. For other business enquiries, select "General question".</p>

      <h2>Support availability</h2>
      <p>We reply by email to the address you give. We haven't published support hours or a typical reply time yet, so we don't promise one.</p>

      <h2>Safety notice</h2>
      <p>
        Never send your password, full payment card details, secret keys, or confidential client information
        through this form or by email.
      </p>

      <h2>What to Include So We Can Help</h2>
      <ul>
        <li>The email address on your MakeInvo account (the "Account email" field).</li>
        <li>The invoice number or transaction reference, if your question is about an invoice or a payment.</li>
        <li>What you expected to happen, what happened instead, and the device and browser you used.</li>
        <li><strong>Never</strong> your password, full card details, secret keys or confidential client information.</li>
      </ul>

      <div className="not-prose mt-10 rounded-xl border border-border bg-card p-6 sm:p-8">
        <ContactForm />
      </div>
      <h2>Common Questions</h2>
      <ProfessionFaqAccordion faqs={faqs} keepAnswersMounted />
    </LegalPageLayout>
  )
}
