import { z } from 'zod';

export const inferenceSchema = z.object({
  prompt: z
    .string({ required_error: 'prompt is required' })
    .min(1, 'prompt cannot be empty')
    .max(8000, 'prompt too long'),
  context: z.record(z.unknown()).optional(),
});
