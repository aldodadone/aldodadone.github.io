"""L'articolo giusto davanti ai termini delle tabelle di biologia."""

import re

LA = '''membrana cellula teoria testa proteina glicoproteina diffusione pompa endocitosi esocitosi fagocitosi pinocitosi
acquaporina giunzione soluzione plasmolisi emolisi glicolisi respirazione fermentazione catena chemiosmosi fotosintesi
fase clorofilla energia inibizione ossidazione riduzione reazione selezione variabilità mutazione deriva speciazione
barriera radiazione convergenza coevoluzione fitness cladistica estinzione evoluzione paleontologia omeotermia eterotermia
simmetria metameria circolazione radice foglia cuticola impollinazione germinazione auxina gibberellina traspirazione
nicchia popolazione comunità rete capacità crescita predazione competizione successione biodiversità impronta capsula
parete spora resistenza infiammazione memoria immunità disinfezione sterilizzazione cellulosa denaturazione mitosi meiosi
interfase apoptosi osmosi trascrizione traduzione replicazione delezione inserzione prima seconda codominanza dominanza
emofilia malattia fibrosi anemia sindrome consanguineità eredità acqua'''.split()
I = '''carboidrati monosaccaridi disaccaridi polisaccaridi lipidi trigliceridi fosfolipidi plasmodesmi poriferi cnidari
platelminti nematodi molluschi cordati pesci rettili mammiferi'''.split()
GLI = 'steroidi amminoacidi enzimi acidi organi anellidi artropodi echinodermi anfibi uccelli stomi alleli'.split()
LE = 'proteine basi vitamine ciglia code angiosperme gimnosperme monocotiledoni dicotiledoni micorrize'.split()
LA_INTERI = {'ATP sintasi', 'DNA polimerasi', 'RNA polimerasi'}


def con_articolo(voce):
    prima = voce.split()[0]
    if voce in LA_INTERI:
        return f'l’{voce}' if voce.startswith('ATP') else f'la {voce}'
    if prima in I:
        return f'i {voce}'
    if prima in GLI:
        return f'gli {voce}'
    if prima in LE:
        return f'le {voce}'
    if prima.split('-')[0] in ('RNA', 'ATP', 'acetil'):
        return f'l’{voce}'
    if prima in ('DNA', 'NADH'):
        return f'il {voce}'
    if prima[0].lower() in 'aeiou' or prima[0].lower() == 'h':
        return f'l’{voce}'
    if prima in LA:
        return f'la {voce}'
    if re.match(r's[^aeiou]|z|x|gn|ps|pn', prima):
        return f'lo {voce}'
    return f'il {voce}'


def maiuscola(testo):
    return testo[:1].upper() + testo[1:]
