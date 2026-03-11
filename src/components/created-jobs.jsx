import { getMyJobs } from '@/api/jobsapi';
import useFetch from '@/hooks/use-fetch';
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import JobCard from './ui/job-card';
import { BarLoader } from 'react-spinners';

const CreatedJobs = () => {

  const {user,isLoaded} = useUser();

  if(!isLoaded){
    return <BarLoader className='mb-4' width={"100%"} color='#36b7d7'/>
  }

  const {fn:fnjobs,data:jobs,loading:loadingjobs} = useFetch(getMyJobs,{
    recruiter_id : user.id,
  });

    useEffect (() => {
      fnjobs()   
    }, [isLoaded])


  return (
    <div>
      {loadingjobs ? (
        <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
      ) : (
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs?.length ? (
            jobs.map((job) => {
              return (
                <JobCard
                  key={job.id}
                  job={job}
                  onSavedJob={fnjobs}
                  isMyJob={true}
                />
              );
            })
          ) : (
            <div>No Jobs Found 😢</div>
          )}
        </div>
      )}
    </div>
  )
    
}

export default CreatedJobs
