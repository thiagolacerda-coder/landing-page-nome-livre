# 🟢 Nome Livre — Landing Page + Área de Membros

Plataforma completa de curso informativo sobre regularização de CPF, limpeza de nome e recuperação de crédito no mercado financeiro.

---

## 🌐 Site ao vivo

> Substitua pelo seu link após publicar no Netlify ou GitHub Pages

```
https://nomelivre.netlify.app//
```

---

## 📁 Estrutura de Arquivos

```
landing-financeira/
│
├── index.html              ← Landing page principal
├── area-membros.html       ← Área de membros (acesso após pagamento)
│
├── css/
│   ├── tokens.css          ← Variáveis CSS (cores, fontes, espaços)
│   ├── base.css            ← Reset e tipografia
│   ├── components.css      ← Botões, cards, modal, badges
│   ├── sections.css        ← Estilos por seção + responsivo
│   └── animations.css      ← Animações e Intersection Observer
│
├── js/
│   ├── main.js             ← Navbar, FAQ, scroll, contadores
│   └── checkout.js         ← Modal de planos + redirect Mercado Pago
│
└── README.md               ← Este arquivo
```

---

## 🎨 Identidade Visual

| Elemento | Valor |
|---|---|
| **Marca** | Nome Livre |
| **Cor primária** | Verde `#2E7D32` |
| **Cor de destaque / CTA** | Amarelo `#FFD600` |
| **Fonte principal** | Nunito (headings) |
| **Fonte corpo** | Nunito Sans |

---

## 💳 Planos e Pagamento

| Plano | Preço | Link Mercado Pago |
|---|---|---|
| **Básico** | R$ 19,90 | `js/checkout.js` → `paymentUrl` do plano básico |


Para atualizar os links de pagamento, edite o topo de `js/checkout.js`:

```js
const PLANOS = [
  {
    id: 'basico',
    preco: 'R$ 19,90',
    paymentUrl: 'https://mpago.la/2HxJeme',
  },
];
```

---

## 📚 Conteúdo do Curso (Área de Membros)

| Aula | Título |
|---|---|
| Aula 1 | Introdução — Por que as restrições são indevidas? |
| Aula 2 | Todos os documentos que serão necessários |
| Aula 3 | Como puxar o extrato Serasa e os prints necessários |
| Aula 4 | Como Ajuizar a Ação Gratuitamente |
| Aula 5 | Como Aumentar o Score |

---

## ✏️ O que personalizar antes de publicar

### 1. Link da Liminar (Aula 3)
Em `area-membros.html`, procure por:
```
href="COLE_AQUI_O_LINK_DO_GOOGLE_DRIVE"
```
Substitua pelo link do seu Google Drive com permissão **"Qualquer pessoa com o link pode baixar"**.

### 2. Links de pagamento
Em `js/checkout.js`, atualize os dois `paymentUrl` com seus links reais do Mercado Pago.

### 3. Dados do footer
Em `index.html`, atualize:
- CNPJ
- E-mail de suporte
- Links das redes sociais

### 4. Meta description (SEO)
Em `index.html`, linha `<meta name="description"...>`, coloque uma descrição real do produto.

---

## 🚀 Como publicar

### Netlify (recomendado — mais fácil)
1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta `landing-financeira/` na área de deploy
3. Pronto — site no ar em segundos ✅

### GitHub Pages
1. Suba os arquivos em um repositório público
2. Vá em **Settings → Pages → Source: main → Save**
3. Site disponível em `https://seu-usuario.github.io/nome-do-repo`

---

## 🔐 Proteção da Área de Membros

Atualmente a área de membros é protegida por **obscuridade de URL** — o link não é divulgado publicamente. Para proteção por senha, entre em contato ou adicione uma camada de autenticação simples no `area-membros.html`.

---

## 📞 Suporte e Contato

- **E-mail:** thiagolacerdalan@gmail.com
- **WhatsApp:** (83) 98718-6070

---

## ⚖️ Licença

© 2026 Nome Livre. Todos os direitos reservados.
Este código é de uso exclusivo do proprietário do projeto. Nenhuma parte pode ser copiada, distribuída ou reutilizada sem autorização expressa.
