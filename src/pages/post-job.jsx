import React, { useEffect } from 'react'
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select,SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { State } from 'country-state-city';
import { useUser } from '@clerk/clerk-react';
import { getCompanies } from '@/api/api_companies';
import { BarLoader } from 'react-spinners';
import useFetch from '@/hooks/use-fetch';
import { Navigate, useNavigate } from 'react-router-dom';
import MDEditor from '@uiw/react-md-editor';
import { Button } from '@/components/ui/button';
import { addNewJob } from '@/api/jobsapi';
import AddCompanyDrawer from '@/components/add-company-drawer';



const schema = z.object({
title: z.string().min(1, { message: "Title is required" }),
description: z.string().min(1, { message: "Description is required" }),
location: z.string().min(1, { message: "Select a location" }),
company_id: z.string().min(1, { message: "Select or Add a new Company" }),
requirements: z.string().min(1, { message: "Requirements are required" }),
});
const PostJob = () => {

 const {isLoaded,user} = useUser()
 const navigate = useNavigate()

 const { fn:fnCompany,data: companies,loading:loadingcompanies } = useFetch(
    getCompanies
  )
  

  useEffect(() => {
    if(isLoaded){fnCompany()}
    
  }, [isLoaded])
  
  const { fn:fnCreateJOb,data: createJobData,loading:loadingCreatedJobs,error:createJobError } = useFetch(
    addNewJob
  )
  const onSubmit =(data)=>{
    fnCreateJOb({
      ...data,
      isOpen:true,
      recruiter_id:user.id,

    })
  }

  useEffect(() => {
    
  if(createJobData?.length >0) navigate("/job-listing");
    
  }, [createJobData])
  
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: { location: "", company_id: "", requirements: "" },
    resolver: zodResolver(schema),
  });

  if(!isLoaded ||loadingcompanies ){
    <BarLoader  className="mb-5" width={"100%"} color='#36b7d7'/>
  }
  if(user?.unsafeMetadata?.role !=="recruiter"){
    <Navigate to={"/job-listing"} />
  }
  return (
    <div>
      <h1 className="gradient-title font-extrabold text-5xl sm:text-7xl text-center pb-8">
        Post a Job
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} 
       className="flex flex-col gap-4 p-4 pb-0"
      >

      <Input
            type="text"
            placeholder="Job Title"
            className="flex-1"
            {...register("title")}
            />
          {errors.title && (
            <p className="text-red-500">{errors.title.message}</p>
          )}
          <hr/>
          <Textarea placeholder="Job Description" {...register("description")} />
        {errors.description && (
          <p className="text-red-500">{errors.description.message}</p>
        )}
         <div className="flex gap-4 items-center">

        <Controller
            name="location"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Job Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {State.getStatesOfCountry("IN").map(({ name }) => (
                      <SelectItem key={name} value={name}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
            <Controller
            name="company_id"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Company">
                    {field.value
                      ? companies?.find((com) => com.id === Number(field.value))
                          ?.name
                      : "Company"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {companies?.map(({ name, id }) => (
                      <SelectItem key={name} value={id}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          <AddCompanyDrawer fetchCompanies={fnCompany} />
            </div>
          {errors.location && (
          <p className="text-red-500">{errors.location.message}</p>
        )}
        {errors.company_id && (
          <p className="text-red-500">{errors.company_id.message}</p>
        )}

        <Controller
            name="requirements"
            control={control}
            render={({ field }) => (<MDEditor value={field.value} onChange={field.onChange}/>
            )}
            />
            {loadingCreatedJobs &&  <BarLoader width={"100%"} color="#36d7b7" />}
            <Button  type="submit" variant="blue" size="lg" className="mt-2">Submit</Button>
          </form>
    </div>
  )
}

export default PostJob
