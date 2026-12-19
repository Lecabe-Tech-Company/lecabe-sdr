# Lecabe SDR • 0.6.2

Duas skills para prospecção regional de pequenas empresas e preparação de reuniões de consultoria em automação.

[Plugins e skills de referência](REFERENCIAS.md)

## Versão 0.6.2 · Duas rotinas no PlugWay

| Skill | Quando usar | Configuração |
|---|---|---|
| [lecabe-sdr](skills/lecabe-sdr/SKILL.md) | Buscar empresas no território, validar porte e preparar abordagem | [Prompt da pesquisa](skills/lecabe-sdr/references/rotina.md) |
| [lecabe-conversa](skills/lecabe-conversa/SKILL.md) | Responder a contatos comerciais pelo WhatsApp ou Gmail e combinar uma reunião com o consultor | [Prompt do atendimento](skills/lecabe-conversa/references/rotina.md) |

Importe a raiz para obter as duas ou escolha a pasta de uma única skill. A primeira resposta pausa a cadência da prospecção. No [histórico privado](skills/lecabe-conversa/references/estado.md), registre a transferência antes de qualquer resposta automática. As credenciais e o estado das conversas ficam fora do pacote. Não há serviço em segundo plano neste repositório.

### WhatsApp na versão 0.6.2

A abertura comercial exige [modelo configurado no Zernio](skills/lecabe-sdr/references/whatsapp.md) e aprovado pela Meta, além de opt-in e autorização de envio. A rotina confere nome, idioma, finalidade, conta, status e variáveis. Se não puder validar o modelo, registra AGUARDAR_MODELO. O atendimento só usa texto livre após uma entrada do cliente dentro da janela de 24 horas.

### Conversa

O agente fala em primeira pessoa pela Lecabe. Escuta a dúvida, aprofunda só o que ajuda e oferece o primeiro horário real quando percebe intenção de avançar. Se o cliente seguir em outro assunto, o agente acompanha sem repetir o convite. O modelo de configuração permite agendamento no mesmo dia com antecedência mínima de zero minutos. A configuração privada aprovada continua valendo. Confira [as regras de conversa](skills/lecabe-conversa/references/escrita.md) e [os diálogos](skills/lecabe-conversa/references/dialogos.md).

### Configurar a conversa

Use o prompt de atendimento com uma conexão PlugWay que tenha acesso à revisão lecabe-conversa. Habilite apenas os canais desejados, Google Calendar para horários e o armazenamento autorizado. Comece em simulação e depois revise respostas com leitura permitida. Ações externas exigem autorização e reserva transacional. Se houver apenas uma planilha, mantenha a revisão humana. A rotina de conversa não inicia contatos frios.

[Pesquisa de escrita e atendimento](skills/lecabe-conversa/references/pesquisa.md) · [Exemplos](skills/lecabe-conversa/references/dialogos.md) · [39 cenários de validação](skills/lecabe-conversa/references/avaliacao.md)

### Configurar a prospecção

1. Importe **https://github.com/Lecabe-Tech-Company/lecabe-sdr** no PlugWay, publique as duas skills e habilite cada uma na credencial de sua rotina. Se já usa a pesquisa com versão fixada, atualize o prompt para a versão 0.6.2 junto com a revisão liberada. A atualização do GitHub não altera automaticamente a revisão liberada.
2. Habilite Exa e um destino privado com leitura e escrita. Prepare [o histórico da campanha](skills/lecabe-sdr/references/estado.md) no Google Sheets ou CRM. Desative sobreposição de execuções.
3. Copie [o prompt de agendamento](skills/lecabe-sdr/references/rotina.md#prompt-para-colar-no-agendador), informe campanha, região e destino privado. Garanta que o agendador forneça o ID ou horário previsto de cada disparo. Defina a frequência no seu agendador. Comece em simulação antes de autorizar gravação.
4. Confira pelo MCP que search_skills retorna a origem esperada e read_skill mostra a versão 0.6.2. Com os mesmos skillId e revisionId, leia references/rotina.md, references/estado.md, references/pesquisa.md e references/vendas.md. O roteiro de pesquisa não autoriza envio nem agenda reuniões.

Todas as instruções operacionais ficam dentro da skill. O agente pode ler os exemplos e o código opcional em Markdown. Os arquivos originais acompanham o ZIP. A rotina não depende de terminal nem de acesso ao GitHub. Histórico, permissões e agendamento ficam fora do repositório.

## Histórico da versão 0.4.1

O agente retoma a pesquisa [via MCP](skills/lecabe-sdr/references/rodadas.md#retomada-via-mcp) e distingue atualização do GitHub de publicação no catálogo. No modo local, a oposição de uma empresa persiste entre rodadas da mesma campanha e retira pistas da fila. Antes de retomar campanhas antigas, importe com seed os bloqueios do CRM marcados com suppressed. Continue consultando o CRM para bloqueios globais e conversas ativas.

## PlugWay

Em Skills, cole **https://github.com/Lecabe-Tech-Company/lecabe-sdr** em Importar pacote. Revise a prévia, publique as skills desejadas e libere as revisões nas credenciais correspondentes. Habilite o Exa para pesquisa. O pacote é independente das credenciais. A credencial de envio e o calendário são opcionais, configurados separadamente.

## Primeiro uso

> Pesquise na cidade que vou informar. Priorize empresas de até 50 colaboradores. Confira fontes, procure contatos comerciais, descarte repetidos e devolva as perguntas que vale fazer. Apenas simule.

[Instruções](skills/lecabe-sdr/SKILL.md) · [Rodadas e persistência](skills/lecabe-sdr/references/rodadas.md)

Os scripts usam Node.js 20 ou mais recente sem dependências. A partir de skills/lecabe-sdr, use scripts/rounds.mjs com um arquivo de estado persistente por campanha. Sem terminal, o agente precisa de um registro persistente autorizado para manter continuidade. A skill exige um executor ou agendador externo para atuar continuamente. Não grava contatos neste repositório e não envia mensagens por conta própria.

## Histórico da versão 0.4.0

Depois de duas buscas sem empresas novas, o agente analisa os motivos registrados e ajusta a consulta. O campo recovery indica qual foi o motivo predominante e como conduzir a próxima pesquisa. A região, o limite de porte e a data de retorno de cada combinação continuam valendo.

## Histórico da versão 0.3.0

A pesquisa alterna descoberta e verificação de pistas salvas, mostra resultados por fonte e ordena empresas por evidências dentro da faixa de tamanho. O histórico da versão 0.2 é aceito sem reiniciar a campanha. A fila começa a ser preenchida quando o agente registra deferred nas novas rodadas.

[Abordagem comercial](skills/lecabe-sdr/references/vendas.md) · [11 referências analisadas](skills/lecabe-sdr/references/fontes.md)
