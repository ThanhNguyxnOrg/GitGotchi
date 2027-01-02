# Sprite Backup Note (`v3` Blob Engine)

Before replacing the shared rounded-blob silhouette in `src/sprites/core.ts` with distinct per-species `32×32` silhouettes:

- **Git tag snapshot:** `backup/v3-blob-sprites` (commit `8fb4fa4`)
- **How to inspect the old file anytime:**
  ```powershell
  git show backup/v3-blob-sprites:src/sprites/core.ts
  ```
- **How to restore the old blob engine if ever needed:**
  ```powershell
  git checkout backup/v3-blob-sprites -- src/sprites/core.ts
  ```
- **Comparison strategy:** Keep the legacy blob generator isolated as a fallback (`src/sprites/legacy-blob.ts`) so each species can migrate cleanly wave-by-wave and be compared side-by-side (`New` vs `Legacy`) in the Playground before deleting the fallback.
