
import React, { useState } from 'react';
import { Post, ReactionKey } from '../types';
import { REACTIONS } from '../constants';
import { ReactionPickerModal } from './ReactionPickerModal';
import { EllipsisHorizontalIcon, HeartIcon, ChatBubbleIcon, ShareIcon } from './Icons';

interface PostCardProps {
  post: Post;
  onReact: (postId: string, reaction: ReactionKey) => void;
}

const top3Reactions = (counts: Partial<Record<ReactionKey, number>>) => {
  if (!counts) return [];
  return Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([key]) => key as ReactionKey);
};

const ReactionBarInline: React.FC<{
  counts: Partial<Record<ReactionKey, number>>;
  onPressOpen: () => void;
}> = ({ counts, onPressOpen }) => {
  const top = top3Reactions(counts);
  if (top.length === 0) {
    return (
        <button onClick={onPressOpen} className="text-[#bfb8ff] hover:underline text-sm">Like</button>
    );
  }
  return (
    <button onClick={onPressOpen} className="flex items-center">
      <div className="flex -space-x-1">
        {top.map((key) => {
          const reaction = REACTIONS.find(r => r.key === key);
          if (!reaction) return null;
          return (
            <div key={key} className="w-6 h-6 rounded-full bg-[#161428] flex items-center justify-center border-2 border-[#0c0b1a]">
                <span className="text-sm">{reaction.emoji}</span>
            </div>
          );
        })}
      </div>
    </button>
  );
};


export const PostCard: React.FC<PostCardProps> = ({ post, onReact }) => {
  const [modalVisible, setModalVisible] = useState(false);
  
  const totalReactions = Object.values(post.reactionsCounts || {}).reduce((a, b) => a + (b || 0), 0);
  const totalComments = post.comments?.length || 0;

  return (
    <div className="m-3 bg-[#0c0b1a] rounded-xl p-3 border border-[#161028]">
      <div className="flex items-center">
        <img src={post.avatar} alt={post.user} className="w-12 h-12 rounded-full" />
        <div className="ml-2.5 flex-1">
          <p className="text-white font-extrabold">{post.user}</p>
          <p className="text-[#bfb8ff] text-xs">{post.createdAtText}</p>
        </div>
        <button className="text-[#bfb8ff] p-2 rounded-full hover:bg-[#161428]">
          <EllipsisHorizontalIcon className="w-5 h-5" />
        </button>
      </div>

      <p className="text-[#e6e3ff] mt-2">{post.text}</p>
      
      {post.image && <img src={post.image} alt="Post content" className="w-full h-auto max-h-96 object-cover rounded-lg mt-2" />}

      <div className="flex items-center mt-2 text-sm text-[#bfb8ff]">
        <ReactionBarInline counts={post.reactionsCounts} onPressOpen={() => setModalVisible(true)} />
        {(totalReactions > 0 || totalComments > 0) && (
            <span className="ml-3">{totalReactions} Reactions • {totalComments} Comments</span>
        )}
      </div>

      <div className="h-px bg-[#161428] my-2.5" />

      <div className="flex justify-around">
        <button onClick={() => setModalVisible(true)} className="flex items-center text-[#bfb8ff] font-semibold py-2 px-3 rounded-lg hover:bg-[#161428] transition-colors w-full justify-center">
          <HeartIcon className="w-5 h-5" /><span className="ml-2">React</span>
        </button>
        <button className="flex items-center text-[#bfb8ff] font-semibold py-2 px-3 rounded-lg hover:bg-[#161428] transition-colors w-full justify-center">
          <ChatBubbleIcon className="w-5 h-5" /><span className="ml-2">Comment</span>
        </button>
        <button className="flex items-center text-[#bfb8ff] font-semibold py-2 px-3 rounded-lg hover:bg-[#161428] transition-colors w-full justify-center">
          <ShareIcon className="w-5 h-5" /><span className="ml-2">Share</span>
        </button>
      </div>

      {post.comments && post.comments.length > 0 && (
        <div className="mt-2.5 pt-2.5 border-t border-[#161428]">
          {post.comments.map((c) => (
            <div key={c.id} className="mt-2.5 p-2.5 bg-[#07061a] rounded-lg">
              <p className="text-white font-bold text-sm">{c.user}</p>
              <p className="text-[#ddd] mt-1 text-sm">{c.text}</p>
              {c.replies && c.replies.length > 0 && (
                <div className="mt-2 ml-3 border-l-2 border-[#161428] pl-3">
                  {c.replies.map((r) => (
                    <div key={r.id} className="mb-1.5">
                      <p className="text-[#a9a3ef] font-bold text-xs">{r.user}</p>
                      <p className="text-[#ddd] text-xs">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ReactionPickerModal visible={modalVisible} onClose={() => setModalVisible(false)} onSelect={(k) => onReact(post.id, k)} />
    </div>
  );
};
