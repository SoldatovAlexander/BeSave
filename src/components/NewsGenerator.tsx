import { useEffect, useRef } from 'react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export function NewsGenerator() {
  const isGenerating = useRef(false);

  useEffect(() => {
    const checkAndGenerate = async () => {
      if (isGenerating.current) return;
      
      try {
        console.log("Checking for news updates...");
        const postsRef = collection(db, "posts");
        
        // 1. Check current count
        const countSnapshot = await getDocs(query(postsRef, limit(10)));
        let shouldGenerate = false;
        let countNeeded = 0;

        if (countSnapshot.size < 7) {
          shouldGenerate = true;
          countNeeded = 7 - countSnapshot.size;
          console.log(`Need ${countNeeded} more initial posts.`);
        } else {
          // 2. Check time since last post (Reduced to 6 hours for more frequent updates)
          const latestQ = query(postsRef, orderBy('createdAt', 'desc'), limit(1));
          const snapshot = await getDocs(latestQ);
          
          if (!snapshot.empty) {
            const latestPost = snapshot.docs[0].data();
            if (latestPost.createdAt) {
              const createdAtDate = latestPost.createdAt.toDate();
              const hoursSinceLastPost = (Date.now() - createdAtDate.getTime()) / (1000 * 60 * 60);
              console.log(`Hours since last post: ${hoursSinceLastPost.toFixed(1)}`);
              
              if (hoursSinceLastPost > 6) {
                shouldGenerate = true;
                countNeeded = 1;
              }
            } else {
              // Missing createdAt, force generate
              shouldGenerate = true;
              countNeeded = 1;
            }
          } else {
            // No posts at all
            shouldGenerate = true;
            countNeeded = 7;
          }
        }

        if (shouldGenerate) {
          isGenerating.current = true;
          console.log(`Starting generation of ${countNeeded} posts...`);

          // Fetch existing titles to ensure uniqueness
          const existingPosts = await getDocs(query(postsRef, limit(20)));
          const existingTitles = existingPosts.docs.map(d => d.data().title);

          for (let i = 0; i < countNeeded; i++) {
            try {
              // Trigger server-side full generation pipeline (text + verify + svg)
              const response = await fetch("/api/generate-news-text", { 
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ excludeTitles: existingTitles })
              });
              if (!response.ok) throw new Error("Server generation failed");
              
              const newsData = await response.json();
              
              // Save to Firestore via backend
              const saveResponse = await fetch("/api/save-news", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newsData)
              });
              
              if (!saveResponse.ok) throw new Error("Server save failed");
              console.log("Post generated and saved successfully.");
            } catch (err) {
              console.error("Single post generation failed:", err);
            }
          }
          isGenerating.current = false;
        }
      } catch (error) {
        console.error("News check failed:", error);
        isGenerating.current = false;
      }
    };

    // Run check on mount
    const initialTimeout = setTimeout(checkAndGenerate, 2000);
    
    // Also check every hour while the app is open
    const interval = setInterval(checkAndGenerate, 1000 * 60 * 60);
    
    return () => {
        clearTimeout(initialTimeout);
        clearInterval(interval);
    };
  }, []);

  return null;
}
