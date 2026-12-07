const I = n => `/images/${n}.webp`
export const INDUSTRIES = [
  { title:'Metal Coating', image:I('products/white-powder'), desc:'Protective polymer coating for metal parts.', products:['metal-coating-pe-powder'] },
  { title:'Fencing & Wire Coating', image:I('products/green-fence'), desc:'Coated fencing, mesh and wire products.', products:['fencing-pe-powder'] },
  { title:'Refrigerator & Deep Freezer Components', image:I('products/mesh-samples'), desc:'Coated shelves and baskets for cold-storage appliances.', products:['refrigerator-shelf-ldpe-powder','deep-freezer-ldpe-powder'] },
  { title:'Dish Racks', image:I('products/dish-rack'), desc:'Coated wire dish racks for kitchen use.', products:['dish-rack-ldpe-pe-powder'] },
  { title:'Rotational Molding', image:I('manufacturing/rotomolding-machine'), desc:'Hollow moulded products shaped in rotating moulds.', products:['rotational-molding-pe-powder','dmc-molding-pe-powder'] },
  { title:'Kayak Manufacturing', image:I('products/color-powders'), desc:'Rotationally molded kayak shells.', products:['kayak-pe-powder'] },
  { title:'Carpet Backing', image:I('products/white-powder'), desc:'Polymer powder for carpet backing.', products:['carpet-backing-pe-powder'] },
  { title:'Fusible Interlining', image:I('products/white-powder'), desc:'Powder for fusible interlining used in garments.', products:['fusible-interlining-pe-powder'] },
  { title:'Laundry Dryer Components', image:I('products/mesh-samples'), desc:'Coated components for laundry dryers.', products:['laundry-dryer-pe-powder'] },
]
