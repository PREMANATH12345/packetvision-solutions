const team = [
  {
    name: "Premanath S",
    role: "Co-Founder · Full-Stack Engineer",
    bio: "Architects scalable backends and obsesses over deploy pipelines, performance, and uptime.",
    initials: "PS",
    accent: "from-primary to-primary-glow",
  },
  {
    name: "Nanthakumar S",
    role: "Co-Founder · Product Engineer",
    bio: "Crafts pixel-perfect frontends and translates ideas into shippable, delightful experiences.",
    initials: "NS",
    accent: "from-brand-red to-brand-green",
  },
];

export const Team = () => {
  return (
    <section id="team" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            // 03 — The Engineers
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Small team. <span className="text-brand-red">Senior hands.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            You work directly with the people building your product — no
            account managers, no handoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.map((m) => (
            <div
              key={m.name}
              className="group relative rounded-lg border border-border bg-card p-8 shadow-soft hover:shadow-elegant transition-all overflow-hidden"
            >
              <div className={`absolute -top-12 -right-12 size-40 rounded-full bg-gradient-to-br ${m.accent} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              <div className="flex items-center gap-5 mb-5 relative">
                <div className={`size-16 rounded-full bg-gradient-to-br ${m.accent} text-primary-foreground grid place-items-center font-display text-xl font-bold shadow-elegant`}>
                  {m.initials}
                </div>
                <div>
                  <div className="font-display text-xl font-semibold tracking-tight">{m.name}</div>
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mt-1">{m.role}</div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed relative">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
