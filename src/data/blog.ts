export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  description?: string;
  category: string;
  date: string;
  readTime: string;
  author?: string;
  image: string;
  coverImage?: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
}

import { post1 } from "./posts/post-1-buying-guide";
import { post2 } from "./posts/post-2-best-players";
import { post3 } from "./posts/post-3-nba-streaming";
import { post4 } from "./posts/post-4-channel-zapping";
import { post5 } from "./posts/post-5-apple-tv";
import { post6 } from "./posts/post-6-internet-speed";
import { post7 } from "./posts/post-7-firestick-setup";
import { post8 } from "./posts/post-8-sports-streaming";
import { post9 } from "./posts/post-9-black-screen-fix";
import { post10 } from "./posts/post-10-indian-iptv";

export const blogPosts: BlogPost[] = [
  post10,
  post1,
  post2,
  post3,
  post4,
  post5,
  post6,
  post7,
  post8,
  post9,
];
