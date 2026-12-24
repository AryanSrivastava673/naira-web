import { renderGrowthAudit } from '@/lib/ref/render'

// Served at /growth/audit via a rewrite in next.config.mjs. Revalidates so the newest posts appear.
export const revalidate = 60

export async function GET() {
  return renderGrowthAudit()
}
