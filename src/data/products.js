const I = n => `/images/products/${n}.webp`
const mk = (slug,name,app,img,desc) => ({ slug,name,application:app,image:I(img),
  description:desc, overview:`${name} from Kowley Polymers is developed for ${app.toLowerCase()}. Contact our team to discuss grade selection and your processing requirements.`,
  features:[] /* add only client-verified features */ })
export const PRODUCTS = [
  mk('metal-coating-pe-powder','Metal Coating PE Powder','Metal coating','white-powder','Polyethylene powder for coating metal components.'),
  mk('fencing-pe-powder','Fencing PE Powder','Fencing & wire coating','green-fence','Polyethylene powder for coated fencing and wire products.'),
  mk('refrigerator-shelf-ldpe-powder','Refrigerator Shelf LDPE Powder','Refrigerator shelves','mesh-samples','LDPE powder for coated refrigerator shelf components.'),
  mk('deep-freezer-ldpe-powder','Deep Freezer LDPE Powder','Deep freezer components','color-swatches','LDPE powder for coated deep freezer components.'),
  mk('dish-rack-ldpe-pe-powder','Dish Rack LDPE/PE Powder','Dish racks','dish-rack','LDPE/PE powder for coated dish racks.'),
  mk('laundry-dryer-pe-powder','Laundry Dryer PE Powder','Laundry dryer components','white-powder','PE powder for laundry dryer components.'),
  mk('rotational-molding-pe-powder','Rotational Molding PE Powder','Rotational molding','color-powders','PE powder for rotationally molded products, including floats.'),
  mk('dmc-molding-pe-powder','DMC Molding PE Powder','DMC molding','white-powder','PE powder for DMC molding applications.'),
  mk('kayak-pe-powder','Kayak PE Powder','Kayak manufacturing','color-powders','PE powder for rotationally molded kayaks.'),
  mk('carpet-backing-pe-powder','Carpet Backing PE Powder','Carpet backing','white-powder','PE powder for carpet backing applications.'),
  mk('fusible-interlining-pe-powder','Fusible Interlining PE Powder','Fusible interlining','white-powder','PE powder for fusible interlining.'),
  mk('color-masterbatch-thermoplastic-powder','Color Masterbatch Thermoplastic Powder','Colour masterbatch','color-swatches','Thermoplastic powder masterbatch for colouring polymer products.'),
]
