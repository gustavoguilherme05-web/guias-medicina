import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const flowContext = {
  window: {},
  document: {
    getElementById() {
      return null;
    },
    querySelector() {
      return null;
    }
  }
};

runInNewContext(
  readFileSync(new URL("../public/fluxo-estudo.js", import.meta.url), "utf8"),
  flowContext
);

test("the TEP study pathway links the existing guide, OSCE, and prescription exercise", () => {
  const [tep] = flowContext.window.PAD_STUDY_PATHWAYS || [];

  assert.ok(tep);
  assert.equal(tep.id, "tep");
  assert.equal(tep.specialty, "Emergência");
  assert.deepEqual(
    Array.from(Object.keys(tep.resources)),
    ["study", "practice", "prescribe"]
  );
  assert.deepEqual(
    Array.from(Object.values(tep.resources), (resource) => resource.available),
    [true, true, true]
  );
  assert.equal(
    tep.resources.study.href,
    "https://pegadiretriz.com.br/guias/tromboembolismo-pulmonar"
  );
  assert.equal(tep.resources.practice.href, "osce.html?caso=tep-diagnostico-conduta");
  assert.equal(tep.resources.prescribe.href, "prescricao.html?caso=tep-tromboembolismo-pulmonar");
});

test("the syncope study pathway links the guide, OSCE, and prescription exercise", () => {
  const syncope = (flowContext.window.PAD_STUDY_PATHWAYS || [])
    .find((pathway) => pathway.id === "sincope");

  assert.ok(syncope);
  assert.equal(syncope.name, "Síncope");
  assert.equal(syncope.specialty, "Emergência");
  assert.deepEqual(
    Array.from(Object.keys(syncope.resources)),
    ["study", "practice", "prescribe"]
  );
  assert.deepEqual(
    Array.from(Object.values(syncope.resources), (resource) => resource.available),
    [true, true, true]
  );
  assert.equal(syncope.page, "fluxo-estudo-sincope.html");
  assert.equal(syncope.resources.study.href, "guias/guia-rapido-de-sincope-na-emergencia.html");
  assert.equal(syncope.resources.practice.href, "osce.html?caso=sincope");
  assert.equal(syncope.resources.prescribe.href, "prescricao.html?caso=sincope");
});

test("the homepage lists the study flow with the other PAD tools", () => {
  const homepage = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../public/estilo.css", import.meta.url), "utf8");

  assert.match(homepage, /class="home-tool-card home-tool-study-flow"/);
  assert.match(homepage, /<h3>Fluxo de Estudo PAD<\/h3>/);
  assert.match(homepage, /href="fluxo-estudo\.html" class="home-tool-link"/);
  assert.match(styles, /\.home-tools-grid\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});

test("the TEP study-flow topic card uses the supplied background image", () => {
  const renderer = readFileSync(new URL("../public/fluxo-estudo.js", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../public/fluxo-estudo.css", import.meta.url), "utf8");

  assert.match(renderer, /study-flow-topic-card study-flow-topic-card-tep/);
  assert.match(styles, /\.study-flow-topic-card-tep\{[^}]*url\("Imagens\/tep-fluxo-background\.jpg"\)/s);
  assert.match(styles, /\.study-flow-shell\[data-study-view="topic"\]\{[^}]*url\("Imagens\/tep-fluxo-background\.jpg"\)/s);
});

test("the syncope study-flow topic card and page use the BAV image", () => {
  const renderer = readFileSync(new URL("../public/fluxo-estudo.js", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../public/fluxo-estudo.css", import.meta.url), "utf8");
  const page = readFileSync(new URL("../public/fluxo-estudo-sincope.html", import.meta.url), "utf8");

  assert.match(renderer, /study-flow-topic-card study-flow-topic-card-sincope/);
  assert.match(styles, /\.study-flow-topic-card-sincope\{[^}]*url\("Imagens\/sincope-bav2\.png"\)/s);
  assert.match(styles, /\.study-flow-shell\[data-study-view="topic"\]\[data-study-topic="sincope"\]\{[^}]*url\("Imagens\/sincope-bav2\.png"\)/s);
  assert.match(page, /data-study-view="topic" data-study-topic="sincope"/);
});
