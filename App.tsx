
import React, { useState } from 'react';
import { Post, Story, ReactionKey } from './types';
import { DEMO_STORIES, DEMO_POSTS } from './constants';
import { Header } from './components/Header';
import { StoryBar } from './components/StoryBar';
import { Composer } from './components/Composer';
import { FigureOfWeek } from './components/FigureOfWeek';
import { PostCard } from './components/PostCard';
import { BottomBar } from './components/BottomBar';
import { StoryViewerModal } from './components/StoryViewerModal';

export default function App() {
  const [stories, setStories] = useState<Story[]>(DEMO_STORIES);
  const [posts, setPosts] = useState<Post[]>(DEMO_POSTS);
  const [storyViewer, setStoryViewer] = useState<Story | null>(null);

  const handleCreatePost = (text: string, imageUri?: string) => {
    if (!text || text.trim().length === 0) {
      alert('Please write something before publishing.');
      return;
    }
    const newPost: Post = {
      id: `p${Date.now()}`,
      user: 'You',
      avatar: 'https://picsum.photos/80/80?99',
      text,
      image: imageUri,
      createdAtText: 'Just now',
      reactionsCounts: {}
    };
    setPosts(prev => [newPost, ...prev]);
    alert('Published! Your post has been published in demo mode ✅');
  };

  const handleOpenStory = (story: Story) => {
    setStoryViewer(story);
  };

  const handleReactLocal = (postId: string, reaction: ReactionKey) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const counts = { ...(p.reactionsCounts || {}) };
      counts[reaction] = (counts[reaction] || 0) + 1;
      return { ...p, reactionsCounts: counts };
    }));
  };

  return (
    <div className="min-h-screen bg-[#07061a] text-white font-sans">
      <div className="max-w-2xl mx-auto bg-[#07061a] flex flex-col h-screen">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          <StoryBar stories={stories} onOpen={handleOpenStory} />
          
          <div className="px-3">
            <Composer onCreate={handleCreatePost} />
          </div>

          <FigureOfWeek />

          <div>
            {posts.map(post => (
              <PostCard key={post.id} post={post} onReact={handleReactLocal} />
            ))}
          </div>
        </main>
        
        <BottomBar />
      </div>
      
      <StoryViewerModal story={storyViewer} onClose={() => setStoryViewer(null)} />
    </div>
  );
}
