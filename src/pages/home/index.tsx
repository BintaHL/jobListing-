import { useEffect, useState } from "react";
import axios from 'axios';
// import { Link } from "react-router-dom"
import Card from "../../ components/Card"

const JobList = () => {
    const [data, setData] = useState<Response | null>(null);
    useEffect(() => {
      const fetchJobs = async () => {
      try{
        const response = await axios.get<Response>("../../../data2.json");
        //const response = await axios.get<ApiResponse>("https://api.joinrise.io/api/v1/jobs/public?page=1&limit=20&sort=asc&sortedBy=createdAt&includeDescription=true&isTrending=true");
        setData(response.data);
      } catch (error){
        console.error("Error fetching Jobs: ", error);
      }
    };
  fetchJobs();
},[]);
    // const [isOpen, setIsOpen] = useState<boolean>(false);
    return(
        <div className="w-full px-20 pt-15 bg-[#e4f4f4]">
            {/* The mobile filter-box */}
            {/* {isOpen && ( */}
                {/* <div className="block md:hidden w-100 h-30 -mt-25 mb-15 rounded-sm bg-white">
                
                </div> */}
            {/* )} */}
            {/* <nav>
                <Link to="/">Home</Link>
                <Link to="/job">Jobs</Link>
            </nav> */}
            {/* <h2>Job openings ({data?.result.count || 0})</h2> */}
            <div className="
            [&>div:first-child]:border-l-4 [&>div:first-child]:border-[#5da5a3]
            [&>div:nth-child(2)]:border-l-4 [&>div:nth-child(2)]:border-[#5da5a3]  
            ">
            {data?.result.jobs.map((jobItem: any)=>(
                <Card key={jobItem._id} job={jobItem} />
            ))}
            </div>
        </div>
    );
    };

export default JobList;