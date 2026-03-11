import React, {useState ,useEffect} from 'react'
import { Card, CardHeader,CardTitle,CardContent,CardFooter } from './card'
import { Heart, MapPinIcon, Trash2Icon } from 'lucide-react'
import { useUser } from '@clerk/clerk-react'
import { Button } from './button'
import { Link } from 'react-router-dom'
import useFetch from '@/hooks/use-fetch'
import { deltejob, saveJob } from '@/api/jobsapi'
import { BarLoader } from 'react-spinners'


const JobCard = ({
    job,
    isMyJob = false,
    savedInit = false,
    onSavedJob = () => {},

}) => {
  const [saved, setsaved] = useState(savedInit)

  const { fn: fnsavedJobs, data: savedJobs, loading: loadingSavedJobs } = useFetch(saveJob, {
   alreadySaved : saved,
  })

  
  
  const {user} = useUser()

  useEffect(()=>{
    if(saved !== undefined) {
      setsaved(savedInit)
    }
  }, [savedInit])

  const { fn: fndeletejob, loading: loadingdeltejob } = useFetch(deltejob, {
   job_id:job.id,
  })

  const handleDelete = async()=>{
    await fndeletejob()
    onSavedJob()
  }
  

  const handlesavedJobs = async () => {
      await fnsavedJobs({
        user_id: user.id,
        job_id: job.id,
      })
      setsaved(!saved)
      onSavedJob();
  }


  return (
    <div>
      <Card className="flex flex-col">
        {loadingdeltejob && <BarLoader className='mb-4' width={"100%"} color='#36b7d7'/> }
        <CardHeader>
        <CardTitle className="flex  justify-between items-center font-bold">
          {job.title}
          {isMyJob && (
            <Trash2Icon
              fill="red"
              size={18}
              className="text-red-300 cursor-pointer"
              onClick={handleDelete}
            />
          )}
        </CardTitle>
      </CardHeader>

       <CardContent className="flex flex-col gap-4 flex-1 ">

          <div className="flex justify-between">
          {job.company && <img src={job.company.logo_url} className="h-6" />}
          <div className="flex gap-2 items-center">
            <MapPinIcon size={15} /> {job.location}
          </div>
        </div>
        <hr />
        {job.description?.substring(0, job.description.indexOf("."))}.
       </CardContent>

       <CardFooter className="flex gap-2">
         <Link to={`/jobs/${job.id}`} className="flex-1">
          <Button variant="secondary" className="w-full">
            More Details
          </Button>
        </Link>

        {!isMyJob && (
          <Button
            variant="outline"
            className="w-15"
            onClick={handlesavedJobs}
            disabled={loadingSavedJobs}
            >
              {saved?  (

                <Heart size={20} fill="red" stroke="red" />
              ):(
                <Heart size={20} />
              )}

            </Button>
        )}
       </CardFooter>
      </Card>
    </div>
  )
}

export default JobCard
