import { ChevronRight, HeartHandshake, MapPin, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import drNemjiGangarImage from '@/assets/dr-nemji-k-gangar.jpg'
import trusteesHeaderBg from '@/assets/trustees-header-bg.jpg'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

interface TrusteeMember {
  name: string
  role: string
  village: string
  image?: string
  featured?: boolean
}

interface TrusteeSection {
  title: string
  members: TrusteeMember[]
}

const TRUSTEE_SECTIONS: TrusteeSection[] = [
  {
    title: 'Trustees',
    members: [
      {
        name: 'Dr. Nemji K. Gangar',
        role: 'Founder & Managing Trustee',
        village: 'Kandagara',
        image: drNemjiGangarImage,
        featured: true,
      },
      {
        name: 'Shri. Chandrakant V. Gogri',
        role: 'Trustee',
        village: 'Nana Bhadiya',
      },
      { name: 'Shri. Bipin A. Gala', role: 'Trustee', village: 'Rayan' },
      { name: 'Smt. Priti G. Gala', role: 'Trustee', village: 'Rayan' },
      { name: 'Shri Bharat M. Gala', role: 'Trustee', village: 'Gundala' },
      { name: 'Adv. Anil L. Gala', role: 'Trustee', village: 'Beraja' },
      { name: 'C.A. Navin C. Shah', role: 'Trustee', village: 'Naredi' },
      { name: 'Shri. Deepak D. Bheda', role: 'Trustee', village: 'Mokha' },
      { name: 'Shri. Dhiraj R. Sangoi', role: 'Trustee', village: 'Toda' },
      { name: 'Dr. Nitin V. Kakka', role: 'Trustee', village: 'Patri' },
    ],
  },
  {
    title: 'Donor Trustees',
    members: [
      { name: 'Shri Amarchand R. Gala', role: 'Donor Trustee', village: 'Rayan' },
      { name: 'Shri. Dungarshi R. Gala', role: 'Donor Trustee', village: 'Rayan' },
      { name: 'Shri. Ullas V. Gala', role: 'Donor Trustee', village: 'Nana Asambiya' },
      { name: 'Shri. Kishor S. Chheda', role: 'Donor Trustee', village: 'Don' },
      { name: 'Shri Shantilal L. Chheda', role: 'Donor Trustee', village: 'Kandagara' },
      { name: 'Shri. Ratilal K. Gangar', role: 'Donor Trustee', village: 'Kandagara' },
      { name: 'Shri. Harakhchand L. Savla', role: 'Donor Trustee', village: 'Pragpur' },
      { name: 'Shri. Pankaj V. Dharod', role: 'Donor Trustee', village: 'Patri' },
      { name: 'Shri. Harish L. Dedhia', role: 'Donor Trustee', village: 'Pragpur' },
    ],
  },
  {
    title: 'Medical Advisory Committee',
    members: [
      { name: 'Dr. Ramesh Dedhia', role: 'Medical Advisory Committee', village: 'Bhujpur' },
      { name: 'Dr. Dwarika N. Kakka', role: 'Medical Advisory Committee', village: 'Patri' },
      { name: 'Dr. Jugal A. Vora', role: 'Medical Advisory Committee', village: 'Moti Khakhar' },
      { name: 'Dr. Jugal P. Shah', role: 'Medical Advisory Committee', village: 'Atarsumba' },
      { name: 'Shri. Rashmikant Gangar', role: 'Medical Advisory Committee', village: 'Bidada' },
      { name: 'Shri. Kantibhai Gada', role: 'Medical Advisory Committee', village: 'Mota Asambiya' },
      { name: 'Shri. Laxmichandbhai Gala', role: 'Medical Advisory Committee', village: 'Bhojay' },
    ],
  },
]

function TrusteeProfileCard({
  member,
  animationIndex = 0,
}: {
  member: TrusteeMember
  animationIndex?: number
}) {
  const isFeatured = Boolean(member.featured)
  const delayMs = isFeatured ? 0 : Math.min(animationIndex, 8) * 55

  return (
    <Card
      style={{ animationDelay: `${delayMs}ms` }}
      className={
        isFeatured
          ? 'group animate-doctor-fade-up relative flex min-h-[340px] sm:min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-medical-300 hover:shadow-xl'
          : 'group animate-doctor-fade-up relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-medical-300 hover:shadow-xl'
      }
    >
      <div
        aria-hidden="true"
        className={`w-full bg-gradient-to-r from-medical-600 via-teal-500 to-medical-600 transition-opacity duration-300 group-hover:opacity-100 ${
          isFeatured ? 'h-1.5 opacity-90' : 'h-1 opacity-80'
        }`}
      />

      <CardHeader className={isFeatured ? 'px-8 pb-6 pt-9' : 'pb-3 pt-5'}>
        <div
          className={
            isFeatured
              ? 'flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7'
              : 'flex items-start gap-4'
          }
        >
          <div
            aria-label={`${member.name} image`}
            className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-medical-100 bg-gradient-to-br from-medical-50 to-teal-50 text-medical-600 transition-transform duration-300 group-hover:scale-105 ${
              isFeatured ? 'h-48 w-40 sm:h-56 sm:w-44 shadow-xs' : 'h-18 w-18 shadow-2xs'
            }`}
          >
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <UserRound
                className={
                  isFeatured
                    ? 'h-14 w-14'
                    : 'h-8 w-8 transition-transform duration-300 group-hover:rotate-3'
                }
              />
            )}
          </div>
          <div className={isFeatured ? 'min-w-0 flex-1 space-y-2' : 'min-w-0 flex-1 space-y-1'}>
            <CardTitle
              className={`font-bold leading-snug text-medical-700 ${
                isFeatured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
              }`}
            >
              {member.name}
            </CardTitle>
            <p
              className={`font-semibold leading-snug text-[#183247] ${
                isFeatured ? 'text-base sm:text-lg' : 'text-sm'
              }`}
            >
              {member.role}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent
        className={
          isFeatured
            ? 'px-8 pb-8 pt-2 text-sm sm:text-base text-[#64748B]'
            : 'pt-0 text-xs sm:text-sm text-[#64748B]'
        }
      >
        <div
          className={`flex items-center rounded-xl border border-slate-100 bg-[#F4F8FB] transition-colors duration-300 group-hover:bg-medical-50/60 ${
            isFeatured ? 'gap-3 p-5' : 'gap-2 p-3.5'
          }`}
        >
          <MapPin className={isFeatured ? 'h-5 w-5 shrink-0 text-teal-600' : 'h-4 w-4 shrink-0 text-teal-600'} />
          <span>
            <span className="font-semibold text-[#183247]">Village:</span> {member.village}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function TrusteesPage() {
  usePageMeta({
    title: 'Our Trustees',
    description:
      'Trustees, Donor Trustees, and Medical Advisory Committee guiding Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar.',
  })

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 py-14 sm:py-20">
        <img
          src={trusteesHeaderBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_55%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F8FB]/92 via-[#F4F8FB]/65 to-white/15"
        />

        <div className="container-page relative animate-doctor-fade-up">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500"
          >
            <Link to="/" className="transition-colors hover:text-medical-700">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="text-slate-800">Our Trustees</span>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <Badge
                variant="teal"
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider"
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                Trustee &amp; Social Worker
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#183247] sm:text-5xl">
                Our Trustees
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-page space-y-14">
          {TRUSTEE_SECTIONS.map((section) => {
            const featuredMembers = section.members.filter((m) => m.featured)
            const regularMembers = section.members.filter((m) => !m.featured)

            return (
              <div key={section.title} className="space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="text-2xl font-bold text-[#183247]">{section.title}</h2>
                </div>

                {featuredMembers.map((member) => (
                  <div
                    key={`${section.title}-${member.name}-${member.village}`}
                    className="max-w-2xl"
                  >
                    <TrusteeProfileCard member={member} />
                  </div>
                ))}

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {regularMembers.map((member, index) => (
                    <TrusteeProfileCard
                      key={`${section.title}-${member.name}-${member.village}`}
                      member={member}
                      animationIndex={index}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
