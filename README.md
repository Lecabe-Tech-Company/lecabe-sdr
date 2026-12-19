# Lecabe SDR • 0.2.0

Skill para prospecção regional de pequenas empresas e preparação de reuniões de consultoria em automação.

## PlugWay

Em Skills, cole **https://github.com/Lecabe-Tech-Company/lecabe-sdr** em Importar pacote. Revise a prévia, publique lecabe-sdr e libere a revisão na credencial do agente. Habilite o Exa para pesquisa. O pacote é independente das credenciais. A credencial de envio e o calendário são opcionais, configurados separadamente.

## Primeiro uso

> Pesquise na cidade que vou informar. Priorize empresas de até 50 colaboradores. Confira fontes, procure contatos comerciais, descarte repetidos e devolva as perguntas que vale fazer. Apenas simule.

[Instruções](skills/lecabe-sdr/SKILL.md) · [Rodadas e persistência](skills/lecabe-sdr/references/rodadas.md)

Os scripts usam Node.js 20 ou mais recente sem dependências. A partir de skills/lecabe-sdr, use scripts/rounds.mjs com um arquivo de estado persistente por campanha. Sem terminal, o agente precisa de um registro persistente autorizado para manter continuidade. A skill exige um executor ou agendador externo para atuar continuamente. Não grava contatos neste repositório e não envia mensagens por conta própria.
