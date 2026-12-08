const recipes = [
  {
    id: 1,
    title: 'Chicken Wings',
    description: 'Sticky honey and chili wings with sesame seeds.',
    image: 'https://placehold.co/800x540?text=Chicken+Wings',
    author: 'Aleksa Milić',
    rating: 4,
    difficulty: 'intermediate',
    totalMinutes: 120,
    tags: ['spicy', 'halal'],
    ingredients: [
      { amount: 1000, unit: 'g', name: 'chicken wings' },
      { amount: 3, unit: 'tbsp', name: 'honey' },
      { amount: 2, unit: 'tbsp', name: 'chili sauce' },
      { amount: 1, unit: 'tbsp', name: 'sesame seeds' },
    ],
    steps: [
      {
        text: 'Marinate the wings in honey and chili sauce for 1 hour.',
        image: 'https://placehold.co/400x300?text=Marinate',
      },
      {
        text: 'Bake at 200°C for 45 minutes, turning once.',
        image: 'https://placehold.co/400x300?text=Bake',
      },
      { text: 'Sprinkle with sesame seeds and serve.', image: null },
    ],
  },
  {
    id: 2,
    title: 'Tomato Soup',
    description: 'Simple creamy soup made with roasted tomatoes.',
    image: 'https://placehold.co/800x540?text=Tomato+Soup',
    author: 'Mina Jović',
    rating: 5,
    difficulty: 'beginner',
    totalMinutes: 40,
    tags: ['vegan', 'halal'],
    ingredients: [
      { amount: 800, unit: 'g', name: 'tomatoes' },
      { amount: 1, unit: 'pc', name: 'onion' },
      { amount: 500, unit: 'ml', name: 'vegetable stock' },
    ],
    steps: [
      {
        text: 'Roast the tomatoes and onion for 20 minutes.',
        image: 'https://placehold.co/400x300?text=Roast',
      },
      { text: 'Add the stock, simmer for 10 minutes and blend.', image: null },
    ],
  },
  {
    id: 3,
    title: 'Beef Ramen',
    description: 'Slow-cooked broth with tender beef and noodles.',
    image: 'https://placehold.co/800x540?text=Beef+Ramen',
    author: 'Luka Petrović',
    rating: 4,
    difficulty: 'advanced',
    totalMinutes: 360,
    tags: ['spicy'],
    ingredients: [
      { amount: 800, unit: 'g', name: 'beef shank' },
      { amount: 2, unit: 'l', name: 'water' },
      { amount: 300, unit: 'g', name: 'ramen noodles' },
      { amount: 2, unit: 'tbsp', name: 'chili paste' },
      { amount: 50, unit: 'ml', name: 'mirin' },
    ],
    steps: [
      {
        text: 'Simmer the beef in water for 5 hours.',
        image: 'https://placehold.co/400x300?text=Broth',
      },
      { text: 'Season the broth with chili paste and mirin.', image: null },
      {
        text: 'Cook the noodles and assemble the bowls.',
        image: 'https://placehold.co/400x300?text=Assemble',
      },
    ],
  },
  {
    id: 4,
    title: 'Vegetable Curry',
    description: 'Spicy chickpea curry with coconut milk.',
    image: 'https://placehold.co/800x540?text=Vegetable+Curry',
    author: 'Sara Nikolić',
    rating: 3,
    difficulty: 'intermediate',
    totalMinutes: 65,
    tags: ['spicy', 'vegan', 'halal'],
    ingredients: [
      { amount: 400, unit: 'g', name: 'chickpeas' },
      { amount: 400, unit: 'ml', name: 'coconut milk' },
      { amount: 2, unit: 'tbsp', name: 'curry paste' },
    ],
    steps: [
      { text: 'Fry the curry paste for 2 minutes.', image: null },
      {
        text: 'Add chickpeas and coconut milk, then simmer for 30 minutes.',
        image: 'https://placehold.co/400x300?text=Simmer',
      },
    ],
  },
  {
    id: 5,
    title: 'Pancakes',
    description: 'Fluffy breakfast pancakes.',
    image: 'https://placehold.co/800x540?text=Pancakes',
    author: 'Aleksa Milić',
    rating: 5,
    difficulty: 'beginner',
    totalMinutes: 20,
    tags: ['halal'],
    ingredients: [
      { amount: 200, unit: 'g', name: 'flour' },
      { amount: 2, unit: 'pc', name: 'eggs' },
      { amount: 300, unit: 'ml', name: 'milk' },
    ],
    steps: [
      { text: 'Whisk all ingredients into a smooth batter.', image: null },
      {
        text: 'Cook on a hot pan for 2 minutes per side.',
        image: 'https://placehold.co/400x300?text=Cook',
      },
    ],
  },
  {
    id: 6,
    title: 'Sourdough Bread',
    description: 'Crusty homemade bread with a long fermentation.',
    image: 'https://placehold.co/800x540?text=Sourdough+Bread',
    author: 'Mina Jović',
    rating: 2,
    difficulty: 'advanced',
    totalMinutes: 600,
    tags: ['vegan', 'halal'],
    ingredients: [
      { amount: 500, unit: 'g', name: 'bread flour' },
      { amount: 350, unit: 'ml', name: 'water' },
      { amount: 100, unit: 'g', name: 'sourdough starter' },
      { amount: 10, unit: 'g', name: 'salt' },
    ],
    steps: [
      {
        text: 'Mix the dough and let it rise for 8 hours.',
        image: 'https://placehold.co/400x300?text=Dough',
      },
      { text: 'Shape the loaf and let it rest for 1 hour.', image: null },
      {
        text: 'Bake at 230°C for 40 minutes.',
        image: 'https://placehold.co/400x300?text=Bake',
      },
    ],
  },
];

export default recipes;
