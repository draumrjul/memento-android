# Memento para Android (app de verdade) · passo a passo

Este projeto vira um aplicativo instalado no Moto G, sem site e sem endereço. Ele usa o mesmo Supabase que você já configurou (veja `mobile/LEIA-ME.md`, passos 1 e 2). Quem compila o app é o GitHub, de graça. Você não instala nada pesado no PC.

O que o app tem: Hoje, Para fazer, Clientes, Prompts (e Notas, se ligado no PC), caixa de anotar rápido, **widget "Anotar"**, **botão no painel de notificações**, **atalho ao segurar o ícone** e **Compartilhar para o Memento**.

## 1) Criar o repositório no GitHub (uma vez)
1. Entre em https://github.com e clique em **New repository** (botão verde "New").
2. Nome: `memento-android`. Marque **Private** (privado). Clique **Create repository**.

## 2) Enviar os arquivos
1. Extraia o zip. Abra a pasta `android-app`.
2. Na página do repositório, clique em **uploading an existing file**.
3. Selecione **tudo o que está dentro de `android-app`** (as pastas `www`, `native`, `scripts`, `workflow`, `.github` e os arquivos soltos) e arraste para a página. Espere terminar de carregar e clique **Commit changes**.
4. Confira se aparece a pasta `.github`. **Se ela não subiu** (às vezes o navegador pula pastas que começam com ponto): clique em **Add file › Create new file**, no nome digite `.github/workflows/build-apk.yml` (as barras criam as pastas), abra o arquivo `workflow/build-apk.yml` do zip, copie o conteúdo, cole e clique **Commit changes**.

## 3) Esperar o GitHub compilar
1. Abra a aba **Actions** do repositório. A tarefa **Gerar APK do Memento** começa sozinha. (Se não começar: clique nela e em **Run workflow**.)
2. Leva uns 5 a 10 minutos. Bolinha amarela = trabalhando, **verde = pronto**, vermelho = deu erro.
3. Clique na execução que ficou verde. Lá embaixo, em **Artifacts**, clique em **Memento-APK**. Vai baixar um zip com o `app-debug.apk`.

## 4) Instalar no Moto G
1. Passe o `app-debug.apk` para o celular (cabo USB, Google Drive, ou mande para si mesmo no WhatsApp/Telegram).
2. Toque no arquivo. O Android vai pedir para **permitir instalar apps desconhecidos** nesse aplicativo (Arquivos/Chrome/Drive): permita só para esse passo.
3. Se o Play Protect avisar que o app não é verificado, toque em **Instalar mesmo assim**. É normal: é um app só seu.
4. Abra o Memento e entre com a URL do projeto, a chave anon, o email e a senha do Supabase.

## 5) Colocar o botão de anotar
- **Widget:** segure em um espaço vazio da tela inicial › **Widgets** › **Memento** › arraste **Anotar**. Um toque abre a caixinha.
- **Painel de notificações:** puxe a barra de cima duas vezes › ícone de lápis (editar) › arraste **Anotar ideia** para os botões ativos.
- **Atalho no ícone:** segure o ícone do Memento › **Nova ideia**.
- **Compartilhar:** em qualquer app, **Compartilhar › Memento**: o texto cai na caixinha.

Na tela bloqueada, o Android pede para você desbloquear antes de digitar. Isso é regra do sistema e nenhum app consegue mudar.

## Se der erro no GitHub
Abra a execução com ✗ vermelho, clique no passo que falhou, copie as últimas linhas da mensagem e mande para mim. Eu corrijo e você sobe o arquivo de novo.

## Atualizar o app depois
Suba os arquivos novos no repositório (Add file › Upload files). O GitHub gera outro APK sozinho. Instale por cima do antigo, e os dados continuam.

## Notas
- O APK é "debug" (assinado com a chave de testes). Serve para uso pessoal; não serve para publicar na Play Store.
- O app só conversa com o seu Supabase. Nada passa por mim nem por outro servidor.
- O site do Netlify que você usava não é mais necessário. Pode apagar.
