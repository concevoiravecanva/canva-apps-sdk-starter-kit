import {
  Button,
  Rows,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "@canva/app-ui-kit";
import { useState, useRef, useEffect } from "react";
import { useIntl } from "react-intl";
import * as styles from "styles/components.css";
import {
  ages,
  challenges,
  colors,
  info,
  parts,
  range,
  sections,
  ui,
  type Challenge,
  type Theme,
} from "./catalog";
import { geometry } from "./materials";
import { Insertion } from "./insertion";

const paths = {
  Logic:
    "M12 2V22 M2 12H22 M8 6L12 2L16 6 M8 18L12 22L16 18 M6 8L2 12L6 16 M18 8L22 12L18 16",
  Economy: "M3 7H21L16 2 M21 17H3L8 22",
  Cooperation:
    "M2 21V18Q2 14 8 14T14 18V21 M17 14Q22 14 22 19V21 M5 7A3 3 0 1 0 11 7A3 3 0 1 0 5 7 M16 4A3 3 0 0 1 16 10",
  Justice:
    "M12 2V21 M6 21H18 M3 6H21 M6 6L2 15Q6 19 10 15Z M18 6L14 15Q18 19 22 15Z",
  Information: "M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22Z M9 2V19 M15 5V22",
  Systems:
    "M9 2H15V8H9Z M2 16H8V22H2Z M16 16H22V22H16Z M12 8V12 M5 16V12H19V16",
  brand: "M2 21L12 3L22 21L12 16Z M12 3V16",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <span
      className={styles.banner}
      style={{ backgroundColor: name === "brand" ? "#263F56" : colors[name] }}
    >
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d={paths[name]} />
      </svg>
    </span>
  );
}
function Detail({ c, back }: { c: Challenge; back: () => void }) {
  const intl = useIntl(),
    f = intl.formatMessage;
  const [busy, setBusy] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <Rows spacing="2u">
      <Button variant="tertiary" onClick={back} disabled={busy}>
        {f(ui.back)}
      </Button>
      <Icon name={c.theme} />
      <div>
        <small>{f(ui[c.theme])}</small>
        <h1 ref={title} tabIndex={-1}>
          {f(c.title)}
        </h1>
        {f(ui.details, info(intl, c))}
      </div>
      <Tabs defaultActiveId="child">
        <TabList align="stretch">
          {(["child", "adult", "materials"] as const).map((key) => (
            <Tab id={key} key={key}>
              {f(ui[key])}
            </Tab>
          ))}
        </TabList>
        <TabPanels>
          <TabPanel id="child">
            <p>{f(c.story)}</p>
            <h2>{f(ui.task)}</h2>
            <p>{f(c.task)}</p>
          </TabPanel>
          <TabPanel id="adult">
            {sections(c).map(
              ([label, ...body]) =>
                label && (
                  <section key={f(label)}>
                    <h2>{f(label)}</h2>
                    {body.map((line) => (
                      <p key={f(line)}>{f(line)}</p>
                    ))}
                  </section>
                ),
            )}
          </TabPanel>
          <TabPanel id="materials">
            {c.materials.map((key) => {
              const { pieces, height } = geometry(key);
              return (
                <section key={key}>
                  <h2>{f(parts[key])}</h2>
                  <svg
                    aria-hidden="true"
                    width="100%"
                    viewBox={`-5 -5 670 ${height + 10}`}
                  >
                    {pieces.map((p, i) => (
                      <path
                        key={i}
                        transform={`translate(${p.x} ${p.y}) scale(${p.w / 100} ${p.h / 100})`}
                        d={p.d}
                        fill={p.solid ? "currentColor" : "none"}
                        stroke="currentColor"
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  </svg>
                </section>
              );
            })}
          </TabPanel>
        </TabPanels>
      </Tabs>
      <h2>{f(ui.choose)}</h2>
      <Insertion challenge={c} busy={busy} setBusy={setBusy} />
    </Rows>
  );
}

export function App() {
  const intl = useIntl(),
    f = intl.formatMessage;
  const [age, setAge] = useState(""),
    [theme, setTheme] = useState("");
  const [active, open] = useState<Challenge>();
  const last = useRef("");
  const matches = challenges.filter(
    (c) => (!age || age === c.age) && (!theme || theme === c.theme),
  );
  useEffect(() => {
    if (!active && last.current)
      document.getElementById(last.current)?.querySelector("button")?.focus();
  }, [active]);
  return (
    <main className={styles.scrollContainer} key={active?.id}>
      {active ? (
        <Detail c={active} back={() => open(undefined)} />
      ) : (
        <Rows spacing="2u">
          <header className={styles.brand}>
            <Icon name={"brand" as const} />
            <div>
              <h1>{f(ui.brand)}</h1>
              {f(ui.tagline)}
            </div>
          </header>
          <div className={styles.grid}>
            <label>
              {f(ui.age)}
              <select value={age} onChange={(e) => setAge(e.target.value)}>
                <option value="">{f(ui.allAge)}</option>
                {ages.map((a) => (
                  <option value={a} key={a}>
                    {range(intl, a)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {f(ui.theme)}
              <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                <option value="">{f(ui.allTheme)}</option>
                {(Object.keys(colors) as Theme[]).map((t) => (
                  <option key={t} value={t}>
                    {f(ui[t])}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!matches.length && <p role="status">{f(ui.empty)}</p>}
          <div className={styles.grid}>
            {matches.map((c) => (
              <div className={styles.card} key={c.id} id={c.id}>
                <Icon name={c.theme} />
                <small>{f(ui[c.theme])}</small>
                <strong>{f(c.title)}</strong>
                <small>{info(intl, c).age}</small>
                <Button
                  variant="tertiary"
                  ariaLabel={intl.formatMessage(ui.cardName, {
                    title: f(c.title),
                    category: f(ui[c.theme]),
                    age: info(intl, c).age,
                  })}
                  onClick={() => {
                    last.current = c.id;
                    open(c);
                  }}
                />
              </div>
            ))}
          </div>
        </Rows>
      )}
    </main>
  );
}
