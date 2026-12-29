# Volume das aulas

Extensão para Chrome que mantém o volume que você escolheu ao passar para a próxima aula.

Funciona em páginas que usam o player da Mediastream (`mdstrm.com`), que abre cada vídeo em 100% e não guarda o volume.

## Como instalar

1. Baixe o `volume-das-aulas.zip` na página de [Releases](../../releases/latest).
2. Extraia o zip em uma pasta que você não vá apagar. O Chrome lê a extensão dali.
3. Abra `chrome://extensions` e ligue o **Modo do desenvolvedor**, no canto superior direito.
4. Clique em **Carregar sem compactação** e escolha a pasta `volume-das-aulas`, a que contém o `manifest.json`.
5. Recarregue a página da aula e ajuste o volume uma vez. Daí em diante ele fica salvo.

## Como atualizar

Baixe o zip novo, extraia por cima da pasta antiga e clique na seta circular (↻) no cartão da extensão, em `chrome://extensions`.

## Como funciona

- O volume continua salvo depois de fechar o navegador.
- O mudo também é mantido: se você silenciar uma aula, a próxima começa muda.
- O volume salvo vale para qualquer site que use o mesmo player.

## Privacidade

A extensão só roda dentro do player (`mdstrm.com`). Ela guarda apenas o volume e o mudo, no seu próprio navegador, e não envia nada para lugar nenhum.

## Aviso

Projeto independente, sem vínculo com a Mediastream nem com instituições de ensino.
