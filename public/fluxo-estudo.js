(() => {
  const stages = [
    {
      id: 'study',
      step: 'Etapa 1 — Estude',
      title: 'Guia de estudo',
      description: 'Compreenda a doença, o raciocínio diagnóstico e as recomendações das diretrizes.',
      action: 'Acessar guia',
      icon: 'book'
    },
    {
      id: 'practice',
      step: 'Etapa 2 — Pratique',
      title: 'Treinamento OSCE',
      description: 'Aplique seu conhecimento em um cenário clínico simulado.',
      action: 'Acessar OSCE',
      icon: 'stethoscope'
    },
    {
      id: 'prescribe',
      step: 'Etapa 3 — Execute',
      title: 'Treino de prescrição',
      description: 'Pratique a elaboração de uma prescrição adequada ao cenário clínico.',
      action: 'Acessar treino',
      icon: 'clipboard'
    }
  ];

  const pathways = [
    {
      id: 'tep',
      name: 'Tromboembolismo Pulmonar (TEP)',
      specialty: 'Emergência',
      description: 'Conecte o estudo do TEP à estratificação de risco, à conduta inicial e à prática de prescrição.',
      page: 'fluxo-estudo-tep.html',
      resources: {
        study: {
          available: true,
          href: 'https://pegadiretriz.com.br/guias/tromboembolismo-pulmonar'
        },
        practice: {
          available: true,
          href: 'osce.html?caso=tep-diagnostico-conduta'
        },
        prescribe: {
          available: true,
          href: 'prescricao.html?caso=tep-tromboembolismo-pulmonar'
        }
      }
    },
    {
      id: 'sincope',
      name: 'Síncope',
      specialty: 'Emergência',
      description: 'Integre o estudo da síncope à avaliação de risco, ao reconhecimento de causas cardíacas e à tomada de decisão na emergência.',
      page: 'fluxo-estudo-sincope.html',
      resources: {
        study: {
          available: true,
          href: 'guias/guia-rapido-de-sincope-na-emergencia.html'
        },
        practice: {
          available: true,
          href: 'osce.html?caso=sincope'
        },
        prescribe: {
          available: true,
          href: 'prescricao.html?caso=sincope'
        }
      }
    },
    {
      id: 'ica',
      name: 'Insuficiência Cardíaca Aguda (ICA)',
      specialty: 'Cardiologia · Emergência',
      description: 'Estude a abordagem da insuficiência cardíaca aguda, classifique congestão e perfusão e pratique o atendimento de emergência no OSCE.',
      page: 'fluxo-estudo-ica.html',
      resources: {
        study: {
          available: true,
          href: 'guias/insuficiencia-cardiaca-aguda.html'
        },
        practice: {
          available: true,
          href: 'osce.html?caso=icc-aguda-perfil-b'
        },
        prescribe: {
          available: true,
          href: 'prescricao.html?caso=insuficiencia-cardiaca-aguda'
        }
      }
    }
  ];

  window.PAD_STUDY_PATHWAYS = pathways;

  const content = document.getElementById('studyFlowContent');
  const view = document.querySelector('[data-study-view]');
  if (!content || !view) return;

  const iconPaths = {
    book: {
      path: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z'
    },
    stethoscope: {
      path: 'M6 3v5a4 4 0 0 0 8 0V3M6 5H5a2 2 0 0 0-2 2v1a7 7 0 0 0 14 0V7a2 2 0 0 0-2-2h-1M10 12v2a4 4 0 0 0 8 0v-1',
      circle: { cx: 18, cy: 11, r: 1.5 }
    },
    clipboard: {
      path: 'M9 4h6a1 1 0 0 1 1 1v2H8V5a1 1 0 0 1 1-1ZM6 6H4v15h16V6h-2M8 12h8M8 16h8M8 19h4'
    }
  };

  function createIcon(name) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const definition = iconPaths[name];
    const path = document.createElementNS(namespace, 'path');
    path.setAttribute('d', definition.path);
    svg.appendChild(path);
    if (definition.circle) {
      const circle = document.createElementNS(namespace, 'circle');
      Object.entries(definition.circle).forEach(([attribute, value]) => {
        circle.setAttribute(attribute, String(value));
      });
      svg.appendChild(circle);
    }
    return svg;
  }

  function getAvailability(pathway, stage) {
    const resource = pathway.resources[stage.id];
    return hasResource(pathway, stage) ? 'Disponível' : 'Em desenvolvimento';
  }

  function hasResource(pathway, stage) {
    const resource = pathway.resources[stage.id];
    return Boolean(resource?.available && resource.href);
  }

  function renderCatalog() {
    const heading = document.createElement('header');
    heading.className = 'study-flow-heading';
    const eyebrow = document.createElement('span');
    eyebrow.className = 'study-flow-eyebrow';
    eyebrow.textContent = 'CAMINHO INTEGRADO DE APRENDIZAGEM';
    const title = document.createElement('h1');
    title.textContent = 'Aprenda. Pratique. Prescreva.';
    const intro = document.createElement('p');
    intro.textContent = 'Um caminho integrado para transformar o estudo das diretrizes médicas em raciocínio e prática clínica.';
    heading.append(eyebrow, title, intro);

    const topicList = document.createElement('section');
    topicList.className = 'study-flow-topics';
    topicList.setAttribute('aria-label', 'Temas disponíveis');

    pathways.forEach((pathway) => {
      const card = document.createElement('article');
      card.className = pathway.id === 'tep'
        ? 'study-flow-topic-card study-flow-topic-card-tep'
        : pathway.id === 'sincope'
          ? 'study-flow-topic-card study-flow-topic-card-sincope'
          : pathway.id === 'ica'
            ? 'study-flow-topic-card study-flow-topic-card-ica'
            : 'study-flow-topic-card';

      const meta = document.createElement('div');
      meta.className = 'study-flow-topic-meta';
      const specialty = document.createElement('span');
      specialty.className = 'study-flow-specialty';
      specialty.textContent = pathway.specialty;
      const availableCount = stages.filter((stage) => hasResource(pathway, stage)).length;
      const availability = document.createElement('span');
      availability.className = 'study-flow-availability';
      availability.textContent = `${availableCount} de ${stages.length} etapas disponíveis`;
      meta.append(specialty, availability);

      const title = document.createElement('h2');
      title.textContent = pathway.name;
      const description = document.createElement('p');
      description.textContent = pathway.description;

      const stageStatus = document.createElement('ul');
      stageStatus.className = 'study-flow-steps-status';
      stages.forEach((stage) => {
        const row = document.createElement('li');
        const label = document.createElement('strong');
        label.textContent = stage.step.split(' — ')[1];
        const status = document.createElement('span');
        status.textContent = getAvailability(pathway, stage);
        row.append(label, status);
        stageStatus.appendChild(row);
      });

      const link = document.createElement(pathway.page ? 'a' : 'span');
      link.className = 'study-flow-topic-link';
      if (pathway.page) {
        link.href = pathway.page;
        link.textContent = 'Ver o fluxo deste tema';
      } else {
        link.setAttribute('aria-disabled', 'true');
        link.classList.add('is-unavailable');
        link.textContent = 'Em breve';
      }
      card.append(meta, title, description, stageStatus, link);
      topicList.appendChild(card);
    });

    content.replaceChildren(heading, topicList);
  }

  function renderTopic() {
    const pathway = pathways.find((item) => item.id === view.dataset.studyTopic);
    if (!pathway) {
      const back = document.createElement('a');
      back.className = 'study-flow-back';
      back.href = 'fluxo-estudo.html';
      back.textContent = '← Todos os temas';
      const message = document.createElement('p');
      message.className = 'study-flow-empty';
      message.textContent = 'Este fluxo ainda não está disponível.';
      content.replaceChildren(back, message);
      return;
    }

    const back = document.createElement('a');
    back.className = 'study-flow-back';
    back.href = 'fluxo-estudo.html';
    back.textContent = '← Todos os temas';

    const heading = document.createElement('header');
    heading.className = 'study-flow-topic-heading';
    const eyebrow = document.createElement('span');
    eyebrow.className = 'study-flow-eyebrow';
    eyebrow.textContent = pathway.specialty;
    const title = document.createElement('h1');
    title.textContent = pathway.name;
    const intro = document.createElement('p');
    intro.textContent = pathway.description;
    heading.append(eyebrow, title, intro);

    const stageGrid = document.createElement('section');
    stageGrid.className = 'study-flow-stage-grid';
    stageGrid.setAttribute('aria-label', 'Etapas do fluxo de estudo');

    stages.forEach((stage) => {
      const resource = pathway.resources[stage.id];
      const available = hasResource(pathway, stage);
      const card = document.createElement('article');
      card.className = 'study-flow-stage';

      const top = document.createElement('div');
      top.className = 'study-flow-stage-top';
      const icon = document.createElement('span');
      icon.className = 'study-flow-icon';
      icon.appendChild(createIcon(stage.icon));
      const stepLabel = document.createElement('span');
      stepLabel.className = 'study-flow-stage-step';
      stepLabel.textContent = stage.step;
      top.append(icon, stepLabel);

      const title = document.createElement('h2');
      title.textContent = stage.title;
      const description = document.createElement('p');
      description.textContent = stage.description;
      const status = document.createElement('span');
      status.className = 'study-flow-stage-status';
      status.textContent = available ? 'Disponível' : 'Em desenvolvimento';

      let action;
      if (available) {
        action = document.createElement('a');
        action.href = resource.href;
      } else {
        action = document.createElement('span');
        action.setAttribute('aria-disabled', 'true');
      }
      action.classList.add('study-flow-action');
      if (!available) action.classList.add('is-unavailable');
      action.textContent = available ? stage.action : 'Em breve';
      card.append(top, title, description, status, action);
      stageGrid.appendChild(card);
    });

    content.replaceChildren(back, heading, stageGrid);
  }

  if (view.dataset.studyView === 'catalog') {
    renderCatalog();
  } else if (view.dataset.studyView === 'topic') {
    renderTopic();
  }
})();
