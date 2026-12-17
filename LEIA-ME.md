# Documentos do Sindicato dos Servidores de Crateús
Aplicativo estático para preencher o PDF oficial de cadastro de associados e autorização de desconto em folha. Versão 1.1.

## Publicação no GitHub Pages
Crie um repositório separado para os documentos (sugestão: documentos-sindicato). Publique o conteúdo da pasta dist na raiz da branch main e habilite Settings > Pages > Deploy from a branch > main > /(root). O arquivo deve se chamar index.html, com letras minúsculas. Não substitua os arquivos da Central de Comunicação ou do Apps Script.

## Funcionamento
20 campos obrigatórios; e-mail opcional. Se informado, o e-mail deve ter formato válido. CPF com verificação dos dígitos, datas válidas, seleção de vínculo e órgão, e confirmação de conferência. Cônjuge pode receber Não se aplica por escolha explícita quando cabível. O PDF original é mantido como fundo. Textos extensos são ajustados ao espaço, sem truncamento silencioso. O botão gera o documento e oferece download ou abertura para impressão. Em celulares, o menu do visualizador do PDF pode disponibilizar Compartilhar/Imprimir.

Os dados ficam na memória da página. Não há banco de dados, API de envio, cadastro automático, telemetria nem armazenamento local do formulário. Fechar/recarregar apaga o preenchimento. O navegador pode oferecer seu próprio preenchimento automático. A assinatura não está integrada; o PDF deve ser assinado e devolvido ao sindicato. O preenchimento não conclui a filiação.

## Arquivos
index.html: interface. style.css: identidade visual responsiva. app.js: interação e geração. form-core.js: opções, validações e coordenadas do PDF. template.js: PDF original incorporado para funcionar sem download do modelo. modelo-cadastro-oficial.pdf: original em branco. vendor/pdf-lib.min.js: pdf-lib 1.17.1 (licença MIT inclusa).

## Manutenção
Para novos documentos, preserve este fluxo e forneça o PDF oficial; cada modelo exige mapear seus campos e coordenadas. A relação de secretarias foi transcrita da imagem fornecida; não depende de consulta a uma base de associados. Não há campo matrícula no modelo original.

## Resposta rápida sugerida
Para preencher seu cadastro e a autorização de desconto em folha, acesse: [LINK PÚBLICO DO FORMULÁRIO]. Preencha os campos obrigatórios e clique em SALVAR/IMPRIMIR DOCUMENTO. Depois, assine eletronicamente e envie o PDF assinado nesta conversa, ou imprima, assine e entregue na sede do sindicato.

## Verificação
Foram verificados todos os campos obrigatórios, entradas inválidas e geração com todos os órgãos. A interface e a geração foram verificadas no navegador com dados fictícios; o PDF gerado foi inspecionado visualmente.
