// ==========================================
// PASSO 1: CENTRAL DE DADOS E CONTEÚDO (Dicionário de Idiomas)
// ==========================================
const portfolioData = {
    en: {
        nav: { home: "Home", about: "About", projects: "Projects", method: "Methodology", contact: "Contact" },
        hero: {
            title: 'Hello, I\'m <br><span class="highlight-name">Rafael Casella</span>',
            subtitle: "| FINANCIAL DATA SCIENTIST | AUTOMATION | QUANTITATIVE FINANCE |",
            tagline: "CONVERT COMPLEX FINANCIAL DATA INTO STRATEGIC INSIGHTS",
            btn: 'ABOUT ME <i class="fas fa-chevron-down"></i>'
        },
        profile: {
            title: "PROFILE",
            desc: "I turn messy data into clear business decisions. Specialized in Python automation, SQL querying, and visual storytelling with dashboards that actually get used.",
            meta: { name: "NAME:", location: "LOCATION:", locationVal: "São Paulo State, Brazil (UTC-3, Open to Remote)", education: "EDUCATION:", educationVal: "B.S. in Computer Engineering", special: "SPECIALIZATION:", specialVal: "Postgraduate in Data Science, Machine Learning & AI (In Progress)" },
            interestsTitle: "INTERESTS",
            interests: ["Analyzing financial markets & investment portfolios", "Intersection of AI and economics", "Macroeconomic trends & global financial markets"],
            btn: "LET'S TALK",
            stackTitle: "TECH STACK",
            stackDesc: "Tools and methods I use in my daily work. Highlighted items are my core stack.",
            skillGroups: [
                { title: "Languages & Databases", chips: [{ t: "Python", core: true }, { t: "SQL (PostgreSQL, MySQL)", core: true }, { t: "Pandas · NumPy", core: true  }, { t: "JavaScript" }] },
                { title: "Machine Learning", chips: [{ t: "scikit-learn", core: true }, { t: "statsmodels" }, { t: "TensorFlow / Keras" }, { t: "Time series (LSTM)" }, { t: "Model validation", core: true  }] },
                { title: "Finance & Planning", chips: [{ t: "FP&A", core: true }, { t: "Budget & forecast", core: true  }, { t: "NPV / IRR" }, { t: "Cash-flow modeling" }, { t: "KPIs", core: true  }] },
                { title: "Visualization & Automation", chips: [{ t: "Power BI", core: true }, { t: "Streamlit", core: true  }, { t: "Plotly", core: true  }, { t: "ETL pipelines" }, { t: "REST APIs" }, { t: "Playwright" }] }
            ]
        },
        projectsTitle: "Featured Projects",
        projects: [
            // Projeto 1
            { title: "From Spreadsheet to Automated Budget Dashboard", prob: "Annual budget managed in spreadsheets, with no quick way to test how construction delays or sales variations affect results and cash.", imp: "Automated pipeline (ETL → SQLite → Streamlit) with budget vs. actual tracking, cash projection, and instant what-if scenarios. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "https://fpaorcamento.streamlit.app/" },
            // Projeto 2
            { title: "Launch Sales Curve & Feasibility Simulator", prob: "Evaluating a land-development launch means testing sales pace, payment mix, and pricing against cash flow and returns over a contract life of up to 160 months.", imp: "Python simulator that projects the sales curve from historical launches, builds a 167-month cash flow, and computes NPV, IRR, and payback with a price x discount-rate sensitivity grid. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · NumPy · Plotly", link: "https://curvadevendas.streamlit.app/" },
            // Projeto 3
            { title: "Revenue Schedule & New-Launch Planning", prob: "Receipts from signed developments taper off over time, and leadership needs to see where the cash gaps will be and when new launches are needed to fill them.", imp: "Python app that projects monthly receipts from 2026 to 2050, consolidates signed developments and simulated launches, and flags periods without receipts and years below a target. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "https://cronogramareceitas.streamlit.app/" },
            // Projeto 4
            { title: "Does an LSTM Beat a Naive Baseline? Brazilian Oil Stocks", prob: "Deep-learning price forecasts often look accurate only because they trail the real series by one day. Without a baseline and a clean validation, the error numbers mean little.", imp: "Re-evaluated an LSTM on four oil-sector stocks with chronological splits, returns as the target, 5 seeds, and rolling-origin tests. The corrected LSTM matches but does not beat the naive baseline (1.62% MAPE); the original price-level approach was about 5x worse.", stack: "Python · TensorFlow/Keras · scikit-learn · Pandas · SciPy", link: "https://github.com/rafacasella/FPA/tree/main/Stock%20Price%20Prediction%20LSTM" },
            // Projeto 5
            { title: "Customer Churn: What a Logistic Regression Misses", prob: "A linear model describes churn drivers as smooth effects, but the real pattern can be a step. Without a held-out test and a baseline, an accuracy number can mislead.", imp: "Re-evaluated a churn analysis with a held-out test, cross-validation and baselines: logistic regression reaches 82.7% accuracy, while tree models reach about 100% on this synthetic dataset and expose step effects such as churn jumping at 5 support calls. Includes SQL queries and tests.", stack: "Python · scikit-learn · statsmodels · SQL (PostgreSQL) · Pandas", link: "https://github.com/rafacasella/FPA/tree/main/Churn" },
            // Projeto 6
            { title: "Credit Score Regression: What a 79.5% R² Hides", prob: "A regression can report a respectable R² while the data is almost entirely repeated rows and the target is a lookup on a single column.", imp: "Audited a credit-score model: 96% of the rows were repeats (386 distinct profiles) and one column determined the score exactly. Re-evaluated by profile against baselines (linear R² about 0.75 to 0.77; flexible models near 1.00) and fixed the pipeline issues. Includes tests.", stack: "Python · scikit-learn · Pandas · NumPy", link: "https://github.com/rafacasella/FPA/tree/main/Credit%20Score" }
        ],
        liveDemos: {
            tag: "LIVE INTERACTIVE DEMOS",
            title: "Explore My Projects Live",
            subtitle: "Select a tab below to launch and interact with the applications directly from this page. All data is synthetic.",
            tabs: [
                { id: "tab-app1", label: "Budget Dashboard", icon: "fa-chart-line", desc: "<strong>Budget planning dashboard:</strong> budget vs. actual, cash projection and what-if scenarios on construction delays and the sales curve. Runs on synthetic data.", src: "https://fpaorcamento.streamlit.app/?embed=true&embed_options=dark_theme" },
                { id: "tab-app2", label: "Launch Simulator", icon: "fa-calculator", desc: "<strong>Launch sales curve and feasibility:</strong> sales curve from past launches, a 167-month cash flow, and NPV, IRR and payback with a sensitivity grid. Runs on synthetic data.", src: "https://curvadevendas.streamlit.app/?embed=true&embed_options=dark_theme" },
                { id: "tab-app3", label: "Revenue Schedule", icon: "fa-calendar-days", desc: "<strong>Revenue schedule and new-launch planning:</strong> monthly receipts from 2026 to 2050, gaps without receipts and simulated launches to fill them. Runs on synthetic data.", src: "https://cronogramareceitas.streamlit.app/?embed=true&embed_options=dark_theme" }
            ],
            footerLink: 'SEE ALL PROJECTS ON GITHUB <i class="fas fa-arrow-right" style="font-size: 11px; margin-left: 5px;"></i>'
        },
        methodology: {
            tag: "METHODOLOGY",
            title: "How I Work",
            steps: [
                { icon: "fa-search", title: "1. Discover", desc: "Asking business questions before querying data." },
                { icon: "fa-broom", title: "2. Clean", desc: "Pandas and SQL to turn chaotic datasets into structures." },
                { icon: "fa-chart-line", title: "3. Analyze", desc: "Statistical testing and macro trend breakdowns." },
                { icon: "fa-chart-bar", title: "4. Visualize", desc: "Interactive reports built for C-level executives." },
                { icon: "fa-robot", title: "5. Automate", desc: "Developing and deploying robust Python ETL scripts that handle complete data processing pipelines seamlessly." }
            ]
        },
        contact: { title: "TALK TO ME!", subtitle: "Let's build something great together.", btn: '<i class="fas fa-envelope"></i> SEND AN EMAIL' }
    },
    pt: {
        nav: { home: "Início", about: "Sobre", projects: "Projetos", method: "Metodologia", contact: "Contato" },
        hero: {
            title: 'Olá, eu sou <br><span class="highlight-name">Rafael Casella</span>',
            subtitle: "| CIENTISTA DE DADOS FINANCEIROS | AUTOMAÇÃO | FINANÇAS QUANTITATIVAS |",
            tagline: "CONVERTO DADOS FINANCEIROS COMPLEXOS EM INSIGHTS ESTRATÉGICOS",
            btn: 'SOBRE MIM <i class="fas fa-chevron-down"></i>'
        },
        profile: {
            title: "PERFIL",
            desc: "Traduzo dados complexos em diagnósticos de mercado e planos de ação claros. Especialista em automação com Python, consultas SQL e storytelling visual com dashboards que realmente geram valor.",
            meta: { name: "NOME:", location: "LOCALIZAÇÃO:", locationVal: "Estado de São Paulo, Brasil (UTC-3, Disponível para Remoto)", education: "FORMAÇÃO:", educationVal: "Bacharel em Engenharia de Computação", special: "ESPECIALIZAÇÃO:", specialVal: "Pós-Graduação em Data Science, Machine Learning & IA (Em Andamento)" },
            interestsTitle: "INTERESSES",
            interests: ["Análise de mercados financeiros e carteiras de investimento", "Interseção entre I.A. e dados econômicos", "Tendências macroeconômicas e mercados financeiros globais"],
            btn: "VAMOS CONVERSAR",
            stackTitle: "TECNOLOGIAS",
            stackDesc: "Ferramentas e métodos que uso no dia a dia. Os destacados são a minha base principal.",
            skillGroups: [
                { title: "Linguagens e Bancos de Dados", chips: [{ t: "Python", core: true }, { t: "SQL (PostgreSQL, MySQL)", core: true }, { t: "Pandas · NumPy", core: true  }, { t: "JavaScript" }] },
                { title: "Machine Learning", chips: [{ t: "scikit-learn", core: true }, { t: "statsmodels" }, { t: "TensorFlow / Keras" }, { t: "Séries temporais (LSTM)" }, { t: "Validação de modelos", core: true  }] },
                { title: "Finanças e Planejamento", chips: [{ t: "FP&A", core: true }, { t: "Orçamento e forecast", core: true  }, { t: "VPL / TIR" }, { t: "Modelagem de fluxo de caixa" }, { t: "KPIs", core: true  }] },
                { title: "Visualização e Automação", chips: [{ t: "Power BI", core: true }, { t: "Streamlit", core: true  }, { t: "Plotly", core: true  }, { t: "Pipelines ETL" }, { t: "APIs REST" }, { t: "Playwright" }] }
            ]
        },
        projectsTitle: "Projetos em Destaque",
        projects: [
            // Projeto 1
            { title: "De Planilha a Dashboard Orçamentário Automatizado", prob: "Orçamento anual gerido em planilhas, sem forma rápida de testar o efeito de atrasos de obra ou variação de vendas no resultado e no caixa.", imp: "Pipeline automatizado (ETL → SQLite → Streamlit) com acompanhamento orçado x realizado, projeção de caixa e simulação instantânea de cenários. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "https://fpaorcamento.streamlit.app/" },
            // Projeto 2
            { title: "Simulador de Curva de Vendas e Viabilidade de Lançamento", prob: "Avaliar o lançamento de um loteamento exige testar ritmo de vendas, perfil de pagamento e preço contra o caixa e o retorno ao longo de contratos de até 160 meses.", imp: "Simulador em Python que projeta a curva de vendas a partir de lançamentos históricos, monta o fluxo de caixa de 167 meses e calcula VPL, TIR e payback, com grade de sensibilidade preço x taxa de desconto. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · NumPy · Plotly", link: "https://curvadevendas.streamlit.app/" },
            // Projeto 3
            { title: "Cronograma de Recebimentos e Planejamento de Lançamentos", prob: "Os recebimentos dos empreendimentos assinados diminuem com o tempo, e a diretoria precisa ver onde estarão as lacunas de caixa e quando novos lançamentos são necessários.", imp: "Aplicativo em Python que projeta os recebimentos mensais de 2026 a 2050, consolida empreendimentos assinados e lançamentos simulados e destaca períodos sem recebimentos e anos abaixo da meta. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "https://cronogramareceitas.streamlit.app/" },
            // Projeto 4
            { title: "Um LSTM Supera um Modelo Simples? Ações de Petróleo da B3", prob: "Previsões de preço com deep learning costumam parecer precisas só porque seguem a série real com um dia de atraso. Sem linha de base e sem validação limpa, os números de erro dizem pouco.", imp: "Reavaliei um LSTM em quatro ações do setor de petróleo com divisão cronológica, retornos como alvo, 5 'seeds' e testes em janelas deslizantes. O LSTM corrigido empata com o modelo simples (MAPE de 1,62%) e não o supera; a abordagem original, sobre o nível do preço, errava cerca de 5 vezes mais.", stack: "Python · TensorFlow/Keras · scikit-learn · Pandas · SciPy", link: "https://github.com/rafacasella/FPA/tree/main/Stock%20Price%20Prediction%20LSTM" },
            // Projeto 5
            { title: "Churn de Clientes: o que a Regressão Logística Não Enxerga", prob: "Um modelo linear descreve os fatores de churn como efeitos suaves, mas o padrão real pode ser diferente. Sem teste separado e sem linha de base, somente o número de acurácia pode enganar.", imp: "Identifiquei o ponto crítico de evasão de clientes (churn saltando a partir de 5 chamadas ao suporte), gerando um alerta acionável para retenção. Reestruturei a modelagem com validação cruzada e conjunto de teste isolado: a regressão logística atingiu 82,7% de acurácia, enquanto modelos baseados em árvores alcançaram ~100% na base sintética ao capturar padrões não lineares. Inclui consultas SQL e testes automatizados", stack: "Python · scikit-learn · statsmodels · SQL (PostgreSQL) · Pandas", link: "https://github.com/rafacasella/FPA/tree/main/Churn" },
            // Projeto 6
            { title: "Regressão de Score de Crédito: o que um R² de 79,5% Esconde", prob: "Uma regressão pode apresentar um R² respeitável enquanto a base é quase toda de linhas repetidas e o alvo é uma consulta a uma única coluna.", imp: "Evitei falsas métricas de performance ao auditar um modelo de score de crédito, identificando 96% de registros duplicados (apenas 386 perfis únicos) e vazamento direto de dados (data leakage) em uma das variáveis. Reestruturei o pipeline corrigindo a base e reavaliei os modelos por perfil único contra linhas de base (R² de ~0,75–0,77 em modelos lineares e ~1,00 em não lineares). Inclui testes automatizados.", stack: "Python · scikit-learn · Pandas · NumPy", link: "https://github.com/rafacasella/FPA/tree/main/Credit%20Score" }
        ],
        liveDemos: {
            tag: "DEMONSTRAÇÕES INTERATIVAS",
            title: "Explore alguns Projetos ao Vivo",
            subtitle: "Selecione uma aba para abrir e interagir com os aplicativos direto desta página. Todos os dados são sintéticos.",
            tabs: [
                { id: "tab-app1", label: "Dashboard de Orçamento", icon: "fa-chart-line", desc: "<strong>Dashboard de planejamento orçamentário:</strong> orçado x realizado, projeção de caixa e cenários sobre atraso de obras e curva de vendas. Roda com dados sintéticos.", src: "https://fpaorcamento.streamlit.app/?embed=true&embed_options=dark_theme" },
                { id: "tab-app2", label: "Simulador de Lançamento", icon: "fa-calculator", desc: "<strong>Curva de vendas e viabilidade de lançamento:</strong> curva de vendas a partir de lançamentos anteriores, fluxo de caixa de 167 meses e VPL, TIR e payback com grade de sensibilidade. Roda com dados sintéticos.", src: "https://curvadevendas.streamlit.app/?embed=true&embed_options=dark_theme" },
                { id: "tab-app3", label: "Cronograma de Recebimentos", icon: "fa-calendar-days", desc: "<strong>Cronograma de recebimentos e planejamento de lançamentos:</strong> recebimentos mensais de 2026 a 2050, lacunas sem recebimentos e lançamentos simulados para preenchê-las. Roda com dados sintéticos.", src: "https://cronogramareceitas.streamlit.app/?embed=true&embed_options=dark_theme" }
            ],
            footerLink: 'VER TODOS OS PROJETOS NO GITHUB <i class="fas fa-arrow-right" style="font-size: 11px; margin-left: 5px;"></i>'
        },
        methodology: {
            tag: "METODOLOGIA",
            title: "Abordagem Profissional",
            steps: [
                { icon: "fa-search", title: "1. Descobrir", desc: "Fazer as perguntas de negócios corretas antes de consultar os dados." },
                { icon: "fa-broom", title: "2. Limpar", desc: "Pandas e SQL para transformar conjuntos de dados caóticos em estruturas organizadas." },
                { icon: "fa-chart-line", title: "3. Analisar", desc: "Testes estatísticos e desdobramentos de tendências macroeconômicas." },
                { icon: "fa-chart-bar", title: "4. Visualizar", desc: "Dashboards interativos desenvolvidos para tomadores de decisão e executivos C-level." },
                { icon: "fa-robot", title: "5. Automatizar", desc: "Desenvolvimento e implantação de scripts ETL robustos em Python que gerenciam pipelines de processamento de ponta a ponta." }
            ]
        },
        contact: { title: "AGENDE UMA CONVERSA!", subtitle: "Vamos impulsionar seus resultados.", btn: '<i class="fas fa-envelope"></i> ENVIAR UM E-MAIL' }
    }
};

// ==========================================
// PASSO 2: ESTADO DA APLICAÇÃO (Gerenciador de Idioma)
// ==========================================
function lerIdiomaSalvo() {
    try { return localStorage.getItem('pref-lang') || 'en'; } catch (erro) { return 'en'; }
}
let currentLang = lerIdiomaSalvo();

// ==========================================
// PASSO 3: O MOTOR DE RENDERIZAÇÃO (Injeção de HTML via DOM)
// ==========================================
function renderApp() {
    const d = portfolioData[currentLang];
    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
    const app = document.getElementById('app');
    const activeTab = document.querySelector('input[name="project-tabs"]:checked')?.id || "tab-app1";

    app.innerHTML = `
        <input type="checkbox" id="menu-toggle" class="menu-checkbox">
        <button id="lang-switcher" class="lang-btn" aria-label="${currentLang === 'en' ? 'Mudar para português' : 'Switch to English'}">${currentLang === 'en' ? 'PT-BR' : 'EN'}</button>
        <label for="menu-toggle" class="hamburger-button" aria-label="Menu"><i class="fas fa-bars"></i></label>
        
        <nav class="sidebar">
            <div class="sidebar-logo">
                <label for="menu-toggle" class="close-btn">&times;</label>
                <h3>Rafael Casella</h3>
            </div>
            <ul class="nav-links">
                <li><a href="#home" class="active">${d.nav.home}</a></li>
                <li><a href="#about">${d.nav.about}</a></li>
                <li><a href="#projects">${d.nav.projects}</a></li>
                <li><a href="#method">${d.nav.method}</a></li>
                <li><a href="#contact">${d.nav.contact}</a></li>
            </ul>
        </nav>
        
        <main class="main-content">
            <!-- 1. HERO SECTION -->
            <section id="home" class="hero-section dark-bg">
                <div class="hero-content">
                    <h1>${d.hero.title}</h1>
                    <p class="subtitle">${d.hero.subtitle}</p>
                    <span class="tagline" style="margin-top: 25px; margin-bottom: 25px; display: block;">${d.hero.tagline}</span>
                    <a href="#about" class="btn-outline-white">${d.hero.btn}</a>
                    <div class="social-icons-hero">
                        <a href="mailto:rafacasella@gmail.com" aria-label="E-mail"><i class="fas fa-envelope"></i></a>
                        <a href="https://github.com/rafacasella" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
                        <a href="https://www.linkedin.com/in/rafael-casella/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </section>
            
            <!-- 2. PROFILE & TECH STACK SECTION -->
            <section id="about" class="profile-section bg-base">
                <div class="columns-grid">
                    <div class="col">
                        <h2>${d.profile.title}</h2>
                        <p class="description">${d.profile.desc}</p>
                        <div class="info-meta">
                            <p><strong>${d.profile.meta.name}</strong><br><span>Rafael Casella</span></p>
                            <p><strong>${d.profile.meta.location}</strong><br><span>${d.profile.meta.locationVal}</span></p>
                            <p><strong>${d.profile.meta.education}</strong><br><span>${d.profile.meta.educationVal}</span></p>
                            <p><strong>${d.profile.meta.special}</strong><br><span>${d.profile.meta.specialVal}</span></p>
                        </div>
                        <h3 style="margin: 20px 0 10px 0; font-size: 16px;">${d.profile.interestsTitle}</h3>
                        <p class="description" style="font-size: 14px; margin-bottom: 20px;">
                            ${d.profile.interests.map(function(i) { return '• ' + i + '<br>'; }).join('')}
                        </p>
                        <a href="#contact" class="btn-dark-outline">${d.profile.btn}</a>
                    </div>
                    <div class="col">
                        <h2>${d.profile.stackTitle}</h2>
                        <p class="description">${d.profile.stackDesc}</p>
                        <div class="skill-groups">
                            ${d.profile.skillGroups.map(g => `
                                <div class="skill-group">
                                    <h3>${g.title}</h3>
                                    <div class="chips">${g.chips.map(c => `<span class="chip${c.core ? ' chip--core' : ''}">${c.t}</span>`).join('')}</div>
                                </div>
                            `).join('')}
                        </div>
                        ${currentLang === 'en' ? 
 			  `<a href="cv_2026_en.pdf" target="_blank" class="btn-dark-filled">DOWNLOAD MY RESUME</a>` : 
 			  `<a href="cv_2026_pt.pdf" target="_blank" class="btn-dark-filled">BAIXAR MEU CURRÍCULO</a>`
			}

                    </div>
                </div>
            </section>
            
            <!-- 3. PORTFOLIO SECTION -->
            <section id="projects" class="portfolio-section bg-alt">
                <h2>${d.projectsTitle}</h2>
                <div class="projects-grid">
                    ${d.projects.filter(p => p.title).map(p => `
                        <div class="project-card">
                            <div class="project-box">
                                <h3>${p.title}</h3>
                                <p><strong>${currentLang === 'en' ? 'Problem:' : 'Problema:'}</strong> ${p.prob}</p>
                                <p><strong>${currentLang === 'en' ? 'Impact:' : 'Impacto:'}</strong> ${p.imp}</p>
                                ${p.stack ? `<p><strong>${currentLang === 'en' ? 'Stack:' : 'Tecnologias:'}</strong> ${p.stack}</p>` : ''}
                                ${p.link ? `<a href="${p.link}" target="_blank" class="project-link">${currentLang === 'en' ? 'View Project' : 'Ver Projeto'} <i class="fas fa-external-link-alt"></i></a>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="live-app-tabs-container">
                    <span class="section-tag live-tag">${d.liveDemos.tag}</span>
                    <h3 class="live-title">${d.liveDemos.title}</h3>
                    <p class="live-subtitle">${d.liveDemos.subtitle}</p>
                    
                    ${d.liveDemos.tabs.map(t => `<input type="radio" id="${t.id}" name="project-tabs" class="tab-switch">`).join('')}
                    
                    <div class="tabs-nav">
                        ${d.liveDemos.tabs.map(t => `<label for="${t.id}" class="tab-label"><i class="fas ${t.icon}"></i> ${t.label}</label>`).join('')}
                    </div>
                    
                    <div class="tabs-content-wrapper">
                        ${d.liveDemos.tabs.map(t => `
                            <div class="tab-panel panel-${t.id.replace('tab-', '')}">
                                <p class="tab-panel-desc">${t.desc}</p>
                                <div class="iframe-responsive">
                                    <iframe src="${t.src}" loading="lazy" title="${t.label}" style="width:100%; border:none;" allow="fullscreen"></iframe>
                                </div>
                                <p class="live-note">
                                    <a href="${t.src.split('?')[0]}" target="_blank" class="project-link">${currentLang === 'en' ? 'OPEN IN A NEW TAB' : 'ABRIR EM NOVA ABA'} <i class="fas fa-external-link-alt"></i></a>
                                    &nbsp;·&nbsp; ${currentLang === 'en' ? 'Free-tier apps may take a few seconds to wake up.' : 'Aplicativos gratuitos podem levar alguns segundos para carregar.'}
                                </p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <span class="section-tag footer-link-wrap">
                    <a href="https://github.com/rafacasella/FPA" target="_blank" class="project-link">${d.liveDemos.footerLink}</a>
                </span>
            </section>
            
            <!-- 4. METHODOLOGY SECTION -->
            <section id="method" class="services-section dark-bg">
                <span class="section-tag">${d.methodology.tag}</span>
                <h2>${d.methodology.title}</h2>
                <div class="services-grid">
                    ${d.methodology.steps.map(s => `
                        <div class="service-card">
                            <div class="service-icon"><i class="fas ${s.icon}"></i></div>
                            <h3>${s.title}</h3>
                            <p>${s.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
            
            <!-- 5. CONTACT SECTION & FOOTER -->
            <section id="contact" class="contact-section dark-bg">
                <h2>${d.contact.title}</h2>
                <p class="section-intro">${d.contact.subtitle}</p>
                <a href="mailto:rafacasella@gmail.com" class="btn-email-green">${d.contact.btn}</a>
                
                <div class="social-icons-hero" style="margin-top: 40px; margin-bottom: 50px;">
                    <a href="https://wa.me/5517997635500" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    <a href="https://github.com/rafacasella" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/rafael-casella/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                </div>
                
                <footer class="simple-footer">
                    <p>&copy; 2026 Rafael Casella. ${currentLang === 'en' ? 'All rights reserved.' : 'Todos os direitos reservados.'}</p>
                    <p class="design-by">Design by <a href="https://github.com/rafacasella" target="_blank" rel="noopener">Rafael Casella</a></p>
                </footer>
            </section>
        </main>
    `;

    // Garante que a aba do Streamlit ativa não mude após trocar o idioma
    document.getElementById(activeTab).checked = true;
    
    // Chama o Passo 4 para vincular o clique do botão
    setupEventListeners();
}

// ==========================================
// PASSO 4: CONTROLADORES DE EVENTO (Escuta do Botão)
// ==========================================
function setupEventListeners() {
    const langBtn = document.getElementById('lang-switcher');
    
    langBtn.addEventListener('click', () => {
        // Alterna entre inglês e português
        currentLang = currentLang === 'en' ? 'pt' : 'en';
        
        // Grava no armazenamento local do navegador
        try { localStorage.setItem('pref-lang', currentLang); } catch (erro) { /* navegação privada: segue sem salvar */ }
        
        // Atualiza a tela com o novo idioma
        renderApp();
    });
}

// ==========================================
// PASSO 5: INICIALIZAÇÃO INICIAL (Start no Site)
// ==========================================
// Executa a renderização pela primeira vez assim que a página carrega
renderApp();

