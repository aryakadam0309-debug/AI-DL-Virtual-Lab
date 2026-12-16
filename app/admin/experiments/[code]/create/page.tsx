import { redirect } from "next/navigation";

// Redirect /create to parent route - we handle both create and edit in the same page
export default async function CreateExperimentPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  redirect(`/admin/experiments/${code}`);
}
