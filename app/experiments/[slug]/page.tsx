import LabApp from '@/components/lab-app'
import { getExperiment } from '@/lib/experiments'
import { getExperimentWithCMS } from '@/lib/experiment-cms-integration'

export default async function ExperimentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  // Get hardcoded experiment first
  const hardcodedExp = getExperiment(slug)

  // If experiment exists, merge with CMS content
  let experiment = hardcodedExp
  if (hardcodedExp) {
    experiment = await getExperimentWithCMS(hardcodedExp)
  }

  return <LabApp view="experiment" slug={slug} experiment={experiment} />
}
