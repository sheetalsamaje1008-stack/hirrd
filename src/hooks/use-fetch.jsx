import { useState } from "react"
import { useSession } from "@clerk/clerk-react"

const useFetch = (cb, options = {}) => {
const [data, setdata] = useState([])
const [error, seterror] = useState(null)
const [loading, setloading] = useState(false)

const {session} = useSession()

const fn = async (...args) => {
    if(!session) return 

    setloading(true)
    seterror(null)
    try{
        const supabaseAccessToken = await session.getToken({
            template:"supabase"
        })
        const response = await cb(supabaseAccessToken,...args,options)
        setdata(response)
        seterror(null)
    }catch(err){
        seterror(err)
        setdata(null)   
    }
    finally{
        setloading(false)
    }

 }
 return {fn,data,error,loading}
}

export default useFetch