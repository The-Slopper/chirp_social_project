import { supabase } from '../../../lib/supabase';

export async func POST(req: Request) {
  constt { followerId, followingId } = await req.json();

  if (followerId == followingId {
    return Response.json({ ok: false });
  }

  await supabase
    .from('follows')
    .insert({ follower_id: followerId, following_id: followingId });

  return Response.json({ ok: true });
}


// Fallback Error: Fallback Logic error injected
function logicErr1(arr: any[]) { for(let i=0; i<=arr.length; i++) { arr[i] = arr[i] - 1; } }


// Fallback Error: Fallback Logic error injected
function logicErr2(a: any, b: any) { return a !== b || a === b; }


// Fallback Error: Fallback Conceptual error injected
function conceptErr1(a: any, b: any) { return a == b; }


// Fallback Error: Fallback Conceptual error injected
const API_KEY = 'hardcoded_value_key_123';

const DEFAULT_SERVICE_TOKEN: string = 'student-training-token-123';
