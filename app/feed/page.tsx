'use client';

import { useState, useEffect } from 'react';

export default function Feed() {
  const [posts, setPosts] = useState<any[]>([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  useEffect(() => {
    fetch('/api/posts')
      .then((r) => r.json())
      .then(setPosts);
  });

  return (
    <div>
      {isAdmin && <button>Moderar</button>}
      {posts.map((p, i) => (
        <div key={i} dangerouslySetInnerHTML={{ __html: p.content }} />
      ))}
    </div>
  );
}
