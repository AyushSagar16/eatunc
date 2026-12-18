import type { Metadata } from 'next'
import Link from 'next/link'
import {
    AlertTriangle,
    ArrowRight,
    CheckCircle2,
    Dumbbell,
    ExternalLink,
    Leaf,
    ShieldAlert,
    Sparkles,
    Utensils,
} from 'lucide-react'

import { breadcrumbList, canonical, faqPage } from '@/lib/seo'
import type { Faq } from '@/lib/seo'
import { Breadcrumbs, CampusPage, Card, IconTile, PageHeading, Prose } from '@/components/campus/CampusChrome'
import { JsonLd } from '@/components/campus/JsonLd'
import AppStoreBadge from '@/components/AppStoreBadge'

export const revalidate = 86400

const PATH = '/guides/macros-and-diet'
const TITLE = 'UNC Dining Macros, High Protein, Vegan, Halal & Allergens Guide'
const DESCRIPTION =
    'How to find high-protein meals, track real dining hall macros, filter for vegan, vegetarian, halal or made-without-gluten dishes, and avoid peanut or top-9 allergens at Chase, Top of Lenoir, and UNC campus restaurants.'

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'high protein food unc dining halls',
        'unc dining macros',
        'track macros unc dining hall',
        'unc chapel hill vegan dining',
        'halal food unc campus',
        'gluten free unc dining halls',
        'peanut allergy chase lenoir unc',
        'unc dining hall calories',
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
    { name: 'Macros, Diet & Allergens', path: PATH },
]

const FAQS: Faq[] = [
    {
        question: 'How do I find high-protein food at Chase and Top of Lenoir?',
        answer: 'Open today’s Chase or Top of Lenoir menu on Eat UNC and select the High Protein macro filter. Eat UNC scores every dish in the current meal period using the calories, protein, fat and carbohydrates Carolina Dining Services publishes for that recipe, then surfaces the highest-protein options in Top Picks so you can compare both halls before walking over.',
    },
    {
        question: 'How can I track macros accurately while eating on a UNC meal plan?',
        answer: 'Generic food trackers rarely match campus dining hall recipes. The free Eat UNC iPhone app includes a built-in Meal Tracker that logs servings straight from the live Chase, Top of Lenoir, and campus brand menus using UNC’s published per-recipe nutrition and totals your daily calories, protein, fat and carbs on your device with no account required.',
    },
    {
        question: 'How does Eat UNC handle peanut, tree nut, dairy, and other food allergens?',
        answer: 'On every Chase, Top of Lenoir, and campus brand menu, you can turn on exclusion filters for major food allergens including peanuts, tree nuts, milk, eggs, wheat, soy, fish, shellfish and sesame. Eat UNC dims matching items rather than silently hiding them so you always see what was flagged. Because recipes and cross-contact risks can change in the kitchen, students with severe allergies should always confirm ingredients with UNC Dining staff or counter signage.',
    },
    {
        question: 'Can I filter UNC dining hall menus for vegan, vegetarian, halal, and gluten-free food?',
        answer: 'Yes. Every dining hall menu on Eat UNC lets you filter by the dietary tags Carolina Dining Services publishes — including Vegan, Vegetarian, Halal, and Made Without Gluten — across Breakfast, Lunch, Late Lunch and Dinner. Filter choices stay saved in your browser or iPhone app between visits.',
    },
    {
        question: 'Where can I check calories and protein for Chick-fil-A, Bojangles, or Subway on UNC campus?',
        answer: 'Eat UNC’s Restaurant Nutrition directory lists calories, protein, fat, carbs and allergens for supported third-party campus brands — including Chick-fil-A, Bojangles, Subway, Bento Sushi, Saladelia, Hibachi & Co., and more — and clearly labels whether each brand’s numbers are published by the operator or estimated.',
    },
]

export default function MacrosAndDietGuidePage() {
    return (
        <CampusPage>
            <JsonLd data={breadcrumbList(CRUMBS)} />
            <JsonLd data={faqPage(FAQS)} />

            <Breadcrumbs crumbs={CRUMBS} />

            <PageHeading
                icon={<Dumbbell className="w-6 h-6" />}
                iconClassName="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                title="UNC Dining Macros, Diet & Allergens"
                description="How to check protein, calories, dietary tags and allergen warnings across Chase, Top of Lenoir, and UNC campus food courts before you swipe in."
            />

            <section className="mb-10">
                <Prose>
                    <p>
                        Eating toward a nutrition goal or around a food allergy on a college meal plan is mostly a
                        data problem: dining hall menus rotate every meal period, stations do not always carry the
                        same entrées twice in a week, and third-party food court counters publish nutrition in
                        completely different places.
                    </p>
                    <p>
                        Eat UNC pulls the daily recipes, calories, protein, fat, carbohydrates, dietary tags and
                        allergen flags that Carolina Dining Services publishes for{' '}
                        <Link href="/chase" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                            Chase Dining Hall
                        </Link>{' '}
                        and{' '}
                        <Link href="/lenoir" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                            Top of Lenoir
                        </Link>
                        , alongside nutrition for{' '}
                        <Link href="/brands" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                            campus restaurant brands
                        </Link>
                        , so you can search, sort and filter everything on one screen.
                    </p>
                </Prose>
            </section>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <Card className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                        <IconTile className="bg-[#4B9CD3]/10 text-[#2c6f9e] dark:text-[#7cc0ec]">
                            <Sparkles className="w-5 h-5" />
                        </IconTile>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                High-Protein &amp; Macro Sorting
                            </h2>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                Built for students hitting calorie or protein targets
                            </p>
                        </div>
                    </div>
                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                Filter any meal period by <strong>High Protein</strong>, <strong>Low Calorie</strong>,{' '}
                                <strong>Low Fat</strong>, or <strong>Low Carb</strong>.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                <strong>Top Picks</strong> highlights the best-matching dishes for your active goal
                                without scrolling past hundreds of condiments and sides.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                Log exact UNC recipes and campus brands in the free{' '}
                                <Link href="/unc-dining-app" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                    Eat UNC iPhone app
                                </Link>{' '}
                                Meal Tracker instead of guessing entries in a generic calorie app.
                            </span>
                        </li>
                    </ul>
                </Card>

                <Card className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                        <IconTile className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            <Leaf className="w-5 h-5" />
                        </IconTile>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                Vegan, Vegetarian, Halal &amp; Made Without Gluten
                            </h2>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                One-tap dietary filters that persist between visits
                            </p>
                        </div>
                    </div>
                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                Uses the exact dietary preference tags Carolina Dining Services publishes per recipe,
                                including <strong>Vegan</strong>, <strong>Vegetarian</strong>, <strong>Halal</strong>,
                                and <strong>Made Without Gluten</strong>.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                Compare{' '}
                                <Link href="/chase" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                    Chase
                                </Link>{' '}
                                and{' '}
                                <Link href="/lenoir" className="text-[#2c6f9e] dark:text-[#7cc0ec] underline">
                                    Top of Lenoir
                                </Link>{' '}
                                side by side before choosing which hall has better options for your diet tonight.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden />
                            <span>
                                Star dishes that work for you in the iOS app to get a local alert when they return to
                                an upcoming menu.
                            </span>
                        </li>
                    </ul>
                </Card>
            </div>

            <section className="mb-10" aria-labelledby="allergen-safety">
                <Card className="p-6 border-amber-200 dark:border-amber-900/50">
                    <div className="flex items-start gap-3">
                        <IconTile className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            <ShieldAlert className="w-5 h-5" />
                        </IconTile>
                        <div className="space-y-3">
                            <h2
                                id="allergen-safety"
                                className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                            >
                                Allergen Avoidance &amp; Important Safety Note
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                When you select an allergen to avoid on Eat UNC (peanuts, tree nuts, milk, eggs,
                                wheat, soy, fish, shellfish, or sesame), matching dishes are <strong>dimmed</strong>{' '}
                                rather than silently hidden — so you can see exactly what was flagged and never wonder
                                whether an item disappeared or was missing allergen data.
                            </p>
                            <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3.5 text-sm text-amber-950 dark:text-amber-200">
                                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                                <p>
                                    Eat UNC is an unofficial student-built tool that re-presents published menu data.
                                    Kitchen substitutions and shared-equipment cross-contact cannot be detected from an
                                    online menu. If you have a severe allergy or celiac disease, always confirm directly
                                    with counter signage, the manager on duty, or{' '}
                                    <a
                                        href="https://dining.unc.edu/nutrition/food-allergies/"
                                        rel="noopener"
                                        className="inline-flex items-center gap-1 underline font-medium"
                                    >
                                        Carolina Dining Services&apos; official allergen resources
                                        <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                                    </a>
                                    .
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>
            </section>

            <section className="mb-10" aria-labelledby="campus-brands">
                <Card className="p-6">
                    <div className="flex items-start gap-3">
                        <IconTile className="bg-sky-500/10 text-sky-600 dark:text-sky-400">
                            <Utensils className="w-5 h-5" />
                        </IconTile>
                        <div className="space-y-3">
                            <h2
                                id="campus-brands"
                                className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                            >
                                Nutrition Beyond Chase &amp; Top of Lenoir
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                Using PLUS Swipes or Flex at Bottom of Lenoir, the Carolina Union, or the Beach Cafe?
                                Eat UNC tracks nutrition for supported third-party campus restaurants — including
                                Chick-fil-A, Bojangles, Subway, Bento Sushi, Saladelia, Hibachi &amp; Co., NC Bulkogi,
                                and Ta Contento — and marks every brand clearly as <code>published</code> (straight
                                from the brand) or <code>estimated</code> so you always know the source of the numbers.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-1 text-sm font-medium">
                                <Link
                                    href="/brands"
                                    className="inline-flex items-center gap-1 text-[#2c6f9e] dark:text-[#7cc0ec] hover:underline"
                                >
                                    Browse campus restaurant nutrition
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                                </Link>
                                <Link
                                    href="/today"
                                    className="inline-flex items-center gap-1 text-[#2c6f9e] dark:text-[#7cc0ec] hover:underline"
                                >
                                    Check today&apos;s dining hall menus
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                                </Link>
                            </div>
                        </div>
                    </div>
                </Card>
            </section>

            <section className="mb-10" aria-labelledby="guide-faq">
                <h2
                    id="guide-faq"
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
                    <div>
                        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                            Track UNC dining macros on iPhone
                        </h2>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            Free, no account, no ads — log Chase, Lenoir, and campus brand meals directly from the live
                            menu.
                        </p>
                    </div>
                    <AppStoreBadge source="guide-macros-and-diet" />
                </Card>
            </section>

            <nav aria-label="Related guides" className="grid sm:grid-cols-3 gap-3">
                <Link
                    href="/guides/chase-vs-lenoir"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50">Chase vs. Top of Lenoir</div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        Side-by-side guide to UNC&apos;s two dining halls.
                    </p>
                </Link>
                <Link
                    href="/guides/eat-unc-vs-unc-dining"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50">Eat UNC vs. UNC Dining Tools</div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        When to use Eat UNC, dining.unc.edu, GET, or CarolinaGO.
                    </p>
                </Link>
                <Link
                    href="/faq"
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 hover:border-[#4B9CD3]/50 transition-colors"
                >
                    <div className="font-semibold text-zinc-900 dark:text-zinc-50">UNC Dining FAQ</div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        Live closing times, CDS, meal plans and campus slang.
                    </p>
                </Link>
            </nav>
        </CampusPage>
    )
}
