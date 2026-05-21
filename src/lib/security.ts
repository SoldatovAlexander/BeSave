import { Post } from '../types';

export function calculateVerificationStatus(post: Post): 'FAKE' | 'CHECKING' | 'VERIFIED' {
  if (post.title?.toLowerCase().includes('фейк') || post.isVerified === false) {
    return 'FAKE';
  }
  
  if (!post.createdAt) return 'CHECKING';

  const createdDate = post.createdAt?.toDate ? post.createdAt.toDate() : new Date(post.createdAt);
  const now = new Date();
  
  // 90 days monitoring window
  const threeMonthsInMs = 90 * 24 * 60 * 60 * 1000;
  const age = now.getTime() - createdDate.getTime();
  
  if (age < threeMonthsInMs) {
    return 'CHECKING'; // This will now mean "Active Monitoring" in UI
  }
  
  return 'VERIFIED'; // Finally verified after 3 months
}
