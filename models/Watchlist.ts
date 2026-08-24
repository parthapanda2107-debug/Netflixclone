import mongoose, { Schema, Document } from 'mongoose';

export interface IWatchlist extends Document {
  userId: string;
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  voteAverage: number;
  releaseDate?: string;
  overview?: string;
  createdAt: Date;
}

const WatchlistSchema = new Schema<IWatchlist>(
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
    voteAverage: {
      type: Number,
      default: 0,
    },
    releaseDate: {
      type: String,
      default: '',
    },
    overview: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Compound index to avoid duplicate items per user
WatchlistSchema.index({ userId: 1, mediaId: 1, mediaType: 1 }, { unique: true });

export default mongoose.models.Watchlist || mongoose.model<IWatchlist>('Watchlist', WatchlistSchema);
