import * as constants from "./constants.js";
import * as manage from "./manage.js";

const nf = new Intl.NumberFormat('fr-FR');
const LINE_COLOR = '#000000';

//formatos que contam como episódios/capítulos nos totais ("Personalizado" fica de fora)
const EPISODE_TYPES = new Set(['Anime', 'Filme', 'Áudio', 'Dorama/Série', 'Stage']);
const CHAPTER_TYPES = new Set(['Novel', 'Mangá', 'Jogo', 'Fanfic', 'Short Story', 'Ensaio']);

const type_color = type => type == "Personalizado" ? constants.SITE_COLORS.default : constants.SITE_COLORS.types[type];

//tempo total do item, em minutos
const item_minutes = dados => dados.autotime ? dados.progresso * dados.prog_min : dados.horas * 60 + dados.minutos;

const sum = (items, field) => items.reduce((total, item) => total + item.dados[field], 0);

function group_by(items, order, key_of) {
  const groups = new Map(order.map(key => [key, []]));
  for (const item of items) groups.get(key_of(item))?.push(item);
  return [...groups].filter(([, group]) => group.length > 0);
}

//gráfico layout
function plot(name, title, trace) {
  const layout = {
    title: { text: title },
    font: { family: 'Arial, sans-serif' },
    yaxis: { fixedrange: true },
    xaxis: { fixedrange: true }
  };
  const config = {
    responsive: true,
    toImageButtonOptions: { format: 'png', filename: `${name}_chart`, scale: 1 },
    displayModeBar: true,
    modeBarButtonsToRemove: ['select', 'lasso', 'sendChartToCloud'],
    displaylogo: false
  };
  Plotly.newPlot(document.querySelector(`.${name}`), [trace], layout, config);
}

const LINE = { color: LINE_COLOR, width: 1.5 };

function pie(name, title, labels, values, colors) {
  plot(name, title, {
    values, labels,
    textinfo: "label+percent",
    hoverinfo: "label+value+percent",
    marker: { colors, line: LINE },
    type: 'pie',
    automargin: true
  });
}

function bar(name, title, labels, values, colors) {
  //inverte a ordem (o plotly começa de baixo)
  [labels, values, colors] = [labels, values, colors].map(list => list.toReversed());
  plot(name, title, {
    x: values,
    y: labels,
    marker: { color: colors, line: LINE },
    type: 'bar',
    orientation: 'h',
    text: values.map(String),
    textposition: 'auto',
    hoverinfo: 'y+x'
  });
}

//ignora formatos com o valor relevante sendo 0
function bar_nonzero(name, title, labels, values, colors) {
  const keep = values.map((value, i) => i).filter(i => values[i] != 0);
  const pick = list => keep.map(i => list[i]);
  bar(name, title, pick(labels), pick(values), pick(colors));
}

function gerar_stats() {
  const items = manage.list.itens;

  if (items == "") {
    document.querySelector(".empty_stats_tab_container").classList.toggle("hidden", false);
    document.querySelector(".stats_tab_container").classList.toggle("hidden", true);
  } else {
    document.querySelector(".empty_stats_tab_container").classList.toggle("hidden", true);
    document.querySelector(".stats_tab_container").classList.toggle("hidden", false);
  }

  const types = group_by(items, constants.MEDIAS.types, item => item.tipo);
  const statuses = group_by(items, constants.MEDIAS.status, item => item.dados.status);

  const type_names = types.map(([type]) => type);
  const type_colors = type_names.map(type_color);
  const type_items = types.map(([, group]) => group);

  const status_names = statuses.map(([status]) => status);
  const status_colors = status_names.map(status => constants.SITE_COLORS.status[status]);
  const status_counts = statuses.map(([, group]) => group.length);
  const type_counts = type_items.map(group => group.length);

  pie("tipo_pie", 'Formatos (pizza)', type_names, type_counts, type_colors);
  bar("tipo_bar", 'Formatos (barras)', type_names, type_counts, type_colors);
  pie("status_pie", 'Status (pizza)', status_names, status_counts, status_colors);
  bar("status_bar", 'Status (barras)', status_names, status_counts, status_colors);

  const progress = type_items.map(group => sum(group, "progresso"));
  const moji = type_items.map(group => sum(group, "moji"));
  const minutes = type_items.map(group => group.reduce((total, item) => total + item_minutes(item.dados), 0));

  bar_nonzero("prog_tipo_bar", 'Progresso por formato', type_names, progress, type_colors);
  bar_nonzero("moji_tipo_bar", 'Caracteres por formato', type_names, moji, type_colors);
  bar_nonzero("horas_tipo_bar", 'Horas por formato', type_names, minutes.map(total => Math.trunc(total / 60)), type_colors);

  const progress_of = set => type_names.reduce((total, type, i) => set.has(type) ? total + progress[i] : total, 0);
  const total_minutes = minutes.reduce((total, value) => total + value, 0);
  const pad = value => String(Math.trunc(value)).padStart(2, '0');

  document.querySelector(".time_counter").innerHTML = `${pad(total_minutes / 60)}:${pad(total_minutes % 60)}`;
  document.querySelector(".ep_counter").innerHTML = nf.format(progress_of(EPISODE_TYPES));
  document.querySelector(".cap_counter").innerHTML = nf.format(progress_of(CHAPTER_TYPES));
  document.querySelector(".moji_counter").innerHTML = nf.format(sum(items, "moji"));
  document.querySelector(".vol_counter").innerHTML = nf.format(sum(items, "volumes"));
}

window.gerar_stats = gerar_stats;
