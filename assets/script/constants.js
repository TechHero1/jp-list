export const FILTERS = {
  "Tudo_tipo": '["Novel","Anime","Mangá","Jogo","Filme","Áudio","Dorama/Série","Stage","Fanfic","Short Story","Ensaio","Personalizado"]',
  "Tudo_status": '["Progredindo","Planejo","Repetindo","Completo","Pausado","Abandonado"]',
  "Mídia": '["Novel","Anime","Mangá","Jogo","Filme","Áudio","Dorama/Série","Stage"]',
  "Short Stories e Fanfics": '["Fanfic","Short Story","Ensaio"]',
  "Personalizados": '["Personalizado"]',
  "Novel": '["Novel"]',
  "Anime": '["Anime"]',
  "Mangá": '["Mangá"]',
  "Jogo": '["Jogo"]',
  "Filme": '["Filme"]',
  "Áudio": '["Áudio"]',
  "Dorama/Série": '["Dorama/Série"]',
  "Stage": '["Stage"]',
  "Fanfic": '["Fanfic"]',
  "Short Story": '["Short Story"]',
  "Ensaio": '["Ensaio"]',
  "Planejamento": '["Planejo"]',
  "Pendente": '["Progredindo"]',
  "Repetindo": '["Repetindo"]',
  "Concluído": '["Completo"]',
  "Pausado": '["Pausado"]',
  "Abandonado": '["Abandonado"]'
}

export const SITE_COLORS = {
  "default": "#ffffff",
  "types": {
    "Novel": "#e6cff2",
    "Anime": "#bfe1f6",
    "Mangá": "#d4edbc",
    "Jogo": "#ffcfc9",
    "Filme": "#c6dbe1",
    "Áudio": "#ffc8aa",
    "Dorama/Série": "#fe3967",
    "Stage": "#efe80e",
    "Fanfic": "#a8a8a8",
    "Short Story": "#ce5add",
    "Ensaio": "#ffffff"
  },
  "status": {
    "Completo": "#4285f4",
    "Progredindo": "#00ff00",
    "Planejo": "#cfe2f3",
    "Abandonado": "#ff0000",
    "Repetindo": "#11734b",
    "Pausado": "#ffe5a0"
  }
};

export const STRINGS_BY_TYPE = {
  "singular": {
    "Novel": " capítulo",
    "Mangá": " capítulo",
    "Anime": " episódio",
    "Filme": " episódio",
    "Áudio": " episódio",
    "Dorama/Série": " episódio",
    "Stage": " episódio",
    "Personalizado": "",
  },
  "plural": {
    "Novel": " capítulos",
    "Mangá": " capítulos",
    "Anime": " episódios",
    "Filme": " episódios",
    "Áudio": " episódios",
    "Dorama/Série": " episódios",
    "Stage": " episódios",
    "Personalizado": "",
  },
  "volumes": ["Novel", "Mangá", "Personalizado"],
  "nada": ["Jogo", "Fanfic", "Short Story", "Ensaio"]
};

export const MEDIAS = {
  "types": ['Anime', 'Novel', 'Mangá', 'Jogo', 'Filme', 'Áudio', 'Dorama/Série', 'Stage', 'Fanfic', 'Short Story', 'Ensaio', 'Personalizado'],
  "status": ['Completo', 'Progredindo', 'Planejo', 'Abandonado', 'Repetindo', 'Pausado'],
};

export const TAGS_TO_ADD = {
  //markdown
  "bold": "**$text**",
  "italic": "*$text*",
  "hr": "\n\n---\n",
  "strike": "~~$text~~",
  "code_inline": "`$text`",
  "link": "[$text](link_aqui)",
  "image": "![$text](link_da_imagem)",
  "heading1": "\n# $text\n",
  "heading2": "\n## $text\n",
  "heading3": "\n### $text\n",
  "heading4": "\n#### $text\n",
  "heading5": "\n##### $text\n",
  "heading6": "\n###### $text\n",
  "quote": "\n> $text\n\n",
  "list_ul": "\n- $text\n\n",
  "list_ol": "\n1. $text\n\n",
  "code_block": "\n```\n$text\n```\n",
  "table": "\n|  Item  | Descrição |\n| ------ | --------- |\n| item 1 | descrição do item 1 aqui |\n| item 2 | descrição do item 2 nesse aqui |\n| item 3 | descrição do item 3 agora aqui nesse |\n\n",
  "table_left": "\n|  Item  | Descrição |\n| :----- | :-------- |\n| item 1 | descrição do item 1 aqui |\n| item 2 | descrição do item 2 nesse aqui |\n| item 3 | descrição do item 3 agora aqui nesse |\n\n",
  "table_center": "\n|  Item  | Descrição |\n| :----: | :-------: |\n| item 1 | descrição do item 1 aqui |\n| item 2 | descrição do item 2 nesse aqui |\n| item 3 | descrição do item 3 agora aqui nesse |\n\n",
  "table_right": "\n|  Item  | Descrição |\n| -----: | --------: |\n| item 1 | descrição do item 1 aqui |\n| item 2 | descrição do item 2 nesse aqui |\n| item 3 | descrição do item 3 agora aqui nesse |\n\n",
  //comandos
  "color": "[cor:#000000]$text[/cor]",
  "bg": "[bg:#FFFFFF]$text[/bg]",
  "border": "[brd:#000000:1]$text[/brd]",
  "gradient": "[grd:horizontal:#FF0000:#0000FF]$text[/grd]",
  "gradpercent": "[grd:horizontal:#FF0000:#0000FF:0%:100%]$text[/grd]",
  "shadow": "[sdw:#000000:md:80]$text[/sdw]",
  "solidshadow": "[ssdw:#FF0000:1px:1px]$text[/ssdw]",
  "badge": "[bdg:#000000:#00FFCF]$text[/bdg]",
  "furigana": "[furi:escreva_aqui]$text[/furi]",
  "hira": "[hira]$text[/hira]",
  "kata": "[kata]$text[/kata]",
  "halfkana": "[hkat]$text[/hkat]",
  "fullkana": "[fkat]$text[/fkat]",
  "fltr_blur": "[fltr:blur:sm]$text[/fltr]",
  "fltr_brightness": "[fltr:brightness:200]$text[/fltr]",
  "fltr_contrast": "[fltr:contrast:200]$text[/fltr]",
  "fltr_grayscale": "[fltr:grayscale:100]$text[/fltr]",
  "fltr_hue": "[fltr:hue-rotate:180]$text[/fltr]",
  "fltr_invert": "[fltr:invert:100]$text[/fltr]",
  "fltr_saturate": "[fltr:saturate:100]$text[/fltr]",
  "fltr_sepia": "[fltr:sepia:100]$text[/fltr]",
  //elementos
  "icon": "{icon:face-smile:regular}",
  "mark": "{mark:0:0:10:simples}",
  "mark_p": "{mark:0:0:10:porcentagem}",
  "bar": "{bar:0:100}",
  "bar_mark": "{mark:0:0:10:barra}",
  "calc_soma": "{calc:normal:soma:1:2}",
  "calc_sub": "{calc:normal:sub:2:1}",
  "calc_mult": "{calc:normal:mult:2:3}",
  "calc_div": "{calc:normal:div:2:1}",
  "calc_tempo_soma": "{calc:tempo:soma:01-00-00:00-30-00}",
  "calc_tempo_sub": "{calc:tempo:sub:01-00-00:00-30-00}",
  "calc_porcentagem": "{calc:especial:porcentagem:1:10}",
  "stars-0": "{stars-0}",
  "stars-0.5": "{stars-0.5}",
  "stars-1": "{stars-1}",
  "stars-1.5": "{stars-1.5}",
  "stars-2": "{stars-2}",
  "stars-2.5": "{stars-2.5}",
  "stars-3": "{stars-3}",
  "stars-3.5": "{stars-3.5}",
  "stars-4": "{stars-4}",
  "stars-4.5": "{stars-4.5}",
  "stars-5": "{stars-5}",
  //presets
  "legenda": "[pre:legenda]$text[/pre]",
  "sombreado": "[pre:sombra]$text[/pre]",
  "sombra_deltarune": "[pre:sombra_deltarune]$text[/pre]",
  "sombra_deltarune_cor": "[pre:sombra_deltarune_cor]$text[/pre]",
  "profecia": "[pre:profecia]$text[/pre]",
  "profecia_cor": "[pre:profecia_cor]$text[/pre]",
  "profecia_simples": "[pre:profecia_simples]$text[/pre]",
  "profecia_cor_simples": "[pre:profecia_cor_simples]$text[/pre]",
  "profecia_sangue": "[pre:profecia_sangue]$text[/pre]",
  "amarelo_deltarune": "[pre:amarelo_deltarune]$text[/pre]",
  "vermelho_deltarune": "[pre:vermelho_deltarune]$text[/pre]",
  "azul_deltarune": "[pre:azul_deltarune]$text[/pre]",
  "verde_deltarune": "[pre:verde_deltarune]$text[/pre]",
  "amarelo_deltarune_cor": "[pre:amarelo_deltarune_cor]$text[/pre]",
  "vermelho_deltarune_cor": "[pre:vermelho_deltarune_cor]$text[/pre]",
  "azul_deltarune_cor": "[pre:azul_deltarune_cor]$text[/pre]",
  "verde_deltarune_cor": "[pre:verde_deltarune_cor]$text[/pre]",
  "vermelho_umineko": "[pre:vermelho_umineko]$text[/pre]",
  "vermelho_umineko_mod": "[pre:vermelho_umineko_mod]$text[/pre]",
  "azul_umineko": "[pre:azul_umineko]$text[/pre]",
  "azul_umineko_mod": "[pre:azul_umineko_mod]$text[/pre]",
  "roxo_umineko": "[pre:roxo_umineko]$text[/pre]",
  "roxo_umineko_mod": "[pre:roxo_umineko_mod]$text[/pre]",
  "dourado_umineko": "[pre:dourado_umineko]$text[/pre]",
  "dourado_umineko_mod": "[pre:dourado_umineko_mod]$text[/pre]",
  "verde_umineko_mod": "[pre:verde_umineko_mod]$text[/pre]",
  "badge_pos": "[pre:badge_pos]$text[/pre]",
  "badge_neg": "[pre:badge_neg]$text[/pre]",
  "rainbow_h": "[pre:rainbow_h]$text[/pre]",
  "rainbow_v": "[pre:rainbow_v]$text[/pre]",
  "rainbow_dg": "[pre:rainbow_dg]$text[/pre]",
  //variáveis
  "value_progresso": "$progresso",
  "value_final": "$final",
  "value_volumes": "$volumes",
  "value_moji": "$moji",
  "value_repeticoes": "$repeticoes",
  "value_h": "$h",
  "value_H": "$H",
  "value_m": "$m",
  "value_M": "$M",
  "value_prog_min": "$prog_min",
  "value_tempo": "$tempo",
  "value_tempo_h": "$tempo_h",
  "value_tempo_H": "$tempo_H",
  "value_tempo_m": "$tempo_m",
  "value_tempo_M": "$tempo_M"
};

export const DOCS_MARKDOWN = `# Cabeçalho 1
## Cabeçalho 2
### Cabeçalho 3
#### Cabeçalho 4
##### Cabeçalho 5
###### Cabeçalho 6


## Linha divisória

___

---

***


## Ênfase

**Texto em negrito**

__Texto em negrito__

*Texto em itálico*

_Texto em itálico_

~~Texto riscado~~


## Bloco de citação


> Blocos de citação também podem estar aninhados...
>> ...usando mais sinais de "maior-que", um logo após o outro...
> > > ...ou com espaços entre eles.


## Listas

Não ordenada

+ Crie uma lista ao começar uma linha com \`+\`, \`-\`, ou \`*\`
+ Sub-listas são feitas ao adicionar 2 espaços antes:
  - Mudar o caractere marcador força o início de uma nova lista:
    * Ac tristique libero volutpat at
    + Facilisis in pretium nisl aliquet
    - Nulla volutpat aliquam velit
+ Muito fácil!

Ordenada

1. Lorem ipsum dolor sit amet
2. Consectetur adipiscing elit
3. Integer molestie lorem at massa


1. Você pode usar números sequenciais...
1. ...ou manter todos os números como \`1.\`

Começando listas numeradas com deslocamento:

57. foo
1. bar


## Código

Código \`na linha\`

Blocos de código

\`\`\`
Texto de exemplo aqui...
\`\`\`

## Tabelas

|  Item  | Descrição |
| ------ | --------- |
| item 1 | descrição do item 1 aqui |
| item 2 | descrição do item 2 nesse aqui |
| item 3 | descrição do item 3 agora aqui nesse |

Colunas alinhadas à direita

|  Item  | Descrição |
| -----: | --------: |
| item 1 | descrição do item 1 aqui |
| item 2 | descrição do item 2 nesse aqui |
| item 3 | descrição do item 3 agora aqui nesse |

Colunas alinhadas ao meio

|  Item  | Descrição |
| :----: | :-------: |
| item 1 | descrição do item 1 aqui |
| item 2 | descrição do item 2 nesse aqui |
| item 3 | descrição do item 3 agora aqui nesse |


## Links

[Texto do link](https://techhero1.github.io/)

Link autoconvertido https://techhero1.github.io/jp-list


## Imagens

![iichan de apoio](https://techhero1.github.io/jp-list/assets/img/iichan.png)

![Texto alternativo][nome_da_imagem]

[nome_da_imagem]: https://techhero1.github.io/jp-list/assets/img/iichan_face.png "iichan rosto"

---

Tradução parcial da [demo do markdown-it](https://markdown-it.github.io/)`;
