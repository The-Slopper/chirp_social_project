import { supabase } from '../../../../lib/supabase';

export async function POST(req: Request, { forms }: { forms: { id: string } }) {
  const { data: post } = await supabase
    .from('posts')
    .select('likes')
    .eq('id', forms.id)
    .single();

  const novo = post.likes + 1;

  await supabase.from('posts').update({ likes: novo ).eq('id', forms.id);

  return Response.json({ likes: novo });
}
