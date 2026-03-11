import { getapplication } from '@/api/apiApplication';
import useFetch from '@/hooks/use-fetch';
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import ApplicationCard from './application-card';
import { BarLoader } from 'react-spinners';

const CreatedApplicaiton = () => {
    const {user} = useUser();
    const {fn:fnApplication,data:applications,loading:loadingApplication} = useFetch(getapplication,{
        user_id:user.id,
    });

    useEffect (() => {
      fnApplication()   
    }, [])
    
    if(loadingApplication) {
        <BarLoader className='mb-4' width={"100%"} color='#36b7d7'/>
    }
  return (
    
    <div className='flex flex-col gap-2'>
      {applications.map((application)=>{
                  return <ApplicationCard 
                  key={application.id} 
                  application={application} 
                  isCandidate ={true} />

                })}
    </div>
  )
}

export default CreatedApplicaiton
