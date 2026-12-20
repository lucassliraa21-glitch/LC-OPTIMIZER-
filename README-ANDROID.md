# LC OPTIMIZER — gerar APK pelo GitHub Actions

Este pacote contém o site original e a configuração para empacotá-lo como aplicativo Android usando Capacitor.

## Enviar ao GitHub pelo celular
1. Extraia este ZIP no celular.
2. Abra o repositório `https://github.com/lucassliraa21-glitch/LC-OPTIMIZER-`.
3. Use **Add file > Upload files** e envie o conteúdo extraído (incluindo a pasta `.github`).
4. Faça o commit na branch `main`.
5. Abra a aba **Actions**, selecione **Gerar APK Android** e toque em **Run workflow** se o fluxo não iniciar automaticamente.
6. Quando terminar com sucesso, abra a execução e baixe **LC-OPTIMIZER-APK** em Artifacts.
7. Extraia o arquivo baixado para encontrar `app-debug.apk`.

## Observações
- O APK contém os arquivos do site dentro do aplicativo; não depende do endereço Netlify para carregar a interface.
- Este é um APK de depuração para instalação/testes. Para publicar na Play Store ou distribuir uma versão final assinada, será necessária uma chave de assinatura Android.
- O app mantém os limites descritos no README original: os controles organizam preferências e orientações, mas não alteram configurações internas do Free Fire nem configurações protegidas do Android.
