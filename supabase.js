
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://oxjaoobphozqnpwtzcup.supabase.co";

const supabaseKey = "sb_publishable_ztv6M1DVfUP5tGYugSZYAg_5W2av2ji";

export const supabase = createClient(supabaseUrl, supabaseKey);
