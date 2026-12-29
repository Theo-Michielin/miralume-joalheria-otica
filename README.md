# Landing page: Miralume Joalheria e Ótica

Projeto conceitual de portfólio. A loja, os contatos, os produtos e as avaliações são fictícios. Desenvolvido por Théo Michielin.

Página única em HTML, CSS e JavaScript puros, pensada primeiro para o celular. O objetivo é levar o visitante a chamar no WhatsApp ou ir à loja.

Demonstração: https://theo-michielin.github.io/miralume-joalheria-otica/

## Como abrir

Abra `index.html` no navegador. Não há instalação nem etapa de build.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e textos fixos |
| `style.css` | Estilos, do celular ao desktop |
| `script.js` | Objeto `LOJA` com todos os dados, seguido do funcionamento |
| `assets/img/` | Fotos em WebP e favicon |

## Como editar

Tudo que muda fica no objeto `LOJA`, no início do `script.js`: contato, horário, categorias, produtos, serviços, avaliações e perguntas.

- `ativo: false` em uma categoria esconde essa categoria da página.
- `whatsapp` está vazio de propósito: os botões abrem o WhatsApp com a mensagem pronta e pedem para escolher o contato. Em um site real, coloque o número com país e DDD.
- O endereço não existe, então `linkMapa` abre só o estado no Google Maps.

Se publicar em outro domínio, troque o endereço em `og:url` e `og:image`, no `index.html`.

## Imagens

As fotos são ilustrativas.

- Geradas por IA (ElevenLabs, GPT Image): `hero-oculos-e-anel`, `gargantilha-arvore-da-vida`, `brinco-ponto-de-luz`
- [Unsplash](https://unsplash.com/license): JESUS ECA (`categoria-joias`), Jess Bailey (`relogio-de-pulso`, `categoria-relogios`), ZEELOOL Glasses (`armacao-grau`), Bartosz Sujkowski (`categoria-oculos-de-grau`), charlesdeluvio (`oculos-de-sol`), Annie Williams (`categoria-oculos-de-sol`), Sincerely Media (`otica-armacao`), Mariano Rivas (`aliancas`), Alexis Antoine (`aliancas-par`), Sandy Millar (`categoria-aliancas`), Taylor Ulmer (`loja-vitrine`)
- Nas fotos de Jess Bailey, a cor da pulseira verde-água foi escurecida para combinar com a página.
