import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { getSiteUrl } from "@/lib/utils/site-url"
import { BLOG_POSTS } from "@/lib/data/blog-posts"
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card"
import { ProfessionFaqAccordion } from "@/components/profession/profession-faq-accordion"
import { ArrowRight } from "lucide-react"

const siteUrl = getSiteUrl()
const pageUrl = `${siteUrl}/blog`

export const metadata: Metadata = {
  title: { absolute: "Invoicing Guides for UK Freelancers & Small Firms | MakeInvo" },
  description:
    "Plain-English UK invoicing guides: what an invoice must include, adding VAT, payment terms, chasing late invoices, proformas, receipts and templates.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Invoicing Guides for UK Freelancers & Small Firms | MakeInvo",
    description:
      "Plain-English UK invoicing guides: what an invoice must include, adding VAT, payment terms, chasing late invoices, proformas, receipts and templates.",
    url: pageUrl,
    type: "website",
    images: [{ url: "/make-invo-og.png", width: 1200, height: 630, alt: "MakeInvo" }],
  },
  robots: { index: true, follow: true },
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Blog", item: pageUrl },
  ],
}

const faqs = [
  {
    "question": "What must a UK invoice include?",
    "answer": "GOV.UK lists a unique invoice number, your business name, address and contact details, the customer's name and address, a clear description of what you're charging for, the supply date, the invoice date, the amounts, any VAT and the total owed (GOV.UK: invoices – what they must include). Our UK invoice checklist goes through each one.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "GOV.UK: invoices – what they must include"
      },
      {
        "href": "/blog/what-to-include-on-a-uk-invoice",
        "label": "UK invoice checklist"
      }
    ]
  },
  {
    "question": "Do I have to add VAT to my invoices?",
    "answer": "Only if you are VAT-registered. If you are, show your VAT number and the VAT separately (GOV.UK: register for VAT). Our guide on how to add VAT to an invoice explains the steps.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/register-for-vat",
        "label": "GOV.UK: register for VAT"
      },
      {
        "href": "/blog/how-to-add-vat-to-an-invoice",
        "label": "how to add VAT to an invoice"
      }
    ]
  },
  {
    "question": "When is an invoice due if we didn't agree payment terms?",
    "answer": "For business-to-business sales, GOV.UK says that if you don't agree a payment date, payment is late 30 days after the customer gets the invoice, or after you deliver the goods or service if that is later (GOV.UK: late commercial payments). See invoice payment terms explained.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/late-commercial-payments-interest-debt-recovery",
        "label": "GOV.UK: late commercial payments"
      },
      {
        "href": "/blog/invoice-payment-terms-uk",
        "label": "invoice payment terms explained"
      }
    ]
  },
  {
    "question": "What is the difference between an invoice, a receipt and a proforma invoice?",
    "answer": "An invoice asks for payment, a receipt confirms it has been paid, and a proforma invoice sets out a sale before it happens. Read invoice vs receipt and what is a proforma invoice? for when to use each.",
    "answerLinks": [
      {
        "href": "/blog/invoice-vs-receipt",
        "label": "invoice vs receipt"
      },
      {
        "href": "/blog/what-is-a-proforma-invoice",
        "label": "what is a proforma invoice?"
      }
    ]
  },
  {
    "question": "Can I make an invoice with MakeInvo?",
    "answer": "Yes. MakeInvo's online invoice generator lets you add your details, line items and tax, then download the invoice as a PDF. Guests can create and download the PDF without an account.",
    "answerLinks": [
      {
        "href": "/",
        "label": "online invoice generator"
      }
    ]
  },
  {
    "question": "Are these guides tax or legal advice?",
    "answer": "Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice. For rules that apply to your business, check the linked GOV.UK guidance or ask an accountant."
  }
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${pageUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}

export default function BlogIndexPage() {
  const posts = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
  )

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#page`,
    url: pageUrl,
    name: "Invoicing Guides for UK Freelancers and Small Businesses",
    description: metadata.description,
    inLanguage: "en-GB",
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      {[collectionSchema, faqSchema].map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Invoicing Guides for UK Freelancers and Small Businesses</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Practical, no-fluff guides on invoicing, getting paid faster and running a freelance or small business.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Start Here: Which Invoicing Guide Do You Need?</h2>
        <ul className="mt-4 space-y-3">
          <li className="leading-relaxed text-muted-foreground"><strong>{"Making an invoice:"}</strong>{" "}<Link href="/blog/how-to-make-an-invoice-online">{"How to make an invoice online"}</Link>{" · "}<Link href="/blog/what-to-include-on-a-uk-invoice">{"What a UK invoice must include"}</Link>{" · "}<Link href="/blog/how-to-create-an-invoice-template">{"How to create an invoice template"}</Link></li>
          <li className="leading-relaxed text-muted-foreground"><strong>{"VAT and invoice types:"}</strong>{" "}<Link href="/blog/how-to-add-vat-to-an-invoice">{"How to add VAT to an invoice"}</Link>{" · "}<Link href="/blog/what-is-a-proforma-invoice">{"What is a proforma invoice?"}</Link>{" · "}<Link href="/blog/invoice-vs-receipt">{"Invoice vs receipt"}</Link></li>
          <li className="leading-relaxed text-muted-foreground"><strong>{"Getting paid:"}</strong>{" "}<Link href="/blog/invoice-payment-terms-uk">{"Invoice payment terms explained"}</Link>{" · "}<Link href="/blog/how-to-chase-a-late-invoice-uk">{"How to chase a late invoice"}</Link></li>
          <li className="leading-relaxed text-muted-foreground"><strong>{"Freelancers:"}</strong>{" "}<Link href="/blog/how-to-invoice-as-a-freelancer-uk">{"How to invoice as a freelancer in the UK"}</Link></li>
        </ul>

      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                  <Image
                    src={post.coverImage}
                    alt={post.coverImageAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {formatDate(post.publishedDate)} &middot; {post.readingTime}
                  </p>
                  <h2 data-slot="card-title" className="font-semibold text-xl leading-snug group-hover:text-primary">{post.title}</h2>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read the guide
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Invoicing for Your Type of Work</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{"The same rules apply to everyone, but what goes on the invoice differs by trade. See the invoice generator pages for "}<Link href="/invoice-generator-for-freelancers">{"freelancers"}</Link>{", "}<Link href="/invoice-generator-for-self-employed">{"self-employed"}</Link>{", "}<Link href="/invoice-generator-for-small-businesses">{"small businesses"}</Link>{", "}<Link href="/invoice-generator-for-contractors">{"contractors"}</Link>{", "}<Link href="/invoice-generator-for-tradespeople">{"tradespeople"}</Link>{", "}<Link href="/invoice-generator-for-consultants">{"consultants"}</Link>{", "}<Link href="/invoice-generator-for-designers">{"designers"}</Link>{", "}<Link href="/invoice-generator-for-photographers">{"photographers"}</Link>{" and "}<Link href="/invoice-generator-for-agencies">{"agencies"}</Link>{", or start from our "}<Link href="/invoice-templates">{"invoice templates"}</Link>{"."}</p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About These Guides</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{"The MakeInvo team writes these guides for freelancers, sole traders and small businesses in the UK. Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice."}</p>
      </section>

      <section id="faq" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">Invoicing Questions</h2>
        <ProfessionFaqAccordion faqs={faqs} keepAnswersMounted />
      </section>
    </>
  )
}
