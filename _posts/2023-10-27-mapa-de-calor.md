---
layout: default
title: "Projeto: Mapa de Calor com Google Maps"
date: 2023-10-27
categories: projetos
---
# Mapa de Calor

Este projeto foi desenvolvido com o objetivo de auxiliar alunos de pós-graduação em gestão e liderança a enriquecerem seus trabalhos com visualizações geográficas precisas.

## Como funciona?

O sistema possui duas funções principais:

1.  **Processamento de Coordenadas:** Recebe um arquivo CSV com latitude e longitude e plota os pontos diretamente no mapa.
2.  **Conversão de Endereços:** Recebe endereços completos, utiliza a API do Google Maps para geocodificação e gera o mapa de calor correspondente.

## Destaque Técnico

O sistema foi desenhado para ser eficiente em custos. Ele permite exportar os dados geocodificados em CSV, para que possam ser reimportados futuramente sem a necessidade de novas chamadas pagas à API do Google.

[Acesse a ferramenta aqui]({{ '/heatmap.html' | relative_url }})
