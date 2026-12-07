const P = (t,x) => ({ t, x })
const body = (a) => [
  P(null,`${a} is a common question among manufacturers choosing polymer powders. This article gives a general overview; for grade-specific data, please contact Kowley Polymers.`),
  P('Why it matters',`The right powder helps a manufacturer get consistent results in coating or molding. Matching the powder to the part, the process and the end use is the first step.`),
  P('How to choose',`Start with the application, then discuss processing method, part geometry and finish with your supplier. Request samples and test them on your own line before committing to volume.`) ]
const mk = (slug,title,cat,date,excerpt,image) => ({ slug,title,category:cat,date,excerpt,image,content:body(title) })
export const BLOGS = [
  mk('understanding-thermoplastic-powder-coating','Understanding Thermoplastic Powder Coating','Coating','2026-11-02','How thermoplastic powders form a protective layer on metal parts.','/images/products/white-powder.webp'),
  mk('pe-powder-vs-ldpe-powder','PE Powder vs LDPE Powder: Key Differences','Materials','2026-10-20','A plain-language comparison of two widely used polyethylene powders.','/images/products/color-swatches.webp'),
  mk('polyethylene-powder-industrial-coating','Applications of Polyethylene Powder in Industrial Coating','Coating','2026-10-06','Where polyethylene powder is used across coating industries.','/images/products/green-fence.webp'),
  mk('thermoplastic-powders-rotational-molding','The Role of Thermoplastic Powders in Rotational Molding','Molding','2026-09-22','Why powder form suits rotational molding.','/images/manufacturing/rotomolding-machine.webp'),
  mk('polymer-powder-metal-coating','How Polymer Powder Is Used in Metal Coating','Coating','2026-09-08','A look at polymer powder in metal coating workflows.','/images/products/mesh-samples.webp'),
  mk('choosing-right-polymer-powder','Choosing the Right Polymer Powder for Industrial Applications','Guide','2026-08-25','Questions to ask before you select a powder.','/images/products/color-powders.webp'),
  mk('ldpe-powder-refrigerator-components','Applications of LDPE Powder in Refrigerator Components','Applications','2026-08-11','LDPE powder in coated shelves and baskets.','/images/products/dish-rack.webp'),
  mk('quality-requirements-thermoplastic-powder','Understanding Quality Requirements in Thermoplastic Powder Manufacturing','Quality','2026-07-28','What buyers should discuss with a powder manufacturer.','/images/company/factory.webp'),
]
