# LC OPTIMIZER — versão profissional 1.0.1

PWA em português, com quatro abas na ordem definida:
1. Precision
2. Otimização
3. Boneco Lento LC
4. Sobre

## O que funciona
- Precision: ativar/desativar o painel, controle deslizante, perfis e restauração do padrão.
- Otimização: alternar e salvar localmente as preferências informativas.
- Boneco Lento LC: ativar/desativar a preferência local e consultar orientações de treino.
- Sobre: exibir os dados de dispositivo disponibilizados pelo navegador e compartilhar o endereço do app.
- Preferências salvas localmente no navegador.
- PWA instalável e cache básico para abrir offline após a primeira visita.

## Limites técnicos
Por ser um PWA comum, o app não consegue alterar configurações internas do Free Fire, interferir na movimentação dos personagens, forçar FPS/144 Hz, limpar RAM, alterar GPU ou controlar a rede. Os controles dessas telas guardam preferências e exibem orientações, sem modificar o jogo ou o Android.
O navegador também pode ocultar modelo exato, RAM, armazenamento e outros dados do aparelho. A aba Sobre mostra apenas informações que o navegador disponibiliza. Os dados são processados no próprio dispositivo e não são enviados pelo código para um servidor.

## Publicação no Netlify
1. Extraia este ZIP.
2. No Netlify, abra o site existente e use Deploys > Deploy manually (ou Netlify Drop, se estiver criando um site novo).
3. Envie a pasta extraída que contém `index.html` na raiz. Não envie o ZIP compactado diretamente.
4. Aguarde o deploy terminar e abra o endereço HTTPS do site.
5. No Android, abra o endereço no Chrome e use o menu > Instalar app / Adicionar à tela inicial.

O Service Worker exige HTTPS (ou localhost para testes). Para atualizar um site existente, publique a nova pasta no mesmo site do Netlify; não crie um segundo site sem necessidade.
