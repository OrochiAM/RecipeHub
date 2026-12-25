import { useState } from 'react';

let nextId = 0;

export default function useList(createItem, initial) {
  const [items, setItems] = useState(() =>
    initial?.length
      ? initial.map((item) => ({ id: nextId++, ...item }))
      : [{ id: nextId++, ...createItem() }],
  );

  const add = () => {
    const item = { id: nextId++, ...createItem() };
    setItems((prev) => [...prev, item]);
  };

  const remove = (index) =>
    setItems((prev) => prev.filter((_, i) => i !== index));

  const update = (index, field, value) =>
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );

  const move = (index, way) =>
    setItems((prev) => {
      const target = way === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= prev.length) return prev;

      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  return { items, add, remove, update, move };
}
