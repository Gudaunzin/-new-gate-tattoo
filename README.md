# Newgate Tattoo Studio - Projeto de Autoria Web

Projeto acadêmico em HTML, CSS e JavaScript, organizado em cinco páginas independentes e interligadas.

## Páginas
- `index.html` - início, projetos recentes e cartões de artistas.
- `projetos.html` - categorias filtráveis e galeria de tatuagens.
- `orcamento.html` - formulário demonstrativo de orçamento e contato.
- `artistas.html` - cartões de apresentação dos tatuadores.
- `estudio.html` - apresentação do estúdio, tabela de estilos e listas.

## Organização
- `css/style.css` - variáveis do Design System, layout, efeitos e responsividade.
- `js/script.js` - dropdown, filtros, destaque visual, contagem de imagens, resumo e validação do formulário.
- `assets/img/` - imagens exportadas do PDF de referência do Figma.

## Como abrir
Abra a pasta no Visual Studio Code e execute `index.html` com Live Server. O projeto não depende de instalação de pacotes.

## Requisitos implementados
- Cinco documentos HTML com navegação comum e `aria-current="page"`.
- Estrutura semântica, títulos organizados, listas, links e imagens com texto alternativo.
- Tabela com `caption`, `thead`, `tbody` e `th scope`.
- Formulário com `action`, `method="post"`, `label`, `id`, `name`, `fieldset`, `legend`, vários tipos de campo e validação.
- JavaScript externo com `addEventListener`, `preventDefault()`, `trim()`, mensagens próximas aos campos, confirmação antes de limpar e filtros.
- Paleta e tipografia centralizadas em variáveis CSS em `:root`.

## Observação sobre o formulário
O envio é interceptado pelo JavaScript para a demonstração acadêmica. Nenhum dado é enviado ou armazenado. Os campos de senha ficam em uma seção demonstrativa e não devem receber senhas pessoais.

## Referência visual
O layout utiliza como base o arquivo `Newgate TATTOO.pdf` exportado do Figma: barra superior marrom, fundo preto, tipografia serifada, elementos náuticos, cartões dos artistas, madeira e fotografias do portfólio.
