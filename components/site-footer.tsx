import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          <span className="font-heading font-bold text-foreground">MediBook</span> — book trusted doctors in seconds.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <Link href="/doctors" className="hover:text-foreground">Find doctors</Link>
          <Link href="/appointments" className="hover:text-foreground">My appointments</Link>
          <Link href="/dashboard" className="hover:text-foreground">Doctor dashboard</Link>
        </nav>
      </div>
    </footer>
  )
}
