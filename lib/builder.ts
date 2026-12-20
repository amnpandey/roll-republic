import type { BuilderStep } from "@/types/catalog";

export const BUILDER_BASE_PRICE = 149;

export const builderSteps: BuilderStep[] = [
  {
    id: "base",
    title: "Choose the wrap",
    subtitle: "Every republic starts with a warm flatbread.",
    required: true,
    maxSelect: 1,
    options: [
      {
        id: "roomali",
        name: "Roomali roti",
        description: "Thin, stretchy, classic.",
        price: 0,
      },
      {
        id: "wheat",
        name: "Wholewheat wrap",
        description: "Nutty and sturdy.",
        price: 10,
      },
      {
        id: "spinach",
        name: "Spinach wrap",
        description: "Soft, green, fresh.",
        price: 20,
      },
      {
        id: "cheese-naan",
        name: "Cheese naan",
        description: "A richer, toasted base.",
        price: 40,
      },
    ],
  },
  {
    id: "protein",
    title: "Pick a filling",
    subtitle: "One hero protein, cooked to order.",
    required: true,
    maxSelect: 1,
    options: [
      {
        id: "paneer",
        name: "Tandoori paneer",
        description: "Charred cubes, mint finish.",
        price: 70,
        diet: "veg",
      },
      {
        id: "falafel",
        name: "Herb falafel",
        description: "Crisp outside, green inside.",
        price: 60,
        diet: "veg",
      },
      {
        id: "beans",
        name: "Smoky black beans",
        description: "Cumin, bay, slow simmer.",
        price: 50,
        diet: "veg",
      },
      {
        id: "chicken-tikka",
        name: "Chicken tikka",
        description: "Charcoal thigh, lemon.",
        price: 90,
        diet: "non-veg",
      },
      {
        id: "shawarma",
        name: "Shawarma chicken",
        description: "Shaved, spiced, juicy.",
        price: 95,
        diet: "non-veg",
      },
      {
        id: "lamb",
        name: "Lamb kofta",
        description: "Baharat, parsley, char.",
        price: 120,
        diet: "non-veg",
      },
    ],
  },
  {
    id: "sauce",
    title: "Sauce it",
    subtitle: "Choose up to two. This is where the roll gets a passport.",
    required: true,
    maxSelect: 2,
    options: [
      {
        id: "mint",
        name: "Mint chutney",
        description: "Coriander, mint, lime.",
        price: 0,
      },
      {
        id: "chipotle",
        name: "Chipotle crema",
        description: "Smoke and cultured cream.",
        price: 15,
      },
      {
        id: "schezwan",
        name: "House Schezwan",
        description: "Garlic, chilli, Sichuan heat.",
        price: 15,
      },
      {
        id: "toum",
        name: "Garlic toum",
        description: "Whipped, sharp, addictive.",
        price: 15,
      },
      {
        id: "makhani",
        name: "Makhani drizzle",
        description: "Tomato, butter, fenugreek.",
        price: 20,
      },
    ],
  },
  {
    id: "crunch",
    title: "Add crunch",
    subtitle: "Optional, but a roll without texture is just a wrap.",
    required: false,
    maxSelect: 3,
    options: [
      {
        id: "onion",
        name: "Laccha onion",
        description: "Sharp and cool.",
        price: 0,
      },
      {
        id: "slaw",
        name: "Lime slaw",
        description: "Cabbage, carrot, lime.",
        price: 15,
      },
      {
        id: "sev",
        name: "Crispy sev",
        description: "The Indian crunch.",
        price: 10,
      },
      {
        id: "jalapeno",
        name: "Pickled jalapeño",
        description: "Bright heat.",
        price: 15,
      },
      {
        id: "fries",
        name: "Shoestring fries",
        description: "Shawarma-shop energy.",
        price: 25,
      },
    ],
  },
  {
    id: "finish",
    title: "Finish it",
    subtitle: "Last extras. Then we roll it tight.",
    required: false,
    maxSelect: 3,
    options: [
      {
        id: "cheese",
        name: "Melting cheese",
        description: "A glossy finish.",
        price: 30,
      },
      {
        id: "extra-protein",
        name: "Double filling",
        description: "Same protein, twice.",
        price: 70,
      },
      {
        id: "spice-dust",
        name: "Republic spice dust",
        description: "Chaat masala and chilli.",
        price: 0,
      },
      {
        id: "herbs",
        name: "Herb shower",
        description: "Coriander, parsley, mint.",
        price: 0,
      },
    ],
  },
];
