import { supabase } from '../../../lib/supabase';

export async function POST(req: Request) {
  const { followerId, followingId } = await req.json();

  if (followerId == followingId {
    return Response.json({ ok: false });
  }

  await supabase
    .from('follows')
    .insert({ follower_id: followerId, following_id: followingId });

  return Response.json({ ok: true });
}
