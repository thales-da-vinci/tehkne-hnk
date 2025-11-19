# tehkne-hnk

Proxy simples para a API do Notion hospedado como Serverless Functions na Vercel.

## Estrutura do projeto

- `api/notion/create-page.js` — rota POST que cria páginas no Notion.
- `api/notion/update-page.js` — rota PATCH que atualiza páginas no Notion.
- `package.json` — dependências (usa `node-fetch`).
- `vercel.json` — configuração de build e rotas para Vercel.

## Variáveis de ambiente

No painel do projeto Vercel (Settings → Environment Variables) adicione:

```
NOTION_TOKEN=secret_xxxxxxxxxxxxxxxxx
```

Substitua `secret_xxxxxxxxxxxxxxxxx` pelo seu token do Notion (integration token).

## Como usar (local / GitHub)

1. Inicialize o repositório local (se ainda não feito):

```powershell
git init
git add .
git commit -m "Deploy Notion Proxy"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/tehkne-hnk.git
git push -u origin main
```

2. No Vercel: `https://vercel.com/new` → conecte sua conta GitHub → selecione `thales-da-vinci/tehkne-hnk` → Deploy.

3. Adicione a variável `NOTION_TOKEN` no ambiente do projeto no Vercel.

## URLs pós-deploy

Supondo que o projeto Vercel fique em `https://tehkne-hnk.vercel.app`, as rotas são:

- `POST /api/notion/create-page`
- `PATCH /api/notion/update-page`

Substitua o domínio pelo domínio real do seu deploy Vercel.

## Exemplo de chamadas

Usando `curl` para criar uma página (exemplo mínimo — ajuste `parent` e `properties` conforme sua integração Notion):

```bash
curl -X POST https://tehkne-hnk.vercel.app/api/notion/create-page \
  -H "Content-Type: application/json" \
  -d '{
    "parent": { "database_id": "seu_database_id" },
    "properties": {
      "Name": { "title": [{ "text": { "content": "Teste via proxy" } }] }
    }
  }'
```

Exemplo `curl` para atualizar propriedades de uma página:

```bash
curl -X PATCH https://tehkne-hnk.vercel.app/api/notion/update-page \
  -H "Content-Type: application/json" \
  -d '{ "page_id": "SEU_PAGE_ID", "properties": { "Status": { "select": { "name": "Concluído" } } } }'
```

Exemplo em Node.js usando `node-fetch` (no seu app cliente):

```js
import fetch from 'node-fetch';

await fetch('https://tehkne-hnk.vercel.app/api/notion/create-page', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ /* body conforme Notion */ }),
});
```

## Observações

- Os endpoints deste repositório são um *proxy* — o token do Notion fica no servidor (Vercel) e não é exposto ao cliente.
- As rotas usam a versão Notion `2022-06-28` conforme o código das funções.
- `node-fetch` está listado em `package.json` para execução no ambiente serverless.

Se quiser, eu posso também:

- adicionar exemplos mais completos de `body` para `create-page` (com blocos e propriedades complexas),
- gerar um pequeno script de teste local que manda requests para as rotas,
- ou conectar o repositório ao Vercel via `vercel` CLI (eu posso gerar os comandos para você executar).

---

Criado automaticamente — instruções por GitHub Copilot assistente.
