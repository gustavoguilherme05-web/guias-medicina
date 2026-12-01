const GUIA_IDS_POR_SLUG = {
  'tromboembolismo-pulmonar': 1,
  'guia-rapido-de-sincope-na-emergencia': 2,
  'insuficiencia-cardiaca-aguda': 3,
  'insuficiencia-cardiaca-cronica': 4,
  'sindrome-coronariana-aguda': 5,
  'manejo-inicial-e-avancado-do-choque-circulatorio': 6,
  'cardiomiopatia-hipertrofica': 7,
  'cardiomiopatia-dilatada': 8,
  'endocardite-infecciosa': 9,
  'sindrome-da-angustia-respiratoria-aguda': 10,
  'pneumonia-adquirida-na-comunidade': 11,
  'pneumonia-associada-a-ventilacao-mecanica': 12,
  'asma': 13,
  'doenca-pulmonar-obstrutiva-cronica': 14,
  'artrite-reumatoide': 15,
  'doenca-de-behcet': 16,
  'lupus-eritematoso-sistemico': 17,
  'diabetes-mellitus-2': 18,
  'dislipidemia': 19,
  'cetoacidose-diabetica': 20,
  'pseudo-obstrucao-colica': 21,
  'tuberculose': 22,
  'infeccao-do-trato-urinario': 23,
  'delirium': 24,
  'cefaleia': 25,
  'guia-de-hipertensao-da-arteria-pulmonar': 26
};

function obterSlugAtual() {
  const arquivo = window.location.pathname.split('/').pop() || '';
  return arquivo.replace(/\.html$/, '');
}

function adicionarPrescricaoCorrespondente(guiaId) {
  const corpo = document.querySelector('.artigo-corpo');
  if (!corpo || !window.PRESCRIPTION_CASES) return;

  const caso = window.PRESCRIPTION_CASES.find((item) => item.guiaId === guiaId);
  if (!caso) return;

  const chamada = document.createElement('section');
  chamada.className = 'artigo-prescricao-cta';
  chamada.innerHTML = `
    <h2>Treine a prescrição deste guia</h2>
    <p>Aplique o conteúdo deste guia em um caso clínico de prescrição.</p>
    <a href="../prescricao.html?caso=${encodeURIComponent(caso.id)}" class="btn btn-primary">
      Abrir caso: ${caso.titulo}
    </a>
  `;
  corpo.appendChild(chamada);
}

function adicionarForum(guiaId) {
  const main = document.querySelector('main.artigo-wrapper');
  if (!main || document.getElementById('forumSection')) return;

  const section = document.createElement('section');
  section.className = 'forum-section';
  section.id = 'forumSection';
  section.setAttribute('aria-labelledby', 'forumTitle');
  section.innerHTML = `
    <header class="forum-header">
      <div>
        <span class="forum-eyebrow">Comunidade PAD</span>
        <h2 id="forumTitle">Discussão da diretriz</h2>
        <p>Compartilhe dúvidas e experiências relacionadas a este guia.</p>
      </div>
    </header>
    <div class="forum-login-notice" id="forumLoginNotice" hidden>
      <p>Faça login ou cadastre-se para participar da discussão.</p>
      <a class="btn btn-primary" id="forumLoginLink" href="../login.html">Entrar ou criar conta</a>
    </div>
    <form class="forum-form" id="forumForm" hidden>
      <label for="forumMessage">Sua mensagem</label>
      <textarea id="forumMessage" name="message" rows="4" maxlength="2000"
        placeholder="Escreva sua dúvida ou contribuição..." required></textarea>
      <div class="forum-form-footer">
        <p>Não inclua nomes, dados identificáveis ou informações pessoais de pacientes.</p>
        <span id="forumCharCount">0/2000</span>
      </div>
      <button class="btn btn-primary" id="forumSubmit" type="submit">Enviar mensagem</button>
    </form>
    <p class="forum-status" id="forumStatus" role="status" aria-live="polite"></p>
    <ol class="forum-comments" id="forumComments" aria-label="Comentários desta diretriz"></ol>
  `;
  main.appendChild(section);

  if (typeof inicializarForum === 'function') {
    inicializarForum(String(guiaId));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const guiaId = GUIA_IDS_POR_SLUG[obterSlugAtual()];
  if (!guiaId) return;
  adicionarPrescricaoCorrespondente(guiaId);
  adicionarForum(guiaId);
});
