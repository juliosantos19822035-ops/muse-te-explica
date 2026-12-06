# Landing page — Muse-te-explica

Página estática da **Muse-te-explica / IA para Iniciantes**: explica por que o Julio Santos escolhe trabalhar com a Muse, mostra as redes sociais e vende o guia **"Muse AI — do iniciante ao avançado"** (R$ 19,90 no Pix).

## O que tem nesta pasta

| Arquivo | O que é |
|---|---|
| `index.html` | A página inteira (estrutura e textos) |
| `styles.css` | Todo o visual (cores, layout, responsivo) |
| `script.js` | Só JavaScript simples: FAQ expansível e gerador de prompt |
| `capa-guia.jpg` | Capa do guia |
| `qrcode-pix-guia.png` | QR Code Pix do guia (valor fixo de R$ 19,90) |

Não há build, backend nem dependências externas: é só abrir o `index.html` que a página funciona. Todos os caminhos são relativos, então basta subir **esta pasta inteira** no GitHub.

## Como publicar no GitHub Pages (hospedagem gratuita)

1. **Crie o repositório no GitHub**
   - Acesse https://github.com/new
   - Nome do repositório: `muse-te-explica` (ou outro nome que você preferir)
   - Deixe como **Public** (o GitHub Pages gratuito exige repositório público)
   - Clique em **Create repository**

2. **Suba os arquivos desta pasta**
   - Na página do repositório, clique em **uploading an existing file** (ou no botão **Add file → Upload files**)
   - Arraste **todos os arquivos desta pasta** (`index.html`, `styles.css`, `script.js`, `capa-guia.jpg`, `qrcode-pix-guia.png`) para a área de upload
   - Clique em **Commit changes**

3. **Ative o GitHub Pages**
   - No repositório, vá em **Settings** (Configurações)
   - No menu lateral, clique em **Pages**
   - Em **Build and deployment → Source**, escolha **Deploy from a branch**
   - Em **Branch**, escolha **main** e a pasta **/(root)**
   - Clique em **Save**

4. **Pronto!**
   - Aguarde 1 a 2 minutos. O endereço da sua página será:
   - `https://SEU-USUARIO.github.io/muse-te-explica/`
   - (troque `SEU-USUARIO` pelo seu nome de usuário no GitHub e `muse-te-explica` pelo nome do repositório, se você usou outro nome)

## Como funciona a venda do guia

A página é estática: ela **não confirma o pagamento nem entrega o PDF sozinha**. O fluxo é manual, como hoje:

1. O visitante paga **R$ 19,90 no Pix** escaneando o QR code da página.
2. Ele manda o comprovante no **WhatsApp** (botão na página) ou na DM do Instagram/Facebook.
3. Você confere o pagamento e envia o PDF do guia para ele.

## Testar antes de subir

Abra o arquivo `index.html` no navegador (duplo clique) e confira: o título, as seções, as imagens (capa e QR code), os links das redes e o gerador de prompt.

## Atualizações futuras

Para mudar textos, preços ou links, edite o `index.html` e suba o arquivo de novo no GitHub (mesmo processo do passo 2). A página é atualizada sozinha em 1 a 2 minutos.
