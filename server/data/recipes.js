const recipes = [
  {
    id: 1,
    title: 'Chicken Wings',
    description:
      'Sticky honey and chili wings with sesame seeds. The skin turns crisp and caramelized in the oven while the meat stays juicy. Great for sharing at dinner or serving as a snack on game night.',
    image: 'https://placehold.co/800x540?text=Chicken+Wings',
    author: 'Aleksa Milić',
    rating: 4,
    difficulty: 'intermediate',
    totalMinutes: 120,
    tags: ['spicy'],
    ingredients: [
      { amount: 1000, unit: 'g', name: 'chicken wings' },
      { amount: 3, unit: 'tbsp', name: 'honey' },
      { amount: 2, unit: 'tbsp', name: 'chili sauce' },
      { amount: 1, unit: 'tbsp', name: 'sesame seeds' },
    ],
    steps: [
      {
        text: 'Pat the wings dry with paper towels. Mix the honey and chili sauce in a large bowl, add the wings and toss until each piece is coated. Cover and marinate in the fridge for 1 hour.',
        image: 'https://placehold.co/400x300?text=Marinate',
      },
      {
        text: 'Preheat the oven to 200°C and line a tray with baking paper. Spread the wings out so they do not touch, then bake for 45 minutes, turning once halfway through, until golden and fully cooked.',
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
    tags: ['vegan'],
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
    description:
      'A rich, slow-cooked broth with tender beef and springy noodles. It takes most of the day, but the work is simple and the deep flavor is worth the wait. Chili paste adds gentle heat that you can adjust to taste.',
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
        text: 'Place the beef shank in a large pot, cover it with the water and bring to a boil. Skim off the foam, lower the heat and simmer for 5 hours, until the meat is soft enough to pull apart with a fork.',
        image: 'https://placehold.co/400x300?text=Broth',
      },
      {
        text: 'Take out the beef and set it aside to rest. Stir the chili paste and mirin into the broth, taste it and adjust the seasoning.',
        image: null,
      },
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
    tags: ['spicy', 'vegan'],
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
    tags: [],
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
    description:
      'Crusty homemade bread with a chewy crumb and a mild tang. The long fermentation does most of the work, so you only need a few minutes of hands-on time and some patience.',
    image: 'https://placehold.co/800x540?text=Sourdough+Bread',
    author: 'Mina Jović',
    rating: 2,
    difficulty: 'advanced',
    totalMinutes: 600,
    tags: ['vegan'],
    ingredients: [
      { amount: 500, unit: 'g', name: 'bread flour' },
      { amount: 350, unit: 'ml', name: 'water' },
      { amount: 100, unit: 'g', name: 'sourdough starter' },
      { amount: 10, unit: 'g', name: 'salt' },
    ],
    steps: [
      {
        text: 'Mix the flour, water and starter until no dry spots remain. Rest for 30 minutes, add the salt and knead briefly. Cover the bowl and let the dough rise at room temperature for 8 hours.',
        image: 'https://placehold.co/400x300?text=Dough',
      },
      { text: 'Shape the loaf and let it rest for 1 hour.', image: null },
      {
        text: 'Bake at 230°C for 40 minutes.',
        image: 'https://placehold.co/400x300?text=Bake',
      },
    ],
  },
  {
    id: 7,
    title: 'Greek Salad',
    description:
      'Crisp cucumbers, ripe tomatoes, olives and feta with a simple olive oil dressing.',
    image: 'https://placehold.co/800x540?text=Greek+Salad',
    author: 'Sara Nikolić',
    rating: 4,
    difficulty: 'beginner',
    totalMinutes: 15,
    tags: [],
    ingredients: [
      { amount: 4, unit: 'pc', name: 'tomatoes' },
      { amount: 1, unit: 'pc', name: 'cucumber' },
      { amount: 150, unit: 'g', name: 'feta cheese' },
      { amount: 80, unit: 'g', name: 'black olives' },
      { amount: 3, unit: 'tbsp', name: 'olive oil' },
    ],
    steps: [
      {
        text: 'Chop the tomatoes and cucumber into thick chunks and slice the onion thinly.',
        image: null,
      },
      {
        text: 'Combine everything in a bowl, top with the feta and olives and drizzle with olive oil.',
        image: 'https://placehold.co/400x300?text=Assemble',
      },
    ],
  },
  {
    id: 8,
    title: 'Spaghetti Carbonara',
    description:
      'A classic Roman pasta with crispy pancetta, eggs and plenty of cheese. No cream needed, the sauce gets its silky texture from the eggs and the starchy pasta water.',
    image: 'https://placehold.co/800x540?text=Carbonara',
    author: 'Luka Petrović',
    rating: 5,
    difficulty: 'intermediate',
    totalMinutes: 30,
    tags: [],
    ingredients: [
      { amount: 400, unit: 'g', name: 'spaghetti' },
      { amount: 150, unit: 'g', name: 'pancetta' },
      { amount: 3, unit: 'pc', name: 'egg yolks' },
      { amount: 1, unit: 'pc', name: 'egg' },
      { amount: 80, unit: 'g', name: 'pecorino cheese' },
    ],
    steps: [
      {
        text: 'Cook the spaghetti in salted water until al dente and save a cup of the pasta water.',
        image: 'https://placehold.co/400x300?text=Pasta',
      },
      {
        text: 'Fry the pancetta in a wide pan until crisp, then turn off the heat.',
        image: null,
      },
      {
        text: 'Whisk the eggs with the cheese. Toss the hot pasta with the pancetta, add the egg mixture and a splash of pasta water and stir quickly until creamy.',
        image: 'https://placehold.co/400x300?text=Toss',
      },
    ],
  },
  {
    id: 9,
    title: 'Chili con Carne',
    description:
      'A hearty pot of beef, beans and smoky spices that gets better the next day.',
    image: 'https://placehold.co/800x540?text=Chili+con+Carne',
    author: 'Aleksa Milić',
    rating: 4,
    difficulty: 'intermediate',
    totalMinutes: 150,
    tags: ['spicy'],
    ingredients: [
      { amount: 600, unit: 'g', name: 'ground beef' },
      { amount: 400, unit: 'g', name: 'kidney beans' },
      { amount: 400, unit: 'g', name: 'chopped tomatoes' },
      { amount: 2, unit: 'tbsp', name: 'chili powder' },
      { amount: 1, unit: 'tsp', name: 'smoked paprika' },
    ],
    steps: [
      {
        text: 'Brown the beef with the chopped onion and garlic in a heavy pot.',
        image: 'https://placehold.co/400x300?text=Brown',
      },
      {
        text: 'Stir in the spices, tomatoes and beans, then simmer on low heat for 2 hours, stirring now and then.',
        image: null,
      },
    ],
  },
  {
    id: 10,
    title: 'Falafel Wraps',
    description:
      'Crunchy chickpea falafel wrapped with fresh vegetables and a garlicky sauce.',
    image: 'https://placehold.co/800x540?text=Falafel+Wraps',
    author: 'Mina Jović',
    rating: 4,
    difficulty: 'intermediate',
    totalMinutes: 60,
    tags: ['vegan'],
    ingredients: [
      { amount: 300, unit: 'g', name: 'dried chickpeas' },
      { amount: 1, unit: 'pc', name: 'onion' },
      { amount: 1, unit: 'tsp', name: 'ground cumin' },
      { amount: 4, unit: 'pc', name: 'flatbreads' },
      { amount: 3, unit: 'tbsp', name: 'tahini' },
    ],
    steps: [
      {
        text: 'Soak the chickpeas overnight, drain them and blend with the onion, herbs and spices into a coarse paste.',
        image: null,
      },
      {
        text: 'Shape into small balls and fry in hot oil for 4 minutes until deep golden.',
        image: 'https://placehold.co/400x300?text=Fry',
      },
      {
        text: 'Fill the flatbreads with falafel, salad and tahini sauce and roll up.',
        image: 'https://placehold.co/400x300?text=Wrap',
      },
    ],
  },
  {
    id: 11,
    title: 'Mushroom Risotto',
    description:
      'Creamy risotto with browned mushrooms. It needs constant attention and a little patience, but the result is restaurant quality.',
    image: 'https://placehold.co/800x540?text=Mushroom+Risotto',
    author: 'Sara Nikolić',
    rating: 3,
    difficulty: 'advanced',
    totalMinutes: 55,
    tags: [],
    ingredients: [
      { amount: 300, unit: 'g', name: 'arborio rice' },
      { amount: 400, unit: 'g', name: 'mushrooms' },
      { amount: 1, unit: 'l', name: 'chicken stock' },
      { amount: 100, unit: 'ml', name: 'white wine' },
      { amount: 60, unit: 'g', name: 'parmesan' },
    ],
    steps: [
      {
        text: 'Fry the sliced mushrooms in butter until browned and set them aside.',
        image: 'https://placehold.co/400x300?text=Mushrooms',
      },
      {
        text: 'Toast the rice with the onion, add the wine and let it absorb.',
        image: null,
      },
      {
        text: 'Add the hot stock one ladle at a time, stirring until each is absorbed. After about 20 minutes fold in the mushrooms and parmesan.',
        image: 'https://placehold.co/400x300?text=Stir',
      },
    ],
  },
  {
    id: 12,
    title: 'Pad Thai',
    description:
      'Stir-fried rice noodles with a sweet, sour and spicy sauce, topped with crushed peanuts.',
    image: 'https://placehold.co/800x540?text=Pad+Thai',
    author: 'Luka Petrović',
    rating: 4,
    difficulty: 'intermediate',
    totalMinutes: 35,
    tags: ['spicy'],
    ingredients: [
      { amount: 250, unit: 'g', name: 'rice noodles' },
      { amount: 200, unit: 'g', name: 'shrimp' },
      { amount: 2, unit: 'pc', name: 'eggs' },
      { amount: 3, unit: 'tbsp', name: 'tamarind paste' },
      { amount: 1, unit: 'tbsp', name: 'chili flakes' },
    ],
    steps: [
      {
        text: 'Soak the noodles in warm water for 20 minutes and mix the sauce.',
        image: null,
      },
      {
        text: 'Stir-fry the shrimp, push to the side, scramble the eggs, then add noodles and sauce and toss for 3 minutes.',
        image: 'https://placehold.co/400x300?text=Stir-fry',
      },
    ],
  },
  {
    id: 13,
    title: 'Banana Bread',
    description:
      'Moist and lightly sweet, the best way to use up overripe bananas.',
    image: 'https://placehold.co/800x540?text=Banana+Bread',
    author: 'Mina Jović',
    rating: 5,
    difficulty: 'beginner',
    totalMinutes: 75,
    tags: [],
    ingredients: [
      { amount: 3, unit: 'pc', name: 'ripe bananas' },
      { amount: 200, unit: 'g', name: 'flour' },
      { amount: 100, unit: 'g', name: 'sugar' },
      { amount: 80, unit: 'g', name: 'butter' },
      { amount: 1, unit: 'pc', name: 'egg' },
    ],
    steps: [
      {
        text: 'Mash the bananas, then stir in the melted butter, sugar and egg.',
        image: null,
      },
      {
        text: 'Fold in the flour and pour into a lined loaf tin.',
        image: 'https://placehold.co/400x300?text=Batter',
      },
      {
        text: 'Bake at 175°C for 55 minutes, until a skewer comes out clean.',
        image: 'https://placehold.co/400x300?text=Bake',
      },
    ],
  },
  {
    id: 14,
    title: 'Lentil Soup',
    description:
      'A warming everyday soup with red lentils, carrots and a squeeze of lemon.',
    image: 'https://placehold.co/800x540?text=Lentil+Soup',
    author: 'Sara Nikolić',
    rating: 3,
    difficulty: 'beginner',
    totalMinutes: 45,
    tags: ['vegan'],
    ingredients: [
      { amount: 250, unit: 'g', name: 'red lentils' },
      { amount: 2, unit: 'pc', name: 'carrots' },
      { amount: 1, unit: 'pc', name: 'onion' },
      { amount: 1, unit: 'l', name: 'vegetable stock' },
      { amount: 1, unit: 'tsp', name: 'ground cumin' },
    ],
    steps: [
      {
        text: 'Fry the chopped onion and carrots with the cumin for 5 minutes.',
        image: null,
      },
      {
        text: 'Add the lentils and stock and simmer for 25 minutes, then blend partly and finish with lemon juice.',
        image: 'https://placehold.co/400x300?text=Simmer',
      },
    ],
  },
  {
    id: 15,
    title: 'Beef Goulash',
    description:
      'A slow-simmered stew of tender beef, onions and sweet paprika, best served with bread or noodles. The long cooking time turns an affordable cut into something truly special.',
    image: 'https://placehold.co/800x540?text=Beef+Goulash',
    author: 'Aleksa Milić',
    rating: 5,
    difficulty: 'intermediate',
    totalMinutes: 180,
    tags: [],
    ingredients: [
      { amount: 800, unit: 'g', name: 'beef chuck' },
      { amount: 3, unit: 'pc', name: 'onions' },
      { amount: 2, unit: 'tbsp', name: 'sweet paprika' },
      { amount: 2, unit: 'pc', name: 'carrots' },
      { amount: 700, unit: 'ml', name: 'water' },
    ],
    steps: [
      {
        text: 'Cook the sliced onions slowly in oil for 15 minutes until very soft and golden.',
        image: 'https://placehold.co/400x300?text=Onions',
      },
      {
        text: 'Add the cubed beef and paprika and stir for a minute, then pour in the water.',
        image: null,
      },
      {
        text: 'Cover and simmer on low heat for 2 hours, adding the carrots for the last 30 minutes.',
        image: 'https://placehold.co/400x300?text=Simmer',
      },
    ],
  },
  {
    id: 16,
    title: 'Spicy Tofu Stir Fry',
    description:
      'A quick weeknight dinner with crispy tofu, peppers and a fiery garlic sauce.',
    image: 'https://placehold.co/800x540?text=Tofu+Stir+Fry',
    author: 'Mina Jović',
    rating: 2,
    difficulty: 'beginner',
    totalMinutes: 25,
    tags: ['spicy', 'vegan'],
    ingredients: [
      { amount: 400, unit: 'g', name: 'firm tofu' },
      { amount: 2, unit: 'pc', name: 'bell peppers' },
      { amount: 2, unit: 'tbsp', name: 'soy sauce' },
      { amount: 1, unit: 'tbsp', name: 'chili paste' },
      { amount: 3, unit: 'pc', name: 'garlic cloves' },
    ],
    steps: [
      {
        text: 'Press the tofu, cube it and fry until crisp on all sides.',
        image: 'https://placehold.co/400x300?text=Tofu',
      },
      {
        text: 'Add the peppers and garlic, then the soy sauce and chili paste, and toss for 3 minutes.',
        image: null,
      },
    ],
  },
];

export default recipes;
