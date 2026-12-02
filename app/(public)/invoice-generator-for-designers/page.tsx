import type { Metadata } from "next"
import { getSiteUrl } from "@/lib/utils/site-url"
import { ProfessionEditorialLanding } from "@/components/profession/profession-editorial-landing"
import Link from "next/link"
import type { ProfessionPageData } from "@/components/profession/types"
import { Palette, Repeat, Image as ImageIcon, Users, FileText, Download } from "lucide-react"

const siteUrl = getSiteUrl()
const slug = "invoice-generator-for-designers"

export const metadata: Metadata = {
  title: { absolute: "Free Invoice Generator for Designers | MakeInvo" },
  description:
    "Create design invoices with project stages, revision rounds, licence fees and deposits, then download a PDF. Plus copyright, kill fee and VAT tips.",
  alternates: { canonical: `${siteUrl}/${slug}` },
  openGraph: {
    title: "Free Invoice Generator for Designers | MakeInvo",
    description:
      "Create design invoices with project stages, revision rounds, licence fees and deposits, then download a PDF. Plus copyright, kill fee and VAT tips.",
    url: `${siteUrl}/${slug}`,
    type: "website",
    locale: "en_GB",
    siteName: "MakeInvo",
  },
}

const data: ProfessionPageData = {
  slug,
  audienceLabel: "Designer",
  seoTitle: "Free Invoice Generator for Designers | MakeInvo",
  metaDescription: metadata.description as string,
  h1: "Invoice Generator for Designers",
  heroParagraph:
    "Present your creative fees as professionally as you present your work. Create clear invoices for design projects, revisions, licensing, retainers and production expenses.",
  heroSupportingLine:
    "Useful for graphic designers, web designers, brand designers, illustrators and independent creative professionals.",
  invoicePreview: {
    fromName: "Willow & Co Studio",
    fromLine: "Brand Design",
    clientName: "Ember Coffee Roasters",
    clientLine: "Project: Rebrand",
    invoiceNumber: "INV-0524",
    dueLabel: "50% on delivery",
    items: [
      { description: "Brand discovery", amount: "£450.00" },
      { description: "Logo design", meta: "3 concepts", amount: "£900.00" },
      { description: "Brand guidelines document", amount: "£380.00" },
      { description: "Additional revision round", amount: "£150.00" },
      { description: "Font licensing", amount: "£90.00" },
    ],
    subtotal: "£1,970.00",
    discount: "-£200.00",
    total: "£1,770.00",
  },
  invoicePreviewAlt:
    "Example brand design studio invoice showing brand discovery, logo design, brand guidelines, an additional revision and font licensing",

  problemsHeading: "Creative projects include more than one final design",
  problems: [
    "Discovery and research stages that happen before any visuals",
    "Multiple design concepts and revision rounds",
    "Licensing or usage fees separate from the design fee itself",
    "Production expenses like stock imagery or fonts",
    "Deposits taken up front, with a balance due later",
    "Scope changes that add work beyond the original brief",
  ],
  solutionsHeading: "Show every creative service clearly",
  solutions: [
    "List discovery, concepts, revisions and guidelines as separate line items.",
    "Add extra revision rounds as their own charge, once included rounds are used up.",
    "Show licensing or usage fees separately from your design fee.",
    "Add production expenses such as stock imagery or fonts as their own line items.",
    "Apply a discount where a deposit has already been paid.",
    "Set a due date so the final balance has a clear deadline.",
  ],

  infoHeading: "What to include on a design invoice",
  infoItems: [
    "Your name or studio name",
    "The client's details",
    "The project name",
    "The design services provided",
    "Included and additional revisions",
    "Licensing or usage fees",
    "Any production expenses",
    "A deposit or discount, if one applies",
    "Tax, where applicable",
    "The final total",
    "The payment due date and details",
  ],

  workflowHeading: "Turn approved design work into a finished invoice",
  workflowSteps: [
    { title: "Add the project", description: "Add your studio details, the client, and the project name." },
    { title: "List the work", description: "Add each design stage, revision or licence fee as its own line." },
    { title: "Apply deposits", description: "Apply any deposit already paid as a discount on the total." },
    { title: "Download the PDF", description: "Generate and download the finished invoice as a PDF." },
  ],

  featuresHeading: "Built for creative billing",
  features: [
    { icon: Palette, title: "Project-based billing", description: "Break a design project into discovery, concepts and delivery stages on one invoice." },
    { icon: Repeat, title: "Revision charges", description: "Add extra revision rounds as their own line item once included rounds are used." },
    { icon: ImageIcon, title: "Licensing line items", description: "Show licensing or usage fees separately from your core design fee." },
    { icon: FileText, title: "Brand logo on invoices", description: "Add your studio logo to your invoice template so it matches your own branding." },
    { icon: Users, title: "Saved clients", description: "Registered users can save repeat clients instead of re-entering their details." },
    { icon: Download, title: "PDF downloads", description: "Every invoice can be downloaded as a clean, print-ready PDF." },
  ],

  bestPracticesHeading: "Invoicing tips for designers",
  bestPractices: [
    "Define revision limits in the contract before work begins.",
    "Keep licence fees separate from your core design fee, and say what the licence covers.",
    "Reference the project name on every invoice.",
    "Show deposits clearly so the remaining balance is obvious.",
    "Avoid unclear line items such as \"design work\" - name the actual deliverable.",
    "State when final files or licences will be delivered once paid.",
    "Keep the invoice itself clean and easy to read, just like your design work.",
  ],

  faqs: [
  {
    "question": "How should I invoice a design project?",
    "answer": "Break it into stages - discovery, concepts, revisions and delivery - and add each as its own line item so the client can see exactly what they're paying for."
  },
  {
    "question": "Can I charge for additional revisions?",
    "answer": "Yes. Add a separate line item for extra revision rounds once the revisions included in your original quote have been used."
  },
  {
    "question": "Can I add licensing fees?",
    "answer": "Yes. Add licensing or usage fees as their own line item, separate from your design fee."
  },
  {
    "question": "Can I show a deposit on the invoice?",
    "answer": "Yes. You can apply a discount to reflect a deposit already paid, so the invoice shows the remaining balance."
  },
  {
    "question": "Can I upload my design studio logo?",
    "answer": "Yes. You can upload your studio logo when building an invoice, including a guest invoice, and include it in the downloaded PDF."
  },
  {
    "question": "Can I invoice ongoing creative retainers?",
    "answer": "Yes. Add the retainer as a line item and note the period it covers, the same way you would a one-off project."
  },
  {
    "question": "Does the client own the copyright once they've paid?",
    "answer": "Not automatically. In the UK, the person who creates a commissioned work is usually the first owner of the copyright, unless it is agreed otherwise in writing (GOV.UK). If you are transferring the rights or granting a licence, say so in your contract and name it on the invoice line, for example \"Logo licence: print and web, UK, 3 years\" or \"Copyright assignment on full payment\".",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/guidance/ownership-of-copyright-works",
        "label": "GOV.UK"
      }
    ]
  },
  {
    "question": "What is a kill fee and how do I invoice it?",
    "answer": "A kill fee is a payment agreed at the start of a job in case the client cancels part-way through. If it happens, raise an invoice with a line such as \"Cancellation fee as agreed in our terms\", name the project and list the work completed up to that point."
  },
  {
    "question": "How do I invoice a deposit and then the final balance?",
    "answer": "Send a deposit invoice first, naming the project and the stage it covers. On the final invoice, show the full project fee, apply the deposit already paid as a discount, and put the deposit invoice number in the notes so the client can match the two."
  },
  {
    "question": "Can I recharge fonts, stock images or printing?",
    "answer": "Yes. Put each cost on its own line, such as \"Font licence\" or \"Stock image\", separate from your design fee, and keep the receipt. Say whose name any licence is bought in, because that affects who can use the asset later."
  },
  {
    "question": "Do I need to charge VAT as a designer?",
    "answer": "Only if you're VAT registered. If you are, show your VAT number and the VAT on the invoice. Our small business invoice generator explains what a UK invoice must include, and GOV.UK has the full list.",
    "answerLinks": [
      {
        "href": "/invoice-generator-for-small-businesses",
        "label": "small business invoice generator"
      },
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "GOV.UK"
      }
    ]
  },
  {
    "question": "Can I invoice a client outside the UK?",
    "answer": "Yes. You can choose the currency for the invoice. VAT on services for overseas clients depends on where the client belongs and whether it is a business, so check GOV.UK's place of supply guidance or ask your accountant before you add or leave out VAT.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/guidance/vat-place-of-supply-of-services-notice-741a",
        "label": "GOV.UK's place of supply guidance"
      }
    ]
  },
  {
    "question": "Does MakeInvo give legal, tax or accounting advice?",
    "answer": "Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice. For advice on your own contracts, copyright or tax, speak to a qualified adviser."
  }
],

  finalCtaHeading: "Create an invoice that matches your professional work",
  finalCtaText: "Add your design stages, revisions and licensing fees, then download a polished PDF invoice.",

  relatedLinks: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#invoice-examples", label: "Invoice Examples" },
  ],
  crossLinks: [
    { href: "/invoice-generator-for-freelancers", label: "Invoice generator for freelancers" },
    { href: "/invoice-generator-for-photographers", label: "Invoice generator for photographers" },
    { href: "/invoice-generator-for-agencies", label: "Invoice generator for agencies" },
  ],
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: data.h1, item: `${siteUrl}/${slug}` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/${slug}#faq`,
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
  "@type": "WebApplication",
  "@id": "https://makeinvo.com/invoice-generator-for-designers#app",
  "name": "MakeInvo Invoice Generator for Designers",
  "url": "https://makeinvo.com/invoice-generator-for-designers",
  "description": "Create design invoices online with separate lines for project stages, revision rounds, licence or usage fees and production expenses, apply a deposit as a discount, set a due date and download a PDF.",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript. Works in modern browsers.",
  "featureList": [
    "Separate line items for design stages, revisions, licence fees and expenses",
    "Deposit shown as a discount on the total",
    "Due date and payment details",
    "Choice of invoice currency",
    "PDF download",
    "Logo upload and inclusion in downloaded invoices"
  ],
  "provider": {
    "@type": "Organization",
    "name": "MakeInvo",
    "url": "https://makeinvo.com"
  }
}
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <ProfessionEditorialLanding
        data={data}
        afterInvoiceDetails={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">Licences, Copyright and Usage Rights on a Design Invoice</h2><ul className="mt-4 space-y-3"><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Who owns the work:"}</strong>{" in the UK, the person who creates a commissioned work is usually the first owner of the copyright, unless it is agreed otherwise in writing ("}<a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noopener">{"GOV.UK"}</a>{"). Paying the invoice doesn't transfer copyright on its own."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Name what the client is buying:"}</strong>{" put the licence on its own line and say what it covers, such as where the work can be used, in which countries and for how long. For example: \"Logo licence: print and web, UK, 3 years\"."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Transferring the rights:"}</strong>{" if you agree to assign copyright, say so in your contract and reference it on the invoice, for example \"Copyright assignment on full payment\"."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Final files:"}</strong>{" state when final files or source files will be delivered, such as \"on receipt of payment\"."}</li></ul><p className="mt-4 leading-relaxed text-muted-foreground">{"Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice."}</p></div></section>}
        afterFeatures={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">Deposits, Stage Payments and Kill Fees</h2><ul className="mt-4 space-y-3"><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Deposit first:"}</strong>{" send a deposit invoice that names the project and the stage it covers."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Stage invoices:"}</strong>{" on longer projects, invoice at agreed milestones such as concepts approved or guidelines delivered, and name the milestone on each invoice."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Final balance:"}</strong>{" show the full fee, apply the deposit already paid as a discount and quote the deposit invoice number in the notes."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Kill fee:"}</strong>{" if your terms include a cancellation fee and the client stops the project, invoice it as its own line (\"Cancellation fee as agreed in our terms\") with the work completed so far."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Retainers:"}</strong>{" one line per period, with the dates covered and what was included."}</li></ul></div></section>}
        afterBestPractices={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">Recharging Fonts, Stock Images and Print</h2><ul className="mt-4 space-y-3"><li className="leading-relaxed text-muted-foreground">{""}<strong>{"One line per cost:"}</strong>{" \"Font licence\", \"Stock image\", \"Print run\", each separate from your design fee."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Keep the receipt"}</strong>{" with your records."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"Say whose name the licence is in:"}</strong>{" a font or stock licence bought in your name may not cover the client's own future use."}</li><li className="leading-relaxed text-muted-foreground">{""}<strong>{"VAT:"}</strong>{" if you're VAT registered, ask your accountant how to treat recharged costs; our "}<Link href="/invoice-generator-for-small-businesses">{"small business invoice generator"}</Link>{" covers what a UK invoice must show."}</li></ul><p className="mt-4 leading-relaxed text-muted-foreground">{"Billing photo shoots as well? See the "}<Link href="/invoice-generator-for-photographers">{"invoice generator for photographers"}</Link>{"."}</p></div></section>}
        relatedCopy={<p className="mt-4 leading-relaxed text-muted-foreground">Running a studio with staff or several clients a month? See the <Link href="/invoice-generator-for-small-businesses">small business invoice generator</Link>, or browse <Link href="/invoice-templates">invoice templates</Link>.</p>}
        faqNote={<p className="mt-4 text-muted-foreground">Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.</p>}
        heroImage={{
          src: "/invoice-generator-for-designers-webp.webp",
          alt: "Designer creating a professional invoice with MakeInvo invoice generator",
          title: "Invoice Generator for Designers",
          objectPosition: "65% 20%",
        }}
      />
    </>
  )
}
