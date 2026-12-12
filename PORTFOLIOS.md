# Portfólios integrados · revisão 1

## Materiais e escopo

As cópias de trabalho foram extraídas em diretório separado, com validação de caminho. Os arquivos originais ficaram intactos e os scripts não foram executados durante a inspeção. Não havia instruções de instalação nos dois pacotes. São experiências estáticas em HTML, CSS e JavaScript nativo, sem necessidade de compilador ou serviço externo. Requerem navegador moderno com Canvas 2D, Web Animations, IntersectionObserver, ResizeObserver, dialog e suporte a WebP. A assinatura visual, os textos biográficos e as imagens de apresentação foram preservados. Antes da publicação, confirmar autorização para veicular nomes artísticos, textos e fotografias.

### Kaique Dev

O arquivo original contém 22 entradas, incluindo as folhas de estilo, três scripts de interface, cinco imagens, uma cópia de Oplinio e uma demonstração financeira v7 com sessionStorage. A integração está em `static/kaique/`. O retrato com máscara animada responde a movimento, toque e teclado. A seção de especialidades alterna Web, Aplicativos e Imagem. A etapa de download exibida em Aplicativos é uma animação do original, sem distribuição de arquivos.

As referências externas e os contatos pessoais foram retirados de index.html e main.js. A v7 e a cópia adicional do portfólio deram lugar a links locais para as demonstrações integradas. A prévia agora navega no mesmo quadro, pois um quadro aninhado com origem opaca falhou na verificação de frame-ancestors. O visitante pode usar Voltar no navegador. O retrato continua usando o recorte artístico das folhas de estilo originais. Na configuração de movimento reduzido a abertura é dispensada.

### Oplinio

O original é um HTML com estilos, scripts e imagens incorporadas. A cópia em `static/oplinio/index.html` preserva a apresentação do cantor, a galeria com seis posições e ampliação, as informações de repertório, a abertura e os controles de movimento. A foto palco.webp foi extraída sem recompressão para apresentação no site. A abertura pode ser pulada e é omitida com movimento reduzido. Removemos telefone, e-mail e destinos sociais do HTML e do JavaScript. O formulário de evento gera uma prévia local em texto, sem envio, armazenamento ou solicitação real. A prévia é apagada ao editar os campos.

## Verificação isolada

Teste em Microsoft Edge sem interface, via Playwright e servidor HTTP temporário local, dentro de um iframe com sandbox allow-scripts sem allow-same-origin. CSP com conexões bloqueadas. A verificação dos HTMLs não encontrou destinos externos ativos, referências locais ausentes ou âncoras de destino ausentes. A inspeção de metadados das imagens não encontrou campos EXIF de localização. A revisão é limitada aos materiais analisados.

Com movimento reduzido, ambos os documentos tiveram largura de rolagem igual à janela em 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px. Verificados por eventos programáticos a alternância de especialidade por seta, a abertura de Oplinio pelo portfólio de Kaique e o retorno pelo histórico, os comandos de galeria, o menu móvel, a prévia de evento com cidade de exemplo e o salto da abertura com movimento habilitado. Esses ensaios não substituem avaliação manual de acessibilidade, toque em aparelhos físicos ou validação dos cabeçalhos na hospedagem final.

