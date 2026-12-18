'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'

interface PostHogProviderProps {
    children: React.ReactNode
}

const AI_REFERRER_HOSTS: ReadonlyArray<[string, string]> = [
    ['chatgpt.com', 'chatgpt'],
    ['chat.openai.com', 'chatgpt'],
    ['perplexity.ai', 'perplexity'],
    ['gemini.google.com', 'gemini'],
    ['claude.ai', 'claude'],
    ['copilot.microsoft.com', 'copilot'],
    ['you.com', 'you'],
]

function detectAiReferrer(): string | null {
    if (typeof window === 'undefined') return null
    try {
        const ref = document.referrer
        if (ref) {
            const host = new URL(ref).hostname.toLowerCase()
            for (const [domain, label] of AI_REFERRER_HOSTS) {
                if (host === domain || host.endsWith(`.${domain}`)) return label
            }
        }
        const utm = new URLSearchParams(window.location.search).get('utm_source')?.toLowerCase()
        if (utm && ['chatgpt.com', 'chatgpt', 'perplexity', 'gemini', 'claude', 'copilot'].includes(utm)) {
            return utm.replace('.com', '')
        }
    } catch {
        return null
    }
    return null
}

export function PostHogProvider({ children }: PostHogProviderProps) {
    useEffect(() => {
        if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) {
            if (process.env.NODE_ENV === 'development') {
                console.warn('[PostHog] API key not found')
            }
            return
        }

        posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.posthog.com',

            // Session replay settings
            session_recording: {
                maskAllInputs: true,
                maskTextSelector: '.private',
            },

            // Autocapture settings
            autocapture: {
                dom_event_allowlist: ['click'],
                url_allowlist: ['eatunc.com'],
            },

            // Capture settings
            capture_pageview: true,
            capture_pageleave: true,

            // Persistence
            persistence: 'localStorage',

            // Privacy - start opted out, cookie consent will opt in
            opt_out_capturing_by_default: true,

            loaded: (client) => {
                const aiEngine = detectAiReferrer()
                if (aiEngine) {
                    client.register_once({ ai_referrer_engine: aiEngine })
                }
                if (process.env.NODE_ENV === 'development') {
                    console.log('[PostHog] Initialized')
                }
            }
        })
    }, [])

    return <PHProvider client={posthog}>{children}</PHProvider>
}
