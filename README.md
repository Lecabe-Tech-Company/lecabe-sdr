# Lecabe SDR • 0.4.1

Skill para prospecção regional de pequenas empresas e preparação de reuniões de consultoria em automação.

[Plugins e skills de referência](REFERENCIAS.md)

## Versão 0.4.1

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
