'use client'

import { useEffect } from 'react'
import { useLocale } from 'next-intl'
import { useUser } from '@clerk/nextjs'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { SignUpEvent } from '@/components/SignUpEvent'

const INTERNAL_TEST_EMAIL = process.env.NEXT_PUBLIC_INTERNAL_TEST_EMAIL

function PostHogIdentify() {
  const { isSignedIn, user } = useUser()

  useEffect(() => {
    if (isSignedIn && user) {
      const isInternalUser =
        !!INTERNAL_TEST_EMAIL &&
        user.emailAddresses.some((e) => e.emailAddress === INTERNAL_TEST_EMAIL)

      posthog.identify(user.id, isInternalUser ? { is_internal_user: true } : undefined)
    } else if (isSignedIn === false) {
      // Clears the distinct_id so the next anonymous visitor on this device
      // isn't attributed to the user who just signed out. Only after an
      // identified session (Clerk ids start with `user_`): resetting on every
      // signed-out page load split one visitor into several persons.
      if (posthog.get_distinct_id()?.startsWith('user_')) posthog.reset()
    }
  }, [isSignedIn, user])

  return null
}

// Page language ('ro' | 'en') on every browser event and on the person, so
// server-side events (signup, checkout, payment) can be broken down by it too.
function PostHogLocale() {
  const locale = useLocale()

  useEffect(() => {
    posthog.register({ locale })
    posthog.setPersonProperties({ locale })
  }, [locale])

  return null
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <PHProvider client={posthog}>
      <PostHogLocale />
      <PostHogIdentify />
      <SignUpEvent />
      {children}
    </PHProvider>
  )
}
