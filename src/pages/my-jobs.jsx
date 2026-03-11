import CreatedApplicaiton from '@/components/created-application'
import CreatedJobs from '@/components/created-jobs'
import { useUser } from '@clerk/clerk-react'
import React from 'react'

const MyJobs = () => {
  const {user} = useUser()

  return (
    <div>
      <h1 className="gradient-title font-extrabold text-5xl sm:text-7xl text-center pb-8">
        {user?.unsafeMetadata?.role === "candidate" ? 
          `my applications`: `my jobs`
        }
      </h1>
      {user?.unsafeMetadata?.role === "candidate" ? 
          (<div><CreatedApplicaiton /></div> ): (<div><CreatedJobs /></div> )
        }
    </div>
  )
}

export default MyJobs
