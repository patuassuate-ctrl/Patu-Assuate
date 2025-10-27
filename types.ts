
export type ReactionKey =
  | 'laugh' | 'smile' | 'brain' | 'heartOrgan' | 'dolphin' | 'ghost'
  | 'party' | 'confetti' | 'raise' | 'love' | 'broken' | 'clown'
  | 'angry' | 'crazy' | 'like' | 'dislike' | 'fire' | 'heart';

export interface Reaction {
  key: ReactionKey;
  emoji: string;
  label?: string;
}

export interface Reply {
  id: string;
  user: string;
  text: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  replies?: Reply[];
}

export interface Post {
  id: string;
  user: string;
  avatar: string;
  text: string;
  image?: string;
  createdAtText: string;
  reactionsCounts: Partial<Record<ReactionKey, number>>;
  comments?: Comment[];
}

export interface Story {
  id: string;
  user: string;
  image: string;
}
