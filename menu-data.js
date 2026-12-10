/* ==========================================================
   SUHAIL DUM BIRYANI - menu-data.js
   Restaurant details, settings and the menu (sample content).
   Edit this file to change prices, dishes and contact details.
   ========================================================== */
(function () {
  'use strict';

  var S = (window.SDB = window.SDB || {});

  /* ---------- Restaurant details (fill these in when the client gives real details) ---------- */
  S.CONFIG = {
    city: 'Tamil Nadu, India',
    address: '',          // full street address, e.g. '12 Main Road, Chennai'
    phone: '',            // e.g. '+91 98765 43210'
    email: '',            // e.g. 'hello@restaurant.com'
    hours: 'Daily, 11:00 AM to 11:00 PM (sample hours)',
    mapQuery: ''          // text used for the map, e.g. '12 Main Road, Chennai'
  };

  /* ---------- Pricing rules ---------- */
  S.SETTINGS = {
    GST_RATE: 0.05,
    DELIVERY_FEE: 40,
    FREE_DELIVERY_AT: 500,
    MAX_QTY: 20,
    STORAGE_KEY: 'sdb_cart_v1'
  };

  var U = function (id) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=700&q=75';
  };

  /* ---------- Menu (sample dishes and prices) ---------- */
  S.MENU = [
    { id: 'chicken-dum-biryani', cat: 'biryani', name: 'Chicken Dum Biryani', price: 349, veg: false, badge: 'SIGNATURE', desc: 'Long-grain rice and marinated chicken, sealed and slow cooked on dum.', img: U('photo-1563379091339-03b21ab4a4f8') },
    { id: 'mutton-dum-biryani', cat: 'biryani', name: 'Mutton Dum Biryani', price: 449, veg: false, desc: 'Tender mutton layered with aromatic rice and whole spices.', img: U('photo-1589302168068-964664d93dc0') },
    { id: 'egg-biryani', cat: 'biryani', name: 'Egg Dum Biryani', price: 249, veg: false, desc: 'Spiced eggs nestled in fragrant dum rice, served with raita.', img: U('photo-1633945274405-b6c8069047b0') },
    { id: 'veg-dum-biryani', cat: 'biryani', name: 'Vegetable Dum Biryani', price: 279, veg: true, desc: 'Seasonal vegetables and saffron rice sealed and cooked on dum.', img: U('photo-1631515243349-e0cb75fb8d3a') },
    { id: 'chicken-65-biryani', cat: 'biryani', name: 'Chicken 65 Biryani', price: 379, veg: false, badge: 'SPICY', desc: 'Crisp chicken 65 folded into spicy dum biryani rice.', img: U('photo-1601050690597-df0568f70950') },

    { id: 'margherita-pizza', cat: 'pizza', name: 'Margherita Pizza', price: 299, veg: true, desc: 'Tomato sauce, melted mozzarella and fresh basil on a classic base.', img: U('photo-1574071318508-1cdbab80d002') },
    { id: 'pepperoni-pizza', cat: 'pizza', name: 'Chicken Pepperoni Pizza', price: 399, veg: false, desc: 'Chicken pepperoni slices over a bubbling layer of cheese.', img: U('photo-1565299624946-b28f40a0ae38') },
    { id: 'bbq-chicken-pizza', cat: 'pizza', name: 'BBQ Chicken Pizza', price: 429, veg: false, desc: 'Smoky barbecue sauce, grilled chicken and sliced onions.', img: U('photo-1513104890138-7c749659a591') },
    { id: 'paneer-tikka-pizza', cat: 'pizza', name: 'Paneer Tikka Pizza', price: 379, veg: true, desc: 'Tandoori paneer, capsicum and onions with a spicy tikka sauce.', img: U('photo-1604382354936-07c5d9983bd3') },

    { id: 'smash-chicken-burger', cat: 'burgers', name: 'Smash Chicken Burger', price: 199, veg: false, desc: 'Juicy chicken patty, melted cheese, lettuce and house sauce.', img: U('photo-1568901346375-23c9450c58cd') },
    { id: 'double-cheese-burger', cat: 'burgers', name: 'Double Cheese Burger', price: 249, veg: false, desc: 'Two patties, two slices of cheese and a toasted sesame bun.', img: U('photo-1571091718767-18b5b1457add') },
    { id: 'crispy-veg-burger', cat: 'burgers', name: 'Crispy Veg Burger', price: 169, veg: true, desc: 'A golden vegetable patty with fresh salad and creamy mayo.', img: U('photo-1550547660-d9450f859349') },
    { id: 'peri-peri-burger', cat: 'burgers', name: 'Peri Peri Chicken Burger', price: 229, veg: false, badge: 'SPICY', desc: 'Crispy chicken tossed in peri peri sauce with cool slaw.', img: U('photo-1553979459-d2229ba7433b') },

    { id: 'grilled-chicken-platter', cat: 'grill', name: 'Grilled Chicken Platter', price: 449, veg: false, badge: 'CHEF PICK', desc: 'Marinated chicken grilled over high heat with salad and chutney.', img: U('photo-1555939594-58d7cb561ad1') },
    { id: 'chicken-tikka', cat: 'grill', name: 'Chicken Tikka', price: 349, veg: false, desc: 'Yogurt and spice marinated chicken pieces, char grilled.', img: U('photo-1599487488170-d11ec9c172f0') },
    { id: 'paneer-tikka', cat: 'grill', name: 'Paneer Tikka', price: 299, veg: true, desc: 'Cottage cheese cubes with peppers and onions, grilled until smoky.', img: U('photo-1567188040759-fb8a883dc6d8') },
    { id: 'seekh-kebab', cat: 'grill', name: 'Chicken Seekh Kebab', price: 379, veg: false, desc: 'Minced chicken with herbs and spices, grilled on skewers.', img: U('photo-1529193591184-b1d58069ecdd') },
    { id: 'tandoori-chicken', cat: 'grill', name: 'Tandoori Chicken (Half)', price: 399, veg: false, desc: 'Half chicken marinated overnight and roasted until deeply flavoured.', img: U('photo-1532550907401-a500c9a57435') },

    { id: 'bbq-chicken-wings', cat: 'bbq', name: 'BBQ Chicken Wings', price: 349, veg: false, desc: 'Sticky smoky glaze on crisp-edged wings, finished with sesame.', img: U('photo-1544025162-d76694265947') },
    { id: 'bbq-chicken-skewers', cat: 'bbq', name: 'BBQ Chicken Skewers', price: 329, veg: false, desc: 'Chicken chunks brushed with barbecue sauce and flame grilled.', img: U('photo-1529692236671-f1f6cf9683ba') },
    { id: 'smoky-chicken-leg', cat: 'bbq', name: 'Smoky BBQ Chicken Leg', price: 299, veg: false, desc: 'A whole leg slow smoked and glazed with house barbecue sauce.', img: U('photo-1558030006-450675393462') },
    { id: 'bbq-paneer', cat: 'bbq', name: 'BBQ Paneer Skewers', price: 289, veg: true, desc: 'Paneer and vegetables glazed with barbecue sauce and grilled.', img: U('photo-1432139555190-58524dae6a55') },

    { id: 'french-fries', cat: 'sides', name: 'Classic French Fries', price: 129, veg: true, desc: 'Crisp golden fries lightly salted.', img: U('photo-1573080496219-bb080dd4f877') },
    { id: 'chicken-nuggets', cat: 'sides', name: 'Chicken Nuggets (8 pcs)', price: 179, veg: false, desc: 'Crunchy chicken nuggets with a creamy dip.', img: U('photo-1562967914-608f82629710') },
    { id: 'garlic-bread', cat: 'sides', name: 'Cheesy Garlic Bread', price: 149, veg: true, desc: 'Toasted bread with garlic butter and melted cheese.', img: U('photo-1573140247632-f8fd74997d5c') },
    { id: 'onion-rings', cat: 'sides', name: 'Onion Rings', price: 139, veg: true, desc: 'Thick-cut onion rings in a crisp golden batter.', img: U('photo-1639024471283-03518883512d') },
    { id: 'raita', cat: 'sides', name: 'Boondi Raita', price: 49, veg: true, desc: 'Cooling curd with boondi, cumin and mint.', img: U('photo-1626082927389-6cd097cdc6ec') },

    { id: 'fresh-lime-soda', cat: 'drinks', name: 'Fresh Lime Soda', price: 79, veg: true, desc: 'Fresh lime, soda and a pinch of salt or sugar.', img: U('photo-1513558161293-cdaf765ed2fd') },
    { id: 'mango-lassi', cat: 'drinks', name: 'Mango Lassi', price: 109, veg: true, desc: 'Thick chilled yogurt blended with sweet mango.', img: U('photo-1553530666-ba11a7da3888') },
    { id: 'cold-coffee', cat: 'drinks', name: 'Cold Coffee', price: 119, veg: true, desc: 'Chilled coffee blended with milk and ice.', img: U('photo-1461023058943-07fcbe16d735') },
    { id: 'mint-mojito', cat: 'drinks', name: 'Virgin Mint Mojito', price: 129, veg: true, desc: 'Mint, lime and soda over crushed ice. Alcohol free.', img: U('photo-1551024709-8f23befc6f87') },
    { id: 'soft-drink', cat: 'drinks', name: 'Soft Drink (300 ml)', price: 49, veg: true, desc: 'Chilled soft drink of your choice.', img: U('photo-1622483767028-3f66f32aef97') }
  ];

  S.ITEMS = {};
  S.MENU.forEach(function (m) { S.ITEMS[m.id] = m; });
})();
