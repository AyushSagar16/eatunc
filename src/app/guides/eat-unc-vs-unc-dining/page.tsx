import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, ExternalLink, Layers, Minus, Smartphone } from 'lucide-react'

import { breadcrumbList, canonical, faqPage } from '@/lib/seo'
import type { Faq } from '@/lib/seo'
import { Breadcrumbs, CampusPage, Card, IconTile, PageHeading, Prose } from '@/components/campus/CampusChrome'
import { JsonLd } from '@/components/campus/JsonLd'
import AppStoreBadge from '@/components/AppStoreBadge'

export const revalidate = 86400

const PATH = '/guides/eat-unc-vs-unc-dining'
const TITLE = 'Eat UNC vs. dining.unc.edu, GET & CarolinaGO — UNC Dining Tools Compared'
const DESCRIPTION =
    'An honest comparison of the tools UNC Chapel Hill students use for campus dining: Eat UNC, the official dining.unc.edu site, the GET Mobile app, and CarolinaGO — what each one does well and when to use each.'

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'eat unc vs dining.unc.edu',
        'better way to check unc dining menus',
        'best unc dining app',
        'unc dining app alternative to get',
        'unc dining menu app',
        'carolinago dining vs eat unc',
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
    { name: 'iPhone App', path: '/unc-dining-app' },
    { name: 'Eat UNC vs. Official Tools', path: PATH },
]

const FAQS: Faq[] = [
    {
        question: 'Is there a faster way to check UNC dining hall menus than dining.unc.edu?',
        answer: 'Yes. Eat UNC (eatunc.com and the free Eat UNC iPhone app) pulls the same daily Chase, Top of Lenoir, and campus venue data published by Carolina Dining Services and makes it searchable and filterable by macro goals (high protein, low calorie), dietary preferences (vegan, vegetarian, halal, made without gluten), and allergen avoidance, with live What’s Open Now hours across campus.',
    },
    {
        question: 'Does Eat UNC replace the GET Mobile app or UNC One Card?',
        answer: 'No. Eat UNC is a read-only menu, hours and nutrition tool with no login and no access to your UNC account. You still need the GET app for mobile ordering at campus retail counters, the UNC One Card portal for checking Flex or PLUS Swipe balances, and dining.unc.edu for buying or changing a meal plan.',
    },
    {
        question: 'Is Eat UNC free, and does it work on Android?',
        answer: 'Both eatunc.com and the Eat UNC iPhone app are completely free with no accounts, subscriptions or ads. The native app is currently iPhone-only (iOS 17 or later), while Android and desktop users can use the full mobile website at eatunc.com with live menus, hours, macro filters, and allergen dimming.',
    },
    {
        question: 'Where does Eat UNC get its menus and nutrition numbers?',
        answer: 'Menus, hours, recipe macros, dietary tags and allergen flags for UNC-operated venues are scraped nightly from Carolina Dining Services’ public dining pages. Nutrition for third-party campus restaurants such as Chick-fil-A, Bojangles, and Subway is clearly labeled as either published by the brand or estimated.',
    },
]

type CellState = 'yes' | 'no' | 'partial'

const COMPARISON: {
    capability: string
    eatUnc: { state: CellState; note: string }
    cdsSite: { state: CellState; note: string }
    getApp: { state: CellState; note: string }
}[] = [
    {
        capability: 'Daily Chase & Top of Lenoir menus + macros',
        eatUnc: { state: 'yes', note: 'Fast search, macro goals, Top Picks' },
        cdsSite: { state: 'yes', note: 'Official source of truth' },
        getApp: { state: 'no', note: 'Retail ordering focus' },
    },
    {
        capability: 'Live "What’s Open Now" across campus venues',
        eatUnc: { state: 'yes', note: 'Real-time to the minute' },
        cdsSite: { state: 'partial', note: 'Listed per venue / date' },
        getApp: { state: 'partial', note: 'Mobile-order counters only' },
    },
    {
        capability: 'Allergen filtering & dietary tags (Vegan, Halal, Gluten)',
        eatUnc: { state: 'yes', note: 'Dims allergens so nothing vanishes' },
        cdsSite: { state: 'yes', note: 'Official tags & dietitian info' },
        getApp: { state: 'no', note: 'No dining-hall allergen filter' },
    },
    {
        capability: 'Third-party campus brand nutrition (Chick-fil-A, Bojangles, etc.)',
        eatUnc: { state: 'yes', note: 'Published vs. estimated clearly labeled' },
        cdsSite: { state: 'no', note: 'Links out or omits brand macros' },
        getApp: { state: 'no', note: 'Not shown' },
    },
    {
        capability: 'Meal macro tracker, favorites & favorite-dish alerts',
        eatUnc: { state: 'yes', note: 'Built into free iPhone app (on-device)' },
        cdsSite: { state: 'no', note: 'Not available' },
        getApp: { state: 'no', note: 'Not available' },
    },
    {
        capability: 'Mobile ordering, meal-plan changes & Flex / PLUS balances',
        eatUnc: { state: 'no', note: 'Read-only, no UNC login' },
        cdsSite: { state: 'yes', note: 'Official meal plan portal' },
        getApp: { state: 'yes', note: 'Official mobile ordering & balances' },
    },
]

function StatusBadge({ state, note }: { state: CellState; note: string }) {
    return (
        <div className="flex items-start gap-2">
            {state === 'yes' ? (
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            ) : (
                <Minus className="w-4 h-4 mt-0.5 shrink-0 text-zinc-400 dark:text-zinc-500" aria-hidden />
            )}
            <span>{note}</span>
        </div>
    )
}

export default function EatUncVsUncDiningPage() {
    return (
        <CampusPage>
            <JsonLd data={breadcrumbList(CRUMBS)} />
            <JsonLd data={faqPage(FAQS)} />

            <Breadcrumbs crumbs={CRUMBS} />

            <PageHeading
                icon={<Layers className="w-6 h-6" />}
                iconClassName="bg-[#4B9CD3]/10 text-[#2c6f9e] dark:text-[#7cc0ec]"
                title="Eat UNC vs. Official UNC Dining Tools"
                description="When to use Eat UNC, when you need dining.unc.edu or the GET Mobile app, and how they fit together."
            />

            <section className="mb-10">
                <Prose>
                    <p>
                        UNC Chapel Hill does not have one single app that does everything. Students usually bounce
                        between three places: <strong>dining.unc.edu</strong> (Carolina Dining Services&apos; official
                        site), the <strong>GET Mobile</strong> app (for mobile ordering and card funds), and{' '}
                        <strong>CarolinaGO</strong> (the general campus app).
                    </p>
                    <p>
                        <strong>Eat UNC</strong> is an independent, student-built tool created to make the daily
                        decision part — <em>what is open right now, what is Chase or Lenoir serving, and what fits my
                        protein, calories or allergens?</em> — much faster. It does not replace UNC&apos;s official
                        account systems, and it is not affiliated with UNC or Carolina Dining Services.
                    </p>
                </Prose>
            </section>

            <section className="mb-10" aria-labelledby="tools-table">
                <h2
                    id="tools-table"
                    className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4"
                >
                    What each tool actually does
                </h2>
                <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
                                <tr>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                                        What you need to do
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                                        Eat UNC
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                                        dining.unc.edu
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                                        GET Mobile
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                {COMPARISON.map((row) => (
                                    <tr key={row.capability}>
                                        <th className="px-4 py-3.5 font-medium text-zinc-900 dark:text-zinc-100 align-top">
                                            {row.capability}
                                        </th>
                                        <td className="px-4 py-3.5 text-zinc-700 dark:text-zinc-200 align-top">
                                            <StatusBadge state={row.eatUnc.state} note={row.eatUnc.note} />
                                        </td>
                                        <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300 align-top">
                                            <StatusBadge state={row.cdsSite.state} note={row.cdsSite.note} />
                                        </td>
                                        <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300 align-top">
                                            <StatusBadge state={row.getApp.state} note={row.getApp.note} />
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
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                        Use official UNC tools when...
                    </h2>
                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <li>
                            You are buying, changing, or cancelling a UNC meal plan (
                            <a
                                href="https://dining.unc.edu/meal-plans/"
                                rel="noopener"
                                className="inline-flex items-center gap-1 text-[#2c6f9e] dark:text-[#7cc0ec] underline"
                            >
                                dining.unc.edu
                                <ExternalLink className="w-3 h-3" aria-hidden />
                            </a>
                            ).
                        </li>
                        <li>You need to check your Flex, Expense, or PLUS Swipe balance (UNC One Card / GET).</li>
                        <li>You are placing a mobile order ahead at a campus retail counter (GET Mobile).</li>
                        <li>You need official allergy confirmation from a UNC dietitian or dining manager.</li>
                    </ul>
                </Card>

                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                        Use Eat UNC when...
                    </h2>
                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <li>
                            You want to compare{' '}
                            <Link href="/chase" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                Chase
                            </Link>{' '}
                            and{' '}
                            <Link href="/lenoir" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                Top of Lenoir
                            </Link>{' '}
                            menus in seconds before walking over.
                        </li>
                        <li>
                            You need to see{' '}
                            <Link href="/open-now" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                what is open right now
                            </Link>{' '}
                            across dining halls, food courts, cafes, markets, and food trucks.
                        </li>
                        <li>
                            You want to filter by high protein, low calorie, vegan, halal, made-without-gluten, or
                            allergen avoidance — or log meals in the{' '}
                            <Link href="/unc-dining-app" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                free iPhone app
                            </Link>
                            .
                        </li>
                    </ul>
                </Card>
            </div>

            <section className="mb-10" aria-labelledby="compare-faq">
                <h2
                    id="compare-faq"
                    className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4"
                >
                    Common questions
                </h2>
                <div className="space-y-3">
                    {FAQS.map((item) => (
                        <Card key={item.question} className="p-5">
                            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1.5">{item.question}</h3>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{item.answer}</p>
                        </Card>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <Card className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <IconTile className="bg-[#4B9CD3]/10 text-[#2c6f9e] dark:text-[#7cc0ec]">
                            <Smartphone className="w-5 h-5" />
                        </IconTile>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                Try Eat UNC on web or iPhone
                            </h2>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                                Free, no login, updated nightly.{' '}
                                <Link
                                    href="/unc-dining-app"
                                    className="inline-flex items-center gap-1 text-[#2c6f9e] dark:text-[#7cc0ec] hover:underline"
                                >
                                    See all iPhone app features
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                                </Link>
                            </p>
                        </div>
                    </div>
                    <AppStoreBadge source="guide-vs-unc-dining" />
                </Card>
            </section>
        </CampusPage>
    )
}
