import { getJobs } from '@/api/jobsapi'
import useFetch from '@/hooks/use-fetch'
import { useUser } from '@clerk/clerk-react'
import { useState } from 'react'
import React, { useEffect } from 'react'
import { BarLoader } from 'react-spinners'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import JobCard from '@/components/ui/job-card'
import { getCompanies } from '@/api/api_companies'

import { Select,SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { State } from 'country-state-city'



const JobListing = () => {
  const [company_id, setcompany_id] = useState("");

  const [location, setlocation] = useState("");

  const [search, setsearch] = useState("");

  const { isLoaded } = useUser()

  const { fn: fetchJobs, data: jobs, error, loading: loadingJobs } = useFetch(
    getJobs, { location, company_id, search }
  )
  const { fn: fnCompany, data: companies } = useFetch(
    getCompanies
  )

  useEffect(() => {
    if (isLoaded) {
      console.log("fetching companies")
      fnCompany()
    }
  }, [isLoaded])

  console.log(companies)

  console.log(jobs)

  useEffect(() => {
    if (isLoaded) {
      fetchJobs()
    }
  }, [isLoaded, location, company_id, search])

  const handleSearch = (e) => {
    e.preventDefault()
    const formdata = new FormData(e.target)
    let query = formdata.get("search-query")
      if(query){
        setsearch(query)
      }
    
  }
  const clearFilters = () => {
    setlocation("")
    setcompany_id("")
    setsearch("")
  }

  if (!isLoaded) {
    return <BarLoader className='mb-r' width={"100%"} color="#36d7b7" />
  }

  return (
    <div>
      <h1 className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8">
        Latest Jobs
      </h1>

       <form
        onSubmit={handleSearch}
        className="h-14 flex flex-row w-full gap-2 items-center mb-3"
      >
        <Input
          type="text"
          placeholder="Search Jobs by Title.."
          name="search-query"
          className="h-full flex-1  px-4 text-md"
        />
        <Button type="submit" className="h-full sm:w-28" variant="blue">
          Search
        </Button>
      </form>

          <div className='flex flex-col lg:flex-row gap-2'>
      <Select  value={location} onValueChange={(value)=>setlocation(value)} >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a state" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          
          {State.getStatesOfCountry("IN").map((state)=>{

            return (<SelectItem key={state.isoCode} value={state.name}>{state.name}</SelectItem>
            );
          })
          } 
        </SelectGroup>
      </SelectContent>

    </Select>
      <Select  value={company_id} onValueChange={(value)=>setcompany_id(value)} >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a company" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          
          {companies?.map((company)=>{
            
            return (<SelectItem key={company.id} value={company.id}>{company.name}</SelectItem>
            );
          })
        } 
        </SelectGroup>
      </SelectContent>
    </Select>

    <Button onClick={clearFilters} variant='destructive' className="sm:w-1/2 lg:w-1/4" >Clear Filters  

    </Button>

        </div>


      {loadingJobs && <BarLoader className='mt-4' width={"100%"} color="#36d7b7" />}
      
      {loadingJobs === false && (
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs?.length ? (
            jobs.map((job) => {
              return <JobCard key={job.id} job={job} savedInit={job?.saved?.length > 0} />
              
            })
          ) : (
            <p className='text-center text-white mt-4'>No jobs found 😔</p>
          )}

        </div>
      )}

    </div>
  )
}

export default JobListing