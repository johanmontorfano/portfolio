export default function Landing() {
    const projects = [
        {
            name: "MACHE",
            domain: "machelabs.com",
            href: "https://machelabs.com",
            tag: "Systems & Research",
        },
        {
            name: "Instant",
            domain: "instant.machelabs.com",
            href: "https://instant.machelabs.com",
            tag: "MVP",
        },
        {
            name: "Codeland",
            domain: "codeland.johanmontorfano.com",
            href: "https://codeland.johanmontorfano.com/johan",
            tag: "Git Server",
        },
        {
            name: "Lyondle",
            domain: "lyondle.fr",
            href: "https://lyondle.fr",
            tag: "Game",
        },
    ];

    return (
        <div className="flex flex-col justify-center h-dvh">
        <div className="mx-auto w-[90%] max-w-2xl">
            <header className="mb-8 flex items-baseline justify-between">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Johan Delhomme Montorfano
                </h1>
                <a
                    href="/auth"
                    className="btn btn-ghost btn-xs font-mono text-base-content/70 hover:text-base-content"
                >
                    /auth →
                </a>
            </header>
            <main className="space-y-10">
                <section className="text-base leading-relaxed text-base-content/80">
                    <p>Based in Lyon, France.</p>
                    <p>
                        Currently building the next-gen of content
                        authenticity protocols.
                    </p>
                </section>
                <section aria-label="Projects" className="space-y-3">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-base-content/50">
                        Index
                    </h2>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {projects.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col justify-between rounded-lg border border-base-300 bg-base-100 p-4 transition-colors hover:border-base-content/40 hover:bg-base-200/50"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="font-medium text-base-content group-hover:underline">
                                        {item.name}
                                    </span>
                                    <span className="badge badge-outline badge-xs font-mono text-base-content/60">
                                        {item.tag}
                                    </span>
                                </div>
                                <span className="mt-3 font-mono text-xs text-base-content/50">
                                    {item.domain}
                                </span>
                            </a>
                        ))}
                    </div>
                </section>
                <footer className="pt-6">
                    <div className="flex items-center justify-between text-sm">
                        <a
                            href="https://linkedin.com/in/jhnm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-hover link font-mono text-xs text-base-content/70 hover:text-base-content"
                        >
                            linkedin.com/in/jhnm ↗
                        </a>
                    </div>
                </footer>
            </main>
        </div>
        </div>
    );
}
