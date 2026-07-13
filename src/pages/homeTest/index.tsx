//This code renders the fetching of jobListings in a single page using axios and typescript
import { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom"

  // 'https://api.joinrise.io/api/v1/jobs/public?limit=20&sortedBy=createdAt&sort=des&page=1'  
interface Owner{
  companyName: string;
  photo:string;
  sector:string;
  rating:string;
}
interface JobItem{
  _id:string;
  title:string;
  type:string;
  locationAddress:string;
  department:string;
  owner:Owner;
}
interface ApiResponse{
  success:boolean;
  result:{
    count:number;
    jobs: JobItem[];
  };
}

const Home = () =>{
  const [data, setData] = useState<ApiResponse | null>(null);  

  useEffect(() => {
      const fetchJobs = async () => {
      try{
        const response = await axios.get<ApiResponse>("../../../data2.json");
        //const response = await axios.get<ApiResponse>("https://api.joinrise.io/api/v1/jobs/public?page=1&limit=20&sort=asc&sortedBy=createdAt&includeDescription=true&isTrending=true");
        setData(response.data);
      } catch (error){
        console.error("Error fetching Jobs: ", error);
      }
  };
  fetchJobs();
},[]);
// console.log(fetchJobs);

return(
  <div className="w-full p-20">
    <nav>
        <Link to="/">Home</Link>
        <Link to="/job">Jobs</Link>
    </nav>
    <h2>Job openings ({data?.result.count || 0})</h2>
    <div>
      {data?.result.jobs.map((job)=>(
        <div key={job._id}>
          <div>
            <img src={job.owner.photo} alt="{job.owner.companyName}"/>
            <div>
              <h3>{job.title}</h3>
              <p>{job.owner.companyName} -- {job.owner.rating}</p>
            </div>
          </div>
          <div>
            <p>{job.locationAddress}</p>
            <p>{job.department}</p>
            <p>{job.seniority}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};
export default Home;