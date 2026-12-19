# Pesquisa persistente

Use Node.js 20+ sem dependências. Os caminhos scripts/ e examples/ são relativos à pasta que contém SKILL.md. Mantenha o estado em diretório privado permanente fora da instalação e fora de Git. Defina a variável D como caminho absoluto para esse diretório. Exemplo em shell POSIX, trocando Município/UF pelo valor definido pelo operador.

```sh
D="$HOME/.local/share/lecabe-sdr/minha-campanha"
mkdir -p "$D"
node scripts/sdr.mjs init "$D/campaign.json" "Município/UF"
node scripts/rounds.mjs seed "$D/campaign.json" "$D/state.json" "$D/anteriores.json"
node scripts/rounds.mjs next "$D/campaign.json" "$D/state.json"
```

Use init apenas na primeira configuração. seed é opcional e aceita um array de empresas já conhecidas com site, name, city e cnpjRoot se disponível. Aplique-o também às exclusões e oportunidades abertas no CRM. O histórico de pesquisa não substitui uma lista global de descadastro. Não misture a base de teste com envios. No primeiro uso, guarde as empresas originais separadamente do estado.

1. next entrega um id e o objeto exa para a chamada web_search_exa pelo PlugWay. Enquanto houver tarefa aberta, repetir next devolve o mesmo id. Somente um executor trabalha na campanha. Não altere a configuração durante uma rodada.
2. Consulte a fonte, siga links das entidades locais, abra os sites empresariais e valide porte em uma fonte referente à empresa correta. Em caso de homônimo compare município, domínio, CNPJ e especialidade. Verifique se a fonte é da empresa toda ou somente da unidade. Não transforme número de seguidores, perfis vinculados ou tamanho de um endereço em porte. Acrescente novas consultas pontuais de verificação sem perder o id.
3. Salve o lote privado no formato abaixo. Substitua os exemplos por dados reais. Inclua URLs de descoberta e verificação. Use o formato de examples/companies.json com email, phone ou contactPage explícito. Registre size.conflict se a faixa contradiz outra fonte, e exclua registros antigos da seleção até revalidar. Guarde as pistas pendentes para a próxima pesquisa. Trate grupo, homônimo e duplicidade suspeita como revisão.
4. Execute record e guarde o retorno junto ao lote. O estado salva histórico e identidades, não as fichas completas. Os itens em added têm um canal publicado, ainda sem autorização de contato. O verificador não valida o proprietário do domínio nem a entrega de mensagens. Pare após o limite de novos prospectos da execução e guarde excedentes em fila privada.

```json
{
  "id": "ID_DEVOLVIDO_POR_NEXT",
  "urls": ["https://example.org/contato", "https://example.org/equipe"],
  "companies": [{
    "name": "Empresa fictícia", "city": "Município/UF",
    "site": "https://example.org/contato", "contactPage": "https://example.org/contato",
    "checkedAt": "2026-12-19",
    "size": {"min": 11, "max": 50, "scope": "company", "source": "https://example.org/equipe"},
    "observed": "Oferece projetos sob medida.",
    "question": "Como vocês conferem a especificação antes do orçamento?"
  }]
}
```

```sh
node scripts/rounds.mjs record "$D/campaign.json" "$D/state.json" "$D/lote.json"
node scripts/rounds.mjs status "$D/campaign.json" "$D/state.json"
node scripts/rounds.mjs next "$D/campaign.json" "$D/state.json"
```

Quando a busca retornar zero resultados com sucesso, use o id real, listas urls e companies vazias e empty verdadeiro. Em falha técnica, use o id e error verdadeiro, sem armazenar segredos ou o corpo do erro. Não marque uma tarefa como concluída por timeout.

## Como mudar de estratégia

- Maioria repetida → trocar a fonte, pesquisar termos usados pelo comprador, entrar nas páginas de expositores e buscar distribuidores em listas oficiais. Conferir domínio antes de gastar uma busca de enriquecimento.
- Poucos resultados → decompor por atividade, produto, bairro ou distrito industrial confirmado. Exemplo para manutenção industrial, variar entre calibração, reforma de motores e manutenção de compressores. Respeitar setores configurados.
- Muitas empresas sem porte → segunda consulta pelo nome exato e cidade com “equipe”, “colaboradores” e perfil empresarial. Sem comprovação suficiente, manter pendente e seguir para a próxima.
- Sem e-mail → buscar formulário comercial ou número institucional. Não inventar endereço nem iniciar mensagem em rede social.
- Erro na fonte → registrar erro e usar outra família disponível. Após três erros consecutivos, aguardar uma hora e avisar o operador. Não classificar falha de ferramenta como esgotamento de mercado.
- Próxima consulta em espera → registrar until, informar quantas combinações foram executadas e agendar retomada somente onde já houver executor autorizado. Propor nova especialidade ou fonte local. Não ampliar municípios nem o teto de colaboradores.

O inventário padrão contém 16 especialidades e oito estratégias por cidade. Produção local usa um arquivo por campanha, um executor e gravação atômica. Não execute dois clientes sobre cópias do mesmo estado. Um processo interrompido durante gravação pode deixar um arquivo .lock. Confirme que o processo terminou e confira o arquivo antes de retirar um bloqueio. Use CRM compartilhado com reserva transacional se houver múltiplos executores.

## Retomada e prioridades na versão 0.3

O estado anterior continua válido. Não rode init sobre uma campanha ativa. Cada next pode devolver uma busca (campo exa) ou uma verificação (strategy igual a verify e campo fetch). Ambas consomem uma rodada do limite do ciclo. O utilitário não executa pesquisa externa.

1. Em uma descoberta, inclua em urls as páginas realmente consultadas e os resultados selecionados. Em deferred, guarde até dez empresas com nome e site oficial identificados que não couberam na verificação. Não enfileire diretórios, agregadores ou qualquer link arbitrário. O domínio é usado para deduplicar. Não use páginas internas, links com login, tokens ou parâmetros.
2. Quando next retornar verify, confirme que é uma página institucional pública. Use exa.web_fetch_exa via PlugWay com fetch e confira também outra fonte. Registre em urls o endereço exato da pista e demais fontes. Em companies inclua uma empresa do mesmo domínio ou uma lista vazia com disposition igual a not_local, unverified, closed, duplicate, not_company ou out_of_scope. Se a fonte falhou, registre error em vez de descarte. Não use deferred dentro de verify.
3. A fila alterna com descobertas e preserva o desvio de estratégia depois de duas buscas sem novos. Se o agente não dispõe de terminal, reproduza a fila no registro privado com nome, site, origem, setor, município, estado e última tentativa. Não transforme todos os resultados históricos em pistas automaticamente.
4. status separa pesquisas, verificações, fichas analisadas, novas, duplicadas, sem contato e erros por origem. A origem é a estratégia de descoberta inicial. Não confunda essas contagens com mensagens enviadas ou reuniões. Registre no CRM a data de contato e o resultado real.
5. O campo research é uma ajuda para ordenar a pesquisa. Dentro de cada faixa, conte um ponto para cada evidência abaixo. Os pontos não estimam orçamento ou probabilidade de compra. Uma ficha sem pontos continua elegível se cumprir os demais critérios. O agente deve ler e validar as fontes. O código confere presença, formato e datas, sem atestar o teor das páginas.

| Evidência opcional | Campos |
|---|---|
| Decisão local confirmada | localDecision igual a yes e decisionSource com URL |
| Evento pertinente dos últimos 90 dias | signal com fact, date em AAAA-MM-DD e source com URL |
| Área ou cargo publicado | buyerRole e roleSource com URL |
| Canal de contato documentado | email, phone ou contactPage e contactSource com URL |

Reconfira todas as fichas com research.recheck verdadeiro, inclusive as que permaneceram mais de sete dias na fila antes de uma eventual abordagem. Registre a verificação com checkedAt atualizado na ficha privada e preserve o estágio de venda. Um canal publicado não é consentimento de envio.

Exemplo de lote com uma pista. Substitua id, nome e URL. O domínio abaixo é fictício.

```json
{
  "id": "ID_DA_RODADA",
  "urls": ["https://example.org/contato"],
  "companies": [],
  "deferred": [{"name": "Oficina fictícia", "site": "https://example.org/contato"}]
}
```

## Recuperação na versão 0.4.0

Após duas descobertas concluídas sem empresa nova, status informa recovery. Na próxima tarefa de descoberta, use os parâmetros exa devolvidos por next. A orientação muda conforme o maior número de ocorrências nas duas buscas. Conferências individuais e falhas técnicas ficam fora da contagem.

| Motivo | Próxima ação |
|---|---|
| duplicates | Trocar a origem e conferir associados e fornecedores antes de enriquecer os cadastros. |
| missingContact | Localizar a página institucional de contato e avaliar a finalidade comercial do canal. |
| headcount | Consultar fontes sobre a equipe da empresa inteira. Manter em revisão os intervalos que incluam 500. |
| region | Confirmar a presença física no município selecionado. |
| mixed | Se houver empate, confirmar as lacunas em uma segunda fonte. |
| discovery | Se não houver causa dominante registrada, variar termos de produto e serviço sem ampliar a região. |

O histórico conserva a chave de cobertura inicial mesmo ao adaptar o texto enviado ao Exa. A variação de texto não libera uma busca em espera. Para retomar uma campanha antiga, continue usando o mesmo estado e finalize o ID pendente. Não apague o arquivo nem inicialize uma campanha substituta.

## Retomada via MCP

1. Use list_mcp_tools para localizar a conexão autorizada do CRM ou planilha. Confira o esquema da ferramenta antes de chamar call_mcp_tool. Se a leitura falhar, preserve a campanha e reporte a falha. Uma falha de leitura não significa que o histórico está vazio.
2. Recupere o ID da campanha, o território, os setores, a última rodada, uma eventual tarefa aberta, as pistas, os bloqueios e as conversas ativas. Reabra a tarefa pendente pelo mesmo ID. Sem tarefa pendente, considere as duas últimas descobertas concluídas para a mudança de estratégia.
3. Antes de reservar uma pista e antes de qualquer contato autorizado, verifique domínio, raiz do CNPJ e nome normalizado no município. Em caso de homônimo, suspenda a ficha para revisão. Para uma oposição institucional, retire a empresa da fila em todas as campanhas autorizadas. Registre a oposição individual no controle de pessoas. Pause conversas em andamento até o CRM confirmar a liberação.
4. Grave o resultado pelo ID da rodada e confirme a leitura do registro antes de avançar. Se a gravação ficar incerta, reconcilie esse ID. Não crie uma segunda rodada para compensar a falha. Sem reserva atômica, use somente um executor.

### Estado local a partir da versão 0.4.1

O campo suppressed indica oposição da empresa. Os comandos seed e record preservam as chaves em suppressedKeys no estado privado da campanha. O campo activeConversation vale para o lote atual e precisa ser atualizado pelo CRM em cada rodada. O histórico anterior continua válido. Importe as oposições históricas com seed antes de retomar uma campanha antiga, pois versões anteriores não guardavam as chaves das empresas excluídas. Mantenha a lista global no CRM e não publique o arquivo de estado.
