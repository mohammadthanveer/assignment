import {useState} from 'react'

import Filters from '../Filters'

import TabItem from '../TabItem'

import Icon from '../Icon'

import DishList from '../DishList'

import SelectedItems from '../SelectedItems'

const dishes = [
  {
    id: 1,
    name: 'Kadhai Paneer',
    description:
      'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
    image:
      'https://t3.ftcdn.net/jpg/07/08/98/24/240_F_708982461_b4FgTxJ5wt81dy1saVjkSbc8ywiL8r9e.jpg',
    mealType: 'MAIN_COURSE',
    type: 'VEG',
    ingredients: [
      {name: 'Paneer', quantity: '200g'},
      {name: 'Onion', quantity: '2 large'},
      {name: 'Capsicum', quantity: '1 large'},
      {name: 'Tomato Puree', quantity: '1 cup'},
    ],
  },
  {
    id: 2,
    name: 'Dal Makhani',
    description:
      'A rich, creamy North Indian dish of slow-cooked whole black lentils and kidney beans simmered with butter, cream, and aromatic spices.',
    image:
      'https://t4.ftcdn.net/jpg/16/38/37/93/240_F_1638379340_8ldExwq6vCNZGwulblCDDrDuSgVInqqw.jpg',
    mealType: 'MAIN_COURSE',
    type: 'VEG',
    ingredients: [
      {name: 'Whole Black Lentils (Urad Dal)', quantity: '1 cup (200g)'},
      {name: 'Kidney Beans (Rajma)', quantity: '1/4 cup (55g)'},
      {name: 'Butter', quantity: '3 tbsp'},
      {name: 'Cream', quantity: '1/4 cup'},
      {name: 'Tomato Puree', quantity: '1 cup'},
      {name: 'Ginger Garlic Paste', quantity: '1 tbsp'},
      {name: 'Kasuri Methi (Dried Fenugreek Leaves)', quantity: '1 tbsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
      {name: 'Garam Masala', quantity: '1 tsp'},
      {name: 'Onion', quantity: '1 small finely chopped'},
    ],
  },
  {
    id: 3,
    name: 'Cabbage',
    description:
      'A flavorful Indian cabbage curry with potatoes and peas, seasoned with traditional spices, perfect as a main course with chapati or rice.',
    image:
      'https://t4.ftcdn.net/jpg/14/79/06/37/240_F_1479063785_uG3l6rdan8njZ1AvXDHreH4ZZmFUX6YT.jpg',
    mealType: 'MAIN_COURSE',
    type: 'VEG',
    ingredients: [
      {name: 'Cabbage', quantity: '2 cups (shredded)'},
      {name: 'Potatoes', quantity: '2 (diced)'},
      {name: 'Green Peas', quantity: '1 cup'},
      {name: 'Onion', quantity: '1 (finely chopped)'},
      {name: 'Tomato', quantity: '1 (finely chopped)'},
      {name: 'Green Chilies', quantity: '2 (slit)'},
      {name: 'Ginger-Garlic Paste', quantity: '1 tsp'},
      {name: 'Turmeric Powder', quantity: '1/2 tsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
      {name: 'Garam Masala', quantity: '1/2 tsp'},
      {name: 'Cumin Seeds', quantity: '1 tsp'},
      {name: 'Olive Oil', quantity: '2 tbsp'},
      {name: 'Salt', quantity: 'to taste'},
    ],
  },
  {
    id: 4,
    name: 'Vegetable Biryani',
    description:
      'A fragrant, spiced rice dish mixed with assorted vegetables and aromatic herbs and spices.',
    image:
      'https://t3.ftcdn.net/jpg/09/61/30/24/240_F_961302423_0edVnPpggPwaOW176cFtEubFtQIoXGuz.jpg',
    mealType: 'MAIN_COURSE',
    type: 'VEG',
    ingredients: [
      {name: 'Basmati Rice', quantity: '2 cups'},
      {
        name: 'Mixed Vegetables',
        quantity: '2 cups (carrot, beans, peas, cauliflower)',
      },
      {name: 'Whole Spices', quantity: '1 tbsp (cinnamon, cloves, cardamom)'},
      {name: 'Yogurt', quantity: '1/2 cup'},
      {name: 'Mint Leaves', quantity: '1/4 cup chopped'},
    ],
  },
  {
    id: 5,
    name: 'Dal Tadka',
    description:
      'Yellow lentils cooked and tempered with mustard seeds, garlic, cumin, and red chili for a tasty dal.',
    image:
      'https://t3.ftcdn.net/jpg/12/22/18/26/240_F_1222182699_K7Y07L0XFev1qKs0541LcpyzkeFIXzKz.jpg',
    mealType: 'MAIN_COURSE',
    type: 'VEG',
    ingredients: [
      {name: 'Toor Dal (Pigeon Pea Lentils)', quantity: '1 cup'},
      {name: 'Mustard Seeds', quantity: '1 tsp'},
      {name: 'Garlic', quantity: '4 cloves'},
      {name: 'Cumin Seeds', quantity: '1 tsp'},
      {name: 'Red Chili Powder', quantity: '1/2 tsp'},
    ],
  },
  {
    id: 6,
    name: 'Butter Chicken',
    description:
      'Succulent chicken pieces cooked in a rich creamy tomato-based gravy with butter and aromatic spices.',
    image:
      'https://t4.ftcdn.net/jpg/13/35/21/83/240_F_1335218382_ryKAmDl9KXn7nQfbTXcPojt7t5OzmjWW.jpg',
    mealType: 'MAIN_COURSE',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken', quantity: '500g'},
      {name: 'Tomato Puree', quantity: '1 cup'},
      {name: 'Butter', quantity: '3 tbsp'},
      {name: 'Cream', quantity: '1/2 cup'},
    ],
  },
  {
    id: 7,
    name: 'Mutton Rogan Josh',
    description:
      'Tender mutton pieces cooked in a flavorful yogurt and spice based gravy with a deep red color.',
    image:
      'https://t3.ftcdn.net/jpg/06/45/88/78/240_F_645887832_8yy68JiJ9oZ54g2syY7vs6d16ZP2h3zJ.jpg',
    mealType: 'MAIN_COURSE',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Mutton', quantity: '600g'},
      {name: 'Yogurt', quantity: '1 cup'},
      {name: 'Red Chili Powder', quantity: '2 tsp'},
      {name: 'Cloves', quantity: '4 pcs'},
    ],
  },
  {
    id: 8,
    name: 'Chicken Tikka Masala',
    description:
      'Grilled marinated chicken chunks cooked in a spicy, creamy tomato gravy.',
    image:
      'https://t4.ftcdn.net/jpg/13/95/09/57/240_F_1395095751_JFMXP5sJmyoV2T8bprrkoe0gHFwCO8fu.jpg',
    mealType: 'MAIN_COURSE',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken', quantity: '500g'},
      {name: 'Yogurt', quantity: '1/2 cup'},
      {name: 'Tomato Puree', quantity: '1 cup'},
      {name: 'Garam Masala', quantity: '2 tsp'},
    ],
  },
  {
    id: 9,
    name: 'Hyderabadi Mutton Biryani',
    description:
      'Fragrant rice and marinated mutton cooked together with saffron and aromatic spices.',
    image:
      'https://t3.ftcdn.net/jpg/05/31/93/96/240_F_531939681_mZqXTRkZfhVsCHaiSNr7KWx5igXt1QqB.jpg',
    mealType: 'MAIN_COURSE',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Mutton', quantity: '500g'},
      {name: 'Basmati Rice', quantity: '2 cups'},
      {name: 'Saffron', quantity: 'a pinch'},
      {name: 'Yogurt', quantity: '1/2 cup'},
    ],
  },
  {
    id: 10,
    name: 'Goan Prawn Curry',
    description:
      'Succulent prawns cooked in a tangy coconut milk gravy with spices and tamarind.',
    image:
      'https://t4.ftcdn.net/jpg/16/54/08/97/240_F_1654089736_iDZSHC341evcXjRpdU1nV4y3DDxcD37A.jpg',
    mealType: 'MAIN_COURSE',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Prawns', quantity: '400g'},
      {name: 'Coconut Milk', quantity: '1 cup'},
      {name: 'Tamarind', quantity: '1 tbsp'},
      {name: 'Green Chillies', quantity: '2 pcs'},
    ],
  },
  {
    id: 11,
    name: 'Chicken Tikka',
    description:
      'Tender chicken pieces marinated in yogurt and spices, grilled to perfection.',
    image:
      'https://t4.ftcdn.net/jpg/02/42/39/29/240_F_242392945_5Xc5VjsBFUMFR3ZZdQV1FL6LgB0XIvhD.jpg',
    mealType: 'STARTER',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken', quantity: '300g'},
      {name: 'Yogurt', quantity: '1/2 cup'},
      {name: 'Ginger Garlic Paste', quantity: '1 tbsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
    ],
  },
  {
    id: 12,
    name: 'Fish Fry',
    description: 'Crispy, spicy fried fish with a flavorful coating of spices.',
    image:
      'https://t4.ftcdn.net/jpg/02/67/68/35/240_F_267683574_7mHdGlv5YYVT5ucnk5iJyX0pkD2qo3pl.jpg',
    mealType: 'STARTER',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Fish Fillets', quantity: '250g'},
      {name: 'Turmeric Powder', quantity: '1/2 tsp'},
      {name: 'Chili Powder', quantity: '1 tsp'},
      {name: 'Lemon Juice', quantity: '1 tbsp'},
    ],
  },
  {
    id: 13,
    name: 'Mutton Seekh Kebab',
    description:
      'Minced mutton mixed with spices and grilled on skewers for a juicy starter.',
    image:
      'hhttps://t3.ftcdn.net/jpg/02/28/09/68/240_F_228096810_uZQVXuclYZoBcfDjvw9qttl000Pd1Wel.jpg',
    mealType: 'STARTER',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Minced Mutton', quantity: '300g'},
      {name: 'Ginger Garlic Paste', quantity: '1 tbsp'},
      {name: 'Garam Masala', quantity: '1 tsp'},
      {name: 'Green Chilies', quantity: '2 finely chopped'},
    ],
  },
  {
    id: 14,
    name: 'Butter Garlic Prawns',
    description:
      'Juicy prawns cooked in butter and garlic, flavored with herbs and mild spices.',
    image:
      'https://t3.ftcdn.net/jpg/16/25/26/14/240_F_1625261468_xrBnpQkkBjuVjZJLkKYA073ik4n2WA3S.jpg',
    mealType: 'STARTER',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Prawns', quantity: '250g'},
      {name: 'Butter', quantity: '3 tbsp'},
      {name: 'Garlic', quantity: '5 cloves'},
      {name: 'Parsley', quantity: '1 tbsp chopped'},
    ],
  },
  {
    id: 15,
    name: 'Chicken Lollipop',
    description:
      'Deep-fried chicken wings coated in a spicy, tangy sauce, popular party starter.',
    image:
      'https://t4.ftcdn.net/jpg/05/74/17/17/240_F_574171704_WetYZv8KdH5wC6khWBpzDwrftCudFFpC.jpg',
    mealType: 'STARTER',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken Wings', quantity: '300g'},
      {name: 'Soy Sauce', quantity: '2 tbsp'},
      {name: 'Chili Sauce', quantity: '2 tbsp'},
      {name: 'Garlic Paste', quantity: '1 tbsp'},
    ],
  },
  {
    id: 16,
    name: 'Egg Custard',
    description: 'Creamy baked egg custard flavored with cardamom and saffron.',
    image:
      'https://t4.ftcdn.net/jpg/13/41/87/29/240_F_1341872917_qpVI5JAVh51e3tZ4fOOvJeg3dfD6cq74.jpg',
    mealType: 'DESSERT',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Eggs', quantity: '4'},
      {name: 'Milk', quantity: '2 cups'},
      {name: 'Sugar', quantity: '3/4 cup'},
      {name: 'Cardamom', quantity: '1 tsp'},
    ],
  },
  {
    id: 17,
    name: 'Egg Halwa',
    description: 'Rich sweet halwa made using eggs, ghee, sugar, and nuts.',
    image:
      'https://t4.ftcdn.net/jpg/02/90/45/13/240_F_290451368_WbvJEl0oW2iVHJiPn4Osm6rV7LEUt8sG.jpg',
    mealType: 'DESSERT',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Eggs', quantity: '3'},
      {name: 'Sugar', quantity: '1 cup'},
      {name: 'Ghee', quantity: '1/2 cup'},
      {name: 'Cashews', quantity: '20g'},
    ],
  },
  {
    id: 18,
    name: 'Milk Cake ',
    description:
      'Dense milk cake prepared with whole milk and eggs for a richer texture.',
    image:
      'https://t4.ftcdn.net/jpg/02/56/88/37/240_F_256883738_8rTb77jyVgl8kYBpfvLffdDI7I9xMXpK.jpg',
    mealType: 'DESSERT',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Milk', quantity: '3 cups'},
      {name: 'Eggs', quantity: '2'},
      {name: 'Sugar', quantity: '1 cup'},
      {name: 'Cardamom Powder', quantity: '1 tsp'},
    ],
  },
  {
    id: 19,
    name: 'Parsi Mawa Cake',
    description:
      'Traditional Parsi rich cake made with mawa, eggs, and dry fruits.',
    image:
      'https://t4.ftcdn.net/jpg/05/24/84/51/240_F_524845129_AWT2CUjAZ8t2NGjLuTzRVIQIO3ERvRq5.jpg',
    mealType: 'DESSERT',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Mawa', quantity: '200g'},
      {name: 'Eggs', quantity: '4'},
      {name: 'Sugar', quantity: '1 cup'},
      {name: 'Dry Fruits', quantity: '50g'},
    ],
  },
  {
    id: 20,
    name: 'Rava Kesari with Egg',
    description:
      'Semolina sweet dessert with the added richness of eggs and saffron.',
    image:
      'https://t3.ftcdn.net/jpg/04/94/66/24/240_F_494662443_7iEWO4rlBusw8zVp3YBZJg0AavhRFjuX.jpg',
    mealType: 'DESSERT',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Semolina', quantity: '1 cup'},
      {name: 'Eggs', quantity: '2'},
      {name: 'Sugar', quantity: '3/4 cup'},
      {name: 'Saffron', quantity: 'a pinch'},
    ],
  },
  {
    id: 21,
    name: 'Chicken Lollypop',
    description: 'Deep-fried chicken wings tossed in a spicy, tangy sauce.',
    image:
      'https://t4.ftcdn.net/jpg/14/11/57/49/240_F_1411574987_2bGOZuzmsCZfFfZh7JUpcelCV0BswYbQ.jpg',
    mealType: 'SIDES',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken wings', quantity: '500g'},
      {name: 'Ginger-garlic paste', quantity: '2 tbsp'},
      {name: 'Soy sauce', quantity: '1 tbsp'},
      {name: 'Chili sauce', quantity: '2 tbsp'},
    ],
  },
  {
    id: 22,
    name: 'Nethili Fish Fry',
    description:
      'Crispy fried anchovies marinated in spices and pan-fried to perfection.',
    image:
      'https://t4.ftcdn.net/jpg/07/08/04/29/240_F_708042949_UXnoRH1DnGWRvAMU8Hi9J1oMRDw3NgGl.jpg',
    mealType: 'SIDES',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Anchovies (Nethili)', quantity: '300g'},
      {name: 'Turmeric powder', quantity: '1 tsp'},
      {name: 'Red chili powder', quantity: '1 tbsp'},
      {name: 'Rice flour', quantity: '2 tbsp'},
    ],
  },
  {
    id: 23,
    name: 'Prawn Thokku',
    description: 'Tangy and spicy prawn curry cooked with South Indian spices.',
    image:
      'https://t3.ftcdn.net/jpg/15/91/99/12/240_F_1591991231_qnGFG68FiXHoNQdvHIAbtznpbMFBH21e.jpg',
    mealType: 'SIDES',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Prawns', quantity: '400g'},
      {name: 'Tamarind paste', quantity: '2 tbsp'},
      {name: 'Curry leaves', quantity: '10 leaves'},
      {name: 'Red chili powder', quantity: '1 tbsp'},
    ],
  },
  {
    id: 24,
    name: 'Egg Bhurji',
    description:
      'Scrambled eggs cooked with onions, tomatoes, and Indian spices.',
    image:
      'https://t4.ftcdn.net/jpg/04/84/25/71/240_F_484257173_AE3pYrgvcyskWQoqR349K1eVYjtFQHW3.jpg',
    mealType: 'SIDES',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Eggs', quantity: '4'},
      {name: 'Onion', quantity: '1 medium'},
      {name: 'Tomato', quantity: '1 medium'},
      {name: 'Green chili', quantity: '1'},
    ],
  },
  {
    id: 25,
    name: 'Paneer Tikka',
    description:
      'Marinated paneer cubes grilled to smoky perfection with spices and yogurt.',
    image:
      'https://t3.ftcdn.net/jpg/12/60/96/32/240_F_1260963250_I49wzlNE6EDhv3WMK65T9dpkIVxc2jS2.jpg',
    mealType: 'STARTER',
    type: 'VEG',
    ingredients: [
      {name: 'Paneer', quantity: '200g'},
      {name: 'Yogurt', quantity: '1/2 cup'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
      {name: 'Garam Masala', quantity: '1 tsp'},
      {name: 'Lemon Juice', quantity: '1 tbsp'},
    ],
  },
  {
    id: 26,
    name: 'Paneer Pakora',
    description:
      'Spiced paneer cubes coated in gram flour batter and deep-fried until crispy.',
    image:
      'https://t4.ftcdn.net/jpg/10/32/29/33/240_F_1032293382_TSQ0OhMUqkIIVgYEYSFcbhAIMQlgjIqZ.jpg',
    mealType: 'STARTER',
    type: 'VEG',
    ingredients: [
      {name: 'Paneer', quantity: '200g'},
      {name: 'Gram Flour (Besan)', quantity: '1 cup'},
      {name: 'Carom Seeds', quantity: '1/2 tsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
      {name: 'Salt', quantity: 'to taste'},
    ],
  },
  {
    id: 27,
    name: 'Vegetable Cutlet',
    description:
      'Crispy cutlets made with mashed vegetables and paneer, coated with semolina and fried.',
    image:
      'https://t4.ftcdn.net/jpg/08/34/36/03/240_F_834360311_z9biYryXk9dLq7e06lUPuiHvY6cWR3ox.jpg',
    mealType: 'STARTER',
    type: 'VEG',
    ingredients: [
      {name: 'Paneer', quantity: '100g'},
      {name: 'Potato', quantity: '2 medium'},
      {name: 'Carrot', quantity: '1 medium'},
      {name: 'Green Peas', quantity: '1/2 cup'},
      {name: 'Semolina (Rava)', quantity: '1/2 cup'},
    ],
  },
  {
    id: 28,
    name: 'Corn Kebab',
    description:
      'Delicious kebabs made from fresh sweet corn, potatoes, and spices, shallow fried to perfection.',
    image:
      'https://t3.ftcdn.net/jpg/13/33/08/58/240_F_1333085899_ti3gHUA8mT6N240fQ9qSD2Ze7rCIuqhO.jpg',
    mealType: 'STARTER',
    type: 'VEG',
    ingredients: [
      {name: 'Sweet Corn', quantity: '1 cup'},
      {name: 'Potato', quantity: '1 medium'},
      {name: 'Green Chili', quantity: '1 small'},
      {name: 'Coriander Leaves', quantity: '2 tbsp'},
      {name: 'Bread Crumbs', quantity: '1/4 cup'},
    ],
  },
  {
    id: 29,
    name: 'Aloo Tikki',
    description:
      'Spiced mashed potato patties shallow fried until golden and crispy, served with chutney.',
    image:
      'https://t4.ftcdn.net/jpg/15/49/98/39/240_F_1549983938_JkZQjpbvgftwpTnbrDtzI7IVtCBG22O1.jpg',
    mealType: 'STARTER',
    type: 'VEG',
    ingredients: [
      {name: 'Potato', quantity: '3 large'},
      {name: 'Green Chili', quantity: '1 small'},
      {name: 'Chat Masala', quantity: '1 tsp'},
      {name: 'Coriander Leaves', quantity: '2 tbsp'},
      {name: 'Salt', quantity: 'to taste'},
    ],
  },
  {
    id: 30,
    name: 'Chicken 65',
    description:
      'Spicy, deep-fried chicken pieces with a burst of flavors from Indian spices.',
    image:
      'https://t3.ftcdn.net/jpg/13/82/64/46/240_F_1382644625_HHUym34iLymBeEvGzMdeS83fLW0egx7R.jpg',
    mealType: 'SIDES',
    type: 'NON-VEG',
    ingredients: [
      {name: 'Chicken', quantity: '500g'},
      {name: 'Red chili powder', quantity: '2 tbsp'},
      {name: 'Ginger-garlic paste', quantity: '1 tbsp'},
      {name: 'Yogurt', quantity: '2 tbsp'},
    ],
  },
  {
    id: 31,
    name: 'Gulab Jamun',
    description:
      'Soft milk-based dumplings soaked in fragrant rose and cardamom sugar syrup.',
    image:
      'https://t3.ftcdn.net/jpg/13/51/45/38/240_F_1351453870_Yv2pT3eHFS0YWu2PB3RIqqMpzSuBNfPz.jpg',
    mealType: 'DESSERT',
    type: 'VEG',
    ingredients: [
      {name: 'Khoya', quantity: '250g'},
      {name: 'All-purpose Flour', quantity: '2 tbsp'},
      {name: 'Sugar', quantity: '2 cups'},
      {name: 'Rose Water', quantity: '1 tsp'},
      {name: 'Cardamom Powder', quantity: '1/2 tsp'},
    ],
  },
  {
    id: 32,
    name: 'Carrot Halwa',
    description:
      'Grated carrot dessert cooked with milk, ghee, sugar, and flavored with cardamom.',
    image:
      'https://t3.ftcdn.net/jpg/15/95/45/62/240_F_1595456282_n4eTc0fBnJqZ6eAhvPLiOWAyUzUDcyzt.jpg',
    mealType: 'DESSERT',
    type: 'VEG',
    ingredients: [
      {name: 'Carrots', quantity: '500g grated'},
      {name: 'Milk', quantity: '2 cups'},
      {name: 'Sugar', quantity: '3/4 cup'},
      {name: 'Ghee', quantity: '3 tbsp'},
      {name: 'Cardamom Powder', quantity: '1 tsp'},
    ],
  },
  {
    id: 33,
    name: 'Kheer',
    description:
      'Creamy rice pudding cooked with milk, sugar, nuts, and aromatic cardamom.',
    image:
      'https://t3.ftcdn.net/jpg/05/88/11/10/240_F_588111022_INrXm4iWguZsixDNhqxFIud8GLRkgnJI.jpg',
    mealType: 'DESSERT',
    type: 'VEG',
    ingredients: [
      {name: 'Rice', quantity: '1/4 cup'},
      {name: 'Milk', quantity: '4 cups'},
      {name: 'Sugar', quantity: '1/2 cup'},
      {name: 'Cardamom Powder', quantity: '1/2 tsp'},
      {name: 'Mixed Nuts', quantity: '2 tbsp chopped'},
    ],
  },
  {
    id: 34,
    name: 'Besan Ladoo',
    description:
      'Sweet round balls made from roasted gram flour, ghee, and sugar with cardamom flavor.',
    image:
      'https://t4.ftcdn.net/jpg/15/89/61/55/240_F_1589615588_CcsS0i3y6WcqMlKLUT9H0WPAnOE2xtZ9.jpg',
    mealType: 'DESSERT',
    type: 'VEG',
    ingredients: [
      {name: 'Besan (Gram Flour)', quantity: '2 cups'},
      {name: 'Ghee', quantity: '3/4 cup'},
      {name: 'Sugar', quantity: '1 cup powdered'},
      {name: 'Cardamom Powder', quantity: '1/2 tsp'},
    ],
  },
  {
    id: 35,
    name: 'Rasgulla',
    description:
      'Soft, spongy balls made from chenna soaked in light sugar syrup.',
    image:
      'https://t4.ftcdn.net/jpg/07/73/90/29/240_F_773902918_jHscalEMos3NGkVDF05IhadxNf0nI1Ic.jpg',
    mealType: 'DESSERT',
    type: 'VEG',
    ingredients: [
      {name: 'Chenna (Paneer)', quantity: '250g'},
      {name: 'Sugar', quantity: '2 cups'},
      {name: 'Water', quantity: '4 cups'},
      {name: 'Cardamom Powder', quantity: '1/4 tsp'},
    ],
  },
  {
    id: 36,
    name: 'Aloo Masala',
    description:
      'Spiced potato curry typically served as a side dish for roti or puri.',
    image:
      'https://t3.ftcdn.net/jpg/05/73/35/32/240_F_573353249_LaPHffrZdNR75dgspJHxyltn84vv8fPN.jpg',
    mealType: 'SIDES',
    type: 'VEG',
    ingredients: [
      {name: 'Potato', quantity: '3 medium'},
      {name: 'Onion', quantity: '1 large'},
      {name: 'Tomato', quantity: '2 medium'},
      {name: 'Mustard Seeds', quantity: '1 tsp'},
      {name: 'Curry Leaves', quantity: '8-10 leaves'},
      {name: 'Turmeric Powder', quantity: '1/2 tsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
    ],
  },
  {
    id: 37,
    name: 'Cucumber Raita',
    description:
      'Refreshing yogurt-based side dish with chopped cucumber and spices.',
    image:
      'https://t4.ftcdn.net/jpg/13/45/87/33/240_F_1345873342_hqNZzeEb2yrDhjXpcQBo9VH8NvZZ2305.jpg',
    mealType: 'SIDES',
    type: 'VEG',
    ingredients: [
      {name: 'Yogurt', quantity: '1 cup'},
      {name: 'Cucumber', quantity: '1 medium'},
      {name: 'Roasted Cumin Powder', quantity: '1 tsp'},
      {name: 'Salt', quantity: 'to taste'},
      {name: 'Coriander Leaves', quantity: '2 tbsp, chopped'},
    ],
  },
  {
    id: 38,
    name: 'Bhindi Masala',
    description: 'Spiced okra stir-fry with onions and Indian spices.',
    image:
      'https://t3.ftcdn.net/jpg/13/19/62/26/240_F_1319622605_EEQTYpI1U9M6OkxHVEMAsZbjpckd5O0z.jpg',
    mealType: 'SIDES',
    type: 'VEG',
    ingredients: [
      {name: 'Okra/Bhindi', quantity: '250g'},
      {name: 'Onion', quantity: '1 medium'},
      {name: 'Tomato', quantity: '1 medium'},
      {name: 'Cumin Seeds', quantity: '1 tsp'},
      {name: 'Turmeric Powder', quantity: '1/2 tsp'},
      {name: 'Red Chili Powder', quantity: '1 tsp'},
    ],
  },
  {
    id: 39,
    name: 'Tomato Chutney',
    description:
      'Tangy and spicy tomato chutney with mustard seeds and curry leaves.',
    image:
      'https://t4.ftcdn.net/jpg/13/02/67/35/240_F_1302673595_gKojJZHcmhjv2RMW5qAM8moN3oCcCM9z.jpg',
    mealType: 'SIDES',
    type: 'VEG',
    ingredients: [
      {name: 'Tomato', quantity: '3 large'},
      {name: 'Mustard Seeds', quantity: '1 tsp'},
      {name: 'Dry Red Chili', quantity: '2'},
      {name: 'Curry Leaves', quantity: '8-10'},
      {name: 'Salt', quantity: 'to taste'},
    ],
  },
  {
    id: 40,
    name: 'Mixed Vegetable Pickle',
    description:
      'Spicy and tangy Indian mixed vegetable pickle made with mustard oil and spices.',
    image:
      'https://t3.ftcdn.net/jpg/15/96/84/80/240_F_1596848090_PodCaSrqHcCyPjkpJaHg6GJmhKeScQHD.jpg',
    mealType: 'SIDES',
    type: 'VEG',
    ingredients: [
      {name: 'Carrot', quantity: '100g'},
      {name: 'Turnip', quantity: '100g'},
      {name: 'Mustard Seeds', quantity: '1 tbsp'},
      {name: 'Fenugreek Seeds', quantity: '1 tsp'},
      {name: 'Turmeric Powder', quantity: '1 tsp'},
      {name: 'Chili Powder', quantity: '1 tbsp'},
      {name: 'Mustard Oil', quantity: '1/2 cup'},
    ],
  },
]

const tabList = [
  {
    tabId: 'STARTER',
    displayText: 'Starter',
  },
  {
    tabId: 'MAIN_COURSE',
    displayText: 'Main Course',
  },
  {
    tabId: 'DESSERT',
    displayText: 'Deserts',
  },
  {
    tabId: 'SIDES',
    displayText: 'Sides',
  },
]

const vegIcons = [
  {
    id: 'VEG',
    name: 'veg',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Veg_symbol.svg/1024px-Veg_symbol.svg.png',
  },
  {
    id: 'NON-VEG',
    name: 'nonVeg',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Non_veg_symbol.svg/2048px-Non_veg_symbol.svg.png',
  },
]

function Data() {
  const [activeTabId, setActiveTabId] = useState(tabList[0].tabId)
  const [activeType, setActiveType] = useState('')
  const [selectedList, setSelectedList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [clickForSelectItems, setClickForSelectItems] = useState(false)

  const onChangeActiveType = id => {
    setActiveType(id)
  }

  const onChangeActiveTabId = id => {
    setActiveTabId(id)
  }
  const filteredDishes = dishes.filter(
    eachItem => eachItem.mealType === activeTabId,
  )
  let vegFilteredList = ''

  if (activeType === '') {
    vegFilteredList = filteredDishes
  } else {
    vegFilteredList = filteredDishes.filter(
      eachType => eachType.type === activeType,
    )
  }

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const onClickAddToList = id => {
    setSelectedList([...selectedList, dishes[id - 1]])
  }

  const onClickRemoveItem = id => {
    setSelectedList(selectedList.filter(eachItem => eachItem.id !== id))
  }

  const courseName = tabList.find(eachItem => eachItem.tabId === activeTabId)
  const name = courseName.displayText

  const selectedCount = selectedList.filter(
    eachItem => eachItem.mealType === activeTabId,
  ).length

  const clickToChange = () => {
    setClickForSelectItems(prevState => !prevState)
  }

  return (
    <div className="app-container">
      <Filters
        onChangeSearchInput={onChangeSearchInput}
        searchInput={searchInput}
      />
      <ul className="list">
        {tabList.map(eachTab => (
          <TabItem
            key={eachTab.tabId}
            tabDetails={eachTab}
            onChangeActiveTabId={onChangeActiveTabId}
            isSelected={eachTab.tabId === activeTabId}
            count={selectedCount}
          />
        ))}
      </ul>
      <div className="selected-container">
        <p className="selected-item">
          {name} Selected({selectedCount})
        </p>
        <ul className="veg-buttons-container">
          {vegIcons.map(eachIcon => (
            <Icon
              key={eachIcon.id}
              iconDetails={eachIcon}
              onChangeActiveType={onChangeActiveType}
            />
          ))}
        </ul>
      </div>
      <DishList
        dishesList={vegFilteredList}
        onClickAddToList={onClickAddToList}
      />
      <button className="continue-button" type="button" onClick={clickToChange}>
        Continue
      </button>
      {clickForSelectItems ? (
        <SelectedItems
          selectedList={selectedList}
          onClickRemoveItem={onClickRemoveItem}
        />
      ) : (
        ''
      )}
    </div>
  )
}
export default Data
