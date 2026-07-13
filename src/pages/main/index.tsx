//This page fetches from the wine API using axios and typescript
// curl --location 'https://api.joinrise.io/api/v1/jobs/public?limit=20&sortedBy=createdAt&sort=des&page=1'

import { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom"

interface WineType{
  id:number;
  wine:string;
  winery:string;
  rating:{
    average:string;
    reviews:string;
  };
  location:string;
  image:string;
}
const Home = () =>{
  const [fetchData, setFetchData] = useState<WineType[]>([]);
      
  useEffect(() => {
      const getData = async () => {
      try{
        // This fetches the wine api using typescript
        const response = await axios.get("https://api.sampleapis.com/wines/reds");
        setFetchData(response.data);
      } catch (error){
        console.error("Failed to fetch wines: ", error);
      }
  };
  getData();
},[]);
console.log(fetchData);

return(
  <div>
    <nav>
        <Link to="/">Wine Api</Link>
    </nav>
    <ul>
      {fetchData.map((wine)=>(
        <li key={wine.id}><span>{wine.wine}</span>  
        {wine.winery}</li>
      ))}
    </ul>
  </div>
);
};
export default Home;