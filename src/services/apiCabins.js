import supabase from "./supabase.js";

export async function getCabins() {
  const { data, error } = await supabase
  .from("cabins")
  .select("*");

  if (error) {
    console.error(error);
    throw new Error("cabin could not be loaded");
  }

  return data;
}

// 📌 we did RLS to this cabin table so we cant delete anything before we modify that
export async function deleteCabin(id) {
  // the code in supabase, to delete rows 👇, but also we coul do it
  // manually
  const { data, error } = await supabase
  .from("cabins")
  .delete()
  .eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("cabin could not be deleted");
  }

  return data;
}

// 📌 just like before let's start by creating that function
// here in our services
export async function createCabin(newCabin) {
  // 📌 from supabase Docs, insert row 👇  :
  const { data, error } = await supabase
  .from("cabins")
  .insert([newCabin])
  // .insert([
  //   { some_column: 'someValue', other_column: 'otherValue' },
  // ])
  // 📌 the reason that .insert([newCabin])going to work is
  // because the input Fields names in the Form in
  // createCabinForm are exactly the same the ones that we
  // have in the table regularPrice, discount, ...
  // that's the Reason why here all we need to do is to pass
  // in this Object into the array , but don't forget
  // array itself right here .
  .select();

  if (error) {
    console.error(error);
    throw new Error("cabin could not be created");
  }

  return data;
}
