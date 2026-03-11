import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from './button'
import { useUser } from '@clerk/clerk-react'
import { SignedIn, SignedOut, SignIn, UserButton } from '@clerk/clerk-react'
import {BriefcaseBusiness, Heart, PenBox } from "lucide-react"

const Header = () => {
  const [showSignIN, setshowSignIN] = useState(false)
  const {user} = useUser()
  
  const [search,setsearch] = useSearchParams()

  useEffect(()=>{
    if(search.get("sign-in")==="true"){
      setshowSignIN(true)
    }
  },[search])

  const handelOverClick = (e) => {
    if(e.target === e.currentTarget){
      setshowSignIN(false)
      setsearch({})
    }
    }
  return (
    <>
      <nav className='py-4 mr-10 pr-2 flex justify-between items-center'>
        <Link>
          <img src="./hirrd.png" alt="hirrd" className='w-50' />
        </Link>

        <SignedOut>
          <Button variant="outline" onClick={() => setshowSignIN(true)}>Login</Button>
        </SignedOut>
        {/* Show the user button when the user is signed in */}
        <div className='flex gap-15 lg:20'>

        <SignedIn>
          {user?.unsafeMetadata?.role === "recruiter" && (
            
            
            <Link to={"/post-job"}>
          <Button variant="destructive" className="rounded-full">
            <PenBox className="h-4 w-4 mr-2" />
            Post a Job
          </Button>
          </Link>)}
          <UserButton appearance={{
            elements:{
              avatarBox:"h-15 w-15"
            }
            
          }}>
            <UserButton.MenuItems>
              <UserButton.Link
                label='my-jobs'
                labelIcon={<BriefcaseBusiness className="h-4 w-4 mr-2" />}
                href='/my-jobs'
                />
              <UserButton.Link
                label='saved jobs'
                
                labelIcon={<Heart className="h-4 w-4 mr-2" />}
                href='/saved-jobs'
              />
            </UserButton.MenuItems>

            </UserButton>
        </SignedIn>
                </div>
      </nav>
      {showSignIN && (
        <div onClick={handelOverClick} className="fixed inset-0  flex items-center justify-center bg-opacity-50  ">
          <SignIn
            signUpForceRedirectUrl='/onboarding'
            signUpFallbackRedirectUrl='/onboarding'
          />
        </div>
      )}
    </>
  )
 }


export default Header
