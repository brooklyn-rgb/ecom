// lib/types/mongodb.ts
import mongoose from 'mongoose';

export type WithId<T> = T & { _id: mongoose.Types.ObjectId };
export type WithStringId<T> = Omit<T, '_id'> & { _id: string };
export type ObjectId = mongoose.Types.ObjectId | string;