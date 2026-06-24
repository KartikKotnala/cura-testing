import { z } from 'zod';

// Base64 strings for medical images can be 100KB–5MB.
// We validate type/length loosely here; hard size limit is enforced by express.json (20mb).
const base64ImageSchema = z
  .string()
  .max(10_000_000, 'Image too large') // ~7.5MB raw → ~10MB base64
  .optional();

export const inferenceSchema = z.object({
  prompt: z
    .string({ required_error: 'prompt is required' })
    .min(1, 'prompt cannot be empty')
    .max(50_000, 'prompt too long'),            // raised from 8000 → 50000
  context: z
    .object({
      scanType:     z.string().optional(),
      imageBase64:  base64ImageSchema,
    })
    .passthrough()                               // allow extra keys
    .optional(),
});
