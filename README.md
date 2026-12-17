# Portfólio de Bruno Forte

Abra `index.html` no navegador. Se recebeu o ZIP, extraia a pasta inteira antes de abrir o arquivo. A navegação, os gráficos, os PDFs e o vídeo funcionam localmente. Só o perfil do LinkedIn e o envio de mensagens dependem de serviços externos.

## Publicação

A página está pronta para hospedagem estática. Coloque `index.html`, `styles.css`, `script.js`, `.nojekyll`, `assets/` e `projetos/` no diretório servido pelo GitHub Pages. Preserve os caminhos relativos e as letras minúsculas. No pacote entregue, a pasta de mídias inclui apenas arquivos usados pelo site.

O endereço configurado para metadados e compartilhamento é [fortee21.github.io/bruno-forte-portfolio](https://fortee21.github.io/bruno-forte-portfolio/), conforme o currículo. Se o endereço mudar, atualize `baseUrl` em `build.mjs` e gere as páginas novamente. O gerador trabalha apenas com arquivos locais.

## Manutenção

Com Node.js 20 ou mais recente, execute estes comandos na pasta do projeto após uma edição.

```sh
node build.mjs
node verificar.mjs
```

O primeiro comando recria o HTML e os gráficos em SVG. Edições manuais nas páginas geradas serão sobrescritas. O segundo confere os destinos locais, as âncoras e os metadados. Use `node verificar.mjs --arquivos` para obter a lista de arquivos que o site utiliza, inclusive quando houver fotos de arquivo na pasta local.

- `src/pt-BR.mjs` reúne os textos, as seções, os dados dos projetos e as legendas. Os três primeiros projetos aparecem em destaque.
- `src/graphics.mjs` reúne o desenho do sinal, o contorno do retrato e os gráficos. Os resultados de AUROC vêm da tabela do projeto de lubrificação. Os percentuais da inspeção vêm da apresentação da equipe.
- `build.mjs` contém o modelo das páginas, os contatos e os metadados. Para acrescentar um projeto, use um identificador exclusivo em letras minúsculas, separe as palavras com hífen e siga a estrutura de um projeto existente. As figuras dos estudos usam WebP ou SVG.
- `styles.css` define a paleta, a tipografia e o layout responsivo. O script controla o menu compacto e a ampliação das figuras.
- `assets/social.jpg` é a imagem de compartilhamento de 1.200 × 630 pixels. Atualize-a quando trocar a identidade visual.
- Para acrescentar outro idioma, crie um módulo de conteúdo equivalente com o campo `lang` correspondente. Importe-o em `build.mjs` e registre a pasta e o módulo em `locales`. As páginas e os gráficos desse idioma terão caminhos próprios e compartilharão os componentes, os estilos e as mídias. Acrescente links de idioma somente quando as traduções estiverem prontas.

## Créditos e documentos

O pôster do ENIAC 2026 apresenta a autoria coletiva. O relatório do ChestX-ray8 conserva o conteúdo acadêmico, com a matrícula retirada da capa na cópia do site. A demonstração da motocicleta preserva os quadros originais sem a trilha sonora. Os currículos do site usam agosto de 2026 para o término do estágio, nível C1 de inglês e B1 de francês, conforme as fontes mais recentes.