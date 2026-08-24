import mongoose, { Schema, Document } from 'mongoose';

export interface IHistory extends Document {
  userId: string;
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  progressSeconds: number;
  durationSeconds: number;
  completed: boolean;
  updatedAt: Date;
  createdAt: Date;
}

const HistorySchema = new Schema<IHistory>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    mediaId: {
      type: Schema.Types.Mixed,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ['movie', 'tv'],
      default: 'movie',
    },
    title: {
      type: String,
      required: true,
    },
    posterPath: {
      type: String,
      default: null,
    },
    backdropPath: {
      type: String,
      default: null,
    },
    progressSeconds: {
      type: Number,
      default: 0,
    },
    durationSeconds: {
      type: Number,
      default: 0,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

HistorySchema.index({ userId: 1, mediaId: 1, mediaType: 1 }, { unique: true });

export default mongoose.models.History || mongoose.model<IHistory>('History', HistorySchema);
