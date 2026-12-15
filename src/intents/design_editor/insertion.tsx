import { useRef, useState } from "react";
import { useIntl } from "react-intl";
import { Button, CheckboxGroup, Rows } from "@canva/app-ui-kit";
import { useFeatureSupport } from "@canva/app-hooks";
import { addPage, getDesignMetadata } from "@canva/design";
import { ui, type Challenge } from "./catalog";
import { documents, renderPage, type Sheet } from "./documents";

export function Insertion({
  challenge,
  busy,
  setBusy,
}: {
  challenge: Challenge;
  busy: boolean;
  setBusy: (value: boolean) => void;
}) {
  const intl = useIntl(),
    f = intl.formatMessage;
  const supported = useFeatureSupport()(addPage);
  const [selected, setSelected] = useState<Sheet[]>([...documents]);
  const [message, setMessage] = useState("");
  const lock = useRef(false);
  async function insert() {
    if (lock.current || !supported || !selected.length) return;
    lock.current = true;
    setBusy(true);
    setMessage("");
    const remaining = documents.filter((key) => selected.includes(key));
    try {
      if (!(await getDesignMetadata()).defaultPageDimensions) {
        setMessage(f(ui.unsupported));
        return;
      }
      for (const key of [...remaining]) {
        await addPage(renderPage(key, challenge, intl));
        remaining.shift();
      }
      setMessage(f(ui.success, { n: selected.length }));
    } catch {
      setSelected(remaining);
      setMessage(f(ui.error));
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <Rows spacing="1u">
      <CheckboxGroup
        options={documents.map((value) => ({ value, label: f(ui[value]) }))}
        value={selected}
        onChange={(values) => {
          setSelected(documents.filter((key) => values.includes(key)));
          setMessage("");
        }}
        disabled={busy}
      />
      <Button
        stretch
        variant="primary"
        loading={busy}
        disabled={!supported || busy || !selected.length}
        onClick={insert}
      >
        {f(ui.add)}
      </Button>
      <div role="status">
        {!supported ? f(ui.unsupported) : busy ? f(ui.busy) : message}
      </div>
    </Rows>
  );
}
