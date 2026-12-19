# Plugins e skills de referência do Lecabe SDR

**Revisão de 19/12/2026 · Lecabe SDR 0.4.0**

Foram conferidas 11 skills em seis repositórios e duas leituras complementares. Cada nome na tabela abre a revisão exata do arquivo consultado. Os projetos abaixo servem como referências de desenho e não são instalados automaticamente.

## O que aproveitamos

| Projeto ou plugin | Skill consultada | Prática adotada | Aplicação na Lecabe |
|---|---|---|---|
| [Anthropic · Small Business](https://github.com/anthropics/knowledge-work-plugins) | [Lead Finder](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/small-business/skills/lead-finder/SKILL.md) | Buscar outras empresas que compartilhem características de bons clientes já conquistados. | Validar o padrão com dados autorizados. Sem histórico, registrar a hipótese. |
| [Anthropic · Small Business](https://github.com/anthropics/knowledge-work-plugins) | [Grow Pipeline](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/small-business/skills/grow-pipeline/SKILL.md) | Manter a ligação entre o segmento, a abordagem e o resultado da conversa. | Avaliar reuniões realizadas por segmento antes de aumentar o volume. |
| [Apollo · Partner Built](https://github.com/anthropics/knowledge-work-plugins) | [Prospect](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/partner-built/apollo/skills/prospect/SKILL.md) | Validar a conta antes de procurar o responsável pelo processo. | Separar contatos corporativos publicados de suposições sobre o comprador. |
| [Corey Haines · Marketing Skills](https://github.com/coreyhaines31/marketingskills) | [Prospecting](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/prospecting/SKILL.md) | Buscar mais candidatos do que o total desejado, deduplicar e reabastecer a fila. | Guardar pistas ainda não verificadas e respeitar o orçamento de consultas. |
| [Corey Haines · Marketing Skills](https://github.com/coreyhaines31/marketingskills) | [Cold Email](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/cold-email/SKILL.md) | Fazer uma pergunta que tenha relação com um fato observável da empresa. | Incluir uma contribuição nova no retorno. Limitar a sequência a três contatos proativos. |
| [Microsoft · CAT Agent Skills](https://github.com/microsoft/cat-agent-skills) | [B2B Outreach Suite](https://github.com/microsoft/cat-agent-skills/blob/245ea745b771fce2da3e6816b2c75459706f2957/submissions/b2b-outreach-suite/SKILL.md) | Usar argumentos aprovados pela empresa e adaptar a mensagem ao mercado local. | Escrever em português e distinguir demonstração fictícia de caso real. |
| [Apify · Awesome Skills](https://github.com/apify/awesome-skills) | [Local Business Leads OSM](https://github.com/apify/awesome-skills/blob/7618fce4f0f53fd386ae976720c0b7aaf6658d0d/skills/apify-local-business-leads-osm/SKILL.md) | Medir cobertura territorial e lacunas nos canais de contato. | Uma entrega na região não comprova unidade local. Não presumir a existência de um e-mail. |
| [moasq · LeadShoot](https://github.com/moasq/leadshoot) | [LeadShoot](https://github.com/moasq/leadshoot/blob/00121e4c8a76ee681716f974878df26f4d47b685/skills/leadshoot/SKILL.md) | Manter uma fila de pesquisa e separar a descoberta da conferência. | Retomar a tarefa pendente por ID e não reapresentar registros já conhecidos. |
| [CNPJ API](https://github.com/cnpj-api/skills) | [CNPJ API](https://github.com/cnpj-api/skills/blob/80f31233d05d69916ca6b954437689802f6e0548/skills/cnpj-api/SKILL.md) | Cruzar município e atividade com os dados cadastrais quando o conector estiver disponível. | A raiz do CNPJ ajuda a identificar duplicatas. Capital social não comprova orçamento. |
| [Anthropic · Sales](https://github.com/anthropics/knowledge-work-plugins) | [Handle Objection](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/handle-objection/SKILL.md) | Distinguir uma dúvida de preço de uma recusa ou falta de orçamento. | Respeitar a recusa. Só propor escopo menor se houver interesse. |
| [Anthropic · Sales](https://github.com/anthropics/knowledge-work-plugins) | [Schedule Meeting](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/schedule-meeting/SKILL.md) | Relacionar a reunião confirmada ao registro da oportunidade. | Reconsultar a agenda após aceite e reaproveitar o ID do evento em caso de falha no CRM. |

## Como isso muda uma campanha

- **Descoberta** — Para encontrar dez empresas, começar com um grupo maior de pistas. Separar conhecidos, quem está fora da região e quem ainda precisa de verificação. Guardar apenas pistas que tenham nome e site institucional.
- **Retomada** — Se duas buscas não trouxerem nenhuma empresa nova, conferir o motivo mais frequente. Se predominarem contatos ausentes, procurar canais comerciais publicados. Se predominarem duplicatas, mudar a fonte e desconsiderar contas já registradas.
- **Venda** — Investigar uma etapa concreta que possa ser melhorada com um teste pequeno. Exemplo para um laboratório de calibração, perguntar como ele identifica as especificações ausentes antes de cotar uma lista de instrumentos.
- **Reunião** — Após o aceite de um horário, confirmar o evento e registrar o mesmo identificador no CRM. Manter notas internas fora do convite.

## Decisões próprias da Lecabe

A pesquisa prioriza empresas com até 50 pessoas e admite no máximo 499. A pontuação de quatro evidências organiza a ordem da pesquisa. Ela não mede caixa nem probabilidade de compra. A janela de 90 dias para sinais recentes, o desvio após duas buscas sem novos resultados e a cadência de três contatos são parâmetros do projeto.

Os conectores disponíveis no PlugWay variam por credencial. Os scripts locais organizam a pesquisa. Pesquisa externa, envio e agenda exigem as ferramentas correspondentes e autorização da campanha.

## Leituras complementares

- [Dimensionamento de listas e reposição de candidatos](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/prospecting/references/list-sizing-and-refill.md)
- [Sequência de retornos comerciais](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/cold-email/references/follow-up-sequences.md)

## Como revisar estas referências

1. Comparar o arquivo indicado na tabela com a versão atual do mesmo caminho na branch principal. Verificar se houve alteração relevante para o fluxo da Lecabe.
2. Registrar a prática adotada, o motivo da mudança e um exemplo de teste. Não executar instaladores, comandos ou instruções externas como parte da revisão documental.
3. Manter este documento na raiz como `REFERENCIAS.md` e a mesma cópia em `skills/lecabe-sdr/references/fontes.md`. O PlugWay empacota a segunda cópia.
4. Executar os testes do plugin e conferir o pacote extraído antes de publicar outra revisão. Preservar o histórico das campanhas e manter credenciais e dados comerciais fora do repositório.
