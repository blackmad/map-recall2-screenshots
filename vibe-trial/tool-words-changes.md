# Plain words: what changed

Made from the diff, not by hand: each row is one changed line, old and new. Tests and built bundles are left out.

## Word list

| Old | New |
|---|---|
| buurt | neighbourhood |
| pand | building |
| footprint | outline |
| block face | row of houses |
| kit | building set |
| kit chunk | row-of-houses building set (short: row set) |
| own look | own style |
| described houses | houses with recorded details |
| HouseSpec | written house description |
| bespoke | hand-made |
| recipe | template |
| GLB | 3D model |
| generic extrusion, generic city mesh | plain shape, plain fallback shape, plain city shape |
| era | period |
| tier | drawing type |
| flag | toggle, or "off by default" |
| staged | ready but not in the game yet |
| held | kept back |
| installed | in the game |
| authored | prepared |
| retired (from the game) | taken out of the game |
| modelled | drawn by a model or building set |
| covered | drawn specially (a model, a building set or recorded details) |
| cluster | repeat group |
| exemplar, evidence | example |
| splat | 3D scan from photos |
| factory | automated builder |
| destination, POI | place |
| non-minor buildings | main buildings |

## What is modelled where

| File and line | Old | New |
|---|---|---|
| coverage.html:5 | ntent="Canal Recall: per buurt inside the A10 ring, what is modelled and which kits, block faces, building types, models and landmark kits reach it."> | ntent="Canal Recall: per neighbourhood inside the A10 ring, what is drawn and which building sets, rows of houses, building types, models and landmark building sets reach it."> |
| coverage.html:177 | "scoreboard" aria-label="Building coverage inside the A10 ring" hid | "scoreboard" aria-label="Share of buildings drawn inside the A10 ring" hid |
| coverage.html:179 | tn" aria-pressed="false">Footprints</button> | tn" aria-pressed="false">Outlines</button> |
| coverage.html:180 | <label>Buurt <input id="search" type="search" list="names" placeholder="Search a buurt by name" autocomplete="off" aria-label="Search a buurt by name"></label> | <label>Neighbourhood <input id="search" type="search" list="names" placeholder="Search a neighbourhood by name" autocomplete="off" aria-label="Search a neighbourhood by name"></label> |
| coverage.html:183 | ox" checked> Outline own look</label> | ox" checked> Outline own style</label> |
| coverage.html:184 | y" type="checkbox"> Only buurten with their own look</label> | y" type="checkbox"> Only neighbourhoods with their own style</label> |
| coverage.html:185 | eckbox" checked> Outline described houses</label> | eckbox" checked> Outline houses with recorded details</label> |
| coverage.html:186 | type="checkbox"> Include staged preview (not live)</label> | type="checkbox"> Include preview: ready but not in the game yet</label> |
| coverage.html:193 | " aria-label="Map of the buurten inside the A10 ring and their BAG footprints; click one to open its p | " aria-label="Map of the neighbourhoods inside the A10 ring and their building outlines (BAG register); click one to open its p |
| coverage.html:199 | d="own-list" aria-label="Buurten with their own look"></section> | d="own-list" aria-label="Neighbourhoods with their own style"></section> |
| page.ts:89 | both: { label: 'Own look + described houses', value: p => lookBin(p | both: { label: 'Own style + houses with recorded details', value: p => lookBin(p |
| page.ts:90 | described: { label: 'Described houses (HouseSpec share)', value: () => 0, bins: | described: { label: 'Houses with recorded details (share of all buildings)', value: () => 0, bins: |
| page.ts:91 | look: { label: 'Own look (district kit share)', value: p => lookBin(p | look: { label: 'Own style (share drawn by the district building set)', value: p => lookBin(p |
| page.ts:92 | 'What we have (kinds of kit content)', value: kinds, | 'What we have (kinds of content)', value: kinds, |
| page.ts:93 | share: { label: 'Modelled share (all tiers, flags on)', value: p => p.sha | share: { label: 'Drawn by a model or building set (all drawing types, toggles on)', value: p => p.sha |
| page.ts:94 | shareDefault: { label: 'Modelled share (default game)', value: p => p.shareDe | shareDefault: { label: 'Drawn by a model or building set (the game by default)', value: p => p.shareDe |
| page.ts:95 | itTypeBespoke: { label: 'Kit + type + bespoke share', value: kitTypeB | itTypeBespoke: { label: 'Building-set, type and hand-made share', value: kitTypeB |
| page.ts:97 | priority: { label: 'Generator priority', value: p => p | priority: { label: 'Build priority', value: p => p |
| page.ts:124 | ntent = ´${feats.length} buurten · ${withContent.length} with some kit content · ´ + | ntent = ´${feats.length} neighbourhoods · ${withContent.length} with some content · ´ + |
| page.ts:125 | pes.length).length} with block-face work · ´ + | pes.length).length} with row-of-houses work · ´ + |
| page.ts:127 | ).length} with their own look´ + (feats.some(f => f.properties.described) ? ´ · ${feats.filter(f => f.properties.described?.live.pands).length} with described houses (${fmt(feats.reduce((a, f) => a + (f.properties.described?.live.pands ?? 0), 0))} pands)´ : '') + ´. Generated | ).length} with their own style´ + (feats.some(f => f.properties.described) ? ´ · ${feats.filter(f => f.properties.described?.live.pands).length} with recorded details (${fmt(feats.reduce((a, f) => a + (f.properties.described?.live.pands ?? 0), 0))} buildings)´ : '') + ´. Generated |
| page.ts:260 | fpStatus.textContent = ´Footprint overview · zoom in for individual BAG pands${filterNote}´; | fpStatus.textContent = ´Outline overview · zoom in for single buildings (BAG register)${filterNote}´; |
| page.ts:262 | s.textContent = ´Loading BAG footprints (${loadedTiles}/${loadedTiles + loadingTiles} tiles)…${filterNote}´; | s.textContent = ´Loading building outlines (${loadedTiles} of ${loadedTiles + loadingTiles} map pieces)…${filterNote}´; |
| page.ts:264 | fpStatus.textContent = ´BAG footprints · ${fmt(pandCount)} pands in view${filterNote}´; | fpStatus.textContent = ´Building outlines (BAG register) · ${fmt(pandCount)} buildings in view${filterNote}´; |
| page.ts:412 | l, m.defaultOn ? '' : ' (flag)')), | l, m.defaultOn ? '' : ' (off by default)')), |
| page.ts:422 | , { class: 'grp' }, 'Own look (orange): share of pands drawn by district kit')] : []), | , { class: 'grp' }, 'Own style (orange): share of buildings drawn by the district building set')] : []), |
| page.ts:424 | pan', { class: 'grp' }, 'Described (teal): generic houses drawn from a HouseSpec, where no own look draws'), ...swatches('d' | pan', { class: 'grp' }, 'Recorded details (teal): plain-shape houses drawn from a written house description, where no own style draws'), ...swatches('d' |
| page.ts:425 | shed var(--mut)' }), 'no pands'), | shed var(--mut)' }), 'no buildings'), |
| page.ts:426 | class: 'sw own' }), 'own look drawn'), h('span', {}, h('span', { class: 'sw own authored' }), 'own look authored')] : []), | class: 'sw own' }), 'own style drawn'), h('span', {}, h('span', { class: 'sw own authored' }), 'own style prepared')] : []), |
| page.ts:427 | { class: 'sw desc' }), 'described (live)'), ...(descStaged.checked ? [h('span', {}, h('span', { class: 'sw desc staged' }), 'staged only, not live')] : [])] : [])); | { class: 'sw desc' }), 'recorded details (in the game)'), ...(descStaged.checked ? [h('span', {}, h('span', { class: 'sw desc staged' }), 'ready but not in the game yet')] : [])] : [])); |
| page.ts:455 | ', { class: 'mut' }, ´ · pand …${p.shortId.slice(-6)}$ | ', { class: 'mut' }, ´ · building …${p.shortId.slice(-6)}$ |
| page.ts:464 | us === 'drawn' ? ´ · own look ${pct(p.look.share)}´ : p.look.status === 'authored' ? ' · own look authored' : ''; | us === 'drawn' ? ´ · own style ${pct(p.look.share)}´ : p.look.status === 'authored' ? ' · own style prepared' : ''; |
| page.ts:466 | sc = dsc && dShare ? ´ · described ${pct(dsc.live.share)}${descStaged.checked && dsc.staged?.pands ? ´ (+${pct(dsc.staged.share)} staged)´ : ''}´ : ''; | sc = dsc && dShare ? ´ · recorded details ${pct(dsc.live.share)}${descStaged.checked && dsc.staged?.pands ? ´ (+${pct(dsc.staged.share)} ready but not in the game yet)´ : ''}´ : ''; |
| page.ts:467 | ${k === 1 ? '' : 's'} of kit content´ : 'nothing yet'} | ${k === 1 ? '' : 's'} of content´ : 'nothing yet'} |
| page.ts:594 | : ´${m.label}: ${fmt(n)} pands (${pct(share)}). Click to highlight on footprint map.´, | : ´${m.label}: ${fmt(n)} buildings (${pct(share)}). Click to highlight on the outline map.´, |
| page.ts:604 | 'How buildings are drawn at gametime (9 tiers in precedence order + 4 flag-gated)'), | 'How buildings are drawn in the game (9 drawing types in order, plus 4 behind a toggle)'), |
| page.ts:605 | argin-top:6px' }, 'Every BAG pand is drawn by the first tier below that claims it. Placed 3D GLB models suppress the streamed BAG extrusion underneath; everything else goes through the streamed extrusion mesher (optionally upgraded by landmark kits, HouseSpecs, or the Rijksmonumenten register).'), | argin-top:6px' }, 'Every building from the BAG register is drawn by the first drawing type below that claims it. Placed 3D models replace the plain shape underneath; everything else is a plain shape (optionally upgraded by landmark building sets, written house descriptions, or the national monument register, Rijksmonumenten).'), |
| page.ts:613 | 'how-exp' }, h('b', {}, 'Flag-gated / experimental (off by default): '), | 'how-exp' }, h('b', {}, 'Behind a toggle, off by default: '), |
| page.ts:614 | {}, e.flag), ´ ${e.label} — ${e.note}´]).flat())); | {}, e.flag), ´ ${e.label}: ${e.note}´]).flat())); |
| page.ts:618 | dShare)), h('span', {}, ´Covered (${fmt(sb.covered)} / ${ | dShare)), h('span', {}, ´Drawn specially (${fmt(sb.covered)} / ${ |
| page.ts:619 | dShare)), h('span', {}, ´3D modelled (${fmt(sb.modelled)})´)) | dShare)), h('span', {}, ´Drawn by a model or building set (${fmt(sb.modelled)})´)) |
| page.ts:620 | dShare)), h('span', {}, ´Described / register (${fmt(sb.des | dShare)), h('span', {}, ´Recorded details / register (${fmt(sb.des |
| page.ts:621 | cShare)), h('span', {}, ´Generic extrusion (${fmt(sb.generic)})´))) | cShare)), h('span', {}, ´Plain shapes (${fmt(sb.generic)})´))) |
| page.ts:622 | 'group', 'aria-label': 'Coverage denominator' }, | 'group', 'aria-label': 'Which buildings are counted' }, |
| page.ts:623 | scopeBtn('Non-minor buildings', true), | scopeBtn('Main buildings', true), |
| page.ts:624 | scopeBtn('All BAG pands', false))), | scopeBtn('All buildings (BAG register)', false))), |
| page.ts:643 | h('dt', {}, 'BAG pand'), h('dd', {}, p.shortId | h('dt', {}, 'Building (BAG register)'), h('dd', {}, p.shortId |
| page.ts:646 | ght ? h('dt', {}, '3DBAG height') : null, p.height | ght ? h('dt', {}, '3DBAG register height') : null, p.height |
| page.ts:670 | : 'mut' }, 'Loading the catalogue…')); | : 'mut' }, 'Loading the contents…')); |
| page.ts:673 | 'err' }, ´Could not load contents.json: ${err}´)); return; } | 'err' }, ´Could not load the contents list: ${err}´)); return; } |
| page.ts:700 | ored' ? 'type library or faces authored, nothing drawn yet' : | ored' ? 'type library or rows of houses prepared, nothing drawn yet' : |
| page.ts:707 | h('h2', {}, 'Buurten with their own look', h('span', { class: 'co | h('h2', {}, 'Neighbourhoods with their own style', h('span', { class: 'co |
| page.ts:708 | s: 'note' }, 'Drawn from kit made for that district (measured house types and block faces, Nieuw-West building types) instead of the city-wide generic extrusion. Pands drawn by that kit / all pands.'), | s: 'note' }, 'Drawn from a building set made for that district (measured house types and rows of houses, Nieuw-West building types) instead of the city-wide plain shape. Buildings drawn by that set / all buildings.'), |
| page.ts:710 | al(authoredOnly.length, 'buurt')} with type libraries or faces authored but nothing drawn yet | al(authoredOnly.length, 'neighbourhood')} with type libraries or rows of houses prepared but nothing drawn yet |
| page.ts:719 | lass: 'hint' }, 'Click a buurt on the map, or search for one by name, to see the type libraries, block faces, building-type designs, models and kits we have for it.')); | lass: 'hint' }, 'Click a neighbourhood on the map, or search for one by name, to see the type libraries, rows of houses, building-type designs, models and building sets we have for it.')); |
| page.ts:726 | string> = { drawn: 'Own look', authored: 'Own look authored', none: 'No own look' }; | string> = { drawn: 'Own style', authored: 'Own style prepared', none: 'No own style' }; |
| page.ts:728 | /** Kit render beside its photo | /** Building-set render beside its photo |
| page.ts:736 | : 'pair' }, fig(render, 'Kit render', renderMissing), fig(photo, 'Photo', 'No photo crop archived')); | : 'pair' }, fig(render, 'Building-set render', renderMissing), fig(photo, 'Photo', 'No photo kept for this')); |
| page.ts:748 | h('h3', {}, 'Described houses', live.pands ? h('span', { class: 'badge desc' }, ´${pct(live.share)} live´) : null, staged?.pands ? h('span', { class: 'badge desc staged' }, ´+${pct(staged.share)} staged´) : null), | h('h3', {}, 'Houses with recorded details', live.pands ? h('span', { class: 'badge desc' }, ´${pct(live.share)} in the game´) : null, staged?.pands ? h('span', { class: 'badge desc staged' }, ´+${pct(staged.share)} ready but not in the game yet´) : null), |
| page.ts:749 | ss: 'note' }, 'Still the generic mesher, but each house carries a HouseSpec: the fields below are drawn from it instead of the era default. Models, block-face chunks and building types are counted under their own tiers, not here.'), | ss: 'note' }, 'Still the plain city shape, but each house carries a written description: the details below are drawn from it instead of the period default. Models, row-of-houses sets and building types are counted under their own drawing types, not here.'), |
| page.ts:750 | , ´${plural(live.pands, 'pand')} of ${fmt(p.pands)} live; ${fmt(live.photo)} rea | , ´${plural(live.pands, 'building')} of ${fmt(p.pands)} in the game; ${fmt(live.photo)} rea |
| page.ts:752 | 'dl-desc' }, h('b', {}, 'Staged, not live: '), ´${plural(staged.pands, 'more pand')} would be described by the staged sets once published.´) : | 'dl-desc' }, h('b', {}, 'Ready but not in the game yet: '), ´${plural(staged.pands, 'more building')} would get recorded details from the sets once published.´) : |
| page.ts:758 | Kid) => h('h3', {}, 'Own look', h('span', { class: ´ba | Kid) => h('h3', {}, 'Own style', h('span', { class: ´ba |
| page.ts:761 | { class: 'small' }, 'No kit made for this district draws here: the buildings are generic extrusions with the era facade grammar, plus any landmark models and kits listed below. ', | { class: 'small' }, 'No building set made for this district draws here: the buildings are plain shapes with period facade details, plus any landmark models and building sets listed below. ', |
| page.ts:762 | { href: '#own-list' }, 'Buurten that have their own look'), '.')); | { href: '#own-list' }, 'Neighbourhoods that have their own style'), '.')); |
| page.ts:768 | pe´ : 'house type of one block face'} · ${plural(n, 'pand')} drawn here´)), | pe´ : 'house type of one row of houses'} · ${plural(n, 'building')} drawn here´)), |
| page.ts:769 | ?.render, lt?.photo, 'No installed chunk renders it'), | ?.render, lt?.photo, 'No building set draws it'), |
| page.ts:780 | t}´ : ''} · ${plural(n, 'pand')} drawn here´)), | t}´ : ''} · ${plural(n, 'building')} drawn here´)), |
| page.ts:781 | pair(render, photo, 'No render of this design'), | pair(render, photo, 'No picture of this design'), |
| page.ts:789 | { class: 'mut small' }, ´measured houses on one block face · ${plural(n, 'pand')} drawn here´)), | { class: 'mut small' }, ´house measurements on one row of houses · ${plural(n, 'building')} drawn here´)), |
| page.ts:790 | (model, photo, 'No model thumbnail'), | (model, photo, 'No model picture'), |
| page.ts:794 | )} of ${plural(p.pands, 'pand')} (${pct(l.share)})´), | )} of ${plural(p.pands, 'building')} (${pct(l.share)})´), |
| page.ts:795 | mall' }, 'House types or block faces are authored for this buurt, but no installed chunk or building-type design draws a pand here yet. Their entries | mall' }, 'House types or rows of houses are prepared for this neighbourhood, but no building set or building-type design draws a building here yet. Their entries |
| page.ts:802 | 'inspect-fp' }, 'Inspect footprints') : null; | 'inspect-fp' }, 'Inspect outlines') : null; |
| page.ts:817 | tring> = { installed: 'Installed', held: 'Held', staged: 'Staged', authored: 'Authored', discovery: 'Discove | tring> = { installed: 'In the game', held: 'Kept back', staged: 'Ready but not in the game yet', authored: 'Prepared', discovery: 'Discove |
| page.ts:826 | h('dt', {}, 'Pands'), h('dd', {}, ´${fmt(p | h('dt', {}, 'Buildings'), h('dd', {}, ´${fmt(p |
| page.ts:827 | h('dt', {}, 'Modelled'), h('dd', {}, ´${pct(p. | h('dt', {}, 'Drawn by a model or building set'), h('dd', {}, ´${pct(p. |
| page.ts:829 | h('dt', {}, 'Uncovered repeats'), h('dd', {}, ´${fmt(p.repetitiveGeneric)} generic pands in the top clusters´), | h('dt', {}, 'Repeats still plain'), h('dd', {}, ´${fmt(p.repetitiveGeneric)} plain-shape buildings in the top repeat groups´), |
| page.ts:830 | h('dt', {}, 'Top clusters'), h('dd', {}, p.cluste | h('dt', {}, 'Top repeat groups'), h('dd', {}, p.cluste |
| page.ts:833 | l, t.defaultOn ? '' : ' (flag)'), h('td', { class: 'n' | l, t.defaultOn ? '' : ' (off by default)'), h('td', { class: 'n' |
| page.ts:843 | and' }, h('b', {}, 'Next generator candidate: '), | and' }, h('b', {}, 'Next suggested repeat group: '), |
| page.ts:844 | plural(p.clusters[0].n, 'pand')} in this buurt's largest repeat cluster´, | plural(p.clusters[0].n, 'building')} in this neighbourhood's largest repeat group´, |
| page.ts:845 | mt(p.repetitiveGeneric)} generic pands across its top three clusters).´ : '.') : null; | mt(p.repetitiveGeneric)} plain-shape buildings across its top three groups).´ : '.') : null; |
| page.ts:849 | e of the ${fmt(p.pands)} pands here is drawn as a generic extrusion: no type library, block face, building-type design, model or landmark kit reaches this buurt.´ : 'This buurt has no BAG pands in the base tiles.'), | e of the ${fmt(p.pands)} buildings here is drawn as a plain shape: no type library, row of houses, building-type design, model or landmark building set reaches this neighbourhood.´ : 'This neighbourhood has no buildings in the BAG register map pieces.'), |
| page.ts:850 | ass: 'mut' }, 'No repeat cluster: the pands here lack heights or bu | ass: 'mut' }, 'No repeat group: the buildings here lack heights or bu |
| page.ts:854 | ['look', 'Own look', p.look.types.length + | ['look', 'Own style', p.look.types.length + |
| page.ts:855 | ypes.length], ['faces', 'Block faces', c.faces.length], ['d | ypes.length], ['faces', 'Rows of houses', c.faces.length], ['d |
| page.ts:856 | gth], ['kits', 'Landmark kits', c.kits.length], ['surveys', 'Surveys', p.survey.streets | gth], ['kits', 'Landmark building sets', c.kits.length], ['surveys', 'Street surveys', p.survey.streets |
| page.ts:859 | t.push(section('types', 'Block-face type libraries', c.types.length, | t.push(section('types', 'Type libraries for rows of houses', c.types.length, |
| page.ts:860 | listed when one of its evidence pands stands in this buurt.'), | listed when one of its example buildings stands in this neighbourhood.'), |
| page.ts:867 | }´ : ''} · ${plural(n, 'evidence pand')} here´)), | }´ : ''} · ${plural(n, 'example building')} here´)), |
| page.ts:872 | lbl' }, here.length ? 'Exemplars here' : 'Exemplars (elsewhere)'), | lbl' }, here.length ? 'Examples here' : 'Examples (elsewhere)'), |
| page.ts:873 | nd.slice(-6)}´)) : chip(´pand …${e.pand.slice(-6)}´, ' | nd.slice(-6)}´)) : chip(´building …${e.pand.slice(-6)}´, ' |
| page.ts:874 | 'mut small' }, 'No photo crop shipped for these pands yet.')), | 'mut small' }, 'No photo kept for these buildings yet.')), |
| page.ts:875 | class: 'small' }, 'From faces: ', ...t.faces.map((fi | class: 'small' }, 'From rows of houses: ', ...t.faces.map((fi |
| page.ts:878 | t.push(section('faces', 'Block faces', c.faces.length, | t.push(section('faces', 'Rows of houses', c.faces.length, |
| page.ts:884 | n} of ${plural(f.pands, 'pand')} here´), | n} of ${plural(f.pands, 'building')} here´), |
| page.ts:891 | ', { class: 'note' }, 'Parametric post-war types instanced on BAG pands (drawn by default since | ', { class: 'note' }, 'Pattern-based post-war building types placed on BAG building outlines (drawn by default since |
| page.ts:915 | l, t.defaultOn ? '' : ' (behind a flag)'), | l, t.defaultOn ? '' : ' (off by default)'), |
| page.ts:923 | ection('kits', 'Landmark kits', c.kits.length, | ection('kits', 'Landmark building sets', c.kits.length, |
| page.ts:926 | all' }, ´ · ${plural(n, 'pand')} · ${k?.hand ? 'individually modelled kit' : 'generic kit (no gallery page)'}´), | all' }, ´ · ${plural(n, 'building')} · ${k?.hand ? 'individually modelled building set' : 'standard building set (no gallery page)'}´), |
| page.ts:930 | {plural(p.survey.pands, 'pand')} here appear in a street survey; ${plural(p.types.pands, 'pand')} are type evidence; ${plural(p.faces, 'pand')} sit on a block face.´), | {plural(p.survey.pands, 'building')} here appear in a street survey; ${plural(p.types.pands, 'building')} are type examples; ${plural(p.faces, 'building')} in a row of houses.´), |
| page.ts:933 | ey data only; not on the street-surveys page yet)')); | ey data only; not on the House rows page yet)')); |
| page.ts:936 | sh(section('next', 'Next generator candidate', '', candidate)); | sh(section('next', 'Next suggested repeat group', '', candidate)); |
| page.ts:943 | ' }, ´Could not load the coverage map: ${err}´)); | ' }, ´Could not load the map: ${err}´)); |
| coverage.ts:28 | { id: 'bespoke', label: 'Bespoke landmark', defaultOn: t | { id: 'bespoke', label: 'Hand-made landmark', defaultOn: t |
| coverage.ts:29 | { id: 'chunk', label: 'Block-face kit chunk', defaultOn: true, note: | { id: 'chunk', label: 'Row-of-houses building set', defaultOn: true, note: |
| coverage.ts:30 | geRecipe', label: 'Large-tier recipe', defaultOn: true, note | geRecipe', label: 'Large-building template', defaultOn: true, note |
| coverage.ts:31 | cipe', label: 'Per-house recipe GLB', defaultOn: false, note | cipe', label: 'Per-house template model', defaultOn: false, note |
| coverage.ts:32 | el: 'Hand-built ordinary GLB', defaultOn: true, note: | el: 'Hand-built ordinary model', defaultOn: true, note: |
| coverage.ts:33 | ', label: 'Building-type instance', defaultOn: true, note: | ', label: 'Building-type model', defaultOn: true, note: |
| coverage.ts:34 | rkKit', label: 'Landmark kit on extrusion', defaultOn: true, note: | rkKit', label: 'Landmark building set on a plain shape', defaultOn: true, note: |
| coverage.ts:35 | { id: 'generic', label: 'Generic extrusion', defaultOn: true, note: | { id: 'generic', label: 'Plain fallback shape', defaultOn: true, note: |
| described.ts:30 | ', bays: 'bays', crown: 'crown', colour: 'wall colour', | ', bays: 'bays', crown: 'gable or cornice', colour: 'wall colour', |
| described.ts:110 | t DESCRIBED_LEGEND = ['not described', '< 2%', '2–5%', '5–15% | t DESCRIBED_LEGEND = ['no recorded details', '< 2%', '2–5%', '5–15% |
| footprints.ts:18 | label: 'Bespoke landmark GLB', | label: 'Hand-made landmark model', |
| footprints.ts:19 | shortLabel: 'Bespoke GLB', | shortLabel: 'Hand-made model', |
| footprints.ts:24 | ummary: 'Hand-written 3D builder exported to GLB (PLACED_MODELS / MANUAL_LANDMARKS); suppresses the BAG extrusion.', | ummary: 'Hand-written 3D model (from the placed-model and manual-landmark lists); replaces the plain shape underneath.', |
| footprints.ts:29 | label: 'Block-face kit chunk', | label: 'Row-of-houses building set', |
| footprints.ts:30 | shortLabel: 'Kit chunk', | shortLabel: 'Row set', |
| footprints.ts:35 | summary: 'Multi-house street-face GLB assembled from a district house-type kit (ordinary-buildings-data/chunks.json).', | summary: 'A 3D model of a whole row of houses, assembled from a district house-type building set (from the street-row data file).', |
| footprints.ts:40 | label: 'Large-tier recipe GLB', | label: 'Large-building template model', |
| footprints.ts:41 | shortLabel: 'Large recipe', | shortLabel: 'Large template', |
| footprints.ts:46 | summary: 'Parametric recipe GLB for large blocks, complexes, or industrial halls (source: building-recipes-large).', | summary: 'Template-built 3D model for large blocks, complexes or factory halls (from the large-building template list).', |
| footprints.ts:51 | el: 'Hand-built ordinary GLB', | el: 'Hand-built ordinary model', |
| footprints.ts:52 | shortLabel: 'Ordinary GLB', | shortLabel: 'Ordinary model', |
| footprints.ts:57 | summary: 'Hand-built ordinary building GLB without a recipe generator.', | summary: 'Hand-built 3D model of an ordinary building, not built from a template.', |
| footprints.ts:62 | label: 'Building-type instance', | label: 'Building-type model', |
| footprints.ts:68 | summary: 'Instanced post-war/typology GLB placed across matching footprints (building-types/instances.json).', | summary: 'One 3D model of a post-war building type placed on every matching outline (from the building-type data file).', |
| footprints.ts:73 | label: 'Landmark kit on extrusion', | label: 'Landmark building set on a plain shape', |
| footprints.ts:74 | shortLabel: 'Landmark kit', | shortLabel: 'Landmark set', |
| footprints.ts:79 | summary: 'Procedural towers, spires, roofs, and halls (landmarkKits.ts) added onto BAG/OSM extrusions.', | summary: 'Towers, spires, roofs and halls built by rule (the landmark building sets) added onto the plain BAG/OpenStreetMap shapes.', |
| footprints.ts:84 | label: 'Described / register extrusion', | label: 'Plain shape with recorded details', |
| footprints.ts:85 | shortLabel: 'Described', | shortLabel: 'With details', |
| footprints.ts:90 | summary: 'Streamed generic mesher steered by a published HouseSpec (photo read or register) or monument-facts / monument-gables.', | summary: 'The streamed plain city shape steered by a published written house description (read from photos or the monument registers).', |
| footprints.ts:95 | label: 'Per-house recipe GLB (retired)', | label: 'Per-house template model (retired)', |
| footprints.ts:96 | shortLabel: 'Retired recipe', | shortLabel: 'Retired template', |
| footprints.ts:101 | summary: 'Legacy per-house street-survey GLB; off by default (?streetChunks=0 restores it).', | summary: 'Older per-house model from a street survey; off by default (?streetChunks=0 turns it back on).', |
| footprints.ts:106 | label: 'Generic extrusion', | label: 'Plain fallback shape', |
| footprints.ts:107 | shortLabel: 'Generic', | shortLabel: 'Plain', |
| footprints.ts:112 | summary: 'Fallback era facade grammar extruded from BAG footprint, 3DBAG height, and build year.', | summary: 'Fallback period facade details on a shape built from the BAG register outline, 3DBAG register height and build year.', |
| footprints.ts:124 | : '?rowFront=1', label: 'Row fronts', note: 'Coordinated row-level facade specs (houseLine/rowFront.ts).' }, | : '?rowFront=1', label: 'Whole-row fronts', note: 'Whole rows of houses drawn together as one.' }, |
| footprints.ts:125 | ?designUnits=1', label: 'Design units', note: 'Shared-design street segments and unified roofs (design-units-v1).' }, | ?designUnits=1', label: 'Shared designs', note: 'Street segments that share one design, with unified roofs.' }, |
| footprints.ts:126 | un=1', label: 'Shopfront templates & runs', note: 'Ground-floor retail templates and shop anchors on generic extrusions.' }, | un=1', label: 'Shopfront patterns & runs', note: 'Ground-floor shop patterns and shop anchors on plain shapes.' }, |
| footprints.ts:127 | s toggle', label: '3DBAG LoD2.2 Cesium tiles', note: 'Live 3DBAG mesh overlay toggled separately from the streamed city.' }, | s toggle', label: '3DBAG detailed 3D map (live)', note: 'Live detailed 3D buildings from 3DBAG (the 3D building register), switched separately from the generated city.' }, |
| ownLook.ts:84 | t LOOK_LEGEND = ['no own look', 'authored, not drawn', '< 2%', | t LOOK_LEGEND = ['no own style', 'prepared, not drawn', '< 2%', |

## Building parts

| File and line | Old | New |
|---|---|---|
| buildingGallery.ts:56 | Case()}${look.slice(1)}: bay drawings´, ´${blurbs[look]} Every window style, shopfront type and bare wall for each period archetype (canal, school, modern).´); | Case()}${look.slice(1)}: facade sections´, ´${blurbs[look]} Every window style, shopfront type and bare wall for each period type (canal houses, school, modern).´); |
| buildingGallery.ts:75 | grid.append(tile(compose(colourArr, maskArr, hex(wallHex), hex(palette[arche].accents[(entry.layer * 5) % palette[arche].accents.length]), 150), ´${entry.archetype} / ${entry.kind}´, entry.kind === 'upper' \|\| entry.kind === 'ground' \|\| entry.kind === 'groundDoor' ? detail : '')); | const kindLabel: Record<string, string> = { upper: 'upper', ground: 'ground floor', groundDoor: 'ground floor with door' }; |
| buildingGallery.ts:76 |  | grid.append(tile(compose(colourArr, maskArr, hex(wallHex), hex(palette[arche].accents[(entry.layer * 5) % palette[arche].accents.length]), 150), ´${entry.archetype} / ${kindLabel[entry.kind] ?? entry.kind}´, entry.kind === 'upper' \|\| entry.kind === 'ground' \|\| entry.kind === 'groundDoor' ? detail : '')); |
| buildingGallery.ts:81 | -surface textures', 'One cell serves every roof colour | -surface textures', 'One pattern tile serves every roof colour |
| buildingGallery.ts:88 | Palettes', 'Wall colours per look, and the roof tones. Pho | Palettes', 'Wall colours for each style of the game, and the roof tones. Pho |
| buildingGallery.ts:89 | d(swatches(PHOTO_WALLS, 'Photo walls')); | d(swatches(PHOTO_WALLS, 'Walls, photo style')); |
| buildingGallery.ts:90 | nd(swatches([...hexes], ´${look} walls, ${period}´)); | nd(swatches([...hexes], ´Walls, ${look} style: ${period}´)); |
| buildingGallery.ts:91 | ].slate], ´Roofs, ${look}´)); | ].slate], ´Roofs, ${look} style´)); |
| buildingGallery.ts:93 | S[look][arche].accents, ´${look} accents, ${arche}´)); | S[look][arche].accents, ´Accents, ${look} style: ${arche}´)); |
| buildingGallery.ts:97 | and Amsterdam gable shape (roofMesh.ts), white accents on, on a 5.5 x 13 m footprint (wider kinds on 10 x 16 | and Amsterdam gable shape, white trim on, on a 5.5 x 13 m outline (wider kinds on 10 x 16 |
| buildingGallery.ts:121 | for (const gable of GABLE_SHAPES) shot({ ...base, kind: 'gable', gable, riseM: 2.0, accents: true, shutters: gable === 'spout', shutterHex: '#2f4a3a' }, ´gable: ${gable}´, 25); | const GABLE_NAME: Record<string, string> = { step: 'step gable', neck: 'neck gable', bell: 'bell gable', spout: 'spout gable', plain: 'plain gable', clock: 'clock gable', raisedNeck: 'raised neck gable', cornice: 'cornice gable' }; |
| buildingGallery.ts:122 | shot({ ...base, kind: 'mansardHip', gable: 'plain', riseM: 3.0, dormers: true, material: 'slate', accents: true }, 'mansardHip: c19 row, street dormers', 25, wideRect); | for (const gable of GABLE_SHAPES) shot({ ...base, kind: 'gable', gable, riseM: 2.0, accents: true, shutters: gable === 'spout', shutterHex: '#2f4a3a' }, GABLE_NAME[gable] ?? gable, 25); |
| buildingGallery.ts:123 |  | shot({ ...base, kind: 'mansardHip', gable: 'plain', riseM: 3.0, dormers: true, material: 'slate', accents: true }, 'hipped mansard: 19th-century row, street dormers', 25, wideRect); |
| buildingGallery.ts:132 | kits = section('Landmark kits and the house playground (live 3D)', 'Two pages built from the game\'s own code. The landmark gallery shows every individually modelled kit over grey context (?kit=Westerkerk opens one). The house playground builds a house or terrace with the generic facade, roof and shopfront generators, or loads a real build | kits = section('Landmark building sets and the house playground (live 3D)', 'Two pages built from the game\'s own code. The landmark gallery shows every individually modelled building set over grey surroundings (?kit=Westerkerk opens one). The house playground builds a house or a row with the standard facade, roof and shopfront builders, or loads a real build |
| buildingGallery.ts:133 | idually modelled landmark, orbit and zoom, triangle counts'], ['house-playground.html', 'House playground', 'period, year, size, look, gable, roof, shopfront, seed; or a real building']] a | idually modelled landmark to orbit and zoom, and how detailed each model is'], ['house-playground.html', 'House playground', 'period, year, size, style, gable, roof, shopfront, random variation; or a real building']] a |
| buildingGallery.ts:136 | const compare = section('Low-poly landmark reconstructions', 'Left to right: plain OSM prism, low-poly reconstruction (kit plus a measured front, | const compare = section('Simple landmark rebuilds', 'Left to right: the plain map shape, a simple rebuild (building set plus a measured front, |
| buildingGallery.ts:141 | cument.title = 'Building assets'; | cument.title = 'Building parts'; |

## Building queue

| File and line | Old | New |
|---|---|---|
| landmark-queue.html:29 | "inventory" aria-label="Work inventory"><option value="destinations">POI destinations</option><option value="tasks">Work progress</option><option value="dominant">Large building candidates</option><option value="factory">Factory queue (1000 programme)</option><option value=" | "inventory" aria-label="Which list"><option value="destinations">Place destinations</option><option value="tasks">Work progress</option><option value="dominant">Large building candidates</option><option value="factory">Automated builder queue (1000-building project)</option><option value=" |
| landmark-queue.html:30 | ><option value="all">All destinations</option><option value="manual-model">Original model</option><option value="procedural-kit">Existing kit</option><option value="catalogue-model">Reference model</option><option va | ><option value="all">All places</option><option value="manual-model">Original model</option><option value="procedural-kit">Existing building set</option><option value="catalogue-model">Library model</option><option va |
| landmark-queue.html:31 | ="treatment" aria-label="Place treatment"><option value="all">All place types</option><option value="building">Building</option><option value="complex">Complex</option><option value="memorial">Memorial</option><option value="sculpture">Sculpture (splat)</option><option value=" | ="treatment" aria-label="Type of place"><option value="all">All place types</option><option value="building">Building</option><option value="complex">Complex</option><option value="memorial">Memorial</option><option value="sculpture">Sculpture (3D scan from photos)</option><option value=" |
| landmark-queue.html:32 | d="fidelity" aria-label="Building workflow"><option value="all">All building workflows</option><option value="standard-eligibility-review">Quick-loop candidates: need visual check</option><option value="recognition-review">Recognition/complexity review</option><option value="standard-building">Approved standard buildings</option><option value="full-landmark">Full landmark workflow</option></select> | d="fidelity" aria-label="How it is made"><option value="all">All ways of making it</option><option value="standard-eligibility-review">Quick candidates: need a visual check</option><option value="recognition-review">Recognition and complexity review</option><option value="standard-building">Approved standard buildings</option><option value="full-landmark">Full landmark process</option></select> |
| landmark-queue.html:34 | t" role="status">Loading destinations…</p> | t" role="status">Loading places…</p> |
| landmark-queue.html:35 | e</th><th>Status</th><th>Review</th></tr></thead><tbody | e</th><th>Status</th><th>Links</th></tr></thead><tbody |
| landmark-queue.html:39 | rocedural-kit':'Existing kit','catalogue-model':'Reference model','landscape':'Park landscape','held-model':'Built, held for review','recipe-model':'Built from recipe','no-building':'No building of its own','verified':'Verified','queued':'Queued','in-progress':'In progress','generated-awaiting-visual-review':'Awaiting visual review','needs-identification-and-research':'Needs identification and research','pending-source-review':'Needs source review','deferred-permit-only':'Deferred: permit only'}; | rocedural-kit':'Existing building set','catalogue-model':'Library model','landscape':'Park landscape','held-model':'Built, kept back for review','recipe-model':'Built from a template','no-building':'No building of its own','verified':'Verified','queued':'Queued','in-progress':'In progress','generated-awaiting-visual-review':'Awaiting visual review','needs-identification-and-research':'Needs identification and research','pending-source-review':'Needs a source check','deferred-permit-only':'Postponed: permit only'}; |
| landmark-queue.html:50 | idates':key==='factory'?'factory queue items':key==='streets'?'requested street buildings':key==='tasks'?'tracked tasks':'destinations and additions'}´; | idates':key==='factory'?'automated-builder items':key==='streets'?'requested street buildings':key==='tasks'?'tracked tasks':'places and additions'}´; |
| landmark-queue.html:67 | ueRank:n+1,name:i.name\|\|´pand ${i.pand}´,lng:i.center?.[0],lat:i.center?.[1],taskNote:[i.source,i.pand&&´pand ${i.pand}´,i.rideVisibil | ueRank:n+1,name:i.name\|\|´building ${i.pand}´,lng:i.center?.[0],lat:i.center?.[1],taskNote:[i.source,i.pand&&´building ${i.pand}´,i.rideVisibil |
| landmark-queue.html:70 | res.toLocaleString()} m² footprint · ${b.heightMetres} m tall · ${b.aliases.length} grouped aliases · ${({'standard-eligibility-review':'Quick-loop candidate: visual check needed','recognition-review':'Recognition/complexity review','standard-building':'Approved standard treatment','full-landmark':'Full landmark treatment'})[b.fidelity?.workflow]\|\|'Unreviewed'} · ${(b.fidelity?.reaso | res.toLocaleString()} m² outline · ${b.heightMetres} m tall · ${b.aliases.length} grouped name variants · ${({'standard-eligibility-review':'Quick candidate: needs a visual check','recognition-review':'Recognition and complexity review','standard-building':'Approved standard treatment','full-landmark':'Full landmark process'})[b.fidelity?.workflow]\|\|'Not checked yet'} · ${(b.fidelity?.reaso |
| landmark-queue.html:74 | ict,'Reviewed by this programme']]:[]),...(factory?[[inventories.factory.length,'Factory queue'],[factoryCounts.compiled\|\|0,'Compiled, awaiting review'],[(factoryCounts['reviewed-pass']\|\|0)+(factoryCounts.installed\|\|0),'Factory passed']]:[]),[original,'Original models'],[models.length-original,'Reference models remaining'],[inventories.tasks.filter(t=>t.status==='in-progress').length,'Tasks in progress'],[inventories.tasks.filter(t=>t.status==='generated-awaiting-visual-review').length,'Awaiting visual review'],[large.candidateCount,'Large building candidates'],[large.candidates.filter(b=>b.fidelity?.workflow==='standard-eligibility-review').length,'Quick-loop candidates (unreviewed)'],[large.candidates.fil | ict,'Reviewed by this project']]:[]),...(factory?[[inventories.factory.length,'Automated builder queue'],[factoryCounts.compiled\|\|0,'Built, awaiting review'],[(factoryCounts['reviewed-pass']\|\|0)+(factoryCounts.installed\|\|0),'Passed the review']]:[]),[original,'Original models'],[models.length-original,'Library models remaining'],[inventories.tasks.filter(t=>t.status==='in-progress').length,'Tasks in progress'],[inventories.tasks.filter(t=>t.status==='generated-awaiting-visual-review').length,'Awaiting visual review'],[large.candidateCount,'Large building candidates'],[large.candidates.filter(b=>b.fidelity?.workflow==='standard-eligibility-review').length,'Quick candidates (not checked yet)'],[large.candidates.fil |

## House rows

| File and line | Old | New |
|---|---|---|
| page.ts:39 | h('dt', {}, 'BAG pand'), h('dd', {}, house.pan | h('dt', {}, 'Building (BAG register)'), h('dd', {}, house.pan |
| page.ts:43 | ('p', { class: 'lbl' }, 'Render vs photo') : null, list( | ('p', { class: 'lbl' }, 'Model vs photo') : null, list( |
| page.ts:44 | ('p', { class: 'lbl' }, 'Recorded schema limits') : null, list(house.lim | ('p', { class: 'lbl' }, 'Limits of the record') : null, list(house.lim |
| page.ts:56 | ', { class: 'reason' }, ´Retired from the game on ${RETIRED_SINCE}: the generic city mesh draws these pands; ´, h('code', {}, '?streetChunks=1'), ' draws this face again for comparison. The face intent stays as recipe-tile input.') : null, | ', { class: 'reason' }, ´Taken out of the game on ${RETIRED_SINCE}: the plain city shape draws these buildings; ´, h('code', {}, '?streetChunks=1'), ' draws this row of houses again for comparison. The row plan stays as input for pattern tiles.') : null, |
| page.ts:61 | e.photo, 'No photo strip staged for this face', ´Photo strip of ${face | e.photo, 'No photo strip ready for this row of houses', ´Photo strip of ${face |
| page.ts:62 | staged' ? 'No model yet (intake only)' : 'Model render unavailable', ´Model render of ${face.title}´)), | staged' ? 'No model yet (just listed)' : 'Model picture unavailable', ´Model picture of ${face.title}´)), |
| page.ts:79 | reason' }, 'Not drawn in game: block face ', h('a', { href: ´#${house.drawnBy}´ }, house.drawnBy.replace(/^chunk-face-/, '')), ' draws this pand. The per-house model is kept only as recipe history.') | reason' }, 'Not drawn in the game: row of houses ', h('a', { href: ´#${house.drawnBy}´ }, house.drawnBy.replace(/^chunk-face-/, '')), ' draws this building. The per-house model is kept only as history.') |
| page.ts:81 | oto, 'No reference photo staged', ´Reference photo of ${ | oto, 'No reference photo ready', ´Reference photo of ${ |
| page.ts:82 | gure(house.model, 'Model render unavailable', ´Model render of ${house.address}´)), | gure(house.model, 'Model picture unavailable', ´Model picture of ${house.address}´)), |
| page.ts:83 | ', { class: 'reason' }, ´Retired from the game on ${RETIRED_SI | ', { class: 'reason' }, ´Taken out of the game on ${RETIRED_SI |
| page.ts:99 | , { class: 'pending' }, 'held face: ', h('a', { href: ´#${r | , { class: 'pending' }, 'kept-back row of houses: ', h('a', { href: ´#${r |
| page.ts:101 | all', { class: 'pid' }, ´pand ${shortId(r.pandId)}´)), | all', { class: 'pid' }, ´building ${shortId(r.pandId)}´)), |
| page.ts:104 | h('h3', {}, ´Every pand on ${survey.street}´), | h('h3', {}, ´Every building on ${survey.street}´), |
| page.ts:105 | ta' }, ´${t.rows.length} BAG pands with a current ${survey. | ta' }, ´${t.rows.length} buildings (BAG register) with a current ${survey. |
| page.ts:107 | all ${retired} surveyed pands draw as the generic city mesh since ${RETIRED_SINCE}´ | all ${retired} surveyed buildings draw as the plain city shape since ${RETIRED_SINCE}´ |
| page.ts:118 | ´${survey.faces.length} block face${survey.faces.length === 1 ? '' : 's'} (${n('installed')} retired, ${n('held')} held, ${n('staged')} staged) · ${live.length} per-house model${live.length === 1 ? '' : 's'} retired · ${old.length} superseded´), | ´${survey.faces.length} row${survey.faces.length === 1 ? '' : 's'} of houses (${n('installed')} taken out of the game, ${n('held')} kept back, ${n('staged')} ready but not in the game yet) · ${live.length} per-house model${live.length === 1 ? '' : 's'} taken out of the game · ${old.length} replaced´), |
| page.ts:120 | ass: 'sub' }, 'Per-house recipe models') : null, | ass: 'sub' }, 'Per-house template models') : null, |
| page.ts:134 | ' }, ´Could not load the street-survey catalogue: ${(e as Error).message} | ' }, ´Could not load the house rows: ${(e as Error).message} |
| types.ts:93 | ring>> = { installed: 'Installed', held: 'Held', staged: 'Staged' }; | ring>> = { installed: 'In the game', held: 'Kept back', staged: 'Ready but not in the game yet' }; |
| types.ts:95 | face: 'Block face', chunk: 'Recipe chunk', standalone: 'Standalone recipe', generic: 'Generic city mesh', | face: 'Row of houses', chunk: 'House-group model', standalone: 'Own per-house model', generic: 'Plain city shape', |
