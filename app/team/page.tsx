import Link from 'next/link'
import { ExternalLink, Mail } from 'lucide-react'
import { Header } from '@/components/lab-app'
import { getPublishedFaculty, getPublishedTeamMembers, getInitials, teamCategoryLabels } from '@/lib/team'

export const metadata = {
  title: 'Our Team | AI-DL Virtual Lab',
  description: 'Meet the team behind AI-DL Virtual Lab - faculty, developers, researchers, and content creators.',
}

export const dynamic = 'force-dynamic'

function FacultyCard({ faculty }: { faculty: any }) {
  return (
    <div className="rounded-2xl border border-[#d9c9c1] bg-white p-8 shadow-sm">
      <div className="flex flex-col items-center text-center md:flex-row md:gap-8 md:text-left">
        {/* Profile Image */}
        <div className="mb-6 md:mb-0">
          {faculty.profile_image_url ? (
            <img
              src={faculty.profile_image_url}
              alt={faculty.full_name}
              className="size-32 rounded-full border-4 border-[#f7ebe6] object-cover"
            />
          ) : (
            <div className="flex size-32 items-center justify-center rounded-full border-4 border-[#f7ebe6] bg-[#800000] text-3xl font-bold text-white">
              {getInitials(faculty.full_name)}
            </div>
          )}
        </div>

        {/* Faculty Info */}
        <div className="flex-1">
          <h2 className="font-serif text-3xl font-semibold text-[#1f2937]">{faculty.full_name}</h2>
          <p className="mt-2 text-lg font-medium text-[#800000]">{faculty.designation}</p>

          {faculty.bio && (
            <p className="mt-4 leading-7 text-slate-600">{faculty.bio}</p>
          )}

          {/* Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            {faculty.website_url && (
              <Link
                href={faculty.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#800000] hover:bg-[#fff7f2]"
              >
                <ExternalLink className="size-4" />
                Website
              </Link>
            )}
            {faculty.linkedin_url && (
              <Link
                href={faculty.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#800000] hover:bg-[#fff7f2]"
              >
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                LinkedIn
              </Link>
            )}
            {faculty.public_email && (
              <Link
                href={`mailto:${faculty.public_email}`}
                className="flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#800000] hover:bg-[#fff7f2]"
              >
                <Mail className="size-4" />
                Email
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function MemberCard({ member }: { member: any }) {
  return (
    <div className="group rounded-xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#c7a399] hover:shadow-lg">
      {/* Profile Image */}
      <div className="mb-4 flex justify-center">
        {member.profile_image_url ? (
          <img
            src={member.profile_image_url}
            alt={member.full_name}
            className="size-24 rounded-full border-2 border-[#f7ebe6] object-cover"
          />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-full border-2 border-[#f7ebe6] bg-[#800000] text-xl font-bold text-white">
            {getInitials(member.full_name)}
          </div>
        )}
      </div>

      {/* Member Info */}
      <div className="text-center">
        <h3 className="font-serif text-lg font-semibold text-[#1f2937] group-hover:text-[#800000]">
          {member.full_name}
        </h3>
        {member.role && (
          <p className="mt-1 text-sm font-medium text-[#800000]">{member.role}</p>
        )}
        {member.contribution && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{member.contribution}</p>
        )}
      </div>

      {/* Links */}
      {(member.linkedin_url || member.public_email) && (
        <div className="mt-4 flex justify-center gap-2 border-t border-stone-100 pt-4">
          {member.linkedin_url && (
            <Link
              href={member.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-8 items-center justify-center rounded-lg border border-stone-200 text-slate-600 hover:border-[#800000] hover:text-[#800000]"
              aria-label={`${member.full_name} on LinkedIn`}
            >
              <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </Link>
          )}
          {member.public_email && (
            <Link
              href={`mailto:${member.public_email}`}
              className="flex size-8 items-center justify-center rounded-lg border border-stone-200 text-slate-600 hover:border-[#800000] hover:text-[#800000]"
              aria-label={`Email ${member.full_name}`}
            >
              <Mail className="size-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

export default async function TeamPage() {
  const faculty = await getPublishedFaculty()
  const currentMembers = await getPublishedTeamMembers('current')
  const pastMembers = await getPublishedTeamMembers('past')

  // Group current members by team category
  const devTeam = currentMembers.filter(m => m.team_category === 'development')
  const mlTeam = currentMembers.filter(m => m.team_category === 'ml')
  const contentTeam = currentMembers.filter(m => m.team_category === 'content_development')

  return (
    <>
      <Header />
      <main className="page-shell">
        {/* Faculty Lead Section - Prominent at top */}
        {faculty.length > 0 && (
          <section className="page-hero" style={{ borderBottom: 'none', paddingBottom: '48px' }}>
            <p className="eyebrow">FACULTY LEAD</p>
            <h1 style={{ marginBottom: '32px' }}>
              Project Guidance <em>& Mentorship</em>
            </h1>
            {faculty.map((f) => (
              <FacultyCard key={f.id} faculty={f} />
            ))}
          </section>
        )}

        {/* Current Team Section */}
        {currentMembers.length > 0 && (
          <section className="section-block">
            <div className="mb-8">
              <p className="eyebrow">CURRENT TEAM</p>
              <h2>Active Contributors</h2>
            </div>

            {/* Development Team */}
            {devTeam.length > 0 && (
              <div className="mb-12">
                <h3 className="mb-5 text-xl font-semibold text-[#1f2937]">
                  {teamCategoryLabels.development}
                </h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {devTeam.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}

            {/* ML Team */}
            {mlTeam.length > 0 && (
              <div className="mb-12">
                <h3 className="mb-5 text-xl font-semibold text-[#1f2937]">
                  {teamCategoryLabels.ml}
                </h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {mlTeam.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}

            {/* Content Development Team */}
            {contentTeam.length > 0 && (
              <div className="mb-12">
                <h3 className="mb-5 text-xl font-semibold text-[#1f2937]">
                  {teamCategoryLabels.content_development}
                </h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {contentTeam.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Past Team Section */}
        {pastMembers.length > 0 && (
          <section className="section-block" style={{ paddingBottom: '78px', borderBottom: 'none' }}>
            <div className="mb-8">
              <p className="eyebrow">PAST TEAM</p>
              <h2>Alumni Contributors</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {pastMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        )}
      </main>

      <style>{styles}</style>
    </>
  )
}

const styles = `.page-shell{max-width:1180px;margin:0 auto;padding:40px 32px 100px;color:#2d2927}.page-hero{padding:76px 0 72px;border-bottom:1px solid #d9d1c7}.eyebrow{margin:0 0 16px;color:#8c1d40;font-size:11px;font-weight:700;letter-spacing:.16em}.page-shell h1,.page-shell h2,.page-shell h3,.page-shell p{margin-top:0}.page-shell h1{margin-bottom:24px;font-size:clamp(44px,7vw,84px);line-height:.98;letter-spacing:-.055em;font-weight:500}.page-shell h1 em{color:#8c1d40;font-family:Georgia,serif;font-weight:400}.page-shell h2{margin-bottom:28px;font-size:clamp(28px,4vw,48px);line-height:1;letter-spacing:-.04em;font-weight:500}.page-shell h3{font-size:18px;font-weight:600}.hero-copy,.section-copy{max-width:680px;color:#625b56;font-size:17px;line-height:1.65}.section-block{padding:72px 0;border-bottom:1px solid #d9d1c7}.text-link{display:inline-flex;gap:12px;color:#8c1d40;text-decoration:none;font-size:14px;font-weight:700}.future-block{padding-bottom:78px}@media(max-width:800px){.page-shell{padding:24px 18px 70px}.page-hero{padding:52px 0}}`
