# Birdie Social

Aplicacao web em React + Vite para consumir a API de tweets com autenticacao JWT descrita no enunciado.

## O que ja vem pronto

- Login e cadastro usando `/auth/login` e `/auth/register`
- Persistencia do token JWT no `localStorage`
- Rotas protegidas com `react-router-dom`
- Feed inicial consumindo `/feed`
- Perfil proprio e de outros usuarios
- Follow / unfollow via `/followers`
- Likes via `/likes`
- Replies via `/replies`
- Pagina `Explorar` com conteudo estatico

## Stack

- React
- Vite
- React Router DOM
- Axios

## Como rodar

1. Instale dependencias:

```bash
npm install
```

2. Crie seu arquivo `.env` com base no exemplo.

3. Ajuste a URL da API:

```env
VITE_API_URL=http://localhost:3333
```

4. Rode o projeto:

```bash
npm run dev
```

## Observacoes importantes

- O campo da tela de login aparece como "username ou email", mas o payload enviado segue a API fornecida: `username` e `password`.
- Se sua API devolver menos dados no `/feed`, a aplicacao tenta enriquecer cada item buscando `/tweets/:id`.
- Em caso de `401`, o token salvo localmente eh removido.
