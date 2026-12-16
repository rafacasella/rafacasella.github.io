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
            stackDesc: "Core skills, frameworks, and libraries utilized in my daily development workflow:"
        },
        projectsTitle: "Featured Projects",
        projects: [
            // Projeto 1
            { title: "From Spreadsheet to Automated Budget Dashboard", prob: "Annual budget managed in spreadsheets, with no quick way to test how construction delays or sales variations affect results and cash.", imp: "Automated pipeline (ETL → SQLite → Streamlit) with budget vs. actual tracking, cash projection, and instant what-if scenarios. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "" }, // TODO: https://fpaorcamento.streamlit.app/
            // Projeto 2
            { title: "Launch Sales Curve & Feasibility Simulator", prob: "Evaluating a land-development launch means testing sales pace, payment mix, and pricing against cash flow and returns over a contract life of up to 160 months.", imp: "Python simulator that projects the sales curve from historical launches, builds a 167-month cash flow, and computes NPV, IRR, and payback with a price x discount-rate sensitivity grid. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · NumPy · Plotly", link: "" }, // TODO: https://curvadevendas.streamlit.app/
            // Projeto 3
            { title: "Revenue Schedule & New-Launch Planning", prob: "Receipts from signed developments taper off over time, and leadership needs to see where the cash gaps will be and when new launches are needed to fill them.", imp: "Python app that projects monthly receipts from 2026 to 2050, consolidates signed developments and simulated launches, and flags periods without receipts and years below a target. Demo with synthetic data.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "" }, // TODO: https://cronogramareceitas.streamlit.app/
            // Projeto 4
            { title: "Does an LSTM Beat a Naive Baseline? Brazilian Oil Stocks", prob: "Deep-learning price forecasts often look accurate only because they trail the real series by one day. Without a baseline and a clean validation, the error numbers mean little.", imp: "Re-evaluated an LSTM on four oil-sector stocks with chronological splits, returns as the target, 5 seeds, and rolling-origin tests. The corrected LSTM matches but does not beat the naive baseline (1.62% MAPE); the original price-level approach was about 5x worse.", stack: "Python · TensorFlow/Keras · scikit-learn · Pandas · SciPy", link: "" }, // TODO: colocar o link do repositório quando publicar
            // Projeto 5
            { title: "Customer Churn: What a Logistic Regression Misses", prob: "A linear model describes churn drivers as smooth effects, but the real pattern can be a step. Without a held-out test and a baseline, an accuracy number can mislead.", imp: "Re-evaluated a churn analysis with a held-out test, cross-validation and baselines: logistic regression reaches 82.7% accuracy, while tree models reach about 100% on this synthetic dataset and expose step effects such as churn jumping at 5 support calls. Includes SQL queries and tests.", stack: "Python · scikit-learn · statsmodels · SQL (PostgreSQL) · Pandas", link: "" }, // TODO: colocar o link do repositório quando publicar
            // Projeto 6
            { title: "Credit Score Regression: What a 79.5% R² Hides", prob: "A regression can report a respectable R² while the data is almost entirely repeated rows and the target is a lookup on a single column.", imp: "Audited a credit-score model: 96% of the rows were repeats (386 distinct profiles) and one column determined the score exactly. Re-evaluated by profile against baselines (linear R² about 0.75 to 0.77; flexible models near 1.00) and fixed the pipeline issues. Includes tests.", stack: "Python · scikit-learn · Pandas · NumPy", link: "" } // TODO: colocar o link do repositório quando publicar
        ],
        liveDemos: {
            tag: "LIVE INTERACTIVE DEMOS",
            title: "Explore My Projects Live",
            subtitle: "Select a tab below to launch and interact with different data applications directly from this interface.",
            tabs: [
                { id: "tab-app1", label: "CFO Dashboard", icon: "fa-chart-line", desc: "<strong>📊 EXECUTIVE CFO MONITOR:</strong> Real-time financial metrics tracking. Multi-filter architecture designed to convert raw operational values into strategic executive insights seamlessly.", src: "https://kpi4cfo.streamlit.app/?embed=true" },
                { id: "tab-app2", label: "Quant Strategy", icon: "fa-robot", desc: "<strong>AI Quant Strategy:</strong> Real-time predictive trading dashboard", src: "https://quantumtradingg.streamlit.app/?embed=true&embed_options=disable_light_theme" },
                { id: "tab-app3", label: "Geopolitical Monitor (Desktop)", icon: "fa-desktop", desc: "<strong> OSINT Geopolitical Monitor:</strong> Multi-threaded desktop automation built with CustomTkinter and Playwright. Real-time API monitoring pipeline engineered to bypass web protections locally and deliver immediate notifications.", src: "MEDIA_PREVIEW"}
            ],
            footerLink: 'SEE MORE PROJECTS <i class="fas fa-arrow-right" style="font-size: 11px; margin-left: 5px;"></i>'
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
            desc: "Converto dados brutos em inteligência competitiva e planos de ação claros. Especialista em automação com Python, consultas SQL e storytelling visual com dashboards que realmente geram valor.",
            meta: { name: "NOME:", location: "LOCALIZAÇÃO:", locationVal: "Estado de São Paulo, Brasil (UTC-3, Disponível para Remoto)", education: "FORMAÇÃO:", educationVal: "Bacharel em Engenharia de Computação", special: "ESPECIALIZAÇÃO:", specialVal: "Pós-Graduação em Data Science, Machine Learning & IA (Em Andamento)" },
            interestsTitle: "INTERESSES",
            interests: ["Análise de mercados financeiros e carteiras de investimento", "Interseção entre I.A. e dados econômicos", "Tendências macroeconômicas e mercados financeiros globais"],
            btn: "VAMOS CONVERSAR",
            stackTitle: "TECNOLOGIAS",
            stackDesc: "Principais habilidades, frameworks e bibliotecas utilizadas no meu fluxo de desenvolvimento diário:"
        },
        projectsTitle: "Projetos em Destaque",
        projects: [
            // Projeto 1
            { title: "De Planilha a Dashboard Orçamentário Automatizado", prob: "Orçamento anual gerido em planilhas, sem forma rápida de testar o efeito de atrasos de obra ou variação de vendas no resultado e no caixa.", imp: "Pipeline automatizado (ETL → SQLite → Streamlit) com acompanhamento orçado x realizado, projeção de caixa e simulação instantânea de cenários. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "" }, // TODO: https://fpaorcamento.streamlit.app/
            // Projeto 2
            { title: "Simulador de Curva de Vendas e Viabilidade de Lançamento", prob: "Avaliar o lançamento de um loteamento exige testar ritmo de vendas, perfil de pagamento e preço contra o caixa e o retorno ao longo de contratos de até 160 meses.", imp: "Simulador em Python que projeta a curva de vendas a partir de lançamentos históricos, monta o fluxo de caixa de 167 meses e calcula VPL, TIR e payback, com grade de sensibilidade preço x taxa de desconto. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · NumPy · Plotly", link: "" }, // TODO: https://curvadevendas.streamlit.app/
            // Projeto 3
            { title: "Cronograma de Recebimentos e Planejamento de Lançamentos", prob: "Os recebimentos dos empreendimentos assinados diminuem com o tempo, e a diretoria precisa ver onde estarão as lacunas de caixa e quando novos lançamentos são necessários.", imp: "Aplicativo em Python que projeta os recebimentos mensais de 2026 a 2050, consolida empreendimentos assinados e lançamentos simulados e destaca períodos sem recebimentos e anos abaixo da meta. Demonstração com dados sintéticos.", stack: "Python · Streamlit · Pandas · Plotly · SQLite", link: "" }, // TODO: https://cronogramareceitas.streamlit.app/
            // Projeto 4
            { title: "Um LSTM Supera um Modelo Ingênuo? Ações de Petróleo da B3", prob: "Previsões de preço com deep learning costumam parecer precisas só porque seguem a série real com um dia de atraso. Sem linha de base e sem validação limpa, os números de erro dizem pouco.", imp: "Reavaliei um LSTM em quatro ações do setor de petróleo com divisão cronológica, retornos como alvo, 5 sementes e testes em janelas deslizantes. O LSTM corrigido empata com o modelo ingênuo (MAPE de 1,62%) e não o supera; a abordagem original, sobre o nível do preço, errava cerca de 5 vezes mais.", stack: "Python · TensorFlow/Keras · scikit-learn · Pandas · SciPy", link: "" }, // TODO: colocar o link do repositório quando publicar
            // Projeto 5
            { title: "Churn de Clientes: o que a Regressão Logística Não Enxerga", prob: "Um modelo linear descreve os fatores de churn como efeitos suaves, mas o padrão real pode ser um degrau. Sem teste separado e sem linha de base, um número de acurácia pode enganar.", imp: "Reavaliei uma análise de churn com teste separado, validação cruzada e linhas de base: a regressão logística chega a 82,7% de acurácia, enquanto modelos de árvores chegam a cerca de 100% nesta base sintética e revelam efeitos em degrau, como o churn saltando a partir de 5 chamadas ao suporte. Inclui consultas SQL e testes.", stack: "Python · scikit-learn · statsmodels · SQL (PostgreSQL) · Pandas", link: "" }, // TODO: colocar o link do repositório quando publicar
            // Projeto 6
            { title: "Regressão de Score de Crédito: o que um R² de 79,5% Esconde", prob: "Uma regressão pode apresentar um R² respeitável enquanto a base é quase toda de linhas repetidas e o alvo é uma consulta a uma única coluna.", imp: "Auditei um modelo de score de crédito: 96% das linhas eram repetições (386 perfis distintos) e uma coluna determinava o score exatamente. Reavaliei por perfil contra linhas de base (R² linear de cerca de 0,75 a 0,77; modelos flexíveis perto de 1,00) e corrigi os problemas do pipeline. Inclui testes.", stack: "Python · scikit-learn · Pandas · NumPy", link: "" } // TODO: colocar o link do repositório quando publicar
        ],
        liveDemos: {
            tag: "DEMONSTRAÇÕES INTERATIVAS",
            title: "Explore alguns Projetos ao Vivo",
            subtitle: "Selecione uma das abas abaixo para visualizar as aplicações em tempo real.",
            tabs: [
                { id: "tab-app1", label: "CFO Dashboard", icon: "fa-chart-line", desc: "<strong>📊 DASHBOARD EXECUTIVO DO CFO:</strong> Acompanhamento de métricas financeiras em tempo real. Arquitetura multi-filtro projetada para converter dados operacionais brutos em insights estratégicos para tomada de decisão.", src: "https://kpi4cfo.streamlit.app/?embed=true" },
                { id: "tab-app2", label: "Quant Trading", icon: "fa-users", desc: "<strong>🤖 Estratégia Quant para Trading:</strong> Painel Operacional em tempo real.", src: "https://quantumtradingg.streamlit.app/?embed=true&embed_options=disable_light_theme" },
                { id: "tab-app3", label: "Monitor Geopolítico (Desktop)", icon: "fa-desktop", desc: "<strong>🖥️ Monitor Geopolítico (OSINT):</strong> Automação desktop multithreading nativa construída com CustomTkinter e Playwright. Pipeline de monitoramento via interceptação de rede projetado para rodar localmente.", src: "MEDIA_PREVIEW" }
            ],
            footerLink: 'AOMPANHAR MAIS PROJETOS <i class="fas fa-arrow-right" style="font-size: 11px; margin-left: 5px;"></i>'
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
let currentLang = localStorage.getItem('pref-lang') || 'en';

// ==========================================
// PASSO 3: O MOTOR DE RENDERIZAÇÃO (Injeção de HTML via DOM)
// ==========================================
function renderApp() {
    const d = portfolioData[currentLang];
    const app = document.getElementById('app');
    const activeTab = document.querySelector('input[name="project-tabs"]:checked')?.id || "tab-app1";

    app.innerHTML = `
        <input type="checkbox" id="menu-toggle" class="menu-checkbox">
        <button id="lang-switcher" class="lang-btn">${currentLang === 'en' ? 'PT-BR' : 'EN'}</button>
        <label for="menu-toggle" class="hamburger-button"><i class="fas fa-bars"></i></label>
        
        <nav class="sidebar">
            <div class="sidebar-logo">
                <label for="menu-toggle" class="close-btn">&times;</label>
                <h3>Rafael Casella</h3>
            </div>
            <ul class="nav-links">
                <li><a href="#home" class="active">${d.nav.home}</a></li>
                <li><a href="#perfil">${d.nav.about}</a></li>
                <li><a href="#portfolio">${d.nav.projects}</a></li>
                <li><a href="#servicos">${d.nav.method}</a></li>
                <li><a href="#contato">${d.nav.contact}</a></li>
            </ul>
        </nav>
        
        <main class="main-content">
            <!-- 1. HERO SECTION -->
            <section id="home" class="hero-section dark-bg">
                <div class="hero-content">
                    <h1>${d.hero.title}</h1>
                    <p class="subtitle">${d.hero.subtitle}</p>
                    <span class="tagline" style="margin-top: 25px; margin-bottom: 25px; display: block;">${d.hero.tagline}</span>
                    <a href="#perfil" class="btn-outline-white">${d.hero.btn}</a>
                    <div class="social-icons-hero">
                        <a href="mailto:rafacasella@gmail.com"><i class="fas fa-envelope"></i></a>
                        <a href="https://github.com/rafacasella" target="_blank"><i class="fab fa-github"></i></a>
                        <a href="https://www.linkedin.com/in/rafael-casella/" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </section>
            
            <!-- 2. PROFILE & TECH STACK SECTION -->
            <section id="perfil" class="profile-section light-bg">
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
                        <a href="#contato" class="btn-dark-outline">${d.profile.btn}</a>
                    </div>
                    <div class="col">
                        <h2>${d.profile.stackTitle}</h2>
                        <p class="description">${d.profile.stackDesc}</p>
                        <div class="skill-bar-wrapper"><div class="skill-info"><span>PYTHON (Pandas, Matplotlib, Seaborn)</span><span class="badge">${currentLang === 'en' ? 'Skilled' : 'Pleno'}</span></div><div class="bar"><div class="progress" style="width: 95%;"></div></div></div>
                        <div class="skill-bar-wrapper"><div class="skill-info"><span>SQL & DATABASES (PostgreSQL, MySQL)</span><span class="badge">${currentLang === 'en' ? 'Skilled' : 'Pleno'}</span></div><div class="bar"><div class="progress" style="width: 90%;"></div></div></div>
                        <div class="skill-bar-wrapper"><div class="skill-info"><span>MACHINE LEARNING (Scikit-Learn, Statsmodels)</span><span class="badge">${currentLang === 'en' ? 'Competent' : 'Intermediário'}</span></div><div class="bar"><div class="progress" style="width: 85%;"></div></div></div>
                        <div class="skill-bar-wrapper"><div class="skill-info"><span>DEEP LEARNING (TensorFlow, Keras)</span><span class="badge grey">${currentLang === 'en' ? 'Foundational' : 'Básico'}</span></div><div class="bar"><div class="progress" style="width: 65%;"></div></div></div>
                        <div class="skill-bar-wrapper"><div class="skill-info"><span>AUTOMATION & VISUALIZATION (Streamlit, Playwright)</span><span class="badge">${currentLang === 'en' ? 'Competent' : 'Intermediário'}</span></div><div class="bar"><div class="progress" style="width: 88%;"></div></div></div>
                        ${currentLang === 'en' ? 
 			  `<a href="cv_2026_en.pdf" target="_blank" class="btn-dark-filled">DOWNLOAD MY RESUME</a>` : 
 			  `<a href="cv_2026_pt.pdf" target="_blank" class="btn-dark-filled">BAIXAR MEU CURRÍCULO</a>`
			}

                    </div>
                </div>
            </section>
            
            <!-- 3. PORTFOLIO SECTION -->
            <section id="portfolio" class="portfolio-section light-bg" style="border-top: 1px solid #eee;">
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
                
                <div class="live-app-tabs-container" style="margin-top: 60px; text-align: left;">
                    <span class="section-tag" style="color: #00e676; font-weight: bold; font-size: 11px; letter-spacing: 2px; display: block; margin-bottom: 10px;">${d.liveDemos.tag}</span>
                    <h3 style="font-size: 20px; color: #111; margin-bottom: 10px;">${d.liveDemos.title}</h3>
                    <p style="margin-bottom: 25px; color: #666; font-size: 14px;">${d.liveDemos.subtitle}</p>
                    
                    ${d.liveDemos.tabs.map(t => `<input type="radio" id="${t.id}" name="project-tabs" class="tab-switch">`).join('')}
                    
                    <div class="tabs-nav">
                        ${d.liveDemos.tabs.map(t => `<label for="${t.id}" class="tab-label"><i class="fas ${t.icon}"></i> ${t.label}</label>`).join('')}
                    </div>
                    
                    <div class="tabs-content-wrapper">
                        ${d.liveDemos.tabs.map(t => `
                            <div class="tab-panel panel-${t.id.replace('tab-', '')}">
                                <p class="tab-panel-desc">${t.desc}</p>
				${t.src === "MEDIA_PREVIEW" ? `
                                    <!-- LAYOUT EXCLUSIVO DA APLICAÇÃO DESKTOP -->
				    <div class="desktop-app-preview" style="background: #0f172a; border: 1px solid rgba(0, 242, 254, 0.2); padding: 40px; text-align: center; border-radius: 8px; margin-top: 15px;">
    
   					 <!-- PLAYER DE VISUALIZAÇÃO: O GIF DO SOFTWARE EM AÇÃO -->
   					 <div style="max-width: 750px; margin: 0 auto 30px auto; border-radius: 6px; overflow: hidden; box-shadow: 0 0 20px rgba(0, 242, 254, 0.15); border: 1px solid rgba(255,255,255,0.05);">
      					  <img src="monitor-demo.gif" alt="OSINT Monitor Demo" style="width: 100%; display: block; filter: brightness(0.95);">
   					 </div>

    					<i class="fas fa-desktop" style="font-size: 40px; color: #00f2fe; margin-bottom: 15px; display: block;"></i>
    					<h4 style="color: #fff; margin-bottom: 12px; font-size: 18px;">${currentLang === 'en' ? 'Standalone Production-Grade Desktop App' : 'Aplicação Executável Local de Alta Performance'}</h4>
   					 <p style="color: #94a3b8; font-size: 14px; max-width: 650px; margin: 0 auto 25px auto;">
        					${currentLang === 'en' ? 'This intelligence component architecture runs fully decoupled from cloud containers to bypass heavy protection layers via native low-level multi-threading. Download the pre-compiled binary below.' : 'Esta arquitetura de inteligência opera completamente desacoplada de contêineres em nuvem para burlar camadas de segurança complexas via multithreading nativo. Baixe o executável pré-compilado abaixo.'} 
          				 </p>
   					 <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
       						 <a href="https://github.com/rafacasella/Data_Science_Portfolio/releases/download/v1.0.0/truth_monitor_desktop.exe" target="_blank" class="btn-dark-filled" style="background: #00f2fe; color: #000; font-weight: bold; border: none; text-decoration: none; padding: 10px 24px; border-radius: 4px; font-size: 13px; display: inline-block; cursor: pointer;">
           						 <i class="fas fa-download"></i> ${currentLang === 'en' ? 'DOWNLOAD PRODUCTION .EXE' : 'BAIXAR EXECUTÁVEL .EXE'}
       						 </a>
      						  <a href="https://github.com/rafacasella/Data_Science_Portfolio/blob/v1.0.0/Web_Scapping_TruthSocial/truth_monitor_desktop.py" target="_blank" class="btn-dark-outline" style="border-color: #00f2fe; color: #00f2fe; font-weight: bold; text-decoration: none; padding: 10px 24px; border-radius: 4px; font-size: 13px; background: transparent; display: inline-block;">
           						 <i class="fab fa-github"></i> ${currentLang === 'en' ? 'VIEW SOURCE CODE' : 'VER CÓDIGO FONTE'}
       						 </a>
    					</div>
				    </div>

                                ` : `

                                <div class="iframe-responsive">
                                    <iframe src="${t.src}" style="width:100%; border:none;" allow="fullscreen"></iframe>
                                </div>
                             `}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <span class="section-tag" style="display: block; margin-top: 50px;">
                    <a href="https://github.com/rafacasella?tab=repositories" target="_blank" class="project-link" style="font-size: 14px; letter-spacing: 1px;">${d.liveDemos.footerLink}</a>
                </span>
            </section>
            
            <!-- 4. METHODOLOGY SECTION -->
            <section id="servicos" class="services-section dark-bg">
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
            <section id="contato" class="contact-section dark-bg">
                <h2>${d.contact.title}</h2>
                <p class="section-intro">${d.contact.subtitle}</p>
                <a href="mailto:rafacasella@gmail.com" class="btn-email-green">${d.contact.btn}</a>
                
                <div class="social-icons-hero" style="margin-top: 40px; margin-bottom: 50px;">
                    <a href="https://wa.me/5517997635500" target="_blank"><i class="fab fa-whatsapp"></i></a>
                    <a href="https://github.com/rafacasella" target="_blank"><i class="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/rafael-casella/" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                </div>
                
                <footer class="simple-footer">
                    <p>&copy; 2026 Rafael Casella. ${currentLang === 'en' ? 'All rights reserved.' : 'Todos os direitos reservados.'}</p>
                    <p class="design-by">Design by <a href="https://github.com" target="_blank">Rafael Casella</a></p>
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
        localStorage.setItem('pref-lang', currentLang);
        
        // Atualiza a tela com o novo idioma
        renderApp();
    });
}

// ==========================================
// PASSO 5: INICIALIZAÇÃO INICIAL (Start no Site)
// ==========================================
// Executa a renderização pela primeira vez assim que a página carrega
renderApp();

