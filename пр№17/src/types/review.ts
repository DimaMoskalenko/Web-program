export interface Review {
  readonly id: string;
  readonly gameId: string;
  readonly author: string;
  readonly rating: number;
  readonly comment: string;
  readonly createdAt: string;
}
