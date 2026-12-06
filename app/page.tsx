import { ControlDocLanding } from "@/components/controldoc-landing"
import { controlDoc } from "@/lib/apps/control-doc"
import { createAppMetadata } from "@/lib/seo"

export const metadata = createAppMetadata(controlDoc)

export default function Page() {
  return <ControlDocLanding />
}
