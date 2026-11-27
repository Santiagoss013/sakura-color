# Sakura Color — site

## Como rodar
1. Abra a pasta `sakura-color` no VS Code (File → Open Folder).
2. Instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

## Páginas
index.html · produtos.html · produto.html (detalhe, ex.: produto.html?id=pigma-brush)
inspiracao.html · contato.html · perfil.html · carrinho.html

## Imagens — salve todas em img/ com ESTES nomes

| Imagem | Nome do arquivo | Onde aparece |
|---|---|---|
| Aya de corpo inteiro | personagem-aya.png | Hero da Home |
| Aya no círculo | avatar-aya.png | Meu espaço |
| Foto rosa em retícula | foto-perfil.jpg | Meu espaço |
| Jovem com as mãos no rosto | foto-historia.jpg | Home, faixa marrom |
| Aquarela verde e azul | insp-1.jpg | Inspiração 01 |
| Diário semanal | insp-2.jpg | Inspiração 02 |
| Happy Holi | insp-3.jpg | Inspiração 03 |
| Mandala no papel preto | insp-4.jpg | Inspiração 04 |
| Pen-touch dourada (diagonal) | destaque-marcador.png | Destaque: Marcadores |
| Caixa de pastel Nouvel (24) | destaque-pastel.png | Destaque: Pastel |
| Caixa Koi Water Colors | destaque-aquarela.png | Destaque: Aquarela |
| Gelly Roll branca (diagonal) | destaque-gel.png | Destaque: Caneta gel |
| Pen-touch dourada (horizontal) | pen-touch.png | Produtos, Carrinho |
| Pen-touch preta 0.7 | pen-touch-extra-fine.png | Mais vendidos |
| Pigma bege "BRUSH" | pigma-brush.png | Produtos |
| Pigma preta ponta pincel | pigma-pen-brush.png | Mais vendidos |
| Pigma Holder (imagem maior) | pigma-holder.png | Produtos, Carrinho |
| Koi Coloring Brush (ponta azul) | koi-coloring-brush.png | Mais vendidos |
| Gelly Roll Moonlight azul-clara | gelly-roll.png | Mais vendidos |
| Quickie azul | quickie.png | Mais vendidos |
| Lapiseira rosa | retrico.png | Produtos, Carrinho |
| Nouvel Carré 12 cores | nouvel-colorido.png | Produtos |
| Nouvel Carré preto (6) | nouvel-preto.png | Produtos |
| Poster Color vermelho | poster-color.png | Produtos |
| Mat Water Colors 24 | mat-water-colors.png | Produtos |

## Ainda faltam (o site funciona sem elas)
- logo-sakura.png → sem ela aparece um 桜 no lugar
- hero-cerejeira.jpg → sem ela o hero fica com um degradê rosa
- foto-contato.jpg (jovem com os botons)
- koi-water.png
- icone-youtube.png, icone-facebook.png, icone-tiktok.png, icone-whatsapp.png, icone-instagram.png

## Onde editar
- Produtos, preços e descrições: js/app.js → PRODUTOS
- Textos "Ideal para" e "Como usar": js/app.js → INFO_CATEGORIA
- Frete e frete grátis: js/app.js → FRETE e FRETE_GRATIS
- Cores e fontes: css/style.css → :root
- WhatsApp: contato.html → troque https://wa.me/ por https://wa.me/55DDDNUMERO
