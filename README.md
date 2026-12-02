# Metalúrgica Digital — IHM Web

Interface Homem-Máquina (IHM) web para monitoramento de células robotizadas de solda e estamparia de uma metalúrgica. O projeto reconstrói uma aplicação legada usando apenas **HTML5, CSS3 e JavaScript puro**, rodando 100% no navegador (sem back-end e sem banco de dados).

> **Curso:** Técnico em Informática para Internet — SESI SENAI Unidade Maravilha
> **Unidade Curricular:** Codificação para Front-End (100h)
> **Turma:** T TIIN 2026/1 N1
> **Docente:** Rodrigo Machado Rabenhorst
> **Aluno(a):** _(escreva seu nome aqui)_

---

## 1. Sobre o projeto

Uma metalúrgica instalou sensores IoT em suas células robotizadas. O código antigo da IHM usava tabelas para diagramar a página, não tinha semântica, tinha baixo contraste e nenhum controle de versão. Esta versão resolve esses problemas e atende dois perfis de usuário:

| Perfil | Dispositivo | O que precisa |
|---|---|---|
| Técnico de Manutenção | Tablet industrial (chão de fábrica) | Ver alertas críticos na hora, botões grandes para toque e acesso direto à abertura de Ordem de Serviço |
| Engenheiro de Produção | Desktop / notebook (sala de controle) | Indicadores de eficiência (OEE), filtros combinados, especificações técnicas e registro de decisões |

O botão **Modo Técnico / Modo Engenheiro** no cabeçalho alterna entre as duas visões (no Modo Engenheiro a interface fica mais compacta e o card de "Visão" é escondido).

---

## 2. Telas

O sistema tem quatro telas, navegáveis pelas abas do cabeçalho (sem rotas cegas):

1. **Monitoramento & Alertas**
   Banner de alerta crítico, indicadores (OEE global, ativos OK, em atenção e em falha), busca por texto, filtro por setor, filtro por estado e grade de equipamentos. Quando nenhum equipamento corresponde aos filtros, aparece a mensagem **"Nenhum ativo encontrado"** com um botão para redefinir os filtros.
2. **Detalhe do Robô / Ativo**
   Identificação do equipamento, badge de status, telemetria (temperatura, corrente, ciclos e vibração), tabela de especificações técnicas, histórico de eventos e botão para abrir a OS daquele ativo. Também é possível trocar de ativo por um seletor.
3. **Ordem de Serviço (OS)**
   Formulário com validação em tempo real, salvamento de rascunho e lista das OS emitidas.
4. **Comunicados & Decisões**
   Mural de diretrizes entre Engenharia e Manutenção, com formulário para publicar novos avisos nas categorias *Decisão de Engenharia*, *Segurança / NR-12* e *Passagem de Turno*.

---

## 3. Como executar

Não precisa instalar nada nem ter internet.

1. Baixe ou clone a pasta do projeto.
2. Abra o arquivo `index.html` em um navegador (Chrome, Edge ou Firefox).

Se preferir usar um servidor local (opcional):

```bash
# com Python
python -m http.server 8000
# depois acesse http://localhost:8000
```

Para voltar os dados ao estado inicial, limpe o armazenamento do site no navegador (F12 → Application → Local Storage → limpar).

---

## 4. Arquitetura

### Estrutura de arquivos

```
.
├── index.html   → estrutura da página (HTML5 semântico)
├── styles.css   → estilos, responsividade e modo engenheiro
├── app.js       → dados, filtros, validação, localStorage e navegação
└── README.md    → este arquivo
```

### Separação de responsabilidades

- **`index.html`** guarda apenas a estrutura. As listas (cards, telemetria, tabela, histórico, OS e mural) são preenchidas pelo JavaScript.
- **`styles.css`** usa variáveis CSS (`:root`) para as cores de estado: verde (Ok), amarelo (Atenção) e vermelho (Falha). Usa Grid e Flexbox para o layout.
- **`app.js`** é dividido em blocos comentados, na ordem das telas: dados → funções auxiliares → cabeçalho → Tela 1 → Tela 2 → Tela 3 → Tela 4 → início.

### Dados

Os equipamentos ficam em um array de objetos chamado `ativos`, dentro do `app.js`. São 6 equipamentos (robôs de solda ponto e MIG, prensa e cabine de pintura), cada um com: identificador, nome, setor, estado (`Ok`, `Atenção` ou `Falha`), telemetria, ficha técnica e histórico de eventos.

O **OEE global** não é um número fixo: é calculado pela média do campo `oee` de todos os ativos. A meta (85%) fica na constante `META_OEE`.

### Persistência (localStorage)

| Chave | O que guarda |
|---|---|
| `ordens` | Ordens de serviço emitidas |
| `comunicados` | Avisos publicados no mural |
| `rascunho` | Formulário de OS preenchido parcialmente (recuperado ao recarregar a página) |

---

## 5. Regras de validação da Ordem de Serviço

O formulário só é enviado se **todas** as regras forem atendidas. Os erros aparecem em vermelho abaixo de cada campo.

- Equipamento, prioridade, nome/matrícula, e-mail, telefone e diagnóstico são obrigatórios.
- O e-mail precisa ter um padrão válido (ex.: `tecnico@metalurgica.com.br`).
- O telefone precisa ter **pelo menos 10 dígitos** (a máscara é ignorada na contagem).
- O diagnóstico precisa ter **pelo menos 15 caracteres**.

O botão **Salvar Rascunho Local** guarda o que foi digitado no `localStorage`, e o rascunho é carregado automaticamente quando a página é aberta de novo.

---

## 6. Segurança da informação

- **Proteção contra XSS:** todo texto digitado pelo usuário (OS e comunicados) passa pela função `limpar()`, que troca `&`, `<`, `>`, `"` e `'` por seus códigos HTML antes de ser colocado na página. Assim, um texto como `<script>alert(1)</script>` aparece escrito na tela e não é executado.
- **Credenciais:** o projeto não usa senhas, chaves de API nem tokens, então não há nada sensível para versionar.
- **Sem dependências externas:** não há bibliotecas nem CDNs, o que evita carregar código de terceiros.

---

## 7. Acessibilidade (WCAG 2.1)

Decisões tomadas no projeto:

- **HTML5 semântico:** uso de `header`, `nav`, `main`, `aside`, `section`, `article`, `footer`, `table` com `thead`/`tbody` e `th scope`, e listas (`ul`) para conteúdos em lista.
- **Hierarquia de títulos:** um `h1` no cabeçalho, um `h2` por tela e `h3` nos blocos internos. Na tela de detalhe, o `h2` fica oculto visualmente (classe `.sr`), mas é lido por leitores de tela.
- **Formulários acessíveis:** todo campo tem `label` associado pelo `for`/`id`; campos obrigatórios são marcados com `*`; os erros ficam em elementos com `role="alert"` e o campo inválido recebe `aria-invalid="true"`.
- **Navegação por teclado:** todos os controles são `button`, `input` ou `select` nativos; há um link **"Ir para o conteúdo"** no início da página e um contorno de foco visível (`:focus-visible`).
- **Estado dos controles:** a aba atual usa `aria-current="page"`, e os botões de filtro e de modo usam `aria-pressed`.
- **Atualizações dinâmicas:** a grade de ativos e o mural usam `aria-live="polite"`, o banner de falha usa `role="alert"` e a mensagem de sucesso da OS usa `role="status"`.
- **Status sem depender só da cor:** o estado do equipamento sempre aparece também em texto (OK, ATENÇÃO, FALHA), não apenas pela cor.
- **Alvos de toque:** botões, campos e abas têm altura mínima de 44 a 48 px, pensando no uso em tablet com luvas ou mãos ocupadas.
- **Contraste:** textos escuros sobre fundos claros e botões com cores fortes para uso sob iluminação de fábrica. _(Uma verificação formal das taxas de contraste com uma ferramenta ainda não foi feita.)_

---

## 8. Responsividade

O layout se adapta a três tamanhos de tela:

- **Desktop (acima de 900 px):** grade de ativos em várias colunas e telas de OS e comunicados em duas colunas.
- **Tablet (até 900 px):** formulários e painéis passam para uma coluna.
- **Smartphone (até 520 px):** campos lado a lado viram coluna única e os botões dos cards ocupam a largura toda.

---

## 9. Controle de versão (Git)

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

## 10. Limitações

- Os dados de telemetria são **simulados** (arrays fixos no código); não há leitura real de sensores IoT.
- Como tudo fica no `localStorage`, os dados são locais a cada navegador e não são compartilhados entre pessoas.
- O número da OS é gerado em sequência no próprio navegador.
