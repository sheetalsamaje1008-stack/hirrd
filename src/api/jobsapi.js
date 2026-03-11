import supabaseClient from "@/utils/supabase"

export async function getJobs(token,{location,company_id,search}){
    const supabase = await supabaseClient(token)


    let query = supabase.from("jobs").select(`*,company:companies(name,logo_url),saved:saved-jobs(id)`);

    if(location){
        query = query.eq("location",location)
    }
    if(company_id){
        query=query.eq("company_id",company_id)
    }
    if(search){
        query = query.ilike("title",`%${search}%`)
    }
    const {data,error} = await query

    if(error){
        console.log(error)
        return []
    }
    return data
}
export async function saveJob(token,  saveData,{ alreadySaved }) {
  const supabase = await supabaseClient(token)

  if (alreadySaved) {
    const { data, error } = await supabase
      .from("saved-jobs")
      .delete()
      .eq("job_id", saveData.job_id)

    if (error) {
      console.log("Error deleting saved job:", error)
      return false
    }

    return data
  } else {
    const { data, error } = await supabase
      .from("saved-jobs")
      .insert([saveData])

    if (error) {
      console.log("Error saving job:", error)
      return false
    }

    return data
  }
}

export async function getSingleJob(token, { job_id }) {
  const supabase = await supabaseClient(token);
  let query = supabase
    .from("jobs")
    .select(
      "*, company: companies(name,logo_url), applications: applications(*)"
    )
    .eq("id", job_id)
    .single();

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Job:", error);
    return null;
  }

  return data;
}


export async function updateHiringStatus(token, isOpen,{job_id}) {
  const supabase = await supabaseClient(token);
  const { data, error:hiringerror } = await supabase
    .from("jobs")
    .update({ isOpen })
    .eq("id", job_id)
    .select();

  if (hiringerror) {
    console.log("Error Updating Hiring Status:", hiringerror);
    return null;
  }

  return data;
}

export async function addNewJob(token, jobData) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("jobs")
    .insert([jobData])
    .select();

  if (error) {
    console.error(error);
    throw new Error("Error Creating Job");
  }

  return data;
}
export async function getSavedJobs(token) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("saved-jobs")
    .select("*, job: jobs(*, company: companies(name,logo_url))");

  if (error) {
    console.error("Error fetching Saved Jobs:", error);
    return null;
  }

  return data;
}
export async function getMyJobs(token,{recruiter_id}) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("jobs")
    .select("*, company: companies(name,logo_url)")
    .eq("recruiter_id",recruiter_id);

  if (error) {
    console.error("Error fetching  Jobs:", error);
    return null;
  }

  return data;
}
export async function deltejob(token,{job_id}) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("jobs")
    .delete()
    .eq("id",job_id)
    .select();

  if (error) {
    console.error("Error deleting  Job:", error);
    return null;
  }

  return data;
}

