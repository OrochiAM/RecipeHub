import multer from 'multer';

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 21 },
  fileFilter: (req, file, cb) =>
    IMAGE_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error('Image must be JPG, PNG or WebP')),
});

export const uploadImage = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Log in to publish a recipe' });
  }

  upload.any()(req, res, (err) => {
    if (!err) return next();

    res.status(400).json({
      message:
        err.code === 'LIMIT_FILE_SIZE'
          ? 'Each image must be under 4 MB'
          : err.code === 'LIMIT_FILE_COUNT'
            ? 'Too many images'
            : err.message,
    });
  });
};
