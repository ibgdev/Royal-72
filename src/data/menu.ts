import rizSucre from '../assets/dishes/riz-sucre.webp';
import rizPiquant from '../assets/dishes/riz-piquant.webp';
import rizBoursin from '../assets/dishes/riz-boursin.webp';
import rizChevreMiel from '../assets/dishes/riz-chevre-miel.webp';
import rizCurry from '../assets/dishes/riz-curry.webp';

import burgerSimply from '../assets/dishes/burger-simply.webp';
import burgerDoubleSmash from '../assets/dishes/burger-double-smash.webp';
import burgerDoubleChicken from '../assets/dishes/burger-double-chicken.webp';
import burgerBigSmash from '../assets/dishes/burger-big-smash.webp';
import burgerSavoyard from '../assets/dishes/burger-savoyard.webp';

import tacosHero from '../assets/dishes/tacos-hero.webp';

import sandwichKebab from '../assets/dishes/sandwich-kebab.webp';
import sandwichPoulet from '../assets/dishes/sandwich-poulet.webp';
import sandwichAmericain from '../assets/dishes/sandwich-americain.webp';
import sandwichLayaly from '../assets/dishes/sandwich-layaly.webp';

import pittaHero from '../assets/dishes/pitta-hero.webp';
import saladeHero from '../assets/dishes/salade-hero.webp';

import dessertCookies from '../assets/dishes/dessert-cookies.webp';
import dessertTarteDaims from '../assets/dishes/dessert-tarte-daims.webp';
import dessertTiramisu from '../assets/dishes/dessert-tiramisu.webp';

import boissonHero from '../assets/dishes/boisson-hero.webp';

export interface MenuItemData {
  id: string;
  name: string;
  price: string;
  description?: string;
  image?: string;
  categoryId: CategoryId;
  categoryLabel: string;
  extraNote?: string;
}

export type CategoryId =
  | 'riz-crousty'
  | 'burgers'
  | 'tacos'
  | 'sandwichs'
  | 'pitta'
  | 'salades'
  | 'desserts'
  | 'boissons';

export interface MenuCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  heroImage?: string;
  subtitle?: string;
  layout: 'grid' | 'list' | 'tacos';
  items: MenuItemData[];
  note?: {
    title: string;
    text: string;
  };
  meats?: string[];
  supplement?: string;
}

export const RESTAURANT_INFO = {
  name: 'ROYAL 72',
  city: 'Le Mans',
  serviceArea: 'Le Mans & alentours',
  phoneDisplay: '06 57 98 94 84',
  phoneHref: 'tel:+33657989484',
  hoursShort: '7J/7 • 18H – 23H',
  hoursFull: '7J/7 — 18H à 23H',
  deliveryLabel: 'Livraison offerte',
  tagline: 'Savourez une cuisine généreuse préparée chaque soir pour vous régaler.',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'riz-crousty',
    label: 'Riz Crousty',
    shortLabel: 'Riz Crousty',
    subtitle: 'Nos bols signatures croustillants',
    layout: 'grid',
    items: [
      {
        id: 'riz-sucre',
        name: 'Riz crousty sucré',
        price: '10€',
        image: rizSucre,
        categoryId: 'riz-crousty',
        categoryLabel: 'Riz Crousty',
      },
      {
        id: 'riz-piquant',
        name: 'Riz crousty piquant',
        price: '10€',
        image: rizPiquant,
        categoryId: 'riz-crousty',
        categoryLabel: 'Riz Crousty',
      },
      {
        id: 'riz-boursin',
        name: 'Riz crousty Boursin',
        price: '11€',
        image: rizBoursin,
        categoryId: 'riz-crousty',
        categoryLabel: 'Riz Crousty',
      },
      {
        id: 'riz-chevre-miel',
        name: 'Riz crousty chèvre miel',
        price: '11€',
        image: rizChevreMiel,
        categoryId: 'riz-crousty',
        categoryLabel: 'Riz Crousty',
      },
      {
        id: 'riz-curry',
        name: 'Riz crousty curry',
        price: '10€',
        image: rizCurry,
        categoryId: 'riz-crousty',
        categoryLabel: 'Riz Crousty',
      },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers',
    shortLabel: 'Burgers',
    subtitle: 'Steaks smash & recettes gourmandes',
    layout: 'list',
    note: {
      title: 'Option',
      text: 'Frites +1,50€',
    },
    items: [
      {
        id: 'simply-seul',
        name: 'Simply seul',
        description: '1 steak smash, 1 cheddar, salade, tomate, oignon',
        price: '4€',
        image: burgerSimply,
        categoryId: 'burgers',
        categoryLabel: 'Burgers',
        extraNote: 'Frites +1,50€',
      },
      {
        id: 'double-smash',
        name: 'Double smash',
        description: '2 steaks smash, 2 cheddar, salade, tomate, oignon',
        price: '6€',
        image: burgerDoubleSmash,
        categoryId: 'burgers',
        categoryLabel: 'Burgers',
        extraNote: 'Frites +1,50€',
      },
      {
        id: 'burger-double-chicken',
        name: 'Burger double chicken',
        description: '2 tenders, 2 cheddar, salade, tomate, oignon',
        price: '6€',
        image: burgerDoubleChicken,
        categoryId: 'burgers',
        categoryLabel: 'Burgers',
        extraNote: 'Frites +1,50€',
      },
      {
        id: 'big-smash',
        name: 'Big smash (4 steaks)',
        description: '4 steaks smash, 4 cheddar, salade, tomate, oignon',
        price: '9€',
        image: burgerBigSmash,
        categoryId: 'burgers',
        categoryLabel: 'Burgers',
        extraNote: 'Frites +1,50€',
      },
      {
        id: 'burger-savoyard',
        name: 'Burger savoyard',
        description: '1 cordon bleu, raclette, salade, tomate, oignon',
        price: '9€',
        image: burgerSavoyard,
        categoryId: 'burgers',
        categoryLabel: 'Burgers',
        extraNote: 'Frites +1,50€',
      },
    ],
  },
  {
    id: 'tacos',
    label: 'Tacos',
    shortLabel: 'Tacos',
    subtitle: 'Grillés à la perfection, composés selon vos envies',
    heroImage: tacosHero,
    layout: 'tacos',
    meats: ['Kebab', 'Poulet', 'Viandes hachées', 'Tenders', 'Cordon bleu'],
    supplement: 'Gratiné chèvre ou raclette +2€',
    items: [
      {
        id: 'tacos-1',
        name: '1 viande',
        description: 'Au choix : Kebab, Poulet, Viandes hachées, Tenders, Cordon bleu',
        price: '7€',
        image: tacosHero,
        categoryId: 'tacos',
        categoryLabel: 'Tacos',
        extraNote: 'Supplément : Gratiné chèvre ou raclette +2€',
      },
      {
        id: 'tacos-2',
        name: '2 viandes',
        description: 'Au choix : Kebab, Poulet, Viandes hachées, Tenders, Cordon bleu',
        price: '8€',
        image: tacosHero,
        categoryId: 'tacos',
        categoryLabel: 'Tacos',
        extraNote: 'Supplément : Gratiné chèvre ou raclette +2€',
      },
      {
        id: 'tacos-3',
        name: '3 viandes',
        description: 'Au choix : Kebab, Poulet, Viandes hachées, Tenders, Cordon bleu',
        price: '10€',
        image: tacosHero,
        categoryId: 'tacos',
        categoryLabel: 'Tacos',
        extraNote: 'Supplément : Gratiné chèvre ou raclette +2€',
      },
    ],
  },
  {
    id: 'sandwichs',
    label: 'Sandwichs',
    shortLabel: 'Sandwichs',
    subtitle: 'Pain chaud & garnitures généreuses',
    layout: 'list',
    items: [
      {
        id: 'sandwich-kebab',
        name: 'Sandwich Kebab',
        description: 'Kebab, crudités',
        price: '7€',
        image: sandwichKebab,
        categoryId: 'sandwichs',
        categoryLabel: 'Sandwichs',
      },
      {
        id: 'sandwich-poulet',
        name: 'Sandwich Poulet',
        description: 'Poulet, crudités',
        price: '7€',
        image: sandwichPoulet,
        categoryId: 'sandwichs',
        categoryLabel: 'Sandwichs',
      },
      {
        id: 'sandwich-americain',
        name: 'Sandwich américain',
        description: '2 steaks smash, 1 œuf, cheddar, crudités',
        price: '8€',
        image: sandwichAmericain,
        categoryId: 'sandwichs',
        categoryLabel: 'Sandwichs',
      },
      {
        id: 'sandwich-layaly',
        name: 'Sandwich Layaly',
        description: '2 steaks smash, 1 tenders, cheddar, crudités',
        price: '9€',
        image: sandwichLayaly,
        categoryId: 'sandwichs',
        categoryLabel: 'Sandwichs',
      },
    ],
  },
  {
    id: 'pitta',
    label: 'Pitta',
    shortLabel: 'Pitta',
    subtitle: 'Galettes grillées, moelleuses et savoureuses',
    heroImage: pittaHero,
    layout: 'list',
    items: [
      {
        id: 'pitta-kebab',
        name: 'Pitta Kebab',
        description: 'Kebab, crudités',
        price: '7€',
        image: pittaHero,
        categoryId: 'pitta',
        categoryLabel: 'Pitta',
      },
      {
        id: 'pitta-poulet',
        name: 'Pitta Poulet',
        description: 'Poulet, crudités',
        price: '7€',
        image: pittaHero,
        categoryId: 'pitta',
        categoryLabel: 'Pitta',
      },
      {
        id: 'pitta-americain',
        name: 'Pitta Américain',
        description: '2 steaks smash, 1 œuf, cheddar, crudités',
        price: '7,50€',
        image: pittaHero,
        categoryId: 'pitta',
        categoryLabel: 'Pitta',
      },
      {
        id: 'pitta-layaly',
        name: 'Pitta Layaly',
        description: '2 steaks smash, 1 tenders, cheddar, crudités',
        price: '9€',
        image: pittaHero,
        categoryId: 'pitta',
        categoryLabel: 'Pitta',
      },
    ],
  },
  {
    id: 'salades',
    label: 'Salades',
    shortLabel: 'Salades',
    subtitle: 'Fraîcheur et équilibre à chaque bouchée',
    heroImage: saladeHero,
    layout: 'list',
    items: [
      {
        id: 'salade-thon',
        name: 'Salade Thon',
        description: 'Salade, oignon rouge, tomate cerise, croûton, thon',
        price: '8,50€',
        image: saladeHero,
        categoryId: 'salades',
        categoryLabel: 'Salades',
      },
      {
        id: 'salade-chevre-chaud',
        name: 'Salade Chèvre Chaud',
        description: 'Salade, tomate cerise, toast chèvre, miel',
        price: '8,50€',
        image: saladeHero,
        categoryId: 'salades',
        categoryLabel: 'Salades',
      },
      {
        id: 'salade-cesar',
        name: 'Salade César',
        description: 'Salade, oignon rouge, tomate cerise, croûton, tenders',
        price: '8,50€',
        image: saladeHero,
        categoryId: 'salades',
        categoryLabel: 'Salades',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    shortLabel: 'Desserts',
    subtitle: 'Une touche sucrée pour finir en beauté',
    layout: 'grid',
    items: [
      {
        id: 'cookies',
        name: 'Cookies',
        price: '3,50€',
        image: dessertCookies,
        categoryId: 'desserts',
        categoryLabel: 'Desserts',
      },
      {
        id: 'tarte-daims',
        name: 'Tarte Daims',
        price: '3€',
        image: dessertTarteDaims,
        categoryId: 'desserts',
        categoryLabel: 'Desserts',
      },
      {
        id: 'tiramisu',
        name: 'Tiramisu',
        price: '3,50€',
        image: dessertTiramisu,
        categoryId: 'desserts',
        categoryLabel: 'Desserts',
      },
    ],
  },
  {
    id: 'boissons',
    label: 'Boissons',
    shortLabel: 'Boissons',
    subtitle: 'Pour accompagner votre repas',
    heroImage: boissonHero,
    layout: 'list',
    items: [
      {
        id: 'boisson',
        name: 'Boisson',
        price: '1,50€',
        image: boissonHero,
        categoryId: 'boissons',
        categoryLabel: 'Boissons',
      },
    ],
  },
];
