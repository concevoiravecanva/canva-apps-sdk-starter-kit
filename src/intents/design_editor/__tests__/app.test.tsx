import { useFeatureSupport } from "@canva/app-hooks";
import { addPage, getDesignMetadata } from "@canva/design";
import { fireEvent, screen } from "@testing-library/react";
import { createIntl } from "react-intl";
import { App } from "../app";
import { challenges } from "../catalog";
import { documents, renderPage } from "../documents";
import { renderInTestProvider } from "../../../utils/test_render";
jest.mock("@canva/app-hooks");
beforeEach(() => {
  jest.resetAllMocks();
  jest.mocked(useFeatureSupport).mockReturnValue(() => true);
  jest.mocked(getDesignMetadata).mockResolvedValue({
    pageMetadata: [],
    durationInSeconds: 0,
    defaultPageDimensions: { width: 794, height: 1123 },
  });
});
function click(name: RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}
function start() {
  renderInTestProvider(<App />);
  click(/impossible piece/i);
}
it("filters and restores the list", () => {
  renderInTestProvider(<App />);
  expect(screen.getAllByRole("button")).toHaveLength(12);
  const [age, theme] = screen.getAllByRole("combobox");
  if (!age || !theme) throw Error();
  fireEvent.change(age, { target: { value: "16+" } });
  screen.getByText(/No challenges/);
  fireEvent.change(age, { target: { value: "6–7" } });
  fireEvent.change(theme, { target: { value: "Logic" } });
  click(/impossible piece/i);
  fireEvent.click(screen.getByRole("tab", { name: /Adult/ }));
  screen.getByText(/Spatial reasoning/);
  fireEvent.click(screen.getByRole("tab", { name: /Materials/ }));
  screen.getByText("Grid");
  click(/All challenges/);
  expect(screen.getAllByRole("button")).toHaveLength(1);
});
it("adds just the selection", async () => {
  start();
  fireEvent.click(screen.getByText("Adult guide"));
  click(/Add to design/);
  await screen.findByText("3 pages added.");
  expect(jest.mocked(addPage).mock.calls.map(([p]) => p?.title)).toEqual([
    "Child challenge card",
    "Printable materials",
    "Rules sheet",
  ]);
});
it("resumes after a failed page", async () => {
  start();
  jest
    .mocked(addPage)
    .mockResolvedValueOnce({ type: "absolute", id: "a" } as Awaited<
      ReturnType<typeof addPage>
    >)
    .mockRejectedValueOnce(Error());
  click(/Add to design/);
  await screen.findByText(/Could not add/);
  click(/Add to design/);
  await screen.findByText("3 pages added.");
  expect(addPage).toHaveBeenCalledTimes(5);
});
it("blocks unsupported designs", () => {
  jest.mocked(useFeatureSupport).mockReturnValue(() => false);
  start();
  screen.getByText(/Open a design/);
  click(/Add to design/);
  expect(addPage).not.toHaveBeenCalled();
});
it("renders every sheet within A4 bounds", () => {
  const intl = createIntl({ locale: "en" });
  for (const challenge of challenges)
    for (const kind of documents) {
      const page = renderPage(kind, challenge, intl);
      for (const el of page.elements) {
        expect(el.top).toBeGreaterThanOrEqual(0);
        expect(
          el.top +
            (el.type === "shape" && "height" in el ? Number(el.height) : 25),
        ).toBeLessThan(1123);
      }
    }
});
it("waits for the SDK and prevents duplicate submissions", async () => {
  start();
  let finish = () => {};
  const pending = new Promise<void>((resolve) => {
    finish = resolve;
  });
  jest.mocked(getDesignMetadata).mockImplementationOnce(async () => {
    await pending;
    return {
      pageMetadata: [],
      durationInSeconds: 0,
      defaultPageDimensions: { width: 794, height: 1123 },
    };
  });
  const button = screen.getByRole("button", { name: /Add to design/ });
  fireEvent.click(button);
  fireEvent.click(button);
  expect(getDesignMetadata).toHaveBeenCalledTimes(1);
  expect(screen.queryByText(/pages added/)).toBeNull();
  finish();
  await screen.findByText("4 pages added.");
  expect(addPage).toHaveBeenCalledTimes(4);
});
it("does not insert pages in unbounded designs", async () => {
  jest
    .mocked(getDesignMetadata)
    .mockResolvedValue({ pageMetadata: [], durationInSeconds: 0 });
  start();
  click(/Add to design/);
  await screen.findByText(/Open a design/);
  expect(addPage).not.toHaveBeenCalled();
});
