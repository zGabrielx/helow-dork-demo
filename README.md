# Helow Dork

Um painel para comparar evidências de leitura e entender quando os dados permitem identificar uma integração. Esta edição de portfólio usa três cenários fictícios e funciona offline.

![Painel Helow Dork com filtros e três cenários de exemplo](previa.png)

## Experimente

[**Abra a demonstração no navegador →**](https://zGabrielx.github.io/helow-dork-demo/)

Também funciona offline: baixe os arquivos do repositório e abra `index.html` no navegador. Selecione **Inconclusivos** e abra **Ver evidência** nos dois cartões. Em um deles, o registro só identifica o formulário. No outro, a leitura cobre apenas a página inicial.

## Como foi feito

O HTML organiza os controles e os detalhes expansíveis. O CSS adapta os cartões à largura da tela. O JavaScript filtra os registros em memória e desenha o relevo do cabeçalho em Canvas.

Os dados ficam em `demo.js`. A demonstração dispensa instalação, chave de API e conexão com serviços externos.
