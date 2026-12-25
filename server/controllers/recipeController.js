import { pool } from '../data/db.js';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { put, del } from '@vercel/blob';

const IMAGE_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const parseJson = (value, fallback) => {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
};

const storeImage = async (file) => {
  const blob = await put(
    `recipes/${randomUUID()}${IMAGE_EXT[file.mimetype]}`,
    file.buffer,
    { access: 'public', contentType: file.mimetype },
  );
  return blob.url;
};

export const SELECT_RECIPES = `
  select r.id, r.title, r.description, r.tags, r.ingredients, r.steps, r.author_id as "authorId",
        coalesce(
          r.image_url,
          'https://placehold.co/600x400?text=' || replace(r.title, ' ', '+')
        ) as "imageUrl",
        r.image_url is not null as "hasImage",
        r.total_minutes as "totalMinutes",
        (select round(avg(value), 1) from ratings where recipe_id = r.id)::float as rating,
        (select count(*)::int from ratings where recipe_id = r.id) as "ratingCount",
        concat_ws(' ', u.first_name, u.last_name) as author
  from recipes r
  join users u on u.id = r.author_id
`;

const clean = (value) => String(value ?? '').trim();

export const getRecipes = async (req, res) => {
  try {
    const { rows } = await pool.query(`${SELECT_RECIPES} order by r.id desc`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load recipes' });
  }
};

export const getRecipeById = async (req, res) => {
  const id = Number(req.params.recipeId);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  try {
    const { rows } = await pool.query(`${SELECT_RECIPES} where r.id = $1`, [
      id,
    ]);

    if (!rows[0]) return res.status(404).json({ message: 'Recipe not found' });

    let myRating = null;

    if (req.session.userId) {
      const mine = await pool.query(
        'select value from ratings where recipe_id = $1 and user_id = $2',
        [id, req.session.userId],
      );
      myRating = mine.rows[0]?.value ?? null;
    }

    res.json({ ...rows[0], myRating });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load recipe' });
  }
};

const createUploader = () => {
  const uploaded = [];

  return {
    store: async (file) => {
      const url = await storeImage(file);
      uploaded.push(url);
      return url;
    },
    cleanup: () => Promise.all(uploaded.map((url) => del(url).catch(() => {}))),
  };
};

const readRecipeForm = (req) => {
  const body = req.body ?? {};
  const title = clean(body.title);
  const description = clean(body.description);
  const totalMinutes = Number(body.totalMinutes);

  const rawTags = parseJson(body.tags, []);
  const rawIngredients = parseJson(body.ingredients, []);
  const rawSteps = parseJson(body.steps, []);

  const tags = Array.isArray(rawTags) ? rawTags.map(clean).filter(Boolean) : [];

  const ingredients = (Array.isArray(rawIngredients) ? rawIngredients : [])
    .map((i) => ({
      amount: clean(i?.amount),
      unit: clean(i?.unit),
      name: clean(i?.name),
    }))
    .filter((i) => i.name);

  let coverFile = null;
  const stepFiles = {};

  for (const f of req.files ?? []) {
    const match = /^stepImage(\d+)$/.exec(f.fieldname);
    if (match) stepFiles[Number(match[1])] = f;
    else if (f.fieldname === 'image') coverFile = f;
  }

  const steps = (Array.isArray(rawSteps) ? rawSteps : [])
    .map((s, i) => ({
      text: clean(s?.text),
      image: typeof s?.image === 'string' ? s.image : null,
      file: stepFiles[i],
    }))
    .filter((s) => s.text);

  const valid = Boolean(
    title &&
    description &&
    Number.isInteger(totalMinutes) &&
    totalMinutes > 0 &&
    ingredients.length &&
    steps.length,
  );

  return {
    valid,
    title,
    description,
    totalMinutes,
    tags,
    ingredients,
    steps,
    coverFile,
    removeImage: body.removeImage === 'on',
  };
};

const INVALID_FORM =
  'Title, description, time, ingredients and steps are required';
export const createRecipe = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Log in to publish a recipe' });
  }

  const form = readRecipeForm(req);
  if (!form.valid) return res.status(400).json({ message: INVALID_FORM });

  const uploader = createUploader();

  try {
    const imageUrl = form.coverFile
      ? await uploader.store(form.coverFile)
      : null;

    const savedSteps = [];
    for (const s of form.steps) {
      savedSteps.push({
        text: s.text,
        image: s.file ? await uploader.store(s.file) : null,
      });
    }

    const { rows } = await pool.query(
      `insert into recipes
         (author_id, title, description, image_url, total_minutes, tags, ingredients, steps)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       returning id`,
      [
        req.session.userId,
        form.title,
        form.description,
        imageUrl,
        form.totalMinutes,
        form.tags,
        JSON.stringify(form.ingredients),
        JSON.stringify(savedSteps),
      ],
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    await uploader.cleanup();
    console.error(err);
    res.status(500).json({ message: 'Could not publish recipe' });
  }
};

export const updateRecipe = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Log in to edit a recipe' });
  }

  const id = Number(req.params.recipeId);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  const form = readRecipeForm(req);
  if (!form.valid) return res.status(400).json({ message: INVALID_FORM });

  const uploader = createUploader();

  try {
    const { rows: found } = await pool.query(
      'select author_id, image_url, steps from recipes where id = $1',
      [id],
    );
    const current = found[0];

    if (!current) return res.status(404).json({ message: 'Recipe not found' });

    if (current.author_id !== req.session.userId) {
      return res
        .status(403)
        .json({ message: 'You can only edit your own recipes' });
    }

    const oldStepImages = current.steps.map((s) => s.image).filter(Boolean);

    let imageUrl = current.image_url;
    if (form.coverFile) imageUrl = await uploader.store(form.coverFile);
    else if (form.removeImage) imageUrl = null;

    const savedSteps = [];
    for (const s of form.steps) {
      let image = null;

      if (s.file) image = await uploader.store(s.file);
      else if (s.image && oldStepImages.includes(s.image)) image = s.image;

      savedSteps.push({ text: s.text, image });
    }

    await pool.query(
      `update recipes
        set title = $1, description = $2, image_url = $3, total_minutes = $4,
            tags = $5, ingredients = $6, steps = $7
        where id = $8`,
      [
        form.title,
        form.description,
        imageUrl,
        form.totalMinutes,
        form.tags,
        JSON.stringify(form.ingredients),
        JSON.stringify(savedSteps),
        id,
      ],
    );

    const kept = new Set([imageUrl, ...savedSteps.map((s) => s.image)]);
    const unused = [current.image_url, ...oldStepImages].filter(
      (url) => url && !kept.has(url),
    );
    await Promise.all(unused.map((url) => del(url).catch(() => {})));

    res.json({ id });
  } catch (err) {
    await uploader.cleanup();
    console.error(err);
    res.status(500).json({ message: 'Could not save recipe' });
  }
};

const COMMENT_FIELDS = `
  c.id, c.text, c.created_at as "createdAt", c.user_id as "userId",
  concat_ws(' ', u.first_name, u.last_name) as "user"
`;

export const getComments = async (req, res) => {
  const id = Number(req.params.recipeId);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  try {
    const { rows } = await pool.query(
      `select ${COMMENT_FIELDS}
        from comments c
        join users u on u.id = c.user_id
        where c.recipe_id = $1
        order by c.created_at desc`,
      [id],
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load comments' });
  }
};

export const createComment = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Log in to comment' });
  }

  const id = Number(req.params.recipeId);
  const text = clean(req.body?.text);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  if (!text || text.length > 1000) {
    return res
      .status(400)
      .json({ message: 'Comment must be 1 to 1000 characters' });
  }

  try {
    const { rows } = await pool.query(
      `with c as (
          insert into comments (recipe_id, user_id, text)
          values ($1, $2, $3)
          returning id, text, created_at, user_id
        )
        select ${COMMENT_FIELDS}
        from c
        join users u on u.id = c.user_id`,
      [id, req.session.userId, text],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    console.error(err);
    res.status(500).json({ message: 'Could not post comment' });
  }
};

export const rateRecipe = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Log in to rate' });
  }

  const id = Number(req.params.recipeId);
  const value = Number(req.body?.value);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  if (!Number.isInteger(value) || value < 1 || value > 5) {
    return res.status(400).json({ message: 'Rating must be 1 to 5' });
  }

  try {
    await pool.query(
      `insert into ratings (recipe_id, user_id, value)
        values ($1, $2, $3)
        on conflict (recipe_id, user_id) do update set value = excluded.value`,
      [id, req.session.userId, value],
    );

    const { rows } = await pool.query(`${SELECT_RECIPES} where r.id = $1`, [
      id,
    ]);

    res.json({
      rating: rows[0].rating,
      ratingCount: rows[0].ratingCount,
      myRating: value,
    });
  } catch (err) {
    if (err.code === '23503') {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    console.error(err);
    res.status(500).json({ message: 'Could not save rating' });
  }
};
