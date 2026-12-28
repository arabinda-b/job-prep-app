import parse, {
  Element,
  Text,
  attributesToProps,
  domToReact,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";
import { createHighlighter } from "shiki";
import { CopyButton } from "@/components/CopyButton";
import { DoneCheckbox } from "@/components/DoneCheckbox";
import { NoteBox } from "@/components/NoteBox";

const highlighter = createHighlighter({
  themes: ["github-light", "github-dark"],
  langs: ["python"],
});

export type Heading = { id: string; label: string; problem: boolean };

function text(node: DOMNode): string {
  if (node instanceof Text) return node.data;
  if (node instanceof Element) return (node.children as DOMNode[]).map(text).join("");
  return "";
}

const elements = (node: Element) =>
  node.children.filter((child): child is Element => child instanceof Element);

const tableParts = ["table", "thead", "tbody", "tr"];

/** Turns lesson HTML from this repository into React. Never pass user input here. */
export async function renderLesson(html: string) {
  const shiki = await highlighter;
  const headings: Heading[] = [];
  let problemLabel = "";

  const options: HTMLReactParserOptions = {
    replace(node) {
      // React does not allow whitespace between table elements.
      if (node instanceof Text) {
        const parent = node.parent as Element | null;
        return parent && tableParts.includes(parent.name) && !node.data.trim() ? <></> : undefined;
      }
      if (!(node instanceof Element)) return;
      const children = node.children as DOMNode[];
      const props = attributesToProps(node.attribs);

      if (node.attribs.class === "p-num") problemLabel = text(node);

      if (node.name === "h2") {
        const id = node.attribs.id;
        const problem = (node.parent as Element | null)?.attribs?.class === "p-head";
        if (id) headings.push({ id, label: problem ? `${problemLabel}: ${text(node)}` : text(node), problem });
        return;
      }

      // Some tables have rows without a <tbody>, which the browser would add itself.
      if (node.name === "table" && elements(node).some((child) => child.name === "tr")) {
        return <table {...props}><tbody>{domToReact(children, options)}</tbody></table>;
      }

      if (node.name === "input" && node.attribs["data-key"]) {
        return <DoneCheckbox id={node.attribs.id} problem={node.attribs["data-key"]} />;
      }
      if (node.name === "textarea" && node.attribs["data-note"]) {
        return <NoteBox id={node.attribs.id} problem={node.attribs["data-note"]} />;
      }
      if (node.attribs.class === "saved") return <></>; // NoteBox has its own

      if (node.attribs.class === "codewrap") {
        const code = text(node);
        return (
          <div className="codewrap">
            <div dangerouslySetInnerHTML={{
              __html: shiki.codeToHtml(code, {
                lang: "python",
                themes: { light: "github-light", dark: "github-dark" },
                defaultColor: "light-dark()",
              }),
            }} />
            <CopyButton text={code} />
          </div>
        );
      }
    },
  };

  const content = parse(html, options);
  return { content, headings };
}
