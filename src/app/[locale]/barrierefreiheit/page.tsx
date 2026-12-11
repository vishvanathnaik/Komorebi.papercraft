import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const generateMetadata = legalMetadata("barrierefreiheit");
export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage params={params} k="barrierefreiheit" />;
}
