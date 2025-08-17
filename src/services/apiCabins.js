import supabase, { supabaseUrl } from "./supabase.js";

// ✅ Fetch all cabins
export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

// ✅ Delete a cabin by ID
export async function deleteCabin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted");
  }

  return data;
}

// ✅ Create a new cabin and upload its image
export async function createCabin(newCabin) {
  // Unique name for image (avoid conflicts)
  const imageName = `${Math.random()}-${newCabin.image.name}`.replace("/", "");

  // Public URL to access image
  const imagePath = `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  // 1. Insert cabin row (with image URL)
  const { data, error } = await supabase
  .from("cabins")
  .insert([{ ...newCabin, image: imagePath }])
  .select();

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be created");
  }

  // 2. Upload actual image file to storage
  const { error: storageError } = await supabase.storage
  .from("cabin-images")
  .upload(imageName, newCabin.image);

  // 3. Roll back cabin if upload failed
  if (storageError) {
    await supabase.from("cabins").delete().eq("id", data[0].id);
    console.error(storageError);
    throw new Error("Image upload failed, cabin not created");
  }

  return data;
}
