# Agendar uma conversa no Google Calendar

## Oferecer

- Consulte apenas os calendários autorizados com google-calendar.list_calendars e list_events. Inspecione todos os calendários de conflito, incluindo o de destino, todas as páginas do intervalo e ocorrências recorrentes. Considere eventos de dia inteiro, ausência, indisponibilidade e margens. Se não conseguir interpretar um bloqueio, não ofereça aquele intervalo. Sem leitura completa, informe que ainda precisa conferir horários.
- Respeite os dias e o expediente aprovados, duração, antecedência, feriados configurados e o período solicitado pelo cliente. Considere a margem antes e depois. Há conflito se o início com margem for anterior ao fim de um compromisso ocupado e o fim com margem for posterior ao início dele. Confirme também reservas em andamento. Não mostre nomes de outros compromissos.
- Quando o cliente propuser horário preciso e pedir para marcar, confira esse horário primeiro. Do contrário, sugira até duas opções livres, de preferência em dias diferentes, com dia, data, hora, fuso e duração. Se só existir uma opção, ofereça uma. Sem vagas, peça outra faixa. Não faça reserva provisória na agenda.
- Grave a oferta e a correspondência entre cada opção e seu instante. Resolva “amanhã” a partir da data da mensagem do cliente no fuso dele. Um dia da semana pode ser ambíguo. Esclareça se o cliente estiver em outro fuso ou se houver dúvida. Não use o relógio do servidor como referência. Se a resposta chegar depois da data ou a oferta estiver vencida, consulte de novo.

## Confirmar

1. Exija interesse e aceite inequívoco de uma única data e hora, fuso acordado e e-mail confirmado para o convite. Um “sim” só resolve uma pergunta binária que especifique uma única opção. Um emoji, “de manhã” ou “talvez” não confirmam. Se a pessoa já forneceu o e-mail para essa finalidade, não peça novamente. Não convide pessoas em cópia por inferência.
2. Verifique autorização de agendamento e de notificação, organizador, identidade do consultor e participantes. Adquira reserva transacional da oportunidade e do intervalo. Releia a conversa mais recente, a oposição e todos os conflitos imediatamente antes da gravação. Se ocupou, não crie o evento e proponha novas opções verificadas.
3. Chame google-calendar.create_event uma única vez. Use calendarId autorizado, summary com pauta neutra, startTime, endTime, timeZone IANA, attendees com email, addGoogleMeetUrl verdadeiro e notificationLevel ALL. O conector consultado pede horários locais ISO sem sufixo UTC quando timeZone é informado. Verifique o contrato atual. O consultor deve ser o organizador ou um convidado confirmado. Não exponha CRM, pontuações, dados privados ou suposições no evento.
4. Persista o eventId e leia google-calendar.get_event com calendarId e eventId. Confira status, horário, fuso, participantes e URL do Meet. Em criação assíncrona sem link, mantenha a pendência e releia o mesmo evento depois. Não recrie. Se falhou após possível gravação, consulte o intervalo, organizador e participantes e reconcilie apenas uma correspondência inequívoca. Se ainda houver dúvida, peça intervenção humana.
5. Só depois da verificação marque agendada. Uma confirmação no canal original é outra ação e segue suas próprias permissões, janela e chave única. Se ela falhar, preserve a reunião. Diferencie evento criado, convite solicitado, entrega e aceite do participante. Só afirme recebimento ou aceite se houver prova.

## Mudanças

Para remarcar, confirme o vínculo, o aceite do novo horário, a permissão de alteração e o status atual. Desconsidere apenas o próprio evento na checagem de conflito. Use update_event sobre o mesmo eventId e revalide com get_event. Se a alteração alcançar uma série, houver conflito de participantes ou faltar autorização, transfira para o consultor. Pedido de cancelamento interrompe convites e vai para atendimento humano. Não apague o evento automaticamente.

[Google Calendar · criação de eventos](https://developers.google.com/workspace/calendar/api/guides/create-events) · [Google Calendar · parâmetros da API](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert)
