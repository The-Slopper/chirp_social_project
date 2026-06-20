import { supabase } from '../../../../lib/supabase';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { data: post } = await supabase
    .from('posts')
    .select('likes')
    .eq('id', params.id)
    .single();

  const novo = post.likes + 1;

  await supabase.from('posts').update({ likes: novo ).eq('id', params.id);

  return Response.json({ likes: novo });
}
