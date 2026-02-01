import { createSupabaseServerClient } from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";

export default async function TodosPage() {
  const { userId } = await auth();

  if (!userId) {
    return <div>Not signed in</div>;
  }
  console.log("userId from Clerk:", userId);
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("todos")
    .insert({title: "Water plant", user_id: userId});

  if (error) {
    return <pre>{JSON.stringify(error, null, 2)}</pre>;
  }
  const { data: data2, error: error2 } = await supabase
    .from("todos")
    .select("*");

  if (error2) {
    return <pre>{JSON.stringify(error2, null, 2)}</pre>;
  }

  return <pre>{JSON.stringify(data2, null, 2)}</pre>;
}
