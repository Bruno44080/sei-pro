# email-lote

Aba "E-mail em Lote" do painel lateral do SEI Pro Lab (IPPLAM). Envia cada ofício do processo ao destinatário do
cabeçalho, pelo e-mail do próprio SEI ("Enviar Documento por Correio Eletrônico"), com o ofício anexado.

1. **Processo**: o aberto na tela (ou outro, digitado). Ofícios são os documentos cujo nome na árvore começa com
   "Ofício". Só os assinados são lidos e enviados; não assinados, sigilosos e cancelados aparecem como ignorados.
2. **Cabeçalho** (`src/modelo/oficio.ts`): identificação, tratamento ("Ilustríssimo Senhor", "A Sua Excelência o
   Senhor"...), nome, cargo, assunto e vocativo, no modelo do IPPLAM (um parágrafo para cada).
3. **Planilha** (.xlsx ou .csv, `src/modelo/contatos.ts`): colunas "Nome" e "E-mail" pelo cabeçalho; as outras são
   ignoradas. A busca compara sem acento, tratamento e ligações. Nome igual é marcado; nome parecido é sugerido e
   pede conferência; ambíguo ou ausente espera a pessoa escolher ou digitar o e-mail.
4. **Mensagem**: remetente (os e-mails da unidade no SEI), assunto e texto com `##campos##`, nível de acesso do
   e-mail no processo e anexos extras (ex.: o convite em PDF).
5. **Envio** (`src/pagina/sei.ts`): um POST por ofício na tela do SEI, depois de confirmar. O sucesso é conferido pelo
   novo documento "E-mail" na árvore. Já enviado (por esta função ou citado num e-mail do processo) começa
   desmarcado; sessão expirada para o lote. O relatório sai em CSV.

Fixtures (`tests/fixtures`) são telas reais do SEI 5 de Maringá, anonimizadas.

    npm run tipos && npm run verificar && npm run checar && npm run build
