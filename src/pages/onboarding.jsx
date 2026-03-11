import React from 'react'
import { useEffect } from 'react'
import { Button } from '../components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { BarLoader } from 'react-spinners'

const Onboarding = () => {
  const {isLoaded, user} = useUser()

  const navigate = useNavigate()


  const handleRoleSelection = async (role) => {
    await user
    .update({
      unsafeMetadata:{role},
    })
    .then(()=>{
      
      navigate(role === "candidate" ? "/job-listing" : "/post-job")
    })
    .catch((err)=>{
      console.log(err)
    })

    };

    useEffect(() => {
      if(user?.unsafeMetadata?.role){
        navigate(user.unsafeMetadata.role === "candidate" ? "/job-listing" : "/post-job")

      }
    }, [user])
    
    if(!isLoaded){
      return <BarLoader className='mb-r' width={"100%"} color="#36d7b7" />
    }        

  return (
     <div className="flex flex-col items-center justify-center mt-40">
      <h2 className="gradient-title font-extrabold text-7xl sm:text-8xl tracking-tighter">
        I am a...
      </h2>
      <div className="mt-16 grid grid-cols-2 gap-4 w-full md:px-40">
        <Button
          variant="blue"
          className="h-36 text-2xl"
          onClick={() => handleRoleSelection("candidate")}
        >
          Candidate
        </Button>
        <Button
          variant="destructive"
          className="h-36 text-2xl"
          onClick={() => handleRoleSelection("recruiter")}
        >
          Recruiter
        </Button>
      </div>
    </div>
  )
}

export default Onboarding
