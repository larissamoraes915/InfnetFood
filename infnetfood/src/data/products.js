export const PRODUCTS = [
  { 
    id: '1', categoryId: '1', title: 'X-Tudo', price: 32.00, 
    description: 'Pão, blend bovino, ovo, bacon, presunto, queijo, alface, tomate, milho e batata palha.',
    image: 'https://portalbelohorizonte.com.br/sites/default/files/arquivos/comer-e-beber/2025-02/x-3.jpg'
  },
  { 
    id: '2', categoryId: '1', title: 'Cachorrão Completo', price: 18.50, 
    description: 'Pão de hot dog, 2 salsichas, purê de batata, vinagrete, milho e muita batata palha.',
    image: 'https://s2-receitas.glbimg.com/01v-eQY-6beWQ21VtiXxBpnkZxE=/0x0:1024x683/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2023/F/l/LhRH4rROi1SPEAJYo9NA/cachorro-quente-completo-veja-incrementos-que-voce-so-encontra-no-brasil.jpg'
  },
  { 
    id: '3', categoryId: '1', title: 'Batata Turbinada', price: 25.00, 
    description: 'Porção generosa de fritas sequinhas cobertas com cheddar cremoso e muito bacon em cubos.',
    image: 'https://cdn.osaogoncalo.com.br/img/normal/20000/normal_00026420_00.jpg?xid=66056'
  },
  { 
    id: '4', categoryId: '1', title: 'Misto Quente na Chapa', price: 15.00, 
    description: 'Pão de forma bem prensado na manteiga com muito queijo mussarela e presunto.',
    image: 'https://paraisodacozinha.com.br/wp-content/uploads/misto-quente-tradicional-a.jpg'
  },
  { 
    id: '5', categoryId: '1', title: 'X-Picanha Especial', price: 38.90, 
    description: 'Hambúrguer de picanha 200g, queijo coalho tostado, cebola roxa e maionese de ervas.',
    image: 'https://conteudo.imguol.com.br/c/entretenimento/9f/2022/04/29/mc-picanha-1651241498326_v2_900x506.jpg'
  },

  { 
    id: '6', categoryId: '2', title: 'Coca-Cola Lata', price: 6.50, 
    description: '350ml geladíssima.', image: 'https://andinacocacola.vtexassets.com/arquivos/ids/159256/Coca-Cola%20Original%20350Ml%20Lata.jpg?v=639052871920800000'
  },
  { 
    id: '7', categoryId: '2', title: 'Guaraná Antarctica', price: 12.00, 
    description: 'Garrafa 1.5L - O sabor original do Brasil.', image: 'https://io.convertiez.com.br/m/farmaponte/shop/products/images/29484/large/refrigerante-guarana-antarctica-lata-350ml_25905.webp'
  },
  { 
    id: '8', categoryId: '2', title: 'Refrigerante Kuat', price: 10.00, 
    description: 'Garrafa 2L - Guaraná.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ghSd8FuO31J7Z65n-Hx8rBiAub4h3y7x6w&s'
  },
  { 
    id: '9', categoryId: '2', title: 'Suco de Abacaxi c/ Hortelã', price: 14.00, 
    description: '500ml - Fruta natural batida na hora.', image: 'https://pubimg.band.com.br/files/ef132c71be1be30ed8f2.png'
  },
  { 
    id: '10', categoryId: '2', title: 'Caipirinha de Limão', price: 22.00, 
    description: 'Cachaça branca, limão taiti, açúcar e gelo.', image: 'https://f.i.uol.com.br/folha/comida/images/16082336.jpeg'
  },
  { 
    id: '11', categoryId: '2', title: 'Cerveja Latão', price: 9.00, 
    description: 'Pilsen nacional 473ml.', image: 'https://distribuidoracampos.com.br/wp-content/uploads/2023/02/13906.jpg'
  },

  { 
    id: '12', categoryId: '3', title: 'Pudim de Leite', price: 14.00, 
    description: 'O clássico com calda de caramelo e textura lisinha.', image: 'https://lodivino.com.br/images/receitas/pudim-de-leite-condensado.jpg'
  },
  { 
    id: '13', categoryId: '3', title: 'Brigadeiro Gourmet', price: 12.00, 
    description: 'Trio de brigadeiros feitos com chocolate belga.', image: 'https://harald.com.br/site-2026/wp-content/uploads/2020/04/briadeirogormet-melken-700x520-1.jpg'
  },
  { 
    id: '14', categoryId: '3', title: 'Quindim Tradicional', price: 10.50, 
    description: 'Doce de gema de ovo e coco com brilho espelhado.', image: 'https://www.iguaria.com/wp-content/uploads/2021/07/Iguaria-Receita-de-Quindim-Brasil.jpg'
  },
  { 
    id: '15', categoryId: '3', title: 'Cartola Pernambucana', price: 18.00, 
    description: 'Banana frita, queijo coalho, açúcar e canela.', image: 'https://lirp.cdn-website.com/33406c6e/dms3rep/multi/opt/cartola-640w.jpg'
  },
  { 
    id: '16', categoryId: '3', title: 'Mousse de Maracujá', price: 11.00, 
    description: 'Cremoso e refrescante com calda da própria fruta.', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg8Kf5KNpd5H6d-gmAYmURIieGxpeZdxK4gQSxBdx26PyniiEz2LNnHjMggcyBuXtC_rnS8WVOAvI0jfgk0pLxQZnsiJFm0wjaLGGIEi4A08hPy-HcXjwF9kdY9IiP10iMjlp7zVK1GSOd50e78yI0H86xKEON-rYU3m9TjyMjAsQSviq1IRj7cvWES-F0/w1200-h630-p-k-no-nu/receita-de-mousse-de-maracuja-facil-3.jpg'
  },
  { 
    id: '16.1', categoryId: '3', title: 'Cocada Cremosa', price: 13.00, 
    description: 'Cocada branca de colher com pedaços de coco fresco.', image: 'https://www.receitasnestle.com.br/sites/default/files/srh_recipes/303f45e27872a6ad408fdf0345fc277f.jpg'
  },

  { 
    id: '17', categoryId: '4', title: 'Tapioca de Frango', price: 18.00, 
    description: 'Frango desfiado temperado com requeijão light.', image: 'https://nattoalimentos.com.br/wp-content/uploads/2025/04/tapioca-natto.jpg'
  },
  { 
    id: '18', categoryId: '4', title: 'Crepioca de Ricota', price: 16.00, 
    description: 'Massa de ovo e tapioca recheada com ricota e espinafre.', image: 'https://portalestiloempauta.com/wp-content/uploads/2019/02/thumbnail_vkeer.aspx_.jpg'
  },
  { 
    id: '19', categoryId: '4', title: 'Salada de Atum', price: 26.00, 
    description: 'Grão de bico, atum premium, tomate cereja e cebola roxa.', image: 'https://sabores-new.s3.amazonaws.com/public/2024/11/salada-com-batata-e-atum.jpg'
  },
  { 
    id: '20', categoryId: '4', title: 'Tilápia com Mandioquinha', price: 34.00, 
    description: 'Filé de tilápia grelhada com purê de batata baroa.', image: 'https://sabores-new.s3.amazonaws.com/public/2024/11/peixe-grelhado-com-pure-de-mandioquinha.jpg'
  },
  { 
    id: '21', categoryId: '4', title: 'Açaí Fit 500ml', price: 22.00, 
    description: 'Puro açaí sem xarope, acompanhado de banana e granola.', image: 'https://i0.wp.com/www.zonasulnoticias.com.br/wp-content/uploads/2021/05/acai.jpeg?fit=1024%2C682&ssl=1'
  },

  { 
    id: '22', categoryId: '5', title: 'Moqueca de Banana', price: 38.00, 
    description: 'Banana da terra cozida no leite de coco e azeite de dendê.', image: 'https://www.segs.com.br/media/k2/items/cache/011a6ffa03773a20907f23c6f14f79c3_XL.jpg'
  },
  { 
    id: '23', categoryId: '5', title: 'Coxinha de Jaca', price: 8.50, 
    description: 'Massa de batata recheada com jaca desfiada e temperada.', image: 'https://www.deline.com.br/assets/images/recipes/coxinha-de-jaca/mobile/thumb-video.jpg?v3'
  },
  { 
    id: '24', categoryId: '5', title: 'Burguer Vegano', price: 29.00, 
    description: 'Hambúrguer de grão de bico, maionese de abacate e pão vegano.', image: 'https://cdn.deliway.com.br/blog/base/619/e8c/451/hamburguer-vegano-soja.jpg'
  },
  { 
    id: '25', categoryId: '5', title: 'Escondidinho de Shimeji', price: 32.00, 
    description: 'Purê de aipim cremoso com recheio de cogumelos shimeji.', image: 'https://www.portalumami.com.br/app/uploads/2021/11/Escondidinho-de-cogumelo-com-batata-doce01.jpg'
  },
  { 
    id: '26', categoryId: '5', title: 'Salada Quinoa Colorida', price: 24.00, 
    description: 'Quinoa real, pimentões, castanhas e molho cítrico.', image: 'https://blog-obahortifruti.redeoba.com.br/wp-content/uploads/2024/01/777-3-OB-DESTAQUE-PAGINA-BLOG-TEXTO2-JAN-24-min.png'
  },

  { 
    id: '27', categoryId: '6', title: 'Bife Acebolado PF', price: 28.00, 
    description: 'Arroz, feijão, bife de alcatra, batata frita e farofa.', image: 'https://www.receitasnestle.com.br/sites/default/files/srh_recipes/26bf687d32c5ac02b29c2d43428bdc8f.jpg'
  },
  { 
    id: '28', categoryId: '6', title: 'Feijoada Completa', price: 35.00, 
    description: 'Cumbuca individual, arroz, couve, laranja e farofa crocante.', image: 'https://compactaprint.com.br/wp-content/uploads/2025/06/Receita-de-Feijoada-Completa-Simples-e-Saborosa-na-sua-Mesa.jpg'
  },
  { 
    id: '29', categoryId: '6', title: 'Estrogonofe de Frango', price: 26.00, 
    description: 'Arroz branco soltinho e muita batata palha.', image: 'https://s2-receitas.glbimg.com/1EvgesvUMInKftWfkHKQKf6D9FI=/0x0:1280x800/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2022/8/O/xH9h1GSnW1LhMobyL7hQ/strogonoff-de-frango-receita.jpg'
  },
  { 
    id: '30', categoryId: '6', title: 'Virado à Paulista', price: 32.00, 
    description: 'Arroz, tutu de feijão, bisteca de porco, ovo e couve.', image: 'https://guiadacozinha.com.br/wp-content/uploads/2023/01/virado-a-paulista.jpg'
  },
  { 
    id: '31', categoryId: '6', title: 'Parmegiana de Carne', price: 38.00, 
    description: 'Filé mignon empanado, molho de tomate e queijo gratinado.', image: 'https://receitasdepesos.com.br/wp-content/uploads/2025/03/Bife-a-Parmegiana-1-e1751381097619.jpg'
  },
  { 
    id: '32', categoryId: '6', title: 'Galinhada Caipira', price: 29.00, 
    description: 'Arroz temperado com frango, açafrão, milho e cheiro verde.', image: 'https://imagem.band.com.br/25/f_97125.jpg'
  },
  { 
    id: '33', categoryId: '6', title: 'Baião de Dois', price: 30.00, 
    description: 'Feijão fradinho, arroz, carne seca e queijo coalho.', image: 'https://www.estadao.com.br/resizer/v2/D4QX24LJMNB3ZINUPJYBJANZ4E.jpg?quality=80&auth=41037a7b5cbad76248b2ffb11726830b37e8caabfb9a7d389a289b741f05a86c&width=1200&height=900&focal=472,541'
  },

  { 
    id: '34', categoryId: '7', title: 'Combo Casal X-Tudo', price: 55.00, 
    description: '2 X-Tudo + Guaraná 1.5L. Economize R$ 10,00.', image: 'https://media-cdn.tripadvisor.com/media/photo-m/1280/1b/f8/86/ff/combo-casal-easy-lab.jpg'
  },
  { 
    id: '35', categoryId: '7', title: 'Balde de Fritas Promo', price: 35.00, 
    description: '1kg de fritas com cheddar e bacon para dividir.', image: 'https://www.tendaatacado.com.br/dicas/wp-content/webp-express/webp-images/uploads/2022/06/como-fazer-batata-frita-topo.jpg.webp'
  },
  { 
    id: '36', categoryId: '7', title: 'Almoço Executivo do Dia', price: 22.90, 
    description: 'Prato comercial econômico (varia diariamente).', image: 'https://www.otempo.com.br/content/dam/otempo/editorias/economia/2022/5/economia-prato-feito-bh-1709106807.jpeg'
  },
  { 
    id: '37', categoryId: '7', title: 'Trio de Doces Caseiros', price: 28.00, 
    description: 'Pudim, Quindim e Brigadeiro. O melhor da casa.', image: 'https://static.itdg.com.br/images/640-400/dbfddf7924b96ddfb81bb74f6e4a82a3/38843-original.jpg'
  },
];