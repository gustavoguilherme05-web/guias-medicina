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

test("the homepage lists the study flow with the other PAD tools", () => {
  const homepage = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../public/estilo.css", import.meta.url), "utf8");

  assert.match(homepage, /class="home-tool-card home-tool-study-flow"/);
  assert.match(homepage, /<h3>Fluxo de Estudo PAD<\/h3>/);
  assert.match(homepage, /href="fluxo-estudo\.html" class="home-tool-link"/);
  assert.match(styles, /\.home-tools-grid\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});
