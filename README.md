# Used Parts Car

Landing page em inglês para usedpartscar.com. As categorias de peças são exemplos fixos de solicitação. O visitante pode escolher uma categoria ou informar outra peça diretamente no formulário. O VIN é opcional e, quando preenchido, é validado no formato de 17 caracteres e enviado junto com o pedido.

## Formulário

1. Crie o formulário no Formspree e configure o Gmail do cliente como destinatário. Confirme a conta e o endereço no painel.
2. Cole o endpoint público em `quoteEndpoint` no arquivo `config.js`. Com o endpoint em branco, a página mostra o modo demonstração e nenhuma solicitação sai do navegador.
3. Use `contactEmail` apenas se o cliente quiser exibir publicamente esse endereço no rodapé. Com o campo em branco, o rodapé encaminha para o formulário.
4. Após a publicação, faça um envio de teste e confirme tanto o registro no Formspree quanto a chegada ao Gmail.

## Publicação e domínio

1. Coloque o conteúdo do pacote na raiz do repositório GitHub do cliente. No Cloudflare Pages, importe esse repositório e selecione a branch de produção. Este é um site estático, com arquivos na raiz e sem etapa de build.
2. Abra o endereço de prévia para conferir o site. No projeto do Cloudflare Pages, adicione `usedpartscar.com` em **Custom domains**.
3. Para publicar no domínio raiz com Cloudflare Pages, adicione o domínio à conta Cloudflare e siga a instrução de nameservers fornecida para a zona. Antes de trocar os nameservers na GoDaddy, confira se os registros DNS existentes necessários estão na zona do Cloudflare. O registro e a renovação do domínio ficam na GoDaddy.
4. Adicione `www.usedpartscar.com` como domínio personalizado e configure o redirecionamento para `https://usedpartscar.com`. Confira HTTPS, ambos os endereços e o formulário publicado.

[Cloudflare Pages — custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Formspree — HTML forms](https://help.formspree.io/articles/building-your-form/building-an-html-form)
