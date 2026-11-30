// ============================================================
// CERTIFICATES.JS — Renderiza os certificados em cards compactos
// ============================================================

// Monta filtros e cards; depende de ICONES, vincularAcordeao e abrirLightbox (Ui.js).
function initCertificates() {
    const container = document.getElementById('certificates-container');
    if (!container) return;

    // Categorias de filtro; Análise de Dados vem primeiro para ficar em foco e "Todos" fica por último.
    const categories = [
        { id: 'dados', label: 'Análise de Dados' },
        { id: 'db', label: 'Banco de Dados' },
        { id: 'dev', label: 'Desenvolvimento' },
        { id: 'ia', label: 'IA' },
        { id: 'pessoas', label: 'Gestão de Pessoas' },
        { id: 'todos', label: 'Todos' },
    ];

    // Lista ordenada por relevância para o objetivo atual (dados e BI primeiro).
    const certificates = [
        // ============ Intensivão de Power BI — Hashtag Treinamentos ============
        {
            category: 'dados',
            title: 'Intensivão de Power BI',
            issuer: 'Hashtag Treinamentos',
            meta: '8 horas · Concluído em 01/10/2026',
            focus: ['Power BI', 'Dashboards', 'DAX', 'Power Query'],
            tone: 'sky',
            image: 'assets/certificados/intensivo_HASHTAG_Power BI.png',
            summary: 'Curso intensivo de Power BI, focado em transformar dados brutos em painéis claros para apoiar a tomada de decisão.',
            bullets: [
                {
                    title: 'Tratamento de dados',
                    text: 'Importação e preparação de bases com Power Query para deixar os dados prontos para análise.',
                },
                {
                    title: 'Medidas e cálculos',
                    text: 'Criação de indicadores com DAX para responder perguntas de negócio.',
                },
                {
                    title: 'Dashboards',
                    text: 'Construção de painéis interativos com gráficos, filtros e visão executiva dos resultados.',
                },
            ],
        },

        // ============ Database Foundations — Oracle Academy ============
        {
            category: 'db',
            title: 'Database Foundations (Português)',
            issuer: 'Oracle Academy / CEUB',
            meta: 'Concluído em 23/11/2026 · Carga recomendada: 90 horas · 12 semanas',
            focus: ['SQL', 'Modelagem', 'ERD', 'Oracle SQL Developer Data Modeler'],
            tone: 'sky',
            image: 'assets/certificados/oracle_database_foundations.png',
            summary: 'Award of Completion da Oracle Academy pela conclusão de todo o curso. Apresenta os conceitos do banco de dados relacional, da terminologia à modelagem de dados, criação e mapeamento de Diagramas Entidade-Relacionamento (ERDs) e uso de SQL para interagir com o banco.',
            bullets: [
                {
                    title: 'Modelagem de Dados',
                    text: 'Bancos de dados e modelagem, criação de ERDs e refinamento do modelo de dados (seções 2 e 3).',
                },
                {
                    title: 'Oracle SQL Developer Data Modeler',
                    text: 'Ferramenta usada para criar os ERDs e mapear o modelo lógico para o modelo físico (seções 4 e 5).',
                },
                {
                    title: 'Introdução ao SQL',
                    text: 'Uso da Structured Query Language para interagir com um banco de dados relacional (seção 6).',
                },
                {
                    title: 'Avaliações',
                    text: 'Exame intermediário (S1-S3), exame final (S4-S6) e exame final cumulativo (S1-S6).',
                },
            ],
        },

        // ============ Solve It with SQL — Oracle Academy ============
        {
            category: 'db',
            title: 'Solve It with SQL (Português)',
            issuer: 'Oracle Academy / CEUB',
            meta: 'Concluído em 23/11/2026 · Carga recomendada: 25 horas · 5 semanas',
            focus: ['SQL', 'Junções (JOIN)', 'Oracle APEX', 'Design de Banco de Dados'],
            tone: 'sky',
            image: 'assets/certificados/oracle_solve_it_with_sql.png',
            summary: 'Certificate of Attendance da Oracle Academy. Curso prático que prepara o Oracle Application Express (APEX), introduz o SQL e trabalha a manipulação de banco de dados até a construção de um aplicativo APEX.',
            bullets: [
                {
                    title: 'Oracle APEX',
                    text: 'Preparação do ambiente do Oracle Application Express, ferramenta de desenvolvimento, implantação e manutenção de aplicativos web.',
                },
                {
                    title: 'Introdução ao SQL e junções',
                    text: 'Consultas SQL e junções para combinar dados de várias tabelas.',
                },
                {
                    title: 'Design do Banco de Dados',
                    text: 'Estruturação de tabelas e relacionamentos antes de montar a solução.',
                },
                {
                    title: 'Aplicativo APEX',
                    text: 'Lição final: resolver um problema real construindo um aplicativo no APEX.',
                },
            ],
        },

        // ============ CC50 — Harvard ============
        {
            category: 'dev',
            title: 'CC50 — Harvard (em português)',
            issuer: 'Harvard / Fundação Estudar',
            meta: '15 módulos · 90 aulas · Online e gratuito',
            focus: ['C', 'Python', 'SQL', 'JavaScript', 'HTML & CSS', 'Flask'],
            tone: 'ember',
            image: 'assets/certificados/cc50.png',
            summary: 'Versão em português do CS50 de Harvard. O curso mais completo que já fiz: 15 módulos que vão do Scratch ao Flask, com projetos práticos em cada etapa e um projeto final para o portfólio.',
            bullets: [
                {
                    title: 'Módulo 0 — Scratch',
                    text: 'Introdução à lógica de programação com blocos visuais.',
                },
                {
                    title: 'Módulo 1 ao 5 — C, Arrays, Algoritmos, Memória, Estruturas de Dados',
                    text: 'Fundamentos pesados de ciência da computação: loops, ponteiros, ordenação, alocação dinâmica, listas ligadas e árvores.',
                },
                {
                    title: 'Módulo 6 — Python',
                    text: 'De C para Python: scripts, funções, manipulação de arquivos e bibliotecas.',
                },
                {
                    title: 'Módulo 6.5 — Inteligência Artificial',
                    text: 'Fundamentos de IA e como modelos como ChatGPT funcionam por dentro.',
                },
                {
                    title: 'Módulo 7 — SQL',
                    text: 'Banco de dados relacional: consultas, filtros, joins e modelagem.',
                },
                {
                    title: 'Módulo 8 — HTML, CSS e JavaScript',
                    text: 'Desenvolvimento web front-end: estrutura, estilo e interatividade.',
                },
                {
                    title: 'Módulo 9 — Flask',
                    text: 'Back-end com Python: rotas, templates, formulários e APIs.',
                },
                {
                    title: 'Módulo 10 — Ética',
                    text: 'Reflexão sobre responsabilidade, privacidade e o impacto social da tecnologia.',
                },
            ],
        },

        // ============ Fluência em IA — Anthropic ============
        {
            category: 'ia',
            title: 'Fluência em IA',
            issuer: 'Anthropic',
            meta: 'Engenharia de Prompt · Uso Estratégico · Safety',
            focus: ['Claude', 'Prompt Engineering', 'APIs de IA', 'Safety'],
            tone: 'orchid',
            image: 'assets/certificados/fluencia_em_IA_Anthropic.png',
            summary: 'Certificação oficial da Anthropic com foco em uso profissional e seguro de modelos de IA generativa, alinhada com a prática real em automação de atendimento.',
            bullets: [
                {
                    title: 'Domínio do Claude',
                    text: 'Uso avançado do modelo Claude em tarefas de análise, criação de conteúdo e automação de processos.',
                },
                {
                    title: 'Engenharia de Prompt',
                    text: 'Técnicas para escrever instruções eficazes que melhoram drasticamente a qualidade das respostas dos modelos.',
                },
                {
                    title: 'Uso Estratégico de IA',
                    text: 'Como integrar IA em fluxos de trabalho reais com foco em produtividade, segurança e ética.',
                },
                {
                    title: 'Segurança e Confiabilidade',
                    text: 'Boas práticas para evitar alucinações, vieses e uso inadequado dos modelos em produção.',
                },
            ],
        },

        // ============ HTML, CSS, JavaScript e Figma ============
        {
            category: 'dev',
            title: 'HTML, CSS, JavaScript e Figma',
            issuer: 'Formação Front-end + Design',
            meta: 'Interfaces · UX/UI · Responsivo',
            focus: ['HTML', 'CSS', 'JavaScript', 'Figma'],
            tone: 'ember',
            image: 'assets/certificados/html-css-figma.png',
            summary: 'Curso que combina design visual com programação front-end — a formação mais comum para quem quer dominar a criação de interfaces, exatamente a área explorada nos meus projetos.',
            bullets: [
                {
                    title: 'Design e Prototipagem (Figma)',
                    text: 'Layouts, protótipos interativos e design systems para planejar a experiência do usuário antes de programar.',
                },
                {
                    title: 'Estrutura e Estilo (HTML e CSS)',
                    text: 'Estrutura semântica e estilização moderna com Flexbox e Grid, com layout responsivo para celulares.',
                },
                {
                    title: 'Interatividade (JavaScript)',
                    text: 'Interações, animações e funcionalidades dinâmicas que respondem ao usuário.',
                },
                {
                    title: 'Ferramentas de Publicação',
                    text: 'Git e GitHub para versionamento e Vite para iniciar projetos modernos, integrando o design do Figma ao código final.',
                },
            ],
        },

        // ============ Vice-Representante de Turma — CEUB ============
        {
            category: 'pessoas',
            title: 'Vice-Representante de Turma',
            issuer: 'CEUB',
            meta: '20 horas · 1º Semestre 2026',
            focus: ['Liderança', 'Comunicação', 'Mediação', 'Soft Skills'],
            tone: 'sage',
            image: 'assets/certificados/ViceRepresentante1Semestre.png',
            summary: 'Atuação como ponte entre os alunos do curso de Engenharia de Software e a instituição durante o 1º semestre de 2026, desenvolvendo habilidades fundamentais de gestão e comunicação.',
            bullets: [
                {
                    title: 'Liderança e Representação',
                    text: 'Atuação direta como vice-representante da turma de Engenharia de Software no CEUB.',
                },
                {
                    title: 'Período e Dedicação',
                    text: 'Atividade exercida entre 09 de fevereiro e 04 de julho de 2026, com carga horária reconhecida de 20 horas.',
                },
                {
                    title: 'Desenvolvimento de Soft Skills',
                    text: 'Aprimoramento prático de habilidades como mediação de demandas, escuta ativa, organização e comunicação institucional.',
                },
            ],
        },
    ];

    // Filtro inicial em Análise de Dados para que a página abra com o foco da carreira.
    let activeCategory = 'dados';

    // Converte o id da categoria no rótulo exibido no card.
    function rotuloCategoria(id) {
        const categoria = categories.find((c) => c.id === id);
        return categoria ? categoria.label : '';
    }

    // Cria os botões de filtro e redesenha a lista ao trocar de categoria.
    function renderFilters() {
        const filtrosDiv = document.createElement('div');
        filtrosDiv.className = 'cert-filtros';

        categories.forEach((cat) => {
            const btn = document.createElement('button');
            btn.className = 'cert-filtro-btn';
            if (cat.id === activeCategory) btn.classList.add('ativo');
            btn.textContent = cat.label;
            btn.addEventListener('click', () => {
                activeCategory = cat.id;
                renderAll();
            });
            filtrosDiv.appendChild(btn);
        });

        return filtrosDiv;
    }

    // Cria o card compacto: instituição, curso e categoria visíveis, detalhes recolhidos no acordeão.
    function renderCard(cert) {
        const idDetalhe = `cert-detalhe-${certificates.indexOf(cert)}`;
        const article = document.createElement('article');
        article.className = 'cert-card reveal';

        const botaoCertificado = cert.image
            ? `<button type="button" class="btn-card" data-acao="certificado">Ver certificado</button>`
            : `<button type="button" class="btn-card" disabled>Ver certificado</button>`;

        article.innerHTML = `
            <p class="cert-emissor ${cert.tone}">${cert.issuer}</p>
            <h3>${cert.title}</h3>
            <p class="cert-categoria">${rotuloCategoria(cert.category)}</p>

            <div class="acordeao" id="${idDetalhe}">
                <div class="acordeao-interno">
                    <div class="acordeao-conteudo">
                        <p class="cert-meta">${cert.meta}</p>
                        <p class="cert-summary">${cert.summary}</p>
                        <div class="cert-bullets">
                            ${cert.bullets
                                .map(
                                    (b) => `
                                <div class="cert-bullet">
                                    <p class="cert-bullet-title">${b.title}</p>
                                    <p class="cert-bullet-text">${b.text}</p>
                                </div>
                            `
                                )
                                .join('')}
                        </div>
                        <div class="chips">
                            ${cert.focus.map((f) => `<span>${f}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="card-acoes">
                <button type="button" class="btn-card btn-card-leve" data-acao="detalhes" aria-expanded="false" aria-controls="${idDetalhe}">
                    Ver mais sobre o curso e tópicos ${ICONES.chevron}
                </button>
                ${botaoCertificado}
            </div>
        `;

        vincularAcordeao(
            article.querySelector('[data-acao="detalhes"]'),
            article.querySelector('.acordeao')
        );

        // Abre a imagem no lightbox somente quando o certificado possui arquivo.
        const btnCertificado = article.querySelector('[data-acao="certificado"]');
        if (btnCertificado) {
            btnCertificado.addEventListener('click', (e) => {
                e.stopPropagation();
                abrirLightbox(cert.image);
            });
        }

        return article;
    }

    // Monta a grade com os certificados da categoria ativa.
    function renderCards() {
        const grid = document.createElement('div');
        grid.className = 'cert-grid';

        const filtered =
            activeCategory === 'todos'
                ? certificates
                : certificates.filter((c) => c.category === activeCategory);

        filtered.forEach((cert) => grid.appendChild(renderCard(cert)));
        return grid;
    }

    // Redesenha filtros e cards e reaplica a animação de entrada nos elementos novos.
    function renderAll() {
        container.innerHTML = '';
        container.appendChild(renderFilters());
        container.appendChild(renderCards());

        const reveals = container.querySelectorAll('.reveal');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                });
            },
            { threshold: 0.1 }
        );
        reveals.forEach((el) => observer.observe(el));
    }

    renderAll();
}