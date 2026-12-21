import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PetCareFormattedText, renderPetCareNodes } from "../src/app/components/pet-care/PetCareFormattedText.ts";

const text = (value) => ({ nodeType: 3, textContent: value });
const element = (tagName, childNodes = [], attributes = {}) => ({
  nodeType: 1, tagName, childNodes, style: {},
  getAttribute: (name) => attributes[name] ?? null,
});

test("editor paragraphs and line breaks render as elements", () => {
  const nodes = [
    element("P", [text("First "), element("STRONG", [text("paragraph")])]),
    element("P", [text("Second"), element("BR"), text("line")]),
  ];
  const html = renderToStaticMarkup(createElement("div", null, ...renderPetCareNodes(nodes)));
  assert.equal(html, "<div><p>First <strong>paragraph</strong></p><p>Second<br/>line</p></div>");
});

test("lists and article links retain their formatting", () => {
  const nodes = [element("UL", [
    element("LI", [text("Read "), element("A", [text("more")], { href: "/urgent-care" })]),
  ])];
  const html = renderToStaticMarkup(createElement("div", null, ...renderPetCareNodes(nodes)));
  assert.equal(html, '<div><ul><li>Read <a href="/urgent-care">more</a></li></ul></div>');
});

test("legacy plain text remains readable", () => {
  const html = renderToStaticMarkup(createElement(PetCareFormattedText, { value: "First line\nSecond line" }));
  assert.equal(html, '<span style="white-space:pre-line">First line\nSecond line</span>');
});

