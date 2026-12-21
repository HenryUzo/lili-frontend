import { createElement, Fragment, type ReactNode } from "react";

const formattingTags = new Set([
  "p", "div", "br", "strong", "b", "em", "i", "u", "s", "span",
  "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "a",
  "table", "thead", "tbody", "tr", "th", "td",
]);

// Render the editor's paragraph strings as React elements, so stored rich text
// and older plain-text sections share the same display in preview and articles.
export function renderPetCareNodes(nodes: ArrayLike<Node>): ReactNode[] {
  return Array.from(nodes, (node, index) => {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1) return null;

    const element = node as HTMLElement;
    const tag = element.tagName.toLowerCase();
    const children = renderPetCareNodes(element.childNodes);
    if (!formattingTags.has(tag)) return createElement(Fragment, { key: index }, ...children);
    if (tag === "br") return createElement("br", { key: index });

    const props: { key: number; href?: string; style?: { color?: string; textAlign?: "left" | "right" | "center" | "justify" } } = { key: index };
    if (tag === "a") {
      const href = element.getAttribute("href") ?? "";
      if (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href)) props.href = href;
    }
    const color = element.style?.color;
    const alignment = element.style?.textAlign;
    if (color || ["left", "right", "center", "justify"].includes(alignment)) {
      props.style = {};
      if (color) props.style.color = color;
      if (alignment === "left" || alignment === "right" || alignment === "center" || alignment === "justify") props.style.textAlign = alignment;
    }
    return createElement(tag, props, ...children);
  });
}

export function PetCareFormattedText({ value }: { value: string }) {
  const hasFormatting = /<\/?(?:p|div|br|strong|b|em|i|u|s|span|h[2-4]|ul|ol|li|blockquote|a|table|thead|tbody|tr|th|td)(?:\s[^>]*|\/?)>/i.test(value);
  if (!hasFormatting || typeof DOMParser === "undefined") {
    return createElement("span", { style: { whiteSpace: "pre-line" } }, value);
  }

  const document = new DOMParser().parseFromString(value, "text/html");
  return createElement(Fragment, null, ...renderPetCareNodes(document.body.childNodes));
}

