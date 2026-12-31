import Link from "@/components/ui/SiteLink";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS, STORIES } from "@/content/solutions";
import { machine } from "./machines";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import s from "./Retail.module.scss";

// Retail & E-commerce (SEO/03 Solutions/04 Retail): a shop. A bento of stock tiles in the opening;
// one stock question answered by joining three systems; the marketplace's shop machines as boxes
// on a lit shelf with their price tags, beside a customer's story as a till receipt; and the
// platform features as aisle signs. Mint is this page's accent. The machines, their prices and the
// story are real (content/catalog.ts, the Exitofresh story); every item, store and number is made up.

const p = SOLUTIONS.retail;

const STOCK: [string, number][] = [
  ["Store 12", 34],
  ["Store 18", 8],
  ["Online warehouse", 112],
];

const FRESH: [string, string, boolean][] = [
  ["Store sales export", "06:00", false],
  ["Warehouse sheet", "05:40", false],
  ["Online store export", "Yesterday 23:10", true],
];

// The question's answer: three systems write the same item, place and day their own way; the
// rules bring them to one row each. Example figures, the same as the opening's.
const SYSTEMS: { icon: IconName; name: string; cells: string[]; n: number }[] = [
  { icon: "sheet", name: "Store 12", cells: ["A-1042", "Store 12", "14 Oct"], n: 34 },
  { icon: "db", name: "Store 18", cells: ["A1042", "ST-18", "2026-10-14"], n: 8 },
  { icon: "globe", name: "Online warehouse", cells: ["a-1042", "WEB", "10/13/26"], n: 112 },
];
const TOTAL = STOCK.reduce((n, [, x]) => n + x, 0);
const RULES: [string, string][] = [
  ["Items", "Ignore dashes and capitals"],
  ["Places", "Use one list of names"],
  ["Dates", "Use one date format"],
];

// ---------- The shelf ----------
// The marketplace's shop machines, by id: names and prices come from the catalogue. Marks from
// simple-icons 16.42.0 (CC0); `view` crops one to its drawing.
const SHELF: { id: number; what: string; bg: string; mark?: string; view?: string; icon?: IconName }[] = [
  {
    id: 470,
    what: "Orders, products, customers and stock levels",
    bg: "#5e8e3e",
    mark: "M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z",
  },
  {
    id: 477,
    what: "Orders, products, customers and coupons",
    bg: "#873eff",
    view: "0 9.5 24 4.9",
    mark: "M.754 9.58a.754.754 0 00-.754.758v2.525c0 .42.339.758.758.758h3.135l1.431.799-.326-.799h2.373a.757.757 0 00.758-.758v-2.525a.757.757 0 00-.758-.758H.754zm2.709.445h.03c.065.001.124.023.179.067a.26.26 0 01.103.19.29.29 0 01-.033.16c-.13.239-.236.64-.322 1.199-.083.541-.114.965-.094 1.267a.392.392 0 01-.039.219.213.213 0 01-.176.12c-.086.006-.177-.034-.263-.124-.31-.316-.555-.788-.735-1.416-.216.425-.375.744-.478.957-.196.376-.363.568-.502.578-.09.007-.166-.069-.233-.228-.17-.436-.352-1.277-.548-2.524a.297.297 0 01.054-.222c.047-.064.116-.095.21-.102.169-.013.265.065.288.238.103.695.217 1.284.336 1.766l.727-1.387c.066-.126.15-.192.25-.199.146-.01.237.083.273.28.083.441.188.817.315 1.136.086-.844.233-1.453.44-1.828a.255.255 0 01.218-.147zm1.293.36c.056 0 .116.006.18.02.232.05.411.177.53.386.107.18.161.395.161.654 0 .343-.087.654-.26.94-.2.332-.459.5-.781.5a.88.88 0 01-.18-.022.763.763 0 01-.531-.384 1.287 1.287 0 01-.158-.659c0-.342.085-.655.258-.937.202-.333.462-.498.78-.498zm2.084 0c.056 0 .116.006.18.02.236.05.411.177.53.386.107.18.16.395.16.654 0 .343-.086.654-.259.94-.2.332-.459.5-.781.5a.88.88 0 01-.18-.022.763.763 0 01-.531-.384 1.287 1.287 0 01-.16-.659c0-.342.087-.655.26-.937.202-.333.462-.498.78-.498zm4.437.047c-.305 0-.546.102-.718.304-.173.203-.256.49-.256.856 0 .395.086.697.256.906.17.21.418.316.744.316.315 0 .559-.107.728-.316.17-.21.256-.504.256-.883s-.087-.673-.26-.879c-.176-.202-.424-.304-.75-.304zm-1.466.002a1.13 1.13 0 00-.84.326c-.223.22-.332.499-.332.838 0 .362.108.658.328.88.22.223.505.336.861.336.103 0 .22-.016.346-.052v-.54c-.117.034-.216.051-.303.051a.545.545 0 01-.422-.177c-.106-.12-.16-.278-.16-.48 0-.19.053-.348.156-.468a.498.498 0 01.397-.181c.103 0 .212.015.332.049v-.537a1.394 1.394 0 00-.363-.045zm12.414 0a1.135 1.135 0 00-.84.326c-.223.22-.332.499-.332.838 0 .362.108.658.328.88.22.223.506.336.861.336.103 0 .22-.016.346-.052v-.54c-.116.034-.216.051-.303.051a.545.545 0 01-.422-.177c-.106-.12-.16-.278-.16-.48 0-.19.053-.348.156-.468a.498.498 0 01.397-.181c.103 0 .212.015.332.049v-.537a1.394 1.394 0 00-.363-.045zm-9.598.06l-.29 2.264h.579l.156-1.559.395 1.559h.412l.379-1.555.164 1.555h.603l-.304-2.264h-.791l-.12.508c-.03.13-.06.264-.087.4l-.067.352a29.97 29.97 0 00-.258-1.26h-.771zm2.768 0l-.29 2.264h.579l.156-1.559.396 1.559h.412l.375-1.555.165 1.555h.603l-.305-2.264h-.789l-.119.508c-.03.13-.06.264-.086.4l-.066.352c-.063-.352-.15-.771-.26-1.26h-.771zm3.988 0v2.264h.611v-1.031h.012l.494 1.03h.645l-.489-1.019a.61.61 0 00.37-.552.598.598 0 00-.25-.506c-.167-.123-.394-.186-.68-.186h-.713zm3.377 0v2.264H24v-.483h-.63v-.414h.54v-.468h-.54v-.416h.626v-.483H22.76zm-4.793.004v2.264h1.24v-.483h-.627v-.416h.541v-.468h-.54v-.415h.622v-.482h-1.236zm2.025.432c.146.003.25.025.313.072.063.046.091.12.091.227 0 .156-.135.236-.404.24v-.54zm-15.22.011c-.104 0-.205.069-.301.211a1.078 1.078 0 00-.2.639c0 .096.02.2.06.303.049.13.117.198.196.215.083.016.173-.02.27-.106.123-.11.205-.273.252-.492.016-.077.023-.16.023-.246 0-.097-.02-.2-.06-.303-.05-.13-.116-.198-.196-.215a.246.246 0 00-.045-.006zm2.083 0c-.103 0-.204.069-.3.211a1.078 1.078 0 00-.2.639c0 .096.02.2.06.303.049.13.117.198.196.215.083.016.173-.02.27-.106.123-.11.205-.273.252-.492.013-.077.023-.16.023-.246 0-.097-.02-.2-.06-.303-.05-.13-.116-.198-.196-.215a.246.246 0 00-.045-.006zm4.428.006c.233 0 .354.218.354.66-.004.273-.038.46-.098.553a.293.293 0 01-.262.139.266.266 0 01-.242-.139c-.056-.093-.084-.28-.084-.562 0-.436.11-.65.332-.65Z",
  },
  { id: 212, what: "The till's daily sales report", bg: "#0f766e", icon: "trend" },
  { id: 213, what: "The till's closing report, by payment method", bg: "#1f4a63", icon: "doc" },
];
const BOXES = SHELF.map((x) => ({ ...x, ...machine(x.id) }));

const RECEIPT = ["Point of sale", "Stock", "Customers", "Loyalty program"];

export function RetailPage() {
  const [s1, s2] = p.sections;
  return (
    <>
      {/* The shared opening, with a bento of stock tiles in the picture box. */}
      <SolutionHero
        slug="retail"
        className={s.hero}
        label="Illustration: stock tiles for one made-up item. Stock at three locations, when each source was last updated (one is from yesterday), three spellings of the item's identifier matched to one, and a prepared comparison for the operations team."
        note="Illustration: a made-up item, stores and numbers"
        visual={
          <div className={s.bento}>
            <div className={`${s.tile} ${s.tStock}`}>
              <p className={s.tLabel}>
                <Icon name="table" /> Item A-1042 · stock by location
              </p>
              <div className={s.bars}>
                {STOCK.map(([name, n], i) => (
                  <div key={name} className={s.bar} style={v({ "--w": `${(n / 112) * 100}%`, "--i": i })}>
                    <span>{name}</span>
                    <span className={s.barTrack}>
                      <i />
                    </span>
                    <b>{n}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${s.tile} ${s.tFresh}`}>
              <p className={s.tLabel}>
                <Icon name="clock" /> Source last updated
              </p>
              {FRESH.map(([name, time, old]) => (
                <p key={name} className={s.freshRow} data-old={old ? "" : undefined}>
                  <span>{name}</span>
                  <b>{time}</b>
                </p>
              ))}
            </div>
            <div className={`${s.tile} ${s.tIds}`}>
              <p className={s.tLabel}>
                <Icon name="key" /> Identifiers
              </p>
              <div className={s.ids}>
                {["A-1042", "A1042", "a-1042"].map((x, i) => (
                  <span key={x} className={s.idChip} style={v({ "--i": i })}>
                    {x}
                  </span>
                ))}
              </div>
              <span className={s.idArrow}>
                <Icon name="arrow" />
              </span>
              <span className={s.idOne}>
                <Icon name="check" /> A1042
              </span>
            </div>
            <div className={`${s.tile} ${s.tCount}`}>
              <b>3</b>
              <span>locations</span>
            </div>
            <div className={`${s.tile} ${s.tOut}`}>
              <span className={s.outIcon}>
                <Icon name="users" />
              </span>
              <span>
                <b>Prepared comparison</b>
                <small>For the operations team</small>
              </span>
            </div>
          </div>
        }
      />

      {/* One question, three systems, one answer. */}
      <section className={s.joinSec} data-header="dark" data-location="retail-stock">
        <div className="container">
          <div className={s.joinHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal y={50} rotateX={0}>
            <div
              className={s.join}
              role="img"
              aria-label="Illustration: the question is how many of item A-1042 are in stock. Two stores and an online warehouse write the item, the place and the date differently. Three rules, for items, places and dates, bring them to one row per place: 34 in Store 12, 8 in Store 18 and 112 in the online warehouse, whose file is from yesterday. The total is 154."
            >
              <div className={s.ask}>
                <Icon name="search" />
                <span>
                  How many of item <b>A-1042</b> do we have, and where?
                </span>
                <i className={s.caret} />
              </div>
              <div className={s.flow}>
                <div className={s.sources}>
                  {SYSTEMS.map((x) => (
                    <div key={x.name} className={s.src}>
                      <p>
                        <Icon name={x.icon} /> {x.name}
                        <b>{x.n}</b>
                      </p>
                      <span className={s.srcCells}>
                        {x.cells.map((c) => (
                          <code key={c}>{c}</code>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
                <svg className={s.joinLines} viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 45 C 110 45, 90 150, 200 150" />
                  <path d="M0 150 L 200 150" />
                  <path d="M0 255 C 110 255, 90 150, 200 150" />
                </svg>
                <div className={s.rules}>
                  <p className={s.rulesHead}>
                    <Icon name="list" /> Your matching rules
                  </p>
                  {RULES.map(([k, r]) => (
                    <p key={k} className={s.rule}>
                      <b>{k}</b>
                      <span>{r}</span>
                    </p>
                  ))}
                </div>
                <svg className={s.joinOut} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 10 L 100 10" />
                </svg>
                <div className={s.answer}>
                  <span className={s.answerN}>
                    <b>{TOTAL}</b>
                    in stock, in {STOCK.length} places
                  </span>
                  {STOCK.map(([name, n], i) => (
                    <span key={name} className={s.answerRow} style={v({ "--w": `${(n / 112) * 100}%`, "--i": i })}>
                      <span>
                        {name}
                        {i === 2 && <em>from yesterday</em>}
                      </span>
                      <b>{n}</b>
                      <i />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <div className={s.joinNote}>
            <Note>Illustration: a made-up item, places and numbers</Note>
          </div>
        </div>
      </section>

      {/* The shelf: the shop machines, each with its price; beside it, a customer's receipt. */}
      <section className={s.shopSec} data-header="dark" data-location="retail-machines">
        <div className={`container ${s.shopGrid}`}>
          <div>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} className={s.shopBody} />
            <div className={s.shelf}>
              <ul>
                {BOXES.map((x) => (
                  <li key={x.id} style={v({ "--bg": x.bg })}>
                    <Link href={x.href} className={s.box}>
                      <span className={s.boxMark}>
                        {x.mark ? (
                          <svg viewBox={x.view ?? "0 0 24 24"} aria-hidden="true" data-mark={x.view ? "wide" : ""}>
                            <path d={x.mark} />
                          </svg>
                        ) : (
                          <Icon name={x.icon ?? "machine"} />
                        )}
                      </span>
                      <b>{x.name}</b>
                      <span>{x.what}</span>
                    </Link>
                    <span className={s.tag}>{x.price}</span>
                  </li>
                ))}
              </ul>
              <span className={s.board} data-header="light" />
            </div>
          </div>
          <Reveal y={60} rotateX={0} className={s.till}>
            <article className={s.receipt} data-header="light">
              <p className={s.recKicker}>Customer story</p>
              <h3>Exitofresh Supermarket</h3>
              <p>A growing grocery chain brings its numbers together in one place.</p>
              <ul>
                {RECEIPT.map((x) => (
                  <li key={x}>
                    {x}
                    <i />
                    <Icon name="check" />
                  </li>
                ))}
              </ul>
              <p className={s.recTotal}>
                Total <b>1 place</b>
              </p>
              <More href={STORIES.supermarket} location="retail-story" size="sm">
                Read the story
              </More>
              <span className={s.barcode} aria-hidden="true" />
            </article>
          </Reveal>
        </div>

        {/* The platform features this uses, as signs over the aisles. */}
        <div className="container">
          <ul className={s.signs}>
            {p.more.map((x) => (
              <li key={x.href}>
                <Link href={x.href}>
                  <Icon name={x.icon} />
                  <span>
                    <b>{x.label}</b>
                    {x.text}
                  </span>
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
