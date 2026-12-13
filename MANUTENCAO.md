# Manutenção & Operação — Guia do Gabriel 🛠️

Guia técnico do site da **Despertar PΨ**. Cobre rodar localmente,
publicar no Netlify, apontar o domínio, configurar os leads, o Google e
os analytics.

Stack: **Next.js 16 (App Router) + TypeScript + Tailwind v4**. Hospedado
no **Netlify** (plano grátis, permite uso comercial), no ar em
**https://despertarparapsi.com.br**. Repositório:
`github.com/gabrielnasci4/landing_page_despertar`.

---

## 1. Rodar no seu computador

```bash
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:3000
npm run build      # gera a versão de produção (testa se está tudo ok)
npm start          # serve a versão de produção localmente
```

Estrutura que importa:
```
src/
  app/            páginas (cada pasta = um endereço do site)
    terapias/[slug]/   template que gera as 9 páginas de terapia
    api/contato/       recebe o formulário (e-mail + planilha)
  components/      peças visuais reutilizáveis
  content/         ⭐ TODO o texto editável (é o que o Marco mexe)
  lib/             utilitários (whatsapp, seo, analytics, helpers)
public/fotos/     imagens (coloque as fotos aqui)
```

Regras do projeto:
- Nenhum texto de conteúdo dentro de componente — tudo em `src/content`.
- Cores e fontes são tokens em `src/app/globals.css`.
- Adicionar uma terapia = adicionar um item em `content/terapias.ts`.
  A página, o card, o sitemap e o SEO saem automáticos.

---

## 2. Subir para o GitHub

1. Crie um repositório **privado** no GitHub (ex.: `despertar-psi`).
2. Na pasta do projeto:
```bash
git add .
git commit -m "Primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/despertar-psi.git
git push -u origin main
```
> O `.gitignore` já ignora `node_modules`, `.next` e `.env*`. As chaves
> secretas nunca vão para o GitHub.

---

## 3. Publicar no Netlify (grátis)

> O site já está publicado no Netlify. Esta seção serve de referência
> (por exemplo, se um dia precisar recriar o site).

1. Entre em https://app.netlify.com e faça login **com o GitHub**.
2. **Add new site > Import an existing project > GitHub** e selecione o
   repositório.
3. O Netlify detecta o Next.js sozinho (o `netlify.toml` já está
   configurado). Clique em **Deploy**.
4. Em ~2 min o site está no ar em `algo.netlify.app`.

A partir daí: todo `git push` para a `main` **republica sozinho**. E o
Marco editando pelo GitHub aciona esse mesmo fluxo.

### Variáveis de ambiente
Em **Site configuration > Environment variables**, adicione as chaves do
arquivo `.env.example` (veja seções 5, 6 e 7). Depois de adicionar,
faça um novo deploy (**Deploys > Trigger deploy**) para elas valerem.

---

## 4. Apontar o domínio próprio (já configurado)

O domínio `despertarparapsi.com.br` já está apontado para o Netlify.
Registro para referência futura:

1. No Netlify: **Domain management > Add a domain** e digite o domínio.
   Mantenha o **DNS externo** (o do Registro.br) — não troque os
   nameservers.
2. No **Registro.br** (Configurar endereçamento), aponte o registro **A**
   do domínio raiz para o IP do Netlify: **`75.2.60.5`**.
3. Propaga em minutos a algumas horas. O **HTTPS (Let's Encrypt) é
   emitido automaticamente** assim que o DNS aponta para o Netlify.
4. O `siteUrl` em `src/content/clinica.ts` já está com o domínio final.

> Trocou o host ou o IP? Se o site ficar fora do ar só na sua máquina,
> limpe o cache de DNS: no Windows, `ipconfig /flushdns` (o resto da
> internet atualiza sozinho no prazo do DNS).

---

## 5. Leads por e-mail (Resend)

1. Crie conta grátis em https://resend.com (3.000 e-mails/mês).
2. Gere uma **API Key** e, de preferência, verifique um domínio para o
   remetente (ex.: `contato@despertarparapsi.com.br`).
3. No Netlify (**Site configuration > Environment variables**), defina:
   - `RESEND_API_KEY`
   - `CONTATO_EMAIL_DESTINO` (e-mail do Marco)
   - `CONTATO_EMAIL_REMETENTE` (remetente verificado)

Sem isso, o formulário ainda funciona: ele apenas abre o WhatsApp já
preenchido (a captura por e-mail/planilha é um extra).

---

## 6. Leads na planilha do Google (CRM simples)

Cada contato enviado pelo formulário vira uma linha numa planilha e gera
um e-mail de aviso para `despertarparapsi@gmail.com`.

**Conta:** criar na conta da clínica (`despertarparapsi@gmail.com`) —
os contatos são clientes da clínica.

1. O código completo, com o passo a passo, está em
   [`docs/apps-script-contatos.gs`](docs/apps-script-contatos.gs).
2. Depois de implantar como **App da Web**, copie o URL (termina em
   `/exec`) e coloque em `src/lib/ferramentas.ts`, na linha
   `WEBHOOK_PLANILHA` (ou na variável `NEXT_PUBLIC_PLANILHA_WEBHOOK_URL`
   da Cloudflare, que tem prioridade).
3. Ao alterar o script depois: **Gerenciar implantações → editar →
   Nova versão**. Assim o URL continua o mesmo.

Enquanto o URL não estiver configurado, o formulário só abre o WhatsApp
já preenchido — se a pessoa desistir de mandar, o contato se perde.

---

## 7. Analytics e SEO

- **Microsoft Clarity (em uso):** recebe os eventos abaixo (só o nome,
  sem dados pessoais e sem a terapia de interesse). No painel, filtre
  as sessões pelo nome do evento (eventos personalizados / "Custom
  events"). Vale só daqui para frente; não há dados antigos.
  - `capsula_link_aberto`: abriu o site pelo link `/#capsula`
    (o divulgado). Clicar em "Mensagem do dia" no menu não conta.
  - `capsula_visualizada`: a mensagem do dia ficou pelo menos metade
    visível por 1 segundo seguido, com a aba aberta.
    (Esses dois contam no máximo uma vez por visita.)
  - `frase_sorteada`: clicou em "Tirar outra mensagem".
  - `clique_whatsapp`: clicou em um botão de WhatsApp.
  - `contato_tentativa`: enviou o formulário (dados válidos).
  - `whatsapp_abertura_solicitada` / `whatsapp_abertura_falhou`: o site
    pediu ao navegador para abrir o WhatsApp (ou deu erro). NÃO é
    contato confirmado: a pessoa ainda precisa tocar em Enviar lá.
  - `envio_formulario`: contato GRAVADO na planilha (só existe quando a
    planilha estiver ligada; hoje nunca acontece).
  - `descobertas_faixa` / `descobertas_menu` / `descobertas_rodape`:
    clicou para ir às Descobertas (pela faixa colorida, pelo menu ou
    pelo rodapé). O que a pessoa faz lá aparece no painel das
    Descobertas, que é do Marco.
  - Não some os "Smart Events" automáticos do Clarity (formulário,
    cliques) a estes, como se fossem contatos a mais.
  - `quiz_concluido`, `autoteste_concluido`, `autoteste_compartilhado`.
- **GA4:** crie a propriedade, pegue o ID `G-XXXX` e defina
  `NEXT_PUBLIC_GA_ID`. Só carrega após o consentimento de cookies.
  Recebe os mesmos eventos; o único parâmetro permitido é `origem`
  (onde fica o botão), definido em `src/lib/analytics.ts`.
- **Meta Pixel:** defina `NEXT_PUBLIC_META_PIXEL_ID` para remarketing.
- **Google Search Console** (https://search.google.com/search-console):
  adicione o domínio e envie `https://SEU_DOMINIO/sitemap.xml`.
- **Rich Results Test** (https://search.google.com/test/rich-results):
  valide `LocalBusiness` e `FAQPage` de algumas páginas.

### Google Meu Negócio (o que mais traz cliente presencial)
Crie/otimize o perfil em https://business.google.com com o **mesmo**
nome, endereço e telefone do site (categoria: ex. "Terapeuta
holístico"), fotos e link para o site. É o que coloca a clínica no mapa
e coleta avaliações.

---

## 8. Trocar as fotos

Coloque os arquivos em `public/fotos/` e, no componente `PhotoSlot` da
página, informe o `src` (ex.: `src="/fotos/marco.jpg"`). Enquanto não
houver `src`, aparece um placeholder elegante. Use imagens em boa
resolução — o `next/image` gera WebP/AVIF e redimensiona sozinho.

---

## 9. Checklist antes de considerar "no ar"

- [ ] Endereço, horários e CNPJ preenchidos em `clinica.ts`
- [ ] Formação e história do Marco em `sobre` / `clinica.ts`
- [ ] Fotos reais no lugar dos placeholders
- [ ] `siteUrl` com o domínio final
- [ ] Variáveis de ambiente no Netlify + novo deploy
- [ ] `npm run build` sem erros
- [ ] Testar o formulário ponta a ponta (e-mail chega? linha na planilha?)
- [ ] Testar os botões de WhatsApp no **celular**
- [ ] Sitemap enviado no Search Console
- [ ] Google Meu Negócio criado
