// AK Ventures — AK ID (Supabase Auth)
// The anon/public key is safe in frontend code; Row Level Security protects data.
// NEVER put the service_role secret key here.
window.AK_SUPABASE_URL = 'https://fsrmjscuayscoiiiiaid.supabase.co';
window.AK_SUPABASE_ANON_KEY = 'sb_publishable_8gZH6LzYw_kiOSUst1lzTg_2x7CB9gy'; // <-- replace with anon/public key from Dashboard > Settings > API

window.akSupabase = window.supabase.createClient(window.AK_SUPABASE_URL, window.AK_SUPABASE_ANON_KEY);

window.akGenerateId = function () {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var id = 'AK-';
  for (var i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
};

// Returns the member profile, creating it on first login if the DB trigger did not.
window.akEnsureProfile = async function (user) {
  var sb = window.akSupabase;
  var res = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (res.data) return res.data;
  if (res.error && res.error.code !== 'PGRST116') throw res.error;
  var name = (user.user_metadata && user.user_metadata.name) || (user.email || '').split('@')[0];
  for (var attempt = 0; attempt < 5; attempt++) {
    var ins = await sb.from('profiles')
      .insert({ id: user.id, ak_id: window.akGenerateId(), name: name, email: user.email })
      .select().single();
    if (ins.data) return ins.data;
    if (ins.error && ins.error.code === '23505') {
      // Unique clash: either the AK ID collided (retry) or the profile already
      // exists (created by trigger/another tab) — re-read before retrying.
      var again = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
      if (again.data) return again.data;
      continue;
    }
    if (ins.error) throw ins.error;
  }
  throw new Error('Could not create your AK ID. Please try again.');
};
