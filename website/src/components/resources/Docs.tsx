import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { DOCS, DEV_EMAIL, type Block, type Lang } from "@/content/docs";
import { COMMUNITY } from "@/content/developer";
import { CopyButton, DocsNav, LongCode, type NavGroup } from "./DocsClient";
import { highlight } from "./highlight";
import { Crumbs } from "./parts";
import s from "./Docs.module.scss";

// Developer Documentation (the old site's /developer/documentation/, its ten topics in its order):
// a dark opening with the install line, then a light reading page with the topics down the left,
// help on the right, and each topic's tables, code and lifecycle in the middle.

const LANG_LABEL: Record<Lang, string> = { shell: "Shell", python: "Python", json: "Response", text: "Text" };

function Code({ code, lang, title }: { code: string; lang: Lang; title?: string }) {
  return (
    <div className={s.code}>
      <div className={s.codeBar}>
        <span className={s.codeTitle}>{title ?? LANG_LABEL[lang]}</span>
        <CopyButton code={code} />
      </div>
      <pre>
        <code>{highlight(code, lang)}</code>
      </pre>
    </div>
  );
}

/** "name: what it is" → the name set in code. */
function Keyed({ text }: { text: string }) {
  const at = text.indexOf(": ");
  if (at < 0 || at > 60) return <>{text}</>;
  return (
    <>
      <code className={s.inlineCode}>{text.slice(0, at)}</code> {text.slice(at + 2)}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className={s.p}>{b.text}</p>;
    case "h3":
      return <h3 className={s.h3}>{b.text}</h3>;
    case "h4":
      return <h4 className={s.h4}>{b.text}</h4>;
    case "note":
      return (
        <p className={s.callout}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" />
            <path d="M10 9v5M10 6.2v.1" />
          </svg>
          <span>{b.text}</span>
        </p>
      );
    case "code": {
      const block = <Code code={b.code} lang={b.lang} title={b.title} />;
      return b.long ? <LongCode lines={b.code.split("\n").length}>{block}</LongCode> : block;
    }
    case "codes":
      return (
        <div className={s.codes}>
          {b.items.map((c) => (
            <Code key={c.label} code={c.code} lang={c.lang} title={c.label} />
          ))}
        </div>
      );
    case "table":
      return (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i}>{b.mono?.includes(i) ? <code className={s.inlineCode}>{c}</code> : i === 0 ? <b>{c}</b> : c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "list":
      return (
        <ul className={s.list}>
          {b.items.map((x) => (
            <li key={x}>{b.mono || x.includes(": ") ? <Keyed text={x} /> : x}</li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className={s.cards} data-n={b.items.length}>
          {b.items.map((c) => (
            <div key={c.title} className={s.card}>
              <h4>{c.title}</h4>
              {c.lines.length === 1 ? (
                <p>{c.lines[0]}</p>
              ) : (
                <ul>
                  {c.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );
    case "tree":
      return (
        <div className={s.tree}>
          <p className={s.treeRoot}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2.5 5.5a1 1 0 0 1 1-1h4l1.5 2h7.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" />
            </svg>
            {b.root}
          </p>
          <ul>
            {b.items.map(([f, what]) => (
              <li key={f}>
                <code>{f}</code>
                <span># {what}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "steps":
      return (
        <ol className={s.steps}>
          {b.items.map((st) => (
            <li key={st.title} className={s.stepItem}>
              <h4 className={s.stepTitle}>{st.title}</h4>
              <Code code={st.code} lang="shell" />
              {st.creates && (
                <div className={s.creates}>
                  <span>Creates</span>
                  <ul>
                    {st.creates.map((f) => (
                      <li key={f}>
                        <code>{f}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {st.note && <p className={s.stepNote}>{st.note}</p>}
            </li>
          ))}
        </ol>
      );
    case "lifecycle":
      return (
        <ol className={s.life}>
          {b.items.map((st) => (
            <li key={st.code} className={s.lifeItem}>
              <code className={s.lifeSig}>{st.code}</code>
              <p>{st.text}</p>
              <p className={s.lifeLabel}>Developer responsibilities</p>
              <ul>
                {st.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      );
  }
}

export function DocsPage() {
  const groups: NavGroup[] = [];
  for (const d of DOCS) {
    const g = groups.find((x) => x.group === d.group);
    if (g) g.items.push({ id: d.id, nav: d.nav });
    else groups.push({ group: d.group, items: [{ id: d.id, nav: d.nav }] });
  }
  return (
    <>
      {/* The opening: what this is, and the one line that starts it. */}
      <section className={s.hero} data-header="dark" aria-labelledby="docs-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroCols}`}>
          <div className={s.heroCopy}>
            <Crumbs trail={[{ label: "Developer", href: "/developer/" }, { label: "Documentation" }]} />
            <p className="kicker">Documentation</p>
            <h1 id="docs-title" className={s.heroTitle}>
              Build, test and publish <em>Quantum Machines.</em>
            </h1>
            <p className={s.heroIntro}>Guides, setup instructions and best practices to develop, test and publish Quantum Machines.</p>
          </div>
          <div className={s.quick}>
            <p className={s.quickLabel}>Start here</p>
            <div className={s.install}>
              <code>
                <span aria-hidden="true">$ </span>pip install quantum-machine
              </code>
              <CopyButton code="pip install quantum-machine" />
            </div>
            <ul className={s.quickLinks}>
              {[groups[1].items[1], groups[1].items[2], groups[1].items[4]].map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`}>
                    {i.nav}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The reading page. */}
      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          <div className={s.layout}>
            <aside className={s.left}>
              <DocsNav groups={groups} />
            </aside>

            <article className={s.article}>
              {DOCS.map((d, n) => {
                const next = DOCS[n + 1];
                return (
                  <section key={d.id} id={d.id} className={s.topic} aria-labelledby={`${d.id}-title`}>
                    <p className={s.topicGroup}>{d.group}</p>
                    <h2 id={`${d.id}-title`} className={s.topicTitle}>
                      {d.title}
                    </h2>
                    <p className={s.topicLead}>{d.lead}</p>
                    {d.blocks.map((b, i) => (
                      <BlockView key={i} b={b} />
                    ))}
                    {next && (
                      <a href={`#${next.id}`} className={s.next}>
                        <span>Next topic</span>
                        <b>{next.title}</b>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                        </svg>
                      </a>
                    )}
                  </section>
                );
              })}
            </article>

            <aside className={s.right}>
              <div className={s.help}>
                <h2 className={s.helpTitle}>Join the developer community</h2>
                <p>Ask questions, share feedback and solve problems with other developers.</p>
                <Button href={COMMUNITY} variant="dark" size="sm" cta="Join the community" ctaLocation="docs-aside">
                  Join the community
                </Button>
              </div>
              <div className={s.help}>
                <h2 className={s.helpTitle}>Questions? Need help?</h2>
                <p>
                  {/* Too long for the column: it breaks after the @, never inside a word. */}
                  Email us at{" "}
                  <a href={`mailto:${DEV_EMAIL}`}>
                    {DEV_EMAIL.split("@")[0]}@<wbr />
                    {DEV_EMAIL.split("@")[1]}
                  </a>
                </p>
                <Link href="/developer/" className={s.helpLink}>
                  Back to the Developer Hub
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
