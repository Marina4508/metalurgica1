<div align="center">

# 🏭 Metalúrgica Digital

### IHM Web — Monitoramento de células robotizadas de solda e estamparia

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Sem back-end](https://img.shields.io/badge/100%25-client--side-2563eb?style=for-the-badge)
![WCAG 2.1](https://img.shields.io/badge/acessibilidade-WCAG%202.1-0a7d4f?style=for-the-badge)

</div>

---

> 🎓 **Curso:** Técnico em Informática para Internet — SESI SENAI Unidade Maravilha
> 📚 **Unidade Curricular:** Codificação para Front-End (100h)
> 👥 **Turma:** T TIIN 2026/1 N1
> 👨‍🏫 **Docente:** Rodrigo Machado Rabenhorst
> 👩‍💻 **Aluno(a):** _(escreva seu nome aqui)_

---

## 📑 Sumário

1. [Sobre o projeto](#-sobre-o-projeto)
2. [Telas](#-telas)
3. [Como executar](#-como-executar)
4. [Arquitetura](#-arquitetura)
5. [Validação da Ordem de Serviço](#-validação-da-ordem-de-serviço)
6. [Segurança](#-segurança-da-informação)
7. [Acessibilidade](#-acessibilidade-wcag-21)
8. [Responsividade](#-responsividade)
9. [Controle de versão](#-controle-de-versão-git)
10. [Limitações](#-limitações)

---

## 💡 Sobre o projeto

Uma metalúrgica instalou sensores IoT em suas células robotizadas. O código antigo da IHM usava **tabelas para diagramar a página**, não tinha semântica, tinha baixo contraste e nenhum controle de versão.

Este projeto reconstrói a aplicação usando apenas **HTML5, CSS3 e JavaScript puro**, rodando 100% no navegador (sem back-end e sem banco de dados), e atende dois perfis de usuário:

| 👤 Perfil | 📱 Dispositivo | 🎯 O que precisa |
|---|---|---|
| **Técnico de Manutenção** | Tablet industrial (chão de fábrica) | Ver alertas críticos na hora, botões grandes para toque e acesso direto à abertura de OS |
| **Engenheiro de Produção** | Desktop / notebook (sala de controle) | Indicadores de eficiência (OEE), filtros combinados, especificações técnicas e registro de decisões |

> 🔀 O botão **Modo Técnico / Modo Engenheiro** no cabeçalho alterna entre as duas visões. No Modo Engenheiro a interface fica mais compacta e o card de "Visão" é escondido.

---

## 🖥️ Telas

O sistema tem **quatro telas**, navegáveis pelas abas do cabeçalho (sem rotas cegas):

| # | Tela | O que tem |
|:-:|---|---|
| 1️⃣ | **Monitoramento & Alertas** | Banner de alerta crítico, indicadores (OEE, OK, Atenção, Falha), busca, filtros por setor e estado, grade de equipamentos e mensagem de **"Nenhum ativo encontrado"** com botão para redefinir os filtros |
| 2️⃣ | **Detalhe do Robô / Ativo** | Identificação, badge de status, telemetria (temperatura, corrente, ciclos, vibração), tabela de especificações, histórico de eventos e botão para abrir a OS |
| 3️⃣ | **Ordem de Serviço (OS)** | Formulário com validação em tempo real, rascunho local e lista das OS emitidas |
| 4️⃣ | **Comunicados & Decisões** | Mural de diretrizes entre Engenharia e Manutenção, com categorias *Decisão de Engenharia*, *Segurança / NR-12* e *Passagem de Turno* |

---

## 🚀 Como executar

Não precisa instalar nada nem ter internet.

1. Baixe ou clone a pasta do projeto.
2. Abra o arquivo **`index.html`** em um navegador (Chrome, Edge ou Firefox).

<details>
<summary>🐍 Prefere usar um servidor local? (opcional)</summary>

```bash
python -m http.server 8000
# depois acesse http://localhost:8000
```

</details>

<details>
<summary>🔄 Como voltar os dados ao estado inicial?</summary>

Limpe o armazenamento do site no navegador: **F12 → Application → Local Storage → limpar**.

</details>

---

## 🧱 Arquitetura

### 📁 Estrutura de arquivos

```
📦 metalurgica-digital
 ┣ 📄 index.html   → estrutura da página (HTML5 semântico)
 ┣ 🎨 styles.css   → estilos, responsividade e modo engenheiro
 ┣ ⚙️ app.js       → dados, filtros, validação, localStorage e navegação
 ┗ 📝 README.md    → este arquivo
```

### 🧩 Separação de responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Só a estrutura. Cards, telemetria, tabela, histórico, OS e mural são preenchidos pelo JavaScript |
| `styles.css` | Variáveis CSS (`:root`) para as cores de estado, e layout com Grid e Flexbox |
| `app.js` | Blocos comentados na ordem das telas: dados → auxiliares → cabeçalho → Tela 1 → 2 → 3 → 4 → início |

### 🗃️ Dados

Os equipamentos ficam em um array de objetos chamado `ativos`, dentro do `app.js`. São **6 equipamentos** (robôs de solda ponto e MIG, prensa e cabine de pintura), cada um com identificador, nome, setor, estado (`Ok`, `Atenção` ou `Falha`), telemetria, ficha técnica e histórico.

> 📊 O **OEE global** não é um número fixo: é a média do campo `oee` de todos os ativos. A meta (85%) fica na constante `META_OEE`.

### 💾 Persistência (`localStorage`)

| Chave | O que guarda |
|---|---|
| `ordens` | Ordens de serviço emitidas |
| `comunicados` | Avisos publicados no mural |
| `rascunho` | Formulário de OS preenchido parcialmente (recuperado ao recarregar a página) |

---

## ✅ Validação da Ordem de Serviço

O formulário só é enviado se **todas** as regras forem atendidas. Os erros aparecem em vermelho abaixo de cada campo.

- [x] Equipamento, prioridade, nome/matrícula, e-mail, telefone e diagnóstico são obrigatórios
- [x] E-mail com padrão válido (ex.: `tecnico@metalurgica.com.br`)
- [x] Telefone com **pelo menos 10 dígitos** (a máscara é ignorada na contagem)
- [x] Diagnóstico com **pelo menos 15 caracteres**

💾 O botão **Salvar Rascunho Local** guarda o que foi digitado, e o rascunho é carregado automaticamente quando a página é aberta de novo.

---

## 🔒 Segurança da informação

| 🛡️ Medida | Como funciona |
|---|---|
| **Proteção contra XSS** | Todo texto digitado (OS e comunicados) passa pela função `limpar()`, que troca `&`, `<`, `>`, `"` e `'` por códigos HTML. Um texto como `<script>alert(1)</script>` aparece escrito na tela e não é executado |
| **Credenciais** | O projeto não usa senhas, chaves de API nem tokens, então não há nada sensível para versionar |
| **Sem dependências externas** | Não há bibliotecas nem CDNs, o que evita carregar código de terceiros |

---

## ♿ Acessibilidade (WCAG 2.1)

- 🏗️ **HTML5 semântico:** `header`, `nav`, `main`, `aside`, `section`, `article`, `footer`, `table` com `thead`/`tbody` e `th scope`, e `ul` para listas.
- 🔢 **Hierarquia de títulos:** `h1` no cabeçalho, `h2` por tela e `h3` nos blocos. Na tela de detalhe, o `h2` fica oculto visualmente (classe `.sr`), mas é lido por leitores de tela.
- 📝 **Formulários acessíveis:** todo campo tem `label` associado por `for`/`id`; erros em elementos com `role="alert"`; campo inválido com `aria-invalid="true"`.
- ⌨️ **Teclado:** controles nativos (`button`, `input`, `select`), link **"Ir para o conteúdo"** e contorno de foco visível (`:focus-visible`).
- 🧭 **Estado dos controles:** aba atual com `aria-current="page"`; filtros e modos com `aria-pressed`.
- 📢 **Atualizações dinâmicas:** grade e mural com `aria-live="polite"`, banner de falha com `role="alert"` e mensagem de sucesso da OS com `role="status"`.
- 🎨 **Status sem depender só da cor:** o estado do equipamento também aparece em texto (OK, ATENÇÃO, FALHA).
- 👆 **Alvos de toque:** botões, campos e abas com altura mínima de 44 a 48 px, pensando no uso em tablet.
- 🌗 **Contraste:** textos escuros sobre fundos claros e botões de cores fortes para iluminação de fábrica. _(A verificação formal das taxas de contraste com uma ferramenta ainda não foi feita.)_

---

## 📱 Responsividade

| 📐 Largura | 💻 Dispositivo | O que muda |
|---|---|---|
| Acima de 900 px | Desktop | Grade de ativos em várias colunas; OS e comunicados em duas colunas |
| Até 900 px | Tablet | Formulários e painéis passam para uma coluna |
| Até 520 px | Smartphone | Campos lado a lado viram coluna única; botões dos cards ocupam a largura toda |

---

## 🌿 Controle de versão (Git)

Sugestão de fluxo, com no mínimo 5 commits significativos por funcionalidade:

```bash
git init
git add index.html
git commit -m "feat: estrutura HTML semântica das quatro telas"
git add styles.css
git commit -m "style: layout, cores de estado e responsividade"
git add app.js
git commit -m "feat: dados dos ativos, resumo e filtros combinados"
git commit -am "feat: tela de detalhe com telemetria e histórico"
git commit -am "feat: formulário de OS com validação e rascunho local"
git commit -am "feat: mural de comunicados e proteção contra XSS"
git add README.md
git commit -m "docs: README com arquitetura e acessibilidade"
```

---

## ⚠️ Limitações

- 📡 Os dados de telemetria são **simulados** (arrays fixos no código); não há leitura real de sensores IoT.
- 🖥️ Como tudo fica no `localStorage`, os dados são locais a cada navegador e não são compartilhados entre pessoas.
- 🔢 O número da OS é gerado em sequência no próprio navegador.

---

<div align="center">

Feito com 💙 para a UC **Codificação para Front-End** · SESI SENAI Maravilha

</div>
