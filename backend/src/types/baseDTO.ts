export type BaseDTO<Entity> = Omit<Entity, 'id' | 'createdAt' | 'updatedAt'>;
