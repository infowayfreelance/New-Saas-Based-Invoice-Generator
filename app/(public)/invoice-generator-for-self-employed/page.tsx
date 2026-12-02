import type { Metadata } from "next"
import { getSiteUrl } from "@/lib/utils/site-url"
import { ProfessionEditorialLanding } from "@/components/profession/profession-editorial-landing"
import Link from "next/link"
import type { ProfessionPageData } from "@/components/profession/types"
import { UserCheck, Hash, Wallet, Download, Users, FileText } from "lucide-react"

const siteUrl = getSiteUrl()
const slug = "invoice-generator-for-self-employed"

export const metadata: Metadata = {
  title: { absolute: "Self-Employed Invoice Generator for Sole Traders | MakeInvo" },
  description:
    "Free invoice generator for the self-employed: invoice under your own or trading name, add hours, fixed prices and expenses, then download a PDF.",
  alternates: { canonical: `${siteUrl}/${slug}` },
  openGraph: {
    title: "Self-Employed Invoice Generator for Sole Traders | MakeInvo",
    description:
      "Free invoice generator for the self-employed: invoice under your own or trading name, add hours, fixed prices and expenses, then download a PDF.",
    url: `${siteUrl}/${slug}`,
    type: "website",
    siteName: "MakeInvo",
    locale: "en_GB",
  },
}

const data: ProfessionPageData = {
  slug,
  audienceLabel: "Self-employed",
  seoTitle: "Self-Employed Invoice Generator for Sole Traders | MakeInvo",
  metaDescription: metadata.description as string,
  h1: "Invoice Generator for Self-Employed People",
  heroParagraph:
    "Create a professional invoice even if you do not operate through a limited company. Add your name or trading name, services, expenses, payment terms and customer details in one clear document.",
  heroSupportingLine: "Useful for sole traders, independent workers, side businesses and people working for themselves.",
  invoicePreview: {
    fromName: "Marcus Webb",
    fromLine: "Trading as Webb Property Services",
    clientName: "Thornfield Estates",
    clientLine: "Ref: TE-0231",
    invoiceNumber: "INV-0059",
    dueLabel: "14 days",
    items: [
      { description: "Property inspection", meta: "4 hours @ £35/hr", amount: "£140.00" },
      { description: "Travel expense", amount: "£22.00" },
      { description: "Report materials", amount: "£15.00" },
    ],
    subtotal: "£177.00",
    discount: "-£10.00",
    total: "£167.00",
  },
  invoicePreviewAlt:
    "Example sole trader invoice showing hours worked, a travel expense, materials and a small discount",

  problemsHeading: "Working for yourself already involves enough administration",
  problems: [
    "Knowing which business details actually need to go on the invoice",
    "Keeping invoice numbers consistent",
    "Separating personal and business records",
    "Tracking different customers or clients",
    "Adding tax where it applies to your work",
    "Keeping clear records for your tax return",
    "Following up on payments that haven't arrived",
  ],
  solutionsHeading: "Simple invoicing without complicated accounting software",
  solutions: [
    "Use your name or a trading name - whichever applies to how you work.",
    "Check the suggested invoice number and edit it to follow your own sequence.",
    "Keep a dedicated record of every invoice you've sent, separate from personal paperwork.",
    "Save repeat customer details with an eligible account, so you're not retyping them.",
    "Add tax to a line item where your work requires it.",
    "Keep a clear invoice history ready for your tax return.",
    "Set a due date so payment terms are never left vague.",
  ],

  infoHeading: "What should a self-employed invoice include?",
  infoItems: [
    "Your own name, and any trading name you use",
    "Your address and contact details (if you use a trading name, an address where legal documents can reach you)",
    "The customer's details",
    "A unique invoice number",
    "The issue date",
    "The date the work was done or the goods supplied",
    "The payment due date",
    "A description of the work",
    "Quantity, hours or a fixed price",
    "Any expenses",
    "Tax, where required",
    "The total amount",
    "Your payment details",
  ],
  infoNote:
    "The information required on an invoice can vary by country and business type. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.",

  workflowHeading: "Create a self-employed invoice in four steps",
  workflowSteps: [
    { title: "Add your details", description: "Add your name or trading name and the customer's details." },
    { title: "Describe the work", description: "Add the work, hours or fixed price, and any expenses." },
    { title: "Check tax and terms", description: "Add tax where it applies and set a clear due date." },
    { title: "Download the PDF", description: "Generate and download your invoice as a PDF." },
  ],

  featuresHeading: "Built for working without a limited company",
  features: [
    { icon: UserCheck, title: "No-company invoicing", description: "Invoice under your own name or a trading name - no limited company required." },
    { icon: Wallet, title: "Hourly or fixed-price work", description: "Bill by the hour or a fixed price, whichever suits the job." },
    { icon: FileText, title: "Expense line items", description: "Add expenses as their own line item, separate from your fee." },
    { icon: Hash, title: "Invoice numbering", description: "The generator suggests an invoice number that you can edit to follow your own sequence." },
    { icon: Users, title: "Client records", description: "Saved customer details are available with an eligible account for future invoices." },
    { icon: Download, title: "PDF downloads", description: "Every invoice can be downloaded as a PDF." },
  ],

  bestPracticesHeading: "Keep your self-employed invoice records organised",
  bestPractices: [
    "Use a separate business email for invoicing where possible.",
    "Keep your invoice numbers consistent from one customer to the next.",
    "Keep a copy of every invoice you send.",
    "Record payments separately from your other personal finances.",
    "Review your local tax requirements for the work you do.",
    "Set clear payment terms on every invoice.",
    "Avoid including personal information you don't need to share.",
    "Consider professional accounting advice as your work grows.",
  ],

  faqs: [
  {
    "question": "Can I send an invoice without having a limited company?",
    "answer": "Yes. You can invoice as a sole trader or independent worker using your own name or a trading name - a limited company isn't required."
  },
  {
    "question": "Should I use my personal name or trading name?",
    "answer": "Use the name you work under and your customer will recognise. In the UK, GOV.UK says a sole trader's invoice must show your own name and any business name you use, plus an address where legal documents can reach you if you use a business name (GOV.UK). Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "(GOV.UK)"
      }
    ]
  },
  {
    "question": "Do self-employed invoices need an invoice number?",
    "answer": "Yes. GOV.UK lists a unique identification number as something every invoice must include (GOV.UK). MakeInvo suggests an invoice number that you can edit to follow your own sequence.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "(GOV.UK)"
      }
    ]
  },
  {
    "question": "Can I add expenses?",
    "answer": "Yes. Add expenses as their own line item, separate from your service or hourly fee."
  },
  {
    "question": "Should I charge tax?",
    "answer": "That depends on your local tax rules and your business's tax status - MakeInvo lets you add a tax rate per line item, but you're responsible for checking what applies to you. In the UK, you only add VAT if you are VAT registered; see how to add VAT to an invoice.",
    "answerLinks": [
      {
        "href": "/blog/how-to-add-vat-to-an-invoice",
        "label": "how to add VAT to an invoice"
      }
    ]
  },
  {
    "question": "Can I keep an invoice history in MakeInvo?",
    "answer": "Yes, once you register a free account - your invoices are saved and searchable from your dashboard."
  },
  {
    "question": "What is the difference between self-employed and a sole trader?",
    "answer": "In the UK, a sole trader is a type of business: you work for yourself, make the business decisions and are classed as self-employed (GOV.UK). For invoicing, it means you bill under your own name or a trading name, not a company name.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/set-up-sole-trader",
        "label": "GOV.UK"
      }
    ]
  },
  {
    "question": "Do I need to put a date of supply on my invoice?",
    "answer": "GOV.UK lists the date the goods or service were provided (the supply date) and the date of the invoice as separate items (GOV.UK). If you did the work over several days, describe the period, for example \"work carried out 3–7 November\".",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        "label": "(GOV.UK)"
      }
    ]
  },
  {
    "question": "I'm not VAT registered. What should my invoice show?",
    "answer": "Leave VAT off the invoice and don't show a VAT number. GOV.UK explains when you must register, and that you can choose to register below the threshold (GOV.UK). Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/vat-registration",
        "label": "(GOV.UK)"
      }
    ]
  },
  {
    "question": "How long should I keep my invoices?",
    "answer": "If you are self-employed in the UK, GOV.UK says you must keep your records for at least 5 years after the 31 January submission deadline of the relevant tax year (GOV.UK). Download a PDF of every invoice you send, or keep them in your MakeInvo account.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/self-employed-records/how-long-to-keep-your-records",
        "label": "(GOV.UK)"
      }
    ]
  },
  {
    "question": "Can I bill by the hour and add materials on the same invoice?",
    "answer": "Yes. Add the hours as one line with your rate, and each material or expense as its own line, so your customer can see what they are paying for."
  },
  {
    "question": "Can I use MakeInvo without creating an account?",
    "answer": "Yes. Guests can build and download a PDF without an account or a forced watermark. Invoice history is available when you're signed in; saved customer management needs an eligible account."
  },
  {
    "question": "I also work as an employee. Can I still invoice for my own work?",
    "answer": "Yes. GOV.UK says you can be employed and self-employed at the same time (GOV.UK). Invoice your own customers for your self-employed work and keep those records separate from your employment.",
    "answerLinks": [
      {
        "href": "https://www.gov.uk/set-up-sole-trader",
        "label": "(GOV.UK)"
      }
    ]
  }
],

  finalCtaHeading: "Create a professional invoice for your work",
  finalCtaText: "Add your details, your work and any expenses, then download a clear PDF invoice.",

  relatedLinks: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#invoice-examples", label: "Invoice Examples" },
  ],
  crossLinks: [
    { href: "/invoice-generator-for-freelancers", label: "Invoice generator for freelancers" },
    { href: "/invoice-generator-for-consultants", label: "Invoice generator for consultants" },
    { href: "/invoice-generator-for-tradespeople", label: "Invoice generator for tradespeople" },
    { href: "/invoice-generator-for-contractors", label: "Invoice generator for contractors" },
    { href: "/invoice-generator-for-small-businesses", label: "Small businesses" },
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
    "@id": "https://makeinvo.com/invoice-generator-for-self-employed#app",
    "name": "MakeInvo invoice generator for self-employed people",
    "url": "https://makeinvo.com/invoice-generator-for-self-employed",
    "description": "Online invoice generator for self-employed people and sole traders: your own or trading name, hourly or fixed-price lines, expenses, tax per line where it applies, editable invoice numbers and PDF download.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript.",
    "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "GBP",
        "description": "Try it out without signing up"
    },
    "provider": {
        "@id": "https://makeinvo.com/#organization"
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
        afterInvoiceDetails={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">Sole Trader or Limited Company: What Changes on the Invoice</h2><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground"><th scope="col" className="py-2.5 px-3">Detail</th><th scope="col" className="py-2.5 px-3">Self-employed / sole trader</th><th scope="col" className="py-2.5 px-3">Limited company</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="py-3 px-3">Name on the invoice</td><td className="py-3 px-3">Your own name, plus any trading name you use</td><td className="py-3 px-3">The full company name, as on the certificate of incorporation</td></tr><tr><td className="py-3 px-3">Address</td><td className="py-3 px-3">Your address; if you use a trading name, one where legal documents can reach you</td><td className="py-3 px-3">The company's details</td></tr><tr><td className="py-3 px-3">Company number</td><td className="py-3 px-3">Not needed — you aren't a company</td><td className="py-3 px-3">Shown with the company details</td></tr></tbody></table></div><p className="mt-4 leading-relaxed text-muted-foreground">{"Source: "}<a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener">{"GOV.UK – Invoices: what they must include"}</a>{"."}</p></div></section>}
        afterFeatures={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">If You're Not VAT Registered</h2><p className="mt-4 leading-relaxed text-muted-foreground">{"Most people who start working for themselves aren't VAT registered. If that's you:"}</p><ul className="mt-4 space-y-3"><li className="leading-relaxed text-muted-foreground"><strong>{"don't add VAT"}</strong>{" to your invoices and don't show a VAT number;"}</li><li className="leading-relaxed text-muted-foreground"><strong>{"set Tax % to 0"}</strong>{" on each line in MakeInvo;"}</li><li className="leading-relaxed text-muted-foreground"><strong>{"check GOV.UK"}</strong>{" to see when you must register and when you can choose to ("}<a href="https://www.gov.uk/vat-registration" target="_blank" rel="noopener">{"Register for VAT – GOV.UK"}</a>{")."}</li></ul><p className="mt-4 leading-relaxed text-muted-foreground">{"Already registered? Read "}<Link href="/blog/how-to-add-vat-to-an-invoice">{"how to add VAT to an invoice"}</Link>{"."}</p></div></section>}
        afterBestPractices={<section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="max-w-3xl"><h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">How Long to Keep Your Invoices</h2><p className="mt-4 leading-relaxed text-muted-foreground">{"If you are self-employed in the UK, you must keep your business records for "}<strong>{"at least 5 years after the 31 January submission deadline"}</strong>{" of the tax year they belong to ("}<a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener">{"GOV.UK"}</a>{"). Download a PDF of each invoice you send and keep it with your other records, or keep your history in a free MakeInvo account. Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice."}</p></div></section>}
        checklistFootnote={<p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:col-span-2">Source: <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener">GOV.UK – Invoices: what they must include</a>. Exact invoice requirements can vary by country, business type and tax status. MakeInvo provides invoice-creation software, not legal, tax or accounting advice.</p>}
        heroImage={{
          src: "/invoice-generator-for-self-employed-webp.webp",
          alt: "Self-employed professional creating a professional invoice with MakeInvo invoice generator",
          title: "Invoice Generator for Self-Employed People",
          objectPosition: "65% 20%",
        }}
      />
    </>
  )
}
