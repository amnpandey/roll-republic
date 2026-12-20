import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-orange">404</p>
      <h1 className="font-display mt-4 text-5xl">This roll left the pass.</h1>
      <p className="mt-4 text-cream/65">
        The page you asked for is not on the menu. Head back to the republic.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Home</Button>
        <Button href="/menu" variant="secondary">
          Menu
        </Button>
      </div>
    </section>
  );
}
