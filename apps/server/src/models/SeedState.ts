import { model, Schema } from 'mongoose';

/**
 * When the demo campus was last seeded (a single document with `_id: 'demo'`). It is removed
 * before a seed and written once it finishes, so a half-finished seed never counts as done.
 */
export interface SeedStateDoc {
  _id: string;
  seededAt: Date;
}

const seedStateSchema = new Schema<SeedStateDoc>({
  _id: { type: String, default: 'demo' },
  seededAt: { type: Date, required: true },
});

export const SeedState = model<SeedStateDoc>('SeedState', seedStateSchema);
