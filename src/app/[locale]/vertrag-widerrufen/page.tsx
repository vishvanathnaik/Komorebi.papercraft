import { getDictionary } from "@/i18n";
import { href, type Locale } from "@/lib/i18n";
import { routes } from "@/config/navigation";
import { isDemo } from "@/config/site";
import { staticPageMeta } from "@/lib/page-meta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WithdrawalFlow } from "@/components/WithdrawalFlow";

export const generateMetadata = staticPageMeta(routes.withdraw, (t) => ({ title: t.withdraw.seoTitle, description: t.withdraw.intro }), { noindex: true });

export default async function WithdrawPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ name: t.nav.home, href: href(locale, "/") }, { name: t.withdraw.title, href: href(locale, routes.withdraw) }]} />
      <div className="mt-10 max-w-xl">
        <h1 className="text-4xl md:text-5xl">{t.withdraw.title}</h1>
        <p className="mt-4 text-lg text-sumi-soft">{t.withdraw.intro}</p>
        {isDemo ? <p className="mt-6 border-l-2 border-light bg-light-soft/50 px-4 py-3 text-sm">{t.withdraw.demoNote}</p> : null}
        <div className="mt-8"><WithdrawalFlow locale={locale} disabled={isDemo} /></div>
      </div>
    </div>
  );
}
