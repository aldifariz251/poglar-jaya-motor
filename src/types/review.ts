export interface ReviewItem {
  author?: string;
  rating: number;
  text?: string;
}

export interface NormalizedReview {
  author: string;
  rating: number;
  text: string;
}

export interface ReviewsPayload {
  rating: number;
  userRatingCount: number;
  lastUpdated: string;
  reviews: ReviewItem[];
}