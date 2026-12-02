import type { Metadata } from "next"
import Link from "next/link"
import { getSiteUrl } from "@/lib/utils/site-url"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, ListChecks, FileText, LayoutTemplate, Sparkles, Clock } from "lucide-react"
import { TemplateThumbnail } from "@/components/templates/template-thumbnail"

const siteUrl = getSiteUrl()
const pageUrl = `${siteUrl}/invoice-templates`

export const metadata: Metadata = {
  title: { absolute: "Free Invoice Templates: Fill In Online & Download | MakeInvo" },
  description:
    "Free invoice templates for freelancers, contractors, consultants and small businesses. Fill one in online in your browser and download it as a PDF.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Free Invoice Templates: Fill In Online & Download | MakeInvo",
    description:
      "Free invoice templates for freelancers, contractors, consultants and small businesses. Fill one in online in your browser and download it as a PDF.",
    url: pageUrl,
    type: "website",
    siteName: "MakeInvo",
    locale: "en_GB",
    images: [{ url: "/make-invo-og.png", width: 1200, height: 630, alt: "MakeInvo" }],
  },
  robots: { index: true, follow: true },
}

interface TemplateCard {
  // A stable slug for each template category. Used as a link once a
  // dedicated /invoice-templates/<slug> page exists (see `href` below);
  // reserved on the rest so this grid doesn't need restructuring later.
  slug: string
  name: string
  description: string
  // Only set once a dedicated page for this template exists. Falls back
  // to the invoice generator so there's never a broken/premature link.
  href?: string
}

const templates: TemplateCard[] = [
  {
    slug: "free-invoice-template",
    name: "Free Invoice Template",
    description: "Suggested fields: your business details, client details and the work you are billing for.",
  },
  {
    slug: "simple-invoice-template",
    name: "Simple Invoice Template",
    description: "Explore simple layouts, then add your business details, line items and the amount due.",
    href: "/invoice-templates/simple-invoice-template",
  },
  {
    slug: "blank-invoice-template",
    name: "Blank Invoice Template",
    description: "Suggested fields: the core invoice details, with the line items you need for the job.",
  },
  {
    slug: "professional-invoice-template",
    name: "Professional Invoice Template",
    description: "Suggested fields: business contact details, itemised work, totals and payment instructions.",
  },
  {
    slug: "freelance-invoice-template",
    name: "Freelance Invoice Template",
    description: "Suggested fields: project or milestone lines and payment terms.",
  },
  {
    slug: "self-employed-invoice-template",
    name: "Self-Employed Invoice Template",
    description: "Suggested fields: your own name or trading name, client details and work supplied.",
  },
  {
    slug: "contractor-invoice-template",
    name: "Contractor Invoice Template",
    description: "Suggested fields: labour, materials and job details.",
  },
  {
    slug: "small-business-invoice-template",
    name: "Small Business Invoice Template",
    description: "Suggested fields: business and client details, products or services and payment terms.",
  },
  {
    slug: "service-invoice-template",
    name: "Service Invoice Template",
    description: "Suggested fields: service descriptions, hours and rates.",
  },
  {
    slug: "consulting-invoice-template",
    name: "Consulting Invoice Template",
    description: "Suggested fields: hours, day rate or retainer, itemised by engagement.",
  },
]

const invoiceFields = [
  "Your business name and contact details",
  "Client name and contact details",
  "A unique invoice number",
  "Invoice date and payment due date",
  "The date the work was done or the goods were supplied",
  "A description of products or services",
  "Quantity or hours worked, and the rate",
  "Subtotal",
  "Tax, where applicable",
  "Discounts, where relevant",
  "Total amount due",
  "Payment terms and payment instructions",
]

const workUseCases = [
  {
    title: "Freelancers",
    description: "Billing clients per project, milestone or hour.",
    href: "/invoice-generator-for-freelancers",
  },
  {
    title: "Contractors",
    description: "Invoicing for labour, materials and completed jobs.",
    href: "/invoice-generator-for-contractors",
  },
  {
    title: "Consultants",
    description: "Billing by day rate, retainer or engagement.",
    href: "/invoice-generator-for-consultants",
  },
  {
    title: "Service businesses",
    description: "Invoicing for ongoing or one-off services provided.",
    href: "/invoice-generator-for-agencies",
  },
  {
    title: "Small businesses",
    description: "Consistent, repeatable invoices for regular customers.",
    href: "/invoice-generator-for-small-businesses",
  },
  {
    title: "Self-employed",
    description: "Invoicing under your own name or a trading name.",
    href: "/invoice-generator-for-self-employed",
  },
]

const benefits = [
  {
    icon: LayoutTemplate,
    title: "Easy to customise",
    description: "Add your business details, client information and line items directly into the layout.",
  },
  {
    icon: Sparkles,
    title: "Professional presentation",
    description: "Every template keeps a clear, well-organised structure so your invoices look consistent.",
  },
  {
    icon: ListChecks,
    title: "Clear invoice structure",
    description: "Line items, tax, discounts and totals are laid out so clients can review them at a glance.",
  },
  {
    icon: Clock,
    title: "Saves time",
    description: "Start from a ready layout instead of building an invoice from scratch each time.",
  },
  {
    icon: FileText,
    title: "Connected to MakeInvo's invoice generator",
    description: "Open the generator directly, or explore the Simple template page before filling in your invoice.",
  },
]

const faqs: { question: string; answer: string; answerLinks?: { href: string; label: string }[] }[] = [
  {
    "question": "What is an invoice template?",
    "answer": "An invoice template is a pre-built layout with the standard fields an invoice needs - business and client details, line items, and totals - so you don't have to design one from scratch."
  },
  {
    "question": "Are MakeInvo invoice templates free?",
    "answer": "Yes. You can use MakeInvo's invoice templates to create and download an invoice for free, with no signup required for guest invoices. Guest PDFs have no forced watermark."
  },
  {
    "question": "Can I customise an invoice template?",
    "answer": "Yes. You can add your own business details, client information, line items, tax and payment terms to any template before creating your invoice."
  },
  {
    "question": "What information should an invoice contain?",
    "answer": "Most invoices include your business and client details, a unique invoice number, the invoice date and the date the work was done or goods supplied, a description of the work, quantities and rates, subtotal, tax, and the total due (GOV.UK). Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "GOV.UK"
      }
    ]
  },
  {
    "question": "Which invoice template should I use?",
    "answer": "Choose one that matches how you work - for example a freelance or consulting template for project-based billing, or a contractor or service template if you bill for labour and materials."
  },
  {
    "question": "Can I create and download an invoice online?",
    "answer": "Yes. Once you've filled in a template with your details, you can create the invoice and download it as a PDF directly from MakeInvo."
  },
  {
    "question": "What's the difference between an invoice template and an invoice generator?",
    "answer": "A downloadable template is a Word, Excel or PDF file you fill in and total yourself. MakeInvo's templates open in an online invoice generator instead, so you fill in the fields in your browser, the totals are worked out for you, and you download the finished invoice as a PDF."
  },
  {
    "question": "Do I need Word or Excel to use these templates?",
    "answer": "No. The templates open in your browser in MakeInvo's invoice generator, and you download the finished invoice as a PDF."
  },
  {
    "question": "Do the templates work for VAT invoices?",
    "answer": "You can add tax to any template. If you and your customer are VAT registered, a VAT invoice needs more information than a standard invoice (GOV.UK). Our guide on how to add VAT to an invoice explains the extra fields. Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "GOV.UK"
      },
      {
        "href": "/blog/how-to-add-vat-to-an-invoice",
        "label": "how to add VAT to an invoice"
      }
    ]
  },
  {
    "question": "What's a blank invoice template for?",
    "answer": "It starts with the core fields only, so you can add exactly the lines you need. It suits one-off or unusual jobs where none of the other layouts fit."
  },
  {
    "question": "How should I number my invoices?",
    "answer": "Give every invoice a unique number, usually in sequence, such as INV-001, INV-002 and so on. A unique number is one of the things an invoice must include (GOV.UK), and a clear sequence makes it easier to track what has been paid.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "GOV.UK"
      }
    ]
  },
  {
    "question": "Can I save a template and reuse it?",
    "answer": "Guest invoices aren't saved. Signed-in invoicing can reuse saved business details and branding settings; the guest generator does not save a reusable template."
  },
  {
    "question": "Is a proforma invoice the same as an invoice?",
    "answer": "No. A proforma invoice is a quote-style document sent before the work or sale is confirmed; it isn't a request for payment in the same way. See what is a proforma invoice.",
    "answerLinks": [
      {
        "href": "/blog/what-is-a-proforma-invoice",
        "label": "what is a proforma invoice"
      }
    ]
  }
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: "Free Invoice Templates",
      description: metadata.description,
      inLanguage: "en-GB",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: templates.map((template, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: template.name,
          // Only Simple has a distinct destination. The other cards open
          // the same generator without selecting a category or layout.
          ...(template.href ? { url: `${siteUrl}${template.href}` } : {}),
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Invoice Templates", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
}

function FaqAnswer({ faq }: { faq: (typeof faqs)[number] }) {
  let offset = 0
  const parts = []
  for (const link of faq.answerLinks ?? []) {
    const index = faq.answer.indexOf(link.label, offset)
    if (index < 0) continue
    parts.push(faq.answer.slice(offset, index))
    parts.push(link.href.startsWith("https://") ? (
      <a key={link.href} href={link.href} target="_blank" rel="noopener">{link.label}</a>
    ) : (
      <Link key={link.href} href={link.href}>{link.label}</Link>
    ))
    offset = index + link.label.length
  }
  parts.push(faq.answer.slice(offset))
  return <>{parts}</>
}

export default function InvoiceTemplatesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      {/* Breadcrumbs */}
      <div className="border-b border-border px-4 py-3 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">Invoice Templates</span>
        </nav>
      </div>

      {/* Hero / intro */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Free Invoice Templates for Businesses &amp; Freelancers
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Pick a professional invoice template below, then add your business and client details to create
            your invoice with MakeInvo.
          </p>
          <p className="mt-3 text-pretty text-sm text-muted-foreground">
            Nine cards open the same free invoice generator; Simple opens a page where you can explore simple layouts. The suggested fields below are ideas to add yourself, not pre-filled designs.
          </p>
        </div>
      </section>

      {/* Template grid */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <Card key={template.slug} className="flex flex-col overflow-hidden border-border/50 bg-card/50">
                <div className="p-4 pb-0">
                  <TemplateThumbnail name={template.name} />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <CardDescription className="flex-1 text-sm leading-relaxed">
                    {template.description}
                  </CardDescription>
                  <Link href={template.href || "/#invoice-generator"} className="mt-4">
                    <Button className="w-full gap-2">
                      Use Template
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Choose a template that fits */}
      <section className="border-y border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            Choose an Invoice Template That Fits Your Business
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Different businesses need different invoice layouts. A freelancer billing a single project has
            different needs than a contractor itemising labour and materials, or a consultant billing a
            monthly retainer.
          </p>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            The cards above suggest fields for each of these cases. You can still customise your invoice
            once you're in the invoice generator.
          </p>
        </div>
      </section>

      {/* What should an invoice include */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            What Should a Professional Invoice Include?
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Most professional invoices share the same core fields, regardless of industry:
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {invoiceFields.map((field) => (
              <li key={field} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <ListChecks className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{field}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            GOV.UK lists what an invoice must include, including extra details for sole traders, limited companies and VAT invoices (<a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener">GOV.UK</a>). For the full UK checklist, see our <Link href="/invoice-generator-for-small-businesses">small business invoice guide</Link>.
          </p>
          <p className="mt-6 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
            Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides
            invoice-creation software, not legal, tax or accounting advice.
          </p>
        </div>
      </section>

      {/* How to use */}
      <section className="border-y border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            How to Use a MakeInvo Invoice Template
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              { title: "Choose a template", description: "Pick the layout that matches how you invoice." },
              {
                title: "Add your details",
                description: "Fill in your business, client and billing information.",
              },
              {
                title: "Create your invoice",
                description: "Review the invoice, then create and download it as a PDF.",
              },
            ].map((step, index) => (
              <div key={step.title}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/#invoice-generator">
              <Button size="lg" className="gap-2">
                Create a Free Invoice
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>


      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">Online Template or Downloadable File?</h2>
          <ul className="mt-6 space-y-2">
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Downloadable Word or Excel templates"}</strong>{" need the right software, and you type in and check every total yourself."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"MakeInvo templates open in your browser."}</strong>{" You fill in the fields, the totals are worked out from your line items, and you download the finished invoice as a PDF."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Want to build your own layout from scratch?"}</strong>{" Our guide on "}<Link href="/blog/how-to-create-an-invoice-template">{"how to create an invoice template"}</Link>{" walks through it."}</li>
          </ul>

        </div>
      </section>

      {/* Templates for different types of work */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            Invoice Templates for Different Types of Work
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Some templates are a better fit depending on how you work. Here's where to start:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {workUseCases.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>


      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">VAT and Non-VAT Invoices</h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{"Every template can show tax. If you aren't VAT registered, leave VAT off and don't show a VAT number. If you and your customer are both VAT registered, you must use a VAT invoice, which includes more information than a standard invoice ("}<a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener">{"GOV.UK"}</a>{"). Our guide on "}<Link href="/blog/how-to-add-vat-to-an-invoice">{"how to add VAT to an invoice"}</Link>{" explains the extra fields."}</p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{"Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice."}</p>
        </div>
      </section>

      {/* Why use MakeInvo */}
      <section className="border-y border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            Why Use MakeInvo Invoice Templates?
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="border-border/50 bg-card/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <benefit.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">Common Invoice Mistakes to Avoid</h2>
          <ul className="mt-6 space-y-2">
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Reusing or skipping invoice numbers."}</strong>{" Give every invoice its own number, ideally in sequence."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Leaving out the supply date"}</strong>{" or the due date, so the client can't tell what the invoice covers or when to pay."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Vague descriptions"}</strong>{" like \"work done\". Say what you did or supplied, and for which period."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Missing payment details."}</strong>{" Include how to pay you and your payment terms."}</li>
            <li className="text-sm leading-relaxed text-muted-foreground"><strong>{"Sending to the wrong person."}</strong>{" Check the client's company name and address, or the accounts contact they gave you."}</li>
          </ul>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{"New to invoicing? Read "}<Link href="/blog/how-to-make-an-invoice-online">{"how to make an invoice online"}</Link>{", or for freelancers, "}<Link href="/blog/how-to-invoice-as-a-freelancer-uk">{"how to invoice as a freelancer in the UK"}</Link>{"."}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-card open:border-primary/30 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                  <FaqAnswer faq={faq} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-primary/20 bg-primary/5 px-8 py-14 text-center">
            <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to create your invoice?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              Pick a template above, add your details and download your invoice as a PDF.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/#invoice-generator" className="w-full sm:w-auto">
                <Button size="lg" className="w-full gap-2 shadow-md shadow-primary/20 sm:w-auto">
                  Create a Free Invoice
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full bg-transparent sm:w-auto">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
