import { getSavedJobs } from '@/api/jobsapi'
import JobCard from '@/components/ui/job-card'
import useFetch from '@/hooks/use-fetch'
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { BarLoader } from 'react-spinners'

const SavedJob = () => {
  const {user,isLoaded} = useUser();
  const {fn:fnSavedJob,data:savedJobs,loading:loadingSavedJobs} = useFetch(getSavedJobs)

  useEffect(() => {
    
  fnSavedJob()
    
  }, [isLoaded])
  if (!isLoaded || loadingSavedJobs) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }
  
  return (
    
    <div>
      <h1 className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8">
        Saved Jobs
      </h1>

       {loadingSavedJobs === false && (
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedJobs?.length ? (
            savedJobs.map((savedjob) => {
              return <JobCard key={savedjob.id} job={savedjob} savedInit={true} onJobAction={fnSavedJob} />
              
            })
          ) : (
            <p className='text-center text-white mt-4'>No jobs found 😔</p>
            
          )}
        </div>
       )}
    </div>
  )
}

export default SavedJob