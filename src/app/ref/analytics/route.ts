/**
 * PostHog for the redesigned pages that used to be rendered by Next (contact, how-it-works,
 * growth/audit, author). Static HTML can't read env vars, so this small script is built with
 * them. It is empty when NEXT_PUBLIC_POSTHOG_KEY is not set, like PostHogProvider.
 */
export const dynamic = 'force-static'

const LOADER = `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify reset register unregister opt_in_capturing opt_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);`

export function GET() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com'
  const options = { api_host: host, person_profiles: 'identified_only', capture_pageview: true, capture_pageleave: true }
  const body = key ? `${LOADER}\nposthog.init(${JSON.stringify(key)},${JSON.stringify(options)});` : ''
  return new Response(body, { headers: { 'content-type': 'text/javascript; charset=utf-8' } })
}
