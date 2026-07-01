import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-semibold text-primary">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">Page missing</h1>
        <p className="mt-3 text-muted-foreground">
          That address may have moved or never existed on {`ukcasinoranks7.com`}. Return
          home or browse our top picks scoreboard.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="size-4" /> Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/top-picks">
              <LayoutGrid className="size-4" /> Top picks
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
