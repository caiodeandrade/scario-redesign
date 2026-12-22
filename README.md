# Scario Autopeças: proposta de redesign

Protótipo não oficial, feito para apresentação. Site estático, sem build. São três páginas (`index.html`, `lojas/`, `quem-somos/`); topo e rodapé se repetem nelas, então mude nas três. Ao alterar CSS ou JS, aumente o `?v=` nos links.

    python3 -m http.server 8000

Antes de publicar em scario.com.br: remover o `noindex` e a faixa de aviso, incluir `canonical` e `sitemap.xml`, e confirmar horários e telefones (depois, incluir os dois nos dados estruturados do `<head>`, que já trazem matriz e lojas com URLs de scario.com.br).

Fontes Saira e Barlow: SIL Open Font License.
