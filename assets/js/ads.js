// Anúncios Google AdSense. Só funcionam com GOOGLE_ADSENSE_CLIENT e slot configurados; sem isso, nada é exibido.
// Componentes: AdContainer (rótulo + espaço), AdBanner (horizontal), AdResponsive (automático).
import config from './config.js';
import { h, store } from './util.js';
const preview = new URLSearchParams(location.search).has('adpreview');
export const adsEnabled = () => /^ca-pub-\d{8,20}$/.test(config.adsClient || '');
export function personalized(){ return store.get('consent') === 'yes'; }
export function applyConsent(){ window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.requestNonPersonalizedAds = personalized() ? 0 : 1; }
function loadAdsScriptOnce(){
  if (window.__wgAdsLoaded || document.querySelector('script[data-wg-ads]')) return;
  window.__wgAdsLoaded = true; applyConsent();
  const s = h('script', { async: true, crossorigin: 'anonymous', src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + config.adsClient, dataset: { wgAds: '1' } });
  document.head.append(s);
}
const slotFor = pos => (config.adsSlots && (config.adsSlots[pos] || (pos === 'loc2' && config.adsSlots.loc))) || config.adsSlot || '';
export function AdBanner(pos){ return h('ins', { class: 'adsbygoogle ad-slot', style: 'display:block', 'data-ad-client': config.adsClient, 'data-ad-slot': slotFor(pos), 'data-ad-format': 'horizontal', 'data-full-width-responsive': 'true' }); }
export function AdResponsive(pos){ return h('ins', { class: 'adsbygoogle ad-slot', style: 'display:block', 'data-ad-client': config.adsClient, 'data-ad-slot': slotFor(pos), 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' }); }
export function AdFixed(pos, w, hh){ return h('ins', { class: 'adsbygoogle ad-slot', style: `display:inline-block;width:${w}px;height:${hh}px`, 'data-ad-client': config.adsClient, 'data-ad-slot': slotFor(pos) }); }
export function AdContainer(pos, width = 0){
  const box = h('div', { class: 'ad-inner' }, h('span', { class: 'ad-label', text: 'Publicidade' }));
  if (preview && !adsEnabled()){ box.append(h('div', { class: 'ad-slot', text: 'Espaço reservado para anúncio (' + pos + ')' })); return box; }
  if (pos === 'loc' && config.adsSlots && config.adsSlots.locResp && width >= 280){ box.append(AdResponsive('locResp')); return box; } // bloco responsivo (opcional) preenche o painel todo
  box.append(pos.startsWith('loc') ? (width >= 320 ? AdFixed(pos, 320, 100) : AdFixed(pos, 234, 60)) : (pos === 'side' || pos === 'mtop') ? AdResponsive(pos) : AdBanner(pos)); return box;
}
const mq = { desktop: matchMedia('(min-width:768px)'), mobile: matchMedia('(max-width:767px)'), wide: matchMedia('(min-width:1280px)') };
const fits = rule => rule === 'all' || (rule !== 'mobile' && mq[rule] && mq[rule].matches); // sem anúncios no celular (interface só do globo)
// Monta cada espaço no máximo uma vez; navegação dinâmica não duplica o script nem os blocos.
export function mountAds(root = document){
  if (!adsEnabled() && !preview) return;
  // A tela do app (globo, player, listas) não é conteúdo editorial: o AdSense só entra no app se ADS_IN_APP=1. Política: sem anúncios do Google em telas sem conteúdo do editor.
  if (adsEnabled() && !config.adsInApp) return;
  for (const el of root.querySelectorAll('[data-ad]')){
    if (el.dataset.mounted || !fits(el.dataset.show)) continue;
    const pos = el.dataset.ad;
    if (adsEnabled() && !slotFor(pos)) continue;
    el.dataset.mounted = '1'; el.hidden = false; if (preview && !adsEnabled()) el.classList.add('preview');
    el.append(AdContainer(pos, el.clientWidth));
    if (adsEnabled()){ loadAdsScriptOnce(); const ins = el.querySelector('ins'); try { if (!ins.dataset.adsbygoogleStatus) (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {} }
  }
}
Object.values(mq).forEach(m => m.addEventListener('change', () => mountAds()));
