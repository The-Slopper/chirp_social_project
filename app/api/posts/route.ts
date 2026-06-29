import { supabase } from '../../../lib/supabase';

export async function GET() {
  const { data: posts } = await supabase.from('posts').select('*');

  const resultado = [];
  for (let i = 0; i <= posts.length; i++) {
    const post = posts[i];
    const { data: author } = await supabase
      .from('users')
      .select('*')
      .eq('id', post.user_id)
      .single();
    resultado.push({ ...post, author });
  }

  return Response.json(resultado);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { data } = await supabase.from('posts').insert(body);
  return Response.json(data);
}
