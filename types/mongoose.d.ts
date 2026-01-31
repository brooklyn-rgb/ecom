import { Mongoose } from 'mongoose';

declare global {
  // Use 'var' to ensure it's globally scoped
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}

// Important: export something or leave this empty to treat the file as a module
export {};
