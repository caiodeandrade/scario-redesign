# Scario Autopeças: proposta de redesign

Protótipo não oficial, feito para apresentação. Site estático, sem build. São três páginas (`index.html`, `lojas/`, `quem-somos/`); topo e rodapé se repetem nelas, então mude nas três. Ao alterar CSS ou JS, aumente o `?v=` nos links.

    python3 -m http.server 8000

Antes de publicar em scario.com.br: remover o `noindex` e a faixa de aviso, incluir `canonical`, `sitemap.xml` e dados estruturados das lojas, e confirmar horários e telefones.

Fontes Saira e Barlow: SIL Open Font License.
