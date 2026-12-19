# Passagem da prospecção e continuidade

## Entrada

A pesquisa entrega empresas para revisão. Uma empresa descoberta, mesmo com telefone ou e-mail, não dispara esta rotina. A entrada normal é uma resposta recebida numa conversa comercial autorizada. Também pode ser uma procura espontânea da empresa, atribuída pelo operador. Sem vínculo confiável, envie para triagem privada. Não anexe conversas apenas por semelhança de nome.

Exemplo fictício de passagem. Guarde no CRM privado, sem depender do contexto do chat.

```json
{
  "campaignId": "demo",
  "opportunityId": "demo-7",
  "companyKey": "dominio:empresa.example",
  "contactId": "pessoa-1",
  "owner": "lecabe-conversa",
  "channel": "whatsapp",
  "accountId": "conta-demo",
  "conversationId": "conversa-4",
  "inboundId": "recebida-9",
  "inboundAt": "2026-12-18T12:00:00-03:00",
  "facts": ["Pedidos chegam como PDF"],
  "hypotheses": ["Pode haver redigitação"],
  "commitments": ["Mostrar exemplo fictício"],
  "nextAction": "responder",
  "outboundSequencePaused": true,
  "humanOwner": false,
  "suppressed": false
}
```

Também preserve o último turno respondido, canal e escopo do consentimento, data e origem, oposição global, preferências, identificação do assistente já feita, registros de intervenção humana, campos confirmados, retomada solicitada, opções com início, fim, fuso e validade, opção aceita, endereço para convite, calendário, eventId, Meet e chaves de ação. Para Gmail, conversationId é o threadId. Guarde o mínimo necessário e o prazo de retenção aprovado. Não duplique caixas de entrada no histórico.

## Memória do convite

Antes de escrever, leia a última oferta em todos os canais autorizados da oportunidade. Guarde invitationStatus (nenhum, oferecido, em_pausa, recusado, aceito ou agendado), offerMessageId, offeredSlots, lastIntentMessageId e a preferência do cliente. Atualize o estado oferecido apenas após confirmar a saída real. Se perder o histórico, confira a thread antes de voltar a convidar.

- Enquanto o cliente só acrescentar informações, responda ao assunto. Uma oferta ignorada passa a em_pausa. Nova mensagem, novo canal, novo disparo ou passagem do tempo não autorizam nova oferta.
- Retome quando o cliente indicar de novo vontade de avançar ou pedir uma alternativa. A nova evidência precisa vir do cliente após a oferta anterior. Depois de recusa, só um pedido explícito de conversa reabre a agenda. Oposição e intervenção humana continuam prioritárias.
- Se ele responder à oferta antiga, interprete a escolha no contexto original e revalide o horário. Se houver dúvida sobre a qual mensagem um “sim” responde, esclareça uma única vez. Se já marcou, não proponha nova reunião para a mesma oportunidade.

## Exclusão mútua e retomada

- Mantenha um proprietário por oportunidade. A primeira resposta interrompe a cadência em todos os canais da empresa. Transferir a propriedade e pausar a cadência devem ocorrer antes de responder. Um atendente humano sempre tem preferência. Se o histórico divergir do canal, restaure-o antes de escrever. Em descadastro da pessoa, bloqueie essa identidade em todos os canais e campanhas. Se a manifestação representar a organização, bloqueie a empresa inteira. Em caso de dúvida, pause a conta para revisão.
- Use uma caixa de entrada com chave única por canal, conta e ID de mensagem. Agrupe mensagens seguidas e registre todos os IDs. Inclua o último ID da sequência na chave de resposta. Não considere o marcador “lida” uma evidência de processamento. Guarde o cursor só após persistir cada entrada ou toda a página. Releia uma pequena sobreposição na passagem de páginas e deduplique.
- Antes de produzir um efeito, reserve atomicamente a oportunidade e a chave da ação no CRM ou serviço via MCP. Para resposta use canal + conta + conversa + último ID recebido + tipo. Para retorno use oportunidade + pedido + vencimento. Para criação de convite use oportunidade + reunião ativa, independentemente do canal ou runId. Para remarcação use eventId + nova data aceita. Bloqueie também o intervalo na agenda do consultor contra sobreposição por outras oportunidades. Use reserva com validade e versão do registro. Expiração de reserva com tentativa de envio requer reconciliação.
- Estados de ação são reservada, em_execucao, confirmada, incerta e falha_confirmada. Persista a intenção antes da chamada. Confirme IDs externos antes de mudar o estágio. Se houver timeout, erro após possível envio ou resposta perdida, marque incerta. Consulte enviados ou agenda pela mesma conta e intervalo. Uma ação confirmada nunca é repetida. Se a entrega ainda for incerta, peça revisão humana. Não crie outro convite para resolver falha no envio da confirmação.
- A planilha da pesquisa serve para consulta autorizada. Para gravar ações concorrentes exija um serviço que suporte unicidade e atualização condicional. Não afirme que um conector genérico fornece essa garantia sem conferir o contrato e o resultado. Sem essa garantia, produza rascunhos privados.

## Estágios da oportunidade

| Situação observada | Etapa | Próxima ação |
|---|---|---|
| Chegou mensagem nova | recebida | Ler o turno e verificar prioridade humana e oposição |
| Há pergunta ou pedido de material | conversando | Responder com o que já se sabe e cumprir promessas |
| Interesse em reunião | buscando_horario | Consultar calendário e propor o primeiro horário elegível |
| Opções mostradas | aguardando_escolha | Aceitar escolha inequívoca, esclarecer ambiguidade |
| Horário escolhido, falta e-mail ou fuso | aguardando_dado | Pedir somente o dado que falta |
| Autorização completa | confirmando | Reservar, revalidar e verificar ação externa |
| Evento e Meet verificados | agendada | Informar o combinado uma vez e cessar convites |
| Pedido de retorno com data | adiada | Aguardar o prazo e revalidar permissão e janela |
| Recusa, oposição ou pedido humano | encerrada, bloqueada ou humana | Encerrar cadência, respeitar alcance e encaminhar se necessário |

O último turno pode mudar qualquer etapa. Se houver nova objeção antes da criação, não crie o convite. Sem nova entrada, não repita a última pergunta. Se a pessoa pediu retorno, cumpra somente aquele pedido, uma vez. Um “depois a gente vê” não define prazo.

## Condições mínimas de execução automática

Use a tabela abaixo como verificação final, depois de aplicar a decisão de atendimento e as regras do canal. Ela só pode impedir uma ação. Nunca concede permissão por conta própria. Todos os indicadores necessários devem ser verdadeiros e comprovados, inclusive os de common. Ausência, incerteza ou conflito impedem execução. Para um retorno solicitado exija também requestedReturn. A tabela não depende de execução local.

```json
{
  "common": ["production", "trustedConfig", "authorizedOpportunity", "readThreads", "writeState", "humanRoute", "exclusiveOwner", "atomicReservation", "latestTurnChecked", "notSuppressed", "noHumanTakeover", "notDuplicate", "noUncertainAction"],
  "email": ["replyEmail", "authorizedEmail", "verifiedRecipient", "inboundThread", "replyDue"],
  "whatsapp": ["replyWhatsApp", "authorizedWhatsApp", "verifiedAccount", "inboundThread", "replyDue", "validLastInbound", "under24Hours"],
  "template": ["replyWhatsApp", "authorizedWhatsApp", "verifiedAccount", "inboundThread", "replyDue", "validLastInbound", "windowClosed", "zernioTemplateConfigured", "liveMetaApproval", "exactAccountNameLanguage", "approvedBindingsOnly", "noFreeText", "approvedTemplate", "documentedOptIn", "approvedPurpose"],
  "requestedReturn": ["requestedByCustomer", "requestedReturn", "dueNow", "stillRelevant"],
  "book": ["readCalendar", "book", "allowedNotifications", "confirmedEmail", "oneAcceptedSlot", "agreedTimeZone", "inFuture", "intervalReserved", "availabilityRechecked", "noActiveEvent"],
  "reschedule": ["readCalendar", "reschedule", "allowedNotifications", "confirmedEmail", "oneAcceptedSlot", "agreedTimeZone", "inFuture", "intervalReserved", "availabilityRechecked", "existingEventVerified"]
}
```

Para replyDue exija uma entrada elegível ainda sem resposta ou um retorno solicitado que cumpra todos os critérios adicionais. Uma confirmação após criação de evento é elegível uma única vez se ainda devida. Para remarcação nunca abra uma segunda criação. Reavalie validLastInbound e a janela no instante da chamada. Uma resposta automática de ausência não é entrada elegível.
