export function DemoBanner({ text }: { text: string }) {
  return (
    <div data-demo-banner className="bg-sumi text-washi">
      <p className="container-page py-2 text-center text-[0.82rem] leading-snug">
        <span className="mr-2 inline-block rounded-sm bg-light px-1.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-sumi">Demo</span>
        {text}
      </p>
    </div>
  );
}
