import type { ReactNode } from "react";
import type { Lang } from "@/content/docs";
import s from "./Docs.module.scss";

// A small highlighter for the documentation's code: comments, strings, keywords, numbers, and in
// shell commands the command, its flags and <placeholders>. Runs on the server; no library.

const PY =
  /(#[^\n]*)|("""[\s\S]*?"""|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*')|\b(from|import|class|def|try|except|finally|if|not|return|with|as|for|in|while|yield|None|True|False)\b|\b(self|print|open|super)\b|\b(\d+)\b|(<[a-z_]+>)/g;
const JSON_RE = /(#[^\n]*)|("(?:\\.|[^"\\\n])*")(\s*:)?|\b(True|False|None|true|false|null)\b|\b(\d+)\b|(<[a-z_]+>)/g;
const SH = /(^|\n)(\s*)(quantum|pip|git)\b|(\s--?[\w-]+)|(<[a-z_]+>)/g;

export function highlight(code: string, lang: Lang): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  const push = (text: string, cls?: string) => {
    if (!text) return;
    out.push(
      cls ? (
        <span key={k++} className={cls}>
          {text}
        </span>
      ) : (
        text
      ),
    );
  };
  if (lang === "text") return [code];
  const re = lang === "python" ? PY : lang === "json" ? JSON_RE : SH;
  re.lastIndex = 0;
  for (const m of code.matchAll(re)) {
    push(code.slice(last, m.index));
    if (lang === "python") {
      const [, com, str, kw, builtin, num, ph] = m;
      if (com) push(com, s.tkCom);
      else if (str) push(str, s.tkStr);
      else if (kw) push(kw, s.tkKw);
      else if (builtin) push(builtin, s.tkFn);
      else if (num) push(num, s.tkNum);
      else if (ph) push(ph, s.tkPh);
    } else if (lang === "json") {
      const [, com, str, colon, lit, num, ph] = m;
      if (com) push(com, s.tkCom);
      else if (str) {
        push(str, colon ? s.tkKey : s.tkStr);
        push(colon);
      } else if (lit) push(lit, s.tkKw);
      else if (num) push(num, s.tkNum);
      else if (ph) push(ph, s.tkPh);
    } else {
      const [, nl, indent, cmd, flag, ph] = m;
      if (cmd) {
        push(nl);
        push(indent);
        push(cmd, s.tkKw);
      } else if (flag) push(flag, s.tkFn);
      else if (ph) push(ph, s.tkPh);
    }
    last = (m.index ?? 0) + m[0].length;
  }
  push(code.slice(last));
  return out;
}
