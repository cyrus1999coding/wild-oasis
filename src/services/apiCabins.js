import supabase from "./supabase.js";

export async function getCabins() {

  const {data, error} = await supabase
  .from('cabins')
  .select('*')

  if (error) {
    console.error(error)
    throw new Error("cabins could not be loaded")
  }

  return data;
}
// 📌 we did RLS to this cabin table so we cant delete anything before we
// modift that
export async function deleteCabin (id){
  // the code in supdabase, to delete rows 👇, but also we coul do it
  // manually
  const {data, error } = await supabase
  .from('cabins')
  .delete()
  .eq('id', id)

  if (error) {
    console.error(error)
    throw new Error("cabins could not be deleted")
  }

  return data;
}

