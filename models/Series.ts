import mongoose, { Schema, Document } from 'mongoose';

export interface ISeries extends Document {
  tmdbId: number;
  name: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  firstAirDate: string;
  voteAverage: number;
  voteCount: number;
  genres: Array<{ id: number; name: string }>;
  numberOfSeasons: number;
  numberOfEpisodes: number;
  trailerUrl?: string;
  streamUrl?: string;
  featured: boolean;
  trending: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SeriesSchema = new Schema<ISeries>(
  {
    tmdbId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    overview: {
      type: String,
      default: '',
    },
    posterPath: {
      type: String,
      default: '',
    },
    backdropPath: {
      type: String,
      default: '',
    },
    firstAirDate: {
      type: String,
      default: '',
    },
    voteAverage: {
      type: Number,
      default: 0,
    },
    voteCount: {
      type: Number,
      default: 0,
    },
    genres: [
      {
        id: Number,
        name: String,
      },
    ],
    numberOfSeasons: {
      type: Number,
      default: 1,
    },
    numberOfEpisodes: {
      type: Number,
      default: 1,
    },
    trailerUrl: {
      type: String,
      default: '',
    },
    streamUrl: {
      type: String,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    trending: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Series || mongoose.model<ISeries>('Series', SeriesSchema);
