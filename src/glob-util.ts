// BROKEN: array of different paths — empty {} in production build
export const arrayGlob = import.meta.glob(
  [
    "./data/group-a/*",
    "./data/group-b/*",
  ],
  { import: "default", query: "?url" }
);

// WORKS: single string path — populated in production build
export const singleGlob = import.meta.glob(
  "./data/group-a/*",
  { import: "default", query: "?url" }
);

// WORKS: array with duplicate of same path — populated in production build
export const dupeArrayGlob = import.meta.glob(
  [
    "./data/group-a/*",
    "./data/group-a/*",
  ],
  { import: "default", query: "?url" }
);
