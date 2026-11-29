/* Shop data — services and prices are from catrachosbarbershop.com; barber profiles are samples to replace. */
window.SERVICES = [
  { id:'cut',    en:'Haircut',     es:'Corte de cabello', price:40, from:false, mins:45, group:'haircut',
    den:'Fades, tapers, scissor cuts and lineups, finished with a hot-towel neck shave.',
    des:'Fades, tapers, cortes con tijera y lineups, con acabado de toalla caliente en el cuello.' },
  { id:'beard',  en:'Beard',       es:'Barba',            price:40, from:false, mins:30,
    den:'Shape-up, trim and razor lineup with hot towel and beard oil.',
    des:'Perfilado, recorte y línea con navaja, con toalla caliente y aceite para barba.' },
  { id:'kids',   en:'Kids cut',    es:'Corte de niños',   price:35, from:false, mins:30, group:'haircut',
    den:'Patient, fun cuts for the little ones — fades welcome.',
    des:'Cortes con paciencia y buena onda para los pequeños — fades incluidos.' },
  { id:'design', en:'Design',      es:'Diseño',           price:5,  max:20, from:true, mins:15, addon:true,
    den:'Lines, parts and freestyle designs added to any cut.',
    des:'Líneas, rayas y diseños libres en cualquier corte.' },
  { id:'mask',   en:'Facemask',    es:'Mascarilla facial', price:35, from:false, mins:20,
    den:'Deep-clean black mask and hot towel to reset your skin.',
    des:'Mascarilla negra de limpieza profunda y toalla caliente para renovar tu piel.' }
];

window.BARBERS = [
  { id:'carlos', name:'Carlos', i:'C', yrs:12, en:'Skin fades & beard sculpting', es:'Skin fades y barbas', tags:['Skin fade','Beards','Hot towel'], status:'in' },
  { id:'luis',   name:'Luis',   i:'L', yrs:8,  en:'Designs & freestyle art',       es:'Diseños y freestyle', tags:['Designs','Burst fade','Kids'], status:'in' },
  { id:'marvin', name:'Marvin', i:'M', yrs:6,  en:'Tapers & classic scissor cuts', es:'Tapers y cortes clásicos', tags:['Taper','Scissor','Curly hair'], status:'in' },
  { id:'jose',   name:'José',   i:'J', yrs:4,  en:'Kids cuts & clean lineups',     es:'Niños y líneas limpias', tags:['Kids','Lineup','Mullet'], status:'off' }
];

window.money = s => s.from ? `$${s.price}–${s.max}` : `$${s.price}`;
