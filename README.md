# Lecabe SDR • 0.5.0

Skill para prospecção regional de pequenas empresas e preparação de reuniões de consultoria em automação.

[Plugins e skills de referência](REFERENCIAS.md)

## Versão 0.5.0 · Agendamento por MCP

1. Importe **https://github.com/Lecabe-Tech-Company/lecabe-sdr** no PlugWay, publique a revisão de lecabe-sdr e habilite-a na credencial usada pela rotina. A atualização do GitHub não altera automaticamente a revisão liberada.
2. Habilite Exa e um destino privado com leitura e escrita. Prepare [o histórico da campanha](skills/lecabe-sdr/references/estado.md) no Google Sheets ou CRM. Desative sobreposição de execuções.
3. Copie [o prompt de agendamento](skills/lecabe-sdr/references/rotina.md#prompt-para-colar-no-agendador), informe campanha, região e destino privado. Garanta que o agendador forneça o ID ou horário previsto de cada disparo. Defina a frequência no seu agendador. Comece em simulação antes de autorizar gravação.
4. Confira pelo MCP que search_skills retorna a origem esperada e read_skill mostra a versão 0.5.0. Com os mesmos skillId e revisionId, leia references/rotina.md, references/estado.md, references/pesquisa.md e references/vendas.md. O roteiro de pesquisa não autoriza envio nem agenda reuniões.

Todas as instruções operacionais ficam dentro da skill. O agente pode ler os exemplos e o código opcional em Markdown. Os arquivos originais acompanham o ZIP. A rotina não depende de terminal nem de acesso ao GitHub. Histórico, permissões e agendamento ficam fora do repositório.

## Histórico da versão 0.4.1

O agente retoma a pesquisa [via MCP](skills/lecabe-sdr/references/rodadas.md#retomada-via-mcp) e distingue atualização do GitHub de publicação no catálogo. No modo local, a oposição de uma empresa persiste entre rodadas da mesma campanha e retira pistas da fila. Antes de retomar campanhas antigas, importe com seed os bloqueios do CRM marcados com suppressed. Continue consultando o CRM para bloqueios globais e conversas ativas.

## PlugWay

Em Skills, cole **https://github.com/Lecabe-Tech-Company/lecabe-sdr** em Importar pacote. Revise a prévia, publique lecabe-sdr e libere a revisão na credencial do agente. Habilite o Exa para pesquisa. O pacote é independente das credenciais. A credencial de envio e o calendário são opcionais, configurados separadamente.

## Primeiro uso

> Pesquise na cidade que vou informar. Priorize empresas de até 50 colaboradores. Confira fontes, procure contatos comerciais, descarte repetidos e devolva as perguntas que vale fazer. Apenas simule.

[Instruções](skills/lecabe-sdr/SKILL.md) · [Rodadas e persistência](skills/lecabe-sdr/references/rodadas.md)

Os scripts usam Node.js 20 ou mais recente sem dependências. A partir de skills/lecabe-sdr, use scripts/rounds.mjs com um arquivo de estado persistente por campanha. Sem terminal, o agente precisa de um registro persistente autorizado para manter continuidade. A skill exige um executor ou agendador externo para atuar continuamente. Não grava contatos neste repositório e não envia mensagens por conta própria.

## Histórico da versão 0.4.0

Depois de duas buscas sem empresas novas, o agente analisa os motivos registrados e ajusta a consulta. O campo recovery indica qual foi o motivo predominante e como conduzir a próxima pesquisa. A região, o limite de porte e a data de retorno de cada combinação continuam valendo.

## Histórico da versão 0.3.0

A pesquisa alterna descoberta e verificação de pistas salvas, mostra resultados por fonte e ordena empresas por evidências dentro da faixa de tamanho. O histórico da versão 0.2 é aceito sem reiniciar a campanha. A fila começa a ser preenchida quando o agente registra deferred nas novas rodadas.

[Abordagem comercial](skills/lecabe-sdr/references/vendas.md) · [11 referências analisadas](skills/lecabe-sdr/references/fontes.md)
