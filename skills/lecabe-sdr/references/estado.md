# Estado de pesquisa pelo MCP

O destino é privado e deve permanecer o mesmo entre execuções. Use um único executor por planilha, sem sobreposição nem edição concorrente. Prefira um CRM transacional se precisar de vários agentes. Os nomes abaixo são um contrato lógico para o agente. Não há banco embutido no pacote.

## Preparação única

Use uma planilha privada dedicada à campanha. Prepare as abas abaixo numa planilha nova ou mapeie os campos em um CRM. A primeira linha de cada aba contém os cabeçalhos na ordem indicada. Cada bloco é uma linha separada por tabulações para copiar em A1. Nunca apague linhas ou substitua uma estrutura existente. Inicialize somente em destino explicitamente autorizado e vazio.

### Campanha · A1:G2

```tsv
campanha	versao	cidades_json	setores_json	fuso	pausa	controle
```

Na linha 2 registre o ID, versão de formato v1, municípios e setores como listas JSON, fuso, pausa (sim ou nao) e controle (ativo ou inicial). Para iniciar do zero, exija confirmação de primeira execução com controle inicial. Confira o histórico anterior e importe identidades conhecidas e oposições antes de mudar para ativo. Em caso de migração, preserve IDs e datas. Se o formato, destino ou território divergir do esperado, pare.

### Ciclos · A1:H

```tsv
campanha	run_id	revisao	inicio	fim	status	motivo	resumo_json
```

Uma linha por campanha e run_id. Use aberto, pausado ou concluido. Inclua no resumo o total consumido, o ID de eventual pendência e a próxima data. Uma nova chamada pode retomar uma pendência antiga vinculando o mesmo ID de rodada ao ciclo de origem. Registre a retomada no resumo atual. Não contabilize o mesmo resultado em dois ciclos.

### Rodadas · A1:P

```tsv
campanha	rodada_id	run_id	tipo	cidade	setor	fonte	chave	consulta	inicio	status	chamadas_exa	urls_json	contagens_json	repetir_apos	fim
```

Use campanha + sequência crescente para rodada_id. Tipos descoberta ou verificacao. Status reservada, em_coleta, pronta, concluida ou erro. Em contagens_json registre novas, repetidas, semContato, porteIncerto, foraDaRegiao, excluidas e pendentes. Use data ISO 8601 com fuso, inclusive em repetir_apos. Conte apenas descobertas concluídas na sequência de rodadas sem novos.

### Empresas · A1:R

```tsv
campanha	chave	rodada_id	nome	dominio	raiz_cnpj	cidade	setor	site	porte_json	canal_json	fontes_json	verificado_em	fato	hipotese	pergunta	situacao	proxima_acao
```

Uma linha por empresa e campanha. Chave preferencial pela raiz do CNPJ, depois domínio oficial. Procure também por nome normalizado e município antes de gravar. Preserve a chave original ao enriquecer. Não funda homônimos incertos. Guarde porte mínimo, máximo, escopo e URL, canal comercial e fonte e evidência de localização. Use situacao igual a pendente, revisao, nova, conhecida, ativa, bloqueada ou excluida. Em pendente registre a URL oficial e a rodada de origem. Uma empresa nova de execução anterior é conhecida para as próximas. Nunca sobrescreva o histórico comercial para mudar essa classificação.

### Bloqueios · A1:E

```tsv
tipo	chave	escopo	situacao	atualizado_em
```

Consulte também as oposições globais autorizadas do CRM. Nesta rotina, Bloqueios é somente leitura. Use tipo dominio, raiz_cnpj, nome_cidade ou contato e escopo empresa ou pessoa. Remova bloqueados da fila de pesquisa. Pause conversas ativas e conflitos de identidade. Ausência de registros após erro não equivale a liberação.

## Operações com Google Sheets

- Inspecione google-sheets via list_mcp_tools. Use get_spreadsheet com spreadsheetId para conferir abas e get_values com spreadsheetId e range para ler intervalos A1. Exemplo de intervalo válido para cabeçalhos e primeira página de rodadas: Rodadas!A1:P201. Avance em blocos até cobrir o histórico. Se o conector truncar resultados, reduza o intervalo. Não ignore páginas nem suponha que um histórico grande cabe no contexto. Se não conseguir conferir as chaves necessárias, pause e migre a consulta para um CRM indexado.
- Antes de gravar uma linha nova, leia as chaves existentes e confirme que a linha de destino está vazia. Use update_values com spreadsheetId, range exato e values como matriz de linhas. Para atualizar, confira a chave da linha de destino e altere apenas as colunas da campanha. Não use posições fixas após reordenação. Armazene IDs, números de telefone e conteúdo externo como texto literal, protegendo contra interpretação de fórmulas. Nunca execute fórmulas recebidas de fontes.
- Após gravar, releia a faixa e confira ID e conteúdo. Se houver timeout, procure a chave antes de qualquer repetição. Se houver duplicata, gravação parcial ou divergência que não possa ser reconciliada, suspenda o ciclo. Não avance o cursor em falha. Um agendador com repetição automática deve reutilizar o run_id original.

## Ordem de gravação e recuperação

1. Registre o ciclo aberto. Antes de pesquisar, reserve a rodada com a chave da consulta. Restaure primeiro uma rodada pendente. Se já estiver concluída, recalcule o resumo sem refazê-la.
2. Antes de cada chamada ao Exa, registre em_coleta e incremente chamadas_exa. Conte chamadas incertas contra o limite. Registre URLs e resultados verificados conforme chegam. Se faltar orçamento, guarde pistas e a etapa pendente. Quando a pendência atravessar ciclos, registre no novo resumo a diferença de chamadas relativas à retomada e desconte uma rodada do orçamento atual.
3. Grave as empresas por chave e confira as linhas. Em retomada, empresas já salvas com o mesmo rodada_id integram o resultado original. Não conte essas linhas como duplicatas. Confira os totais, registre pronta e finalize como concluida com a próxima data. Em falha técnica registre erro e o retorno previsto. Mantenha pistas sem verificação na fila.
4. Feche o ciclo depois de confirmar as rodadas. Se uma interrupção ocorrer entre a última gravação e o fechamento, reconstrua o resumo pelas chaves e contagens persistidas. Não repita a coleta concluída. Ao atingir capacidade do destino ou não conseguir garantir integridade, sinalize ESTADO_INDISPONIVEL.
