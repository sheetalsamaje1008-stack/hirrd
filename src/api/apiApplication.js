import supabaseClient, { supabaseUrl } from "@/utils/supabase"

export async function applyToJob(token, jobData) {

  const supabase = await supabaseClient(token)

  const fileName = `resume-${Date.now()}-${jobData.candidate_id}`

  const { error: storageError } = await supabase.storage
    .from("resumes")
    .upload(fileName, jobData.resume)

  if (storageError) {
    console.error(storageError)
    throw new Error("Error uploading Resume")
  }

  const resume = `${supabaseUrl}/storage/v1/object/public/resumes/${fileName}`

  const { data, error } = await supabase
    .from("applications")
    .insert([{ ...jobData, resume }])
    .select()

  if (error) {
    console.error(error)
    throw new Error("Error submitting Application")
  }

  return data
}


export async function updateHiringStatus(token,status,{job_id}) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase.from("applications")
  .update({status})
  .eq("job_id",job_id)
  .select();

  if (error || data.length === 0) {
    console.log("Error updating hiring staus in applications:", error);
    return [];
  }

  return data;
}
export async function getapplication(token,{user_id}) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase.from("applications") 
  .select("*,job:jobs(*,company:companies(name))")
  .eq("candidate_id",user_id)
  

  if (error || data.length === 0) {
    console.log("Error   in appload applications:", error);
    return [];
  }

  return data;
}