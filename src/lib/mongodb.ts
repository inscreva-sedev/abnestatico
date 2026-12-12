import { Db, GridFSBucket, MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'abnestaticodb';

interface GlobalMongoCache {
  clientPromise?: Promise<MongoClient>;
}

const globalForMongo = globalThis as unknown as GlobalMongoCache;

function getMongoUri(): string {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI || '';
  if (!uri) {
    throw new Error('Variável MONGO_URI não configurada no servidor.');
  }
  return uri;
}

function getDbNameFromUri(uri: string): string {
  try {
    const parsed = new URL(uri);
    const dbFromPath = parsed.pathname.replace(/^\//, '').trim();
    return dbFromPath || DEFAULT_DB_NAME;
  } catch {
    return DEFAULT_DB_NAME;
  }
}

export async function getMongoClient(): Promise<MongoClient> {
  if (!globalForMongo.clientPromise) {
    const uri = getMongoUri();
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10_000,
    });
    globalForMongo.clientPromise = client.connect().catch((err) => {
      globalForMongo.clientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo.clientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const uri = getMongoUri();
  const client = await getMongoClient();
  return client.db(getDbNameFromUri(uri));
}

export async function getUploadsBucket(): Promise<GridFSBucket> {
  const db = await getMongoDb();
  return new GridFSBucket(db, { bucketName: 'uploads' });
}
