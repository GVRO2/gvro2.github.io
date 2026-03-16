---
layout: default
title: Início
---
# Olá, eu sou o Gabriel Vieira

Sou um Engenheiro de Software apaixonado por resolver problemas complexos através da tecnologia. Tenho experiência sólida em desenvolvimento web e integração de APIs geoespaciais.

## Especialidades
- **Desenvolvimento Web:** Criação de ferramentas interativas e dashboards.
- **Visualização de Dados:** Experiência com Mapas de Calor (Heatmaps) e processamento de coordenadas.
- **Google Maps API:** Integração avançada para conversão de endereços e geolocalização.

## Projetos em Destaque

### [Mapa de Calor Interativo]({{ '/heatmap.html' | relative_url }})
Uma ferramenta robusta que processa arquivos CSV para gerar visualizações dinâmicas de densidade geográfica. Ideal para análise de distribuição de usuários ou eventos.

---

## Blog Recente
<ul>
  {% for post in site.posts %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a> - <span>{{ post.date | date: "%b %-d, %Y" }}</span>
    </li>
  {% endfor %}
</ul>
