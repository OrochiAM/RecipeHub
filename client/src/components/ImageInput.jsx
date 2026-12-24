import { useEffect, useState } from 'react';

export default function ImageInput({ name = 'image', label = 'Image:' }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!image) return setPreview('');

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  return (
    <label className="input-label">
      {label}
      <div
        className={`current-image${preview ? ' has-image' : ''}`}
        style={preview ? { backgroundImage: `url(${preview})` } : undefined}
      ></div>
      <input
        type="file"
        name={name}
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0] ?? null)}
      />
    </label>
  );
}
