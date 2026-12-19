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
