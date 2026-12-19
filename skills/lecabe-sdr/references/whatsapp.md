# WhatsApp comercial pelo Zernio

## Regra da Lecabe

Toda abertura pela empresa requer um modelo previamente configurado na conta correta do Zernio e aprovado pela Meta para a finalidade. Esta regra também cobre retomadas fora da janela de 24 horas. Só preencha as variáveis existentes. Não redija uma abertura livre, reescreva o texto fixo, acrescente assinatura, saudação, convite ou link, nem use uma variável para inserir uma mensagem inteira. As orientações de escrita natural não alteram o modelo.

A pesquisa permanece sem envio. Somente uma campanha de primeiro contato autorizada no lecabe-sdr pode iniciar a abordagem. A rotina lecabe-conversa só continua conversas atribuídas. Um pedido espontâneo do cliente pode receber resposta na janela aberta sem modelo de abertura. Não mude de canal para contornar um bloqueio.

## Configuração privada por finalidade

Exemplo sem permissões ou conta real. Configure um registro por finalidade no destino privado da campanha. Selecione o modelo exato usado pela conta. Não escolha automaticamente o primeiro resultado nem substitua por outro idioma.

```json
{
  "accountId": "",
  "purpose": "abertura_comercial",
  "templateName": "",
  "language": "",
  "category": "MARKETING",
  "approvedBindings": [],
  "allowSend": false
}
```

Para um retorno autorizado use um registro próprio de finalidade retomada_comercial. A categoria acima corresponde à oferta comercial da Lecabe. Não use UTILITY, Direct Send ou geração automática para iniciar uma venda. O campo allowSend não substitui permissão de campanha, opt-in, verificação do modelo, reserva ou demais controles. Não crie, altere, submeta ou aprove modelos pelo agente.

## Verificação antes de cada envio com modelo

1. Confirme produção autorizada, dados fornecidos pelo contato, opt-in documentado para a finalidade, ausência de oposição, conta correta, atendimento humano disponível e reserva exclusiva. Se faltar permissão ou consentimento, bloqueie a saída mesmo com modelo aprovado. Em simulação, use dados fictícios. A rotina de pesquisa não consulta a conta.
2. No PlugWay inspecione list_mcp_tools e use call_mcp_tool para zernio.accounts_list com platform whatsapp. Valide o account_id autorizado. Use zernio.search_tools para localizar whatsapp_get_whats_app_templates. Confira o contrato antes de usar zernio.call_tool com o nome exato e argumentos account_id, name e language. Se necessário, leia o detalhe do mesmo modelo para obter os componentes. Não consulte outra conta como alternativa.
3. Exija uma única correspondência de conta, nome, idioma, finalidade, categoria e status APPROVED retornado pelo Zernio. Valide também o conteúdo fixo contra a versão autorizada, inclusive a identidade e a ausência de menção ao responsável em terceira pessoa. Não confie em aprovação antiga ou em um sinalizador local. Se o status for PENDING, REJECTED, PAUSED, DISABLED ou qualquer valor diferente de APPROVED, não envie.
4. Confira que cada variável prevista tem um valor verificado, compatível com sua finalidade, posição e tipo. Para modelo sem variáveis, não inclua parâmetros adicionais. Não introduza campos extras ou conteúdo livre. Se o modelo conflitar com a campanha, peça revisão ao operador.
5. Se faltar configuração, consulta, aprovação, correspondência ou variável válida, marque AGUARDAR_MODELO e informe ao operador apenas a pendência. Não tente um texto alternativo. Antes de enviar, releia a conversa para identificar resposta nova ou ação já realizada.

## Qual operação usar

- **Abertura pela empresa.** Descubra messages_create_inbox_conversation via zernio.search_tools e use zernio.call_tool apenas se as verificações passarem. No contrato conferido, account_id identifica a conta e participant_id é o telefone internacional com código do país, em dígitos. Use template_name e template_language. Somente quando necessário, envie template_params na ordem aprovada do cabeçalho, corpo e botões de URL dinâmica. Não envie message ou category. Em formato não suportado ou duvidoso, suspenda.
- **Retomada após 24 horas.** Exija a finalidade de retomada autorizada e a mesma verificação. Na conversa existente use messages_send_inbox_message com account_id, conversation_id e template segundo o esquema vigente, sem message, sem category e sem iniciar outra conversa. Não confunda os parâmetros das duas operações.
- **Depois do modelo.** Registre os IDs externos e a versão usada. Uma saída da empresa não abre a janela de texto livre. Aguarde resposta do cliente. Em timeout, reconcilie o histórico antes de qualquer nova tentativa. Não duplique o envio.
- **Resposta a uma entrada do cliente.** Texto livre só quando a última mensagem do cliente tiver menos de 24 horas no instante do envio. A partir de 24 horas completas, volte à regra de modelo. Se o horário for desconhecido ou inconsistente, suspenda o envio até confirmar o histórico.

[Política do WhatsApp Business](https://business.whatsapp.com/policy) · [Modelos no Zernio](https://docs.zernio.com/platforms/whatsapp/templates) · [Caixa de entrada do Zernio](https://docs.zernio.com/platforms/whatsapp/inbox)
