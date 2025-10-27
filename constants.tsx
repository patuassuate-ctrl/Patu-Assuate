
import { Reaction, Story, Post } from './types';

export const APP_TITLE = 'Pick Pulse ♾️';
export const APP_VERSION = 'v24';

export const REACTIONS: Reaction[] = [
  { key: 'laugh', emoji: '😂', label: 'Haha' },
  { key: 'smile', emoji: '😃', label: 'Smile' },
  { key: 'brain', emoji: '🧠', label: 'Brainy' },
  { key: 'heartOrgan', emoji: '🫀', label: 'Real' },
  { key: 'dolphin', emoji: '🐬', label: 'Splash' },
  { key: 'ghost', emoji: '👻', label: 'Boo' },
  { key: 'party', emoji: '🎉', label: 'Party' },
  { key: 'confetti', emoji: '🎊', label: 'Congrats' },
  { key: 'raise', emoji: '🙌', label: 'Hallelujah' },
  { key: 'love', emoji: '😍', label: 'Love' },
  { key: 'broken', emoji: '💔', label: 'Broken' },
  { key: 'clown', emoji: '🤡', label: 'Clown' },
  { key: 'angry', emoji: '🤬', label: 'Angry' },
  { key: 'crazy', emoji: '🤪', label: 'Crazy' },
  { key: 'like', emoji: '👍', label: 'Like' },
  { key: 'dislike', emoji: '👎', label: 'Dislike' },
  { key: 'fire', emoji: '🔥', label: 'Fire' },
  { key: 'heart', emoji: '❤️', label: 'Heart' },
];

export const DEMO_STORIES: Story[] = [
  { id: 's1', user: 'Pat♾️', image: 'https://picsum.photos/300/300?1' },
  { id: 's2', user: 'Ana', image: 'https://picsum.photos/300/300?2' },
  { id: 's3', user: 'Carlos', image: 'https://picsum.photos/300/300?3' },
  { id: 's4', user: 'Marta', image: 'https://picsum.photos/300/300?4' },
  { id: 's5', user: 'João', image: 'https://picsum.photos/300/300?5' },
  { id: 's6', user: 'Bia', image: 'https://picsum.photos/300/300?6' },
  { id: 's7', user: 'Leo', image: 'https://picsum.photos/300/300?7' },
];

export const DEMO_POSTS: Post[] = [
  {
    id: 'p1',
    user: 'Pat♾️',
    avatar: 'https://picsum.photos/80/80?1',
    text: 'Como Barca trata o rival? 🤔 #futebol #debate',
    image: 'https://picsum.photos/800/400?10',
    createdAtText: '11 h',
    reactionsCounts: { laugh: 120, love: 85, fire: 73, heart: 55 },
    comments: [
      { id: 'c1', user: 'He’s Mélvïn', text: 'Yo It was Yamal that did that ...', replies: [{ id: 'r1', user: 'Pat♾️', text: 'Focus on food and forget about football' }] }
    ]
  },
  {
    id: 'p2',
    user: 'Ana',
    avatar: 'https://picsum.photos/80/80?2',
    text: 'Tentando uma nova receita hoje 😋 #cozinha',
    image: 'https://picsum.photos/800/400?20',
    createdAtText: '1 d',
    reactionsCounts: { love: 40, heart: 20 }
  }
];
