import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const generateMetadata = legalMetadata("widerrufsbelehrung");
export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage params={params} k="widerrufsbelehrung" />;
}
