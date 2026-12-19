# Canais via PlugWay

Contratos conferidos no MCP em 19/12/2026. Inspecione novamente list_mcp_tools com mcp e tool antes de usar call_mcp_tool. Os campos abaixo pertencem ao conector. Nunca use credenciais em texto, login no painel ou chamadas diretas a URLs para contornar acesso ausente. Não leia caixas ou contas fora da campanha autorizada.

## WhatsApp via Zernio

Leia [a verificação de modelos](whatsapp.md) antes de enviar. O exemplo de texto livre abaixo só se aplica a respostas dentro da janela aberta pelo cliente. A primeira mensagem comercial da empresa exige modelo previamente configurado no Zernio e aprovado pela Meta. A abertura pertence exclusivamente à prospecção autorizada.

1. Confira zernio.accounts_list com platform igual a whatsapp e localize a conta configurada por ID, inclusive em páginas posteriores. Ausência ou ambiguidade bloqueia o canal. A existência da ferramenta não comprova que a conta está conectada.
2. Em messages_list_inbox_conversations use platform whatsapp, account_id e, quando aplicável, updated_since e cursor. Não restrinja a não lidas. Confira conversation_id, plataforma e contato no resultado. Para cada conversa autorizada use messages_get_inbox_conversation_messages com conversation_id, account_id, sort_order asc e cursor até obter o turno completo mais recente. Diferencie mensagens recebidas, saídas próprias e intervenção humana.
3. Verifique a origem e a permissão de contato para aquela finalidade. Responda a pedidos recebidos no escopo solicitado. Prospecção por telefone publicado, troca automática de canal ou retomada sem permissão não fazem parte desta rotina. Confira disponibilidade de atendimento humano rápido e claro.
4. Calcule a janela a partir da última mensagem do cliente, usando instantes absolutos, inclusive fuso. Para texto livre exija diferença maior ou igual a zero e estritamente menor que 24 horas no instante do envio. Mensagens da empresa não reiniciam o relógio. Horário ausente, futuro ou ambíguo bloqueia envio. Reavalie após espera ou processamento demorado.
5. Com janela aberta, use messages_send_inbox_message somente após todas as verificações. Exija conversation_id, account_id, message e uma idempotency_key persistida por ação. O contrato consultado prevê reutilização da mesma chave por até 24 horas. Após falha, reconcilie a conversa antes de decidir qualquer nova tentativa. Nunca gere nova chave para o mesmo envio.
6. A partir de 24 horas, não envie texto livre. Só permita um modelo aprovado para a finalidade e idioma corretos, com opt-in registrado, autorização de modelo e solicitação de retorno ou continuidade autorizada. Confira aprovação vigente e formato de template no conector. Não disfarce texto livre em parâmetros. Sem comprovação ou suporte, marque AGUARDAR_MODELO e alerte o operador. O envio de modelo não reabre por si só a janela de texto. Não use etiquetas de atendimento humano para automação.

Exemplo estrutural de resposta dentro da janela. Nunca use estes campos fictícios para envio.

```json
{"mcp":"zernio","tool":"messages_send_inbox_message","arguments":{"conversation_id":"demo-conversa","account_id":"demo-conta","message":"O relatório precisa mostrar só as diferenças?","idempotency_key":"demo-resposta-9"}}
```

## E-mail via Gmail

1. Confira a identidade da conexão autorizada. Prefira gmail.get_thread com threadId já vinculado à oportunidade e messageFormat PLAIN_TEXT. Para descobrir respostas em lote, use search_threads com query restrita à campanha, pageToken e pageSize. Verifique a thread inteira e trate mensagens adicionais antes de responder. Sem escopo identificável, não leia toda a caixa.
2. Confirme remetente, destinatário, assunto, data, ID e direção. Separe citações antigas e assinaturas. Não responda a mensagens próprias, listas, devoluções, ausências, notificações, convites automáticos ou endereços sem resposta. Marque devolução definitiva como contato indisponível. Em mudança suspeita de remetente ou Reply-To, pause para revisão.
3. Use gmail.reply com messageId da última mensagem elegível do cliente, body em texto simples, replyAll falso e includeSignature falso. Confira que o destinatário real coincide com o autorizado. Não use o ID da thread como messageId. Não inicie outra thread, copie o consultor ou inclua anexos sem permissão. Assine como assistente virtual. Envie resumo interno apenas pelo destino privado configurado e autorizado.
4. Em timeout procure a resposta na mesma conversa e nos enviados autorizados. Não repita se houver incerteza. Um retorno solicitado por e-mail precisa de permissão, prazo atingido e histórico sem nova resposta. Nunca migre para WhatsApp após silêncio, falha de login ou devolução.

## Saída antecipada

Se faltarem leitura, identidade, permissão, exclusividade ou prova da janela, não envie. Saída de uma ferramenta com erro não é um envio confirmado. Guarde o ID retornado, sem afirmar entrega ou leitura se não houver confirmação específica. Para falha em um canal, processe os demais apenas quando independentes da falha e dos bloqueios.

[Política do WhatsApp Business](https://business.whatsapp.com/policy) · [Zernio Inbox](https://docs.zernio.com/platforms/whatsapp/inbox) · [Gmail MCP](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/reply?hl=en)
