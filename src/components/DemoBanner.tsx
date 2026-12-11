export function DemoBanner({ text }: { text: string }) {
  return (
    <div data-demo-banner className="bg-sumi text-washi">
      <p className="container-page py-2 text-center text-[0.82rem] leading-snug">
        <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-light align-middle" />
        {text}
      </p>
    </div>
  );
}
