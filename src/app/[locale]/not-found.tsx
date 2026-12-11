import Link from "next/link";
import { getDictionary } from "@/i18n";
import { routes } from "@/config/navigation";

/** Bilingual 404 (not-found pages don't receive route params, and staying static keeps the site fast). */
export default function NotFound() {
  const de = getDictionary("de").notFound;
  const en = getDictionary("en").notFound;
  return (
    <div className="container-page py-24 text-center">
      <p className="font-serif text-7xl text-ochre" aria-hidden="true">404</p>
      <h1 className="mt-4 text-4xl">{de.title}</h1>
      <p className="mt-2 text-xl text-sumi-soft" lang="en">{en.title}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link className="btn btn-primary" href="/de">{de.home}</Link>
        <Link className="btn btn-outline" href={`/de${routes.shop}`}>{de.shop}</Link>
        <Link className="btn btn-outline" href="/en" lang="en">{en.home} (EN)</Link>
      </div>
    </div>
  );
}
