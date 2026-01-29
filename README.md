# 🌐 Browser Stack

Docker Compose stack para navegador remoto com acesso via Playwright/CDP e VNC para autenticação manual.

## 📋 Serviços

| Serviço | Porta | Descrição |
|---------|-------|-----------|
| **chrome** | 3000 | Browserless API |
| **chrome** | 9222 | Chrome DevTools Protocol (CDP) |
| **chrome-vnc** | 7900 | noVNC (acesso web) |
| **chrome-vnc** | 5900 | VNC direto |
| **chrome-vnc** | 4444 | Selenium WebDriver |

## 🚀 Quick Start

```bash
# Subir a stack
docker compose up -d

# Ver logs
docker compose logs -f

# Parar
docker compose down
```

## 🔗 Acesso

### noVNC (para autenticação manual)
Abra no browser: http://localhost:7900

### Browserless Dashboard
Abra no browser: http://localhost:3000

### Playwright (Node.js)
```javascript
const { chromium } = require('playwright');

const browser = await chromium.connectOverCDP('http://localhost:9222');
const context = browser.contexts()[0];
const page = context.pages()[0] || await context.newPage();

await page.goto('https://linkedin.com');
// ... automação
```

### Puppeteer
```javascript
const puppeteer = require('puppeteer');

const browser = await puppeteer.connect({
  browserWSEndpoint: 'ws://localhost:3000'
});
```

## 🔐 Autenticação em Sites

1. Acesse http://localhost:7900 (noVNC)
2. Abra o site e faça login manualmente
3. A sessão fica ativa no container `chrome-vnc`
4. Use Selenium (porta 4444) para automação com sessão autenticada

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um `.env`:
```env
BROWSERLESS_TOKEN=seu-token-opcional
```

### Persistência de Sessão

Os volumes `chrome-data` e `vnc-data` mantêm dados entre restarts.

## 🛠️ Troubleshooting

```bash
# Ver status
docker compose ps

# Reiniciar serviço
docker compose restart chrome

# Limpar tudo (incluindo volumes)
docker compose down -v
```

## 📚 Referências

- [Browserless](https://browserless.io/docs)
- [Selenium Docker](https://github.com/SeleniumHQ/docker-selenium)
- [Playwright CDP](https://playwright.dev/docs/api/class-browsertype#browser-type-connect-over-cdp)
