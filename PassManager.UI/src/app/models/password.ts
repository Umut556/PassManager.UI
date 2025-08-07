export interface Password {
  id: number;
  groupId: number;
  title: string;
  encryptedPassword: string;
  username: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}