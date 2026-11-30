# conferencia-doe

Aba "Diário Oficial" do painel lateral do SEI Pro. Confronta a planilha das publicações (a verdade) com os
despachos de cada processo e põe o processo numa situação, cada uma com a sua ação. O objetivo é que todos
terminem em "Resolvidos".

As abas ficam em três linhas: o fluxo (Gerar despacho › Aguardando › Concluir), o que pede análise (Pendências,
Falta documento, Corrigir aviso, Não lidos) e o êxito (Resolvidos).

| Aba | Situação | Ação |
|---|---|---|
| Gerar despacho | publicado e solicitado, sem aviso (despacho), com atos depois de um aviso (complementar) ou com atos ainda por sair (parcial) | gerar pelo modelo e incluir no bloco; o despacho e os parciais/complementares têm botões próprios |
| Aguardando | aviso sem assinatura; marcador de inserção | "Verificar assinatura e bloco": relê o processo e o bloco; assinado, sai do bloco (vai para Concluir); sem assinatura e fora do bloco, entra; já no bloco, nada |
| Concluir | aviso da GOOF correto e assinado, processo aberto na GOOF (mesmo com ato ainda por sair, que a ação cita) | concluir na GOOF |
| Pendências | publicado sem solicitação; o mesmo documento em mais de uma edição (possível republicação) | análise |
| Falta documento | o pedido cita documento ausente da planilha | publicado sem constar (gerar completo) ou não publicado (gerar parcial) |
| Corrigir aviso | aviso diverge da planilha, deixou ato da mesma edição de fora ou não lista os atos | sem assinatura: retificar; assinado: cancelar e gerar outro |
| Não lidos | erro, sigiloso, não encontrado, não conferido | conferir manualmente |
| Resolvidos | aviso correto e assinado, processo fora da GOOF | nada |

- Planilha: .xlsx, .csv/.tsv ou texto colado; colunas processo, documento, diário, data (por cabeçalho ou nesta ordem).
- Base de publicações (`src/modelo/base.ts`): cada planilha carregada se soma às anteriores; linha repetida (processo,
  documento, edição e data) não entra de novo; cada arquivo pode ser retirado sozinho, e a base pode ser esvaziada
  (as duas coisas com confirmação). Com mais de um mês na base, a lista ganha o filtro por mês.
- Pedido de publicação: só conta o despacho endereçado à publicadora ("À GOOF", "Ao Diário Oficial do Município",
  "à Gerência do Órgão Oficial", "Para: DOMM", ou a sigla configurada), em `enderecadoAPublicadora`
  (`src/modelo/despacho.ts`). Despacho que só menciona publicação não é pedido.
- A confirmação das ações, o andamento e o resultado abrem num popup.
- Leitura (aba do SEI, `src/pagina/consulta.ts`): a árvore diz em que unidades o processo está aberto (vale em qualquer
  unidade logada), os marcadores e a assinatura de cada despacho; os despachos são lidos de baixo para cima.
- Confronto (`src/modelo/confronto.ts`), modelo do despacho (`src/modelo/modeloDespacho.ts`), regexes de aviso e
  solicitação (`src/modelo/despacho.ts`), planilha de controle com as mesmas abas (`src/modelo/relatorio.ts`).
- Ações (`src/pagina/acoes.ts`, pedidas pelo painel com prévia): gerar o despacho e incluir no bloco (completo,
  complementar ou parcial), retificar o aviso sem assinatura, substituir o assinado (novo despacho no bloco, depois o
  cancelamento do antigo com o motivo), concluir na GOOF em lote e, em "Falta documento", informar a edição/data do
  que saiu sem constar na planilha. Exigem o SEI logado na GOOF; antes de gravar, o processo é relido sem cache e a
  ação só segue se a situação ainda for a da prévia. O que foi gerado fica registrado para nunca duplicar.

    npm run tipos && npm run verificar && npm run checar && npm run build
