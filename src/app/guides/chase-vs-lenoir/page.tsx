import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Building2, Clock, MapPin, Scale, UtensilsCrossed } from 'lucide-react'

import { getFullMenuByDateAndHall } from '@/lib/api'
import { campusToday, getHoursForDate, getLocations } from '@/lib/campus'
import type { Location, LocationHours } from '@/lib/campus'
import { breadcrumbList, canonical, faqPage } from '@/lib/seo'
import type { Faq } from '@/lib/seo'
import { Breadcrumbs, CampusPage, Card, IconTile, PageHeading, Prose } from '@/components/campus/CampusChrome'
import { JsonLd } from '@/components/campus/JsonLd'
import {
    formatCampusDate,
    formatHoursRange,
    periodLabel,
    periodsFor,
    sentenceList,
} from '@/components/campus/campusDisplay'

export const revalidate = 3600

const PATH = '/guides/chase-vs-lenoir'
const TITLE = 'Chase vs. Top of Lenoir — UNC Dining Halls Compared'
const DESCRIPTION =
    'A practical side-by-side comparison of UNC Chapel Hill’s two all-you-care-to-eat dining halls: Chase (South Campus) vs. Top of Lenoir (North Campus), including live hours, nearby food courts, and how to compare tonight’s menu before walking over.'

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'chase vs lenoir unc',
        'chase vs top of lenoir',
        'which unc dining hall is better',
        'chase dining hall vs lenoir dining hall',
        'unc chapel hill dining halls compared',
        'top of lenoir vs bottom of lenoir',
    ],
    alternates: { canonical: canonical(PATH) },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: canonical(PATH),
        siteName: 'Eat UNC',
        type: 'website',
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const CRUMBS = [
    { name: 'Eat UNC', path: '/' },
    { name: 'UNC Dining FAQ', path: '/faq' },
    { name: 'Chase vs. Top of Lenoir', path: PATH },
]

function scheduleText(rows: LocationHours[]): string {
    if (rows.length === 0) return 'No hours published for today'
    return sentenceList(
        rows.map((row) =>
            row.period_name.toLowerCase() === 'open'
                ? formatHoursRange(row)
                : `${periodLabel(row.period_name)} ${formatHoursRange(row)}`,
        ),
    )
}

export default async function ChaseVsLenoirPage() {
    const today = campusToday()
    const dateText = formatCampusDate(today)

    let chaseHours: LocationHours[] = []
    let lenoirHours: LocationHours[] = []
    let chaseCount = 0
    let lenoirCount = 0

    try {
        const [locations, hours, chaseMenu, lenoirMenu] = await Promise.all([
            getLocations().catch(() => [] as Location[]),
            getHoursForDate(today).catch(() => [] as LocationHours[]),
            getFullMenuByDateAndHall(today, 'Chase').catch(() => null),
            getFullMenuByDateAndHall(today, 'Top of Lenoir').catch(() => null),
        ])

        const chaseLoc = locations.find((l) => l.slug === 'chase')
        const lenoirLoc = locations.find((l) => l.slug === 'top-of-lenoir')
        if (chaseLoc) chaseHours = periodsFor(hours, chaseLoc.id, today)
        if (lenoirLoc) lenoirHours = periodsFor(hours, lenoirLoc.id, today)
        if (chaseMenu) chaseCount = chaseMenu.entries.length
        if (lenoirMenu) lenoirCount = lenoirMenu.entries.length
    } catch {
        // Degrade gracefully when live data is unavailable.
    }

    const faqs: Faq[] = [
        {
            question: 'Which UNC dining hall is better: Chase or Top of Lenoir?',
            answer: 'It depends on where you are on campus and what is on that day’s rotating menu. Chase is the South Campus hall (closest to first-year residence halls and the Dean Dome) and often stays open later for dinner and late-night service. Top of Lenoir sits on North Campus right off the Pit, making it the fastest stop between main-campus classes. Because both halls change entrées every meal period, the best choice tonight is whichever menu fits what you want to eat.',
        },
        {
            question: 'Do Chase and Top of Lenoir serve the exact same menu?',
            answer: 'No. Both halls share many Carolina Dining Services base recipes and staple stations, but each hall publishes its own daily schedule of rotating entrées, soups, international dishes and desserts. Checking both menus on Eat UNC takes a few seconds and lets you filter by protein, calories, dietary tags or allergens before choosing where to walk.',
        },
        {
            question: 'What is the difference between Top of Lenoir and Bottom of Lenoir?',
            answer: 'Top of Lenoir is the all-you-care-to-eat dining hall upstairs in Lenoir Hall where you swipe in once. Bottom of Lenoir is the ground-floor retail food court downstairs (Chick-fil-A, Bento Sushi, Mediterranean Deli, Bandido’s, and more) where you pay counter by counter or use PLUS Swipes/Flex. They keep separate hours.',
        },
        {
            question: 'Is Rams Head Dining Hall the same building as Chase?',
            answer: 'Yes. Rams Head Dining Hall was renamed Chase Dining Hall in 2017. It is the same South Campus dining hall above Rams Market and Subway, next to the Rams Head Recreation Center.',
        },
    ]

    const rows = [
        {
            label: 'Campus location',
            chase: 'South Campus (formerly Rams Head Dining Hall), closest to first-year dorms and Rams Head Rec',
            lenoir: 'North / Central Campus, upstairs in Lenoir Hall right beside the Pit and academic quads',
        },
        {
            label: 'Dining format',
            chase: 'All-you-care-to-eat residential dining hall (one swipe)',
            lenoir: 'All-you-care-to-eat residential dining hall upstairs (one swipe)',
        },
        {
            label: 'Downstairs / nearby',
            chase: 'Rams Market, Subway, and Cafe 1789 in the same complex',
            lenoir: 'Bottom of Lenoir food court downstairs (Chick-fil-A, Bento Sushi, Med Deli, Bandido’s, and more)',
        },
        {
            label: `Published hours (${dateText})`,
            chase: scheduleText(chaseHours),
            lenoir: scheduleText(lenoirHours),
        },
        {
            label: `Menu items published (${dateText})`,
            chase: chaseCount > 0 ? `${chaseCount} entries across today’s meal periods` : 'No hall menu published for today',
            lenoir: lenoirCount > 0 ? `${lenoirCount} entries across today’s meal periods` : 'No hall menu published for today',
        },
    ]

    return (
        <CampusPage>
            <JsonLd data={breadcrumbList(CRUMBS)} />
            <JsonLd data={faqPage(faqs)} />

            <Breadcrumbs crumbs={CRUMBS} />

            <PageHeading
                icon={<Scale className="w-6 h-6" />}
                iconClassName="bg-[#4B9CD3]/10 text-[#2c6f9e] dark:text-[#7cc0ec]"
                title="Chase vs. Top of Lenoir"
                description={`An honest comparison of UNC Chapel Hill’s two all-you-care-to-eat dining halls — with live published hours and menu counts for ${dateText}.`}
            />

            <section className="mb-10">
                <Prose>
                    <p>
                        Every UNC student on a meal plan ends up asking the same question before lunch or dinner:
                        should I go to Chase or Top of Lenoir? Both are run by Carolina Dining Services, both use the
                        same meal swipe, and both publish recipe-level nutrition and allergen flags — but they sit on
                        opposite ends of campus, run different hours on many days, and rotate different daily entrées.
                    </p>
                </Prose>
            </section>

            <section className="mb-10" aria-labelledby="comparison-table">
                <h2
                    id="comparison-table"
                    className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4"
                >
                    Side-by-side comparison
                </h2>
                <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
                                <tr>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50 w-1/4">
                                        Category
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50 w-[37.5%]">
                                        Chase Dining Hall
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50 w-[37.5%]">
                                        Top of Lenoir
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                {rows.map((row) => (
                                    <tr key={row.label}>
                                        <th className="px-4 py-3.5 font-medium text-zinc-900 dark:text-zinc-100 align-top">
                                            {row.label}
                                        </th>
                                        <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300 align-top leading-relaxed">
                                            {row.chase}
                                        </td>
                                        <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300 align-top leading-relaxed">
                                            {row.lenoir}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </section>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <Card className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                        <IconTile className="bg-sky-500/10 text-sky-600 dark:text-sky-400">
                            <MapPin className="w-5 h-5" />
                        </IconTile>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                When Chase makes more sense
                            </h2>
                        </div>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                        You live on South Campus (Hinton James, Craige, Ehringhaus, Morrison, Koury, Horton), you are
                        coming out of Rams Head Rec, or it is dinner or late night when Chase is serving later than
                        North Campus options.
                    </p>
                    <Link
                        href="/chase"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#2c6f9e] dark:text-[#7cc0ec] hover:underline"
                    >
                        See today&apos;s Chase menu
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                    </Link>
                </Card>

                <Card className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                        <IconTile className="bg-violet-500/10 text-violet-600 dark:text-violet-400">
                            <Building2 className="w-5 h-5" />
                        </IconTile>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                When Top of Lenoir makes more sense
                            </h2>
                        </div>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                        You are between North or Central Campus classes near the Pit, Davis Library, or the Quad, or
                        you want Bottom of Lenoir&apos;s food court downstairs as a backup if the upstairs hall is
                        packed or closed.
                    </p>
                    <Link
                        href="/lenoir"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#2c6f9e] dark:text-[#7cc0ec] hover:underline"
                    >
                        See today&apos;s Top of Lenoir menu
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                    </Link>
                </Card>
            </div>

            <section className="mb-10" aria-labelledby="compare-tonight">
                <Card className="p-6">
                    <div className="flex items-start gap-3">
                        <IconTile className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            <UtensilsCrossed className="w-5 h-5" />
                        </IconTile>
                        <div className="space-y-2">
                            <h2
                                id="compare-tonight"
                                className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
                            >
                                How to check which hall has better food tonight
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                Don&apos;t decide from reputation alone — both halls rotate entrées every day. Open{' '}
                                <Link href="/today" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                    Today&apos;s Menu
                                </Link>{' '}
                                to scan both halls at once, or check{' '}
                                <Link href="/open-now" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                    What&apos;s Open Now
                                </Link>{' '}
                                if you are eating outside standard meal windows.
                            </p>
                        </div>
                    </div>
                </Card>
            </section>

            <section className="mb-10" aria-labelledby="hall-faq">
                <h2
                    id="hall-faq"
                    className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4"
                >
                    Common questions
                </h2>
                <div className="space-y-3">
                    {faqs.map((item) => (
                        <Card key={item.question} className="p-5">
                            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5">{item.question}</h3>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{item.answer}</p>
                        </Card>
                    ))}
                </div>
            </section>

            <nav aria-label="Related guides" className="grid sm:grid-cols-3 gap-3">
                <Link
                    href="/hours"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-500" aria-hidden />
                        Live dining hours
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        Every campus venue, today and tomorrow.
                    </p>
                </Link>
                <Link
                    href="/guides/macros-and-diet"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50">Macros, Diet &amp; Allergens</div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        High-protein, vegan, halal and allergen filtering.
                    </p>
                </Link>
                <Link
                    href="/guides/eat-unc-vs-unc-dining"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50">Eat UNC vs. UNC Dining Tools</div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        Compare Eat UNC, dining.unc.edu, GET and CarolinaGO.
                    </p>
                </Link>
            </nav>
        </CampusPage>
    )
}
