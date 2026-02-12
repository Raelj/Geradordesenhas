# Pedped App - Gerador de Senha

Gerador de senhas aleatórias com opções personalizáveis. Permite definir o tamanho da senha e escolher quais tipos de caracteres incluir.

## Funcionalidades

- **Tamanho configurável** — Defina quantos caracteres a senha terá (padrão: 12).
- **Letras minúsculas** — Sempre incluídas (a–z).
- **Letras maiúsculas** — Opção para incluir A–Z.
- **Números** — Opção para incluir 0–9.
- **Caracteres especiais** — Opção para incluir `!@#$%^&*()_+`.

## Como usar

### Versão web (recomendado)

1. Abra o arquivo `senha.html` no navegador.
2. Ajuste o tamanho da senha e marque as opções desejadas.
3. Clique em **Gerar Senha**.
4. A senha aparecerá no campo "Senha gerada". Você pode copiar e colar onde precisar.

### Versão console (Node.js)

No terminal, na pasta do projeto:

```bash
node senha.js
```

Siga os prompts para informar o tamanho e as opções. A senha será exibida no console.

## Arquivos do projeto

| Arquivo     | Descrição                                      |
|------------|-------------------------------------------------|
| `senha.html` | Interface web do gerador (Bootstrap)           |
| `senha.js`   | Lógica em JavaScript (uso no console/Node)     |

## Requisitos

- **Web:** qualquer navegador moderno.
- **Console:** [Node.js](https://nodejs.org/) (para rodar `senha.js`).

## Observação de segurança

As senhas são geradas no seu próprio dispositivo. Nenhum dado é enviado para servidores externos. Use senhas fortes e não as compartilhe.

---

Desenvolvido como parte do **Pedped App**.
