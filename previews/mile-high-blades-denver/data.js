/* Fallback shop data (live data comes from the database). Prices are samples to confirm with Mile High Blades. */
window.SERVICES = [
  { id:'cut',    en:'Haircut', es:'Corte de cabello', price:35, from:false, mins:40, group:'haircut',
    den:'Fade, taper or classic — lineup and neck shave included.', des:'Fade, taper o clásico — incluye línea y navaja en el cuello.' },
  { id:'kids',   en:'Kids cut (12 & under)', es:'Corte de niño (12 y menores)', price:25, from:false, mins:30, group:'haircut',
    den:'Patient barbers, first cuts welcome.', des:'Barberos con paciencia, primeros cortes bienvenidos.' },
  { id:'beard',  en:'Beard trim & shape', es:'Barba', price:15, from:false, mins:15,
    den:'Shape-up, hot towel and razor line.', des:'Arreglo, toalla caliente y línea con navaja.' },
  { id:'lineup', en:'Lineup', es:'Línea', price:15, from:false, mins:15,
    den:'Edge-up between cuts.', des:'Retoque de línea entre cortes.' },
  { id:'design', en:'Design', es:'Diseño', price:5, max:20, from:true, mins:15, addon:true,
    den:'Parts, lines and custom designs.', des:'Rayas, líneas y diseños personalizados.' },
  { id:'braids', en:'Braids', es:'Trenzas', price:40, max:80, from:true, mins:60,
    den:'Braids and cornrows — ask for Jenn.', des:'Trenzas y cornrows — pregunta por Jenn.' }
];

window.BARBERS = [
  { id:'jenn',   name:'Jenn',   i:'J', en:'Braids, fades & detail work',   es:'Trenzas, fades y detalles',        tags:['Braids','Fades'], status:'in' },
  { id:'cesar',  name:'Cesar',  i:'C', en:'Kids cuts & character designs', es:'Cortes de niño y diseños',          tags:['Kids','Designs'], status:'in' },
  { id:'julian', name:'Julian', i:'J', en:'Tapers, beards & classic cuts', es:'Tapers, barbas y cortes clásicos',  tags:['Tapers','Beards'], status:'in' }
];

window.money = s => s.from ? `$${s.price}–${s.max}` : `$${s.price}`;
