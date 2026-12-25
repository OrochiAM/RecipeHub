import { useEffect, useState } from 'react';

const TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 4 * 1024 * 1024;

export default function ImageInput({
  name = 'image',
  label = 'Image:',
  initialUrl,
}) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(initialUrl || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!image) return setPreview(initialUrl || '');

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image, initialUrl]);

  const handleChange = (e) => {
    const file = e.target.files[0] ?? null;

    if (file && (!TYPES.includes(file.type) || file.size > MAX_SIZE)) {
      e.target.value = '';
      setImage(null);
      setError(
        file.size > MAX_SIZE
          ? 'Image must be under 4 MB'
          : 'Image must be JPG, PNG or WebP',
      );
      return;
    }

    setError('');
    setImage(file);
  };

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
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </label>
  );
}
