import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import { usePageMeta } from '@/hooks/usePageMeta'

export function FaqPage() {
  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Answers about appointment booking, reconsultation policy, diagnostic services, and patient privacy at Manav Kalyan Kendra.',
  })
  const faqs = publicCatalogService.getFaqs()
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(faqs.map((item) => item.category)))],
    [faqs],
  )
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return faqs
    return faqs.filter((item) => item.category === selectedCategory)
  }, [faqs, selectedCategory])

  return (
    <div>
      <PageHeader
        eyebrow="Patient Help"
        title="Frequently Asked Questions"
        description="Answers regarding appointments, consultation validity policy, diagnostic services, and patient data protection."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-4xl space-y-8">
          <VerificationNotice
            title="Reconsultation Policy Note"
            message="Existing published hospital FAQs reference an 8-day consultation validity period. This is treated as provisional until confirmed by Manav Kalyan Kendra management and will remain configurable in the Admin Consultation Policy settings."
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer',
                  selectedCategory === cat
                    ? 'border-medical-600 bg-medical-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-medical-300',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {filteredFaqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="space-y-2">
                  <p>{faq.answer}</p>
                  {faq.verificationNote && (
                    <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 border border-amber-200">
                      Note: {faq.verificationNote}
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="rounded-2xl border border-slate-200 bg-surface-50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Still have a question?
              </h2>
              <p className="text-sm text-slate-600">
                Reach out to our hospital desk for assistance with appointments or departments.
              </p>
            </div>
            <Button asChild>
              <Link to="/contact">Contact Reception</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
