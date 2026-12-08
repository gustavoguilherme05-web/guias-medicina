import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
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

test("the acute heart failure study pathway links its guide, OSCE, and prescription exercise", () => {
  const heartFailure = (flowContext.window.PAD_STUDY_PATHWAYS || [])
    .find((pathway) => pathway.id === "ica");

  assert.ok(heartFailure);
  assert.equal(heartFailure.name, "Insuficiência Cardíaca Aguda (ICA)");
  assert.equal(heartFailure.page, "fluxo-estudo-ica.html");
  assert.deepEqual(
    Array.from(Object.values(heartFailure.resources), (resource) => resource.available),
    [true, true, true]
  );
  assert.equal(
    heartFailure.resources.study.href,
    "guias/insuficiencia-cardiaca-aguda.html"
  );
  assert.equal(
    heartFailure.resources.practice.href,
    "osce.html?caso=icc-aguda-perfil-b"
  );
  assert.equal(
    heartFailure.resources.prescribe.href,
    "prescricao.html?caso=insuficiencia-cardiaca-aguda"
  );

  const topicPage = readFileSync(new URL("../public/fluxo-estudo-ica.html", import.meta.url), "utf8");
  const renderer = readFileSync(new URL("../public/fluxo-estudo.js", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../public/fluxo-estudo.css", import.meta.url), "utf8");
  assert.match(topicPage, /data-study-view="topic" data-study-topic="ica"/);
  assert.match(renderer, /study-flow-topic-card study-flow-topic-card-ica/);
  assert.match(styles, /\.study-flow-topic-card-ica\{[^}]*url\("Imagens\/guias\/ica-fluxo-estudo\.png"\)/s);
  assert.match(styles, /\.study-flow-shell\[data-study-view="topic"\]\[data-study-topic="ica"\]\{[^}]*url\("Imagens\/guias\/ica-fluxo-estudo\.png"\)/s);
  assert.ok(existsSync(new URL("../public/Imagens/guias/ica-fluxo-estudo.png", import.meta.url)));
});

test("the acute heart failure guide contains the requested tables and matching catalog content", () => {
  const guide = readFileSync(
    new URL("../public/guias/insuficiencia-cardiaca-aguda.html", import.meta.url),
    "utf8"
  );
  const catalog = JSON.parse(
    readFileSync(new URL("../public/dados.json", import.meta.url), "utf8")
  );
  const article = catalog.find((item) => item.id === 3);
  const articleBody = guide
    .slice(guide.indexOf("<p>A insuficiência"), guide.indexOf('<section class="guias-relacionados">'))
    .trim();

  assert.ok(article);
  assert.equal((guide.match(/<table class="guia-tabela-risco">/g) || []).length, 6);
  assert.equal((guide.match(/<figure class="guia-imagem/g) || []).length, 2);
  assert.match(guide, /Imagens\/guias\/ica-radiografia-torax\.jpg/);
  assert.match(guide, /Imagens\/guias\/ica-ecocardiograma\.jpg/);
  assert.ok(existsSync(new URL("../public/Imagens/guias/ica-radiografia-torax.jpg", import.meta.url)));
  assert.ok(existsSync(new URL("../public/Imagens/guias/ica-ecocardiograma.jpg", import.meta.url)));
  assert.match(guide, /Causas precipitantes — CHAMPIT/);
  assert.match(guide, /Classificação de Stevenson/);
  assert.doesNotMatch(guide, /COLOCAR TABELA/);
  assert.equal(article.conteudo, articleBody);
});

test("the chronic heart failure guide contains the three classifications and matching catalog content", () => {
  const guide = readFileSync(
    new URL("../public/guias/insuficiencia-cardiaca-cronica.html", import.meta.url),
    "utf8"
  );
  const catalog = JSON.parse(
    readFileSync(new URL("../public/dados.json", import.meta.url), "utf8")
  );
  const article = catalog.find((item) => item.id === 4);
  const bodyStart = guide.indexOf('<div class="artigo-corpo">') + '<div class="artigo-corpo">'.length;
  const articleBody = guide
    .slice(bodyStart, guide.indexOf('<section class="guias-relacionados">', bodyStart))
    .trim();

  assert.ok(article);
  assert.equal((guide.match(/<table class="guia-tabela-risco">/g) || []).length, 3);
  assert.match(guide, /Classificação evolutiva — ACC\/AHA/);
  assert.match(guide, /Classificação funcional — NYHA/);
  assert.match(guide, /fração de ejeção do ventrículo esquerdo \(FEVE\)/);
  assert.doesNotMatch(guide, /COLOCAR TABELA/);
  assert.equal(article.conteudo, articleBody);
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
