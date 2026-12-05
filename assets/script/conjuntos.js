import * as constants from "./constants.js";
import * as manage from "./manage.js";
import * as util from "./util.js";

const nf = new Intl.NumberFormat('fr-FR');
const pf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

//cada formato é um grupo (os personalizados são separados pelo nome)
function type_key(item) {
  return item.tipo == "Personalizado" ? "Personalizado:" + item.custom_media_name : item.tipo;
}

function get_tag_data(tag_name) {
  let completo = 0, abandonado = 0, outros = 0, total_items = 0;
  //chave do formato -> { count, item } (item = primeiro item daquele formato)
  const types = new Map();

  for (const item of manage.list.itens) {
    if (!(item.tags ?? []).includes(tag_name)) continue;

    total_items++;
    if (item.dados.status == "Completo") completo++;
    else if (item.dados.status == "Abandonado") abandonado++;
    else outros++;

    const key = type_key(item);
    const entry = types.get(key);
    if (entry) entry.count++;
    else types.set(key, { count: 1, item });
  }

  //formato mais presente (se empate, fica o que aparece primeiro na lista)
  let top = null;
  for (const entry of types.values()) if (top == null || entry.count > top.count) top = entry;

  const color = top == null ? constants.SITE_COLORS.default : manage.get_bg_color(top.item);
  return { completo, abandonado, outros, total_items, color };
}

function tag_card_html(tag_name, data) {
  const { completo, abandonado, outros, color } = data;
  const total = completo + outros;
  const percent = total == 0 ? 0 : Math.floor(completo / total * 1000) / 10;
  const resumo = `${nf.format(completo)} de ${nf.format(total)}`;

  const img = util.safe_image_src(manage.list.tag_images?.[tag_name]);
  const img_html = img == "" ? "" : `
        <div class="conjunto_capa flex-1">
          <img src="${util.escape_attr(img)}" alt="Imagem do conjunto ${util.escape_attr(tag_name)}" loading="lazy" decoding="async" class="w-[170px] h-[225px] aspect-[1/1.33] object-contain">
        </div>`;

  return `
    <div class="conjunto_card bg-[${util.safe_color(color, constants.SITE_COLORS.default)}] flex flex-col p-1 rounded-md m-2 sm:p-5 shadow-md border border-border-list cursor-pointer transition-all duration-150 hover:border-border-list-hover text-content-list" role="button" tabindex="0" data-tag="${util.escape_attr(tag_name)}" title="Ver itens com a tag ${util.escape_attr(tag_name)}">
      <div class="p-1 flex flex-row gap-2">${img_html}
        <div class="conjunto_info flex-1 flex flex-col gap-3">
          <div class="conjunto_title">
            <b>${util.escape_text(tag_name)}</b>
          </div>
          <div class="conjunto_status flex flex-col">
            <progress class="rounded-md shadow-md border border-gray-400" aria-label="${resumo}" title="${resumo}" value="${completo}" max="${Math.max(total, 1)}">${resumo}</progress>
            <span>${resumo} concluídos (${pf.format(percent)}%)</span>
          </div>
          <div class="conjunto_abandonados flex flex-col">
            <span>${nf.format(abandonado)} abandonados</span>
          </div>
        </div>
      </div>
    </div>`;
}

function gerar_conjuntos() {
  const container = document.querySelector(".conjuntos_list");

  container.classList.toggle("grid-list-view", manage.list.list_mode == "list");

  //tags sem nenhum item são ignoradas
  const cards = [];
  for (const tag_name of manage.list.tags ?? []) {
    const data = get_tag_data(tag_name);
    if (data.total_items > 0) cards.push(tag_card_html(tag_name, data));
  }

  if (cards.length == 0) {
    container.innerHTML = `<p class="p-2 text-description">Nenhuma tag em uso ainda. Marque tags nos itens (ao editar um item) para vê-las aqui.</p>`;
    return;
  }

  container.innerHTML = cards.join("");
}

//clique no card -> filtro da tag
const conjuntos_list = document.querySelector(".conjuntos_list");
const open_card = e => {
  const card = e.target.closest(".conjunto_card");
  if (card) window.show_only_tag(card.dataset.tag);
};
conjuntos_list.addEventListener("click", open_card);
conjuntos_list.addEventListener("keydown", e => {
  if ((e.key == "Enter" || e.key == " ") && e.target.classList.contains("conjunto_card")) { e.preventDefault(); open_card(e); }
});

window.gerar_conjuntos = gerar_conjuntos;
