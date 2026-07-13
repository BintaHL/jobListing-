  interface Owner{
  companyName: string;
  photo:string;
  sector:string;
  rating:string;
}
interface DescriptionBreakdown{
    oneSentenceJobSummary: string;
    employmentType:string;
    workModel:string;
    SalaryRangeMinYearly:number;
    SalaryRangeMaxYearly:number;
    skillRequirements:string[];
}

interface JobItem{
  _id:string;
  title:string;
  type:string;
  locationAddress:string;
  department:string;
  owner:Owner;
  createdAt:string;
  companyName:string;
  descriptionBreakdown: DescriptionBreakdown;
}
// interface ApiResponse{
//   success:boolean;
//   result:{
//     count:number;
//     jobs: JobItem[];
// }
interface JobCardProps{
    job: JobItem;
};

// const dateStr = "2025-07-03T17:31:42.628Z";
// const dateStr = ({job.createdAt})
// const dateObj = new Date({job.createdAt});
// const day = dateObj.getDate();
// console.log('The number of days')
// console.log(day)

const JobCard: React.FC<JobCardProps> = ({ job }) =>{
    // dateStr = new Date(job.createdAt.getUTCDate())
    // dateStr = job.createdAt
    {/* Date conversion */}
    function convertDateToDays(dateStr: string):number {
        const [year, month, day] = dateStr.split('-');
        const formattedDate = `${month}-${day}-${year}`
        const date = new Date(formattedDate);

        const ms = date.getTime();
        // convert milliseconds to days (24/60/60/1000)
        const msInADay = 24 * 60 * 60 * 1000;
        const totalDays = Math.floor(ms/msInADay);

        return totalDays;    
    }
    // const dateStr = (createdAt)
    const dateStr = "03/07/2025";
    const days = convertDateToDays(dateStr);
    const daysFormat = days.toLocaleString();
    console.log(daysFormat); 
    console.log("Job was created at : " + dateStr)
    // console.log(job.createdAt)
       
    const skills = job?.descriptionBreakdown?.skillRequirements;
    // const skillsTrim = skills.trimStart();
    const items = job?.owner?.sector;

    return(
        <div className="bg-white rounded-xl shadow-lg">
            {/* <div className="card mobile-filter-card block h-25 bg-[red] mb-20 md:hidden transform -translate-y-30 md:translate-y-0 ">
                        <p>Mobile Filter</p>
                    </div> */}
            {/*  */}
        {/* [&>div:nth-child(-n+2)]:border-l-4 [&>div:nth-child(-n+2)]:border-[#5da5a3] */}
            <div key={job._id} className="#ffffff mb-15 w-full md:w-[80vw] md:mb-5 p-2">
                
                <div className="flex flex-col md:flex-row justify-between p-3 ">
                    
                    <div className="">
                        <div className="flex flex-col md:flex-row justify-between">
                            <div className="transform -translate-y-23 md:translate-y-0 pb-5">
                                <img src={job.owner.photo} alt="{job.owner.companyName}" className="bg-[#74aca8] w-20 h-20 rounded-full m-10 aspect-square object-cover"/>
                            </div>
                            <div className="items-center flex flex-col transform -translate-y-15 md:translate-y-0">  
                                <div className="flex flex-cols m-2 transform -translate-y-15 md:translate-y-0 w-auto md:pl-20">
                                    <p className="text-[#5baaa7] w-auto ">{job.owner.companyName}</p>
                                    <button className="bg-[#5baaa7] text-white mx-2 py-1 px-3 rounded-3xl text-xs  w-13 h-7">NEW</button>
                                    <button className="bg-black text-white px-3 rounded-3xl text-xs w-20 h-7">FEATURED</button>
                                </div>
                                <div className="transform -translate-y-15 md:translate-y-0 text-left sm:ml-20 w-80 items-start">
                                    <h3 className="font-extrabold text-[#2c3532] pb-2 text-sm">{job.title}</h3>
                                    <p><span className="text-[#c5cccd] text-bold md:text-xs">{job.createdAt} {daysFormat} days</span>
                                    {/* <span className="font-semibold text-[#c5cccd] p-2 text-xs"></span> */}
                                    <span className="p-2 text-[#c5cccd] text-bold md:text-xs">{job.locationAddress}</span>
                                    </p>
                                </div>
                            </div>
                            <hr className="block md:hidden border-t border-slate-[#d3d9d8] my-1  mt-6 min-w-full mx-auto transform -translate-y-25 md:translate-y-0" />
                            <div className="flex flex-col md:flex-row w-full p-4">
                                <div className="flex-1">
                                {/* <p>{job.department}</p> */}
                                {/* <p><span className="text-[#c5cccd] text-xs">{job.createdAt}</span>
                                <span className="p-2 text-[#c5cccd] text-xs">{job.locationAddress}</span></p> */}
                                {/* <span className="font-extrabold pr-2">{job.type}</span> */}    
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="my-auto transform -translate-y-25 md:translate-y-0">
                        <div className="sm:flex-cols flex-wrap">
                            {/* <h3 className="px-auto">{job.skillRequirements}</h3> */}
                            
                            <div className="mb-2 bg-[#eff6f6] min-w-auto pl-3">
                                <span className="text-[#74aca8] px-2 rounded-xl mr-3 my-3 text-bold md:text-xs">{items && <div>{items}</div>}</span> 
                            {/* <ul className="text-red">{job.descriptionBreakdown.skillRequirements.map((skill, index)=>(
                                    <li key={index}>{skill}</li>
                                ))}</ul> */}
                            {/* <span className="bg-[#ebf9f4] text-[#74aca8] px-2.5 py-1.5 rounded-xl mr-3">{job.descriptionBreakdown.skillRequirements}</span> */}
                            {/* <span className="p-2">{job.owner.companyName}</span> */}
                            {/* <span className="bg-[#ebf9f4] text-[#74aca8] px-2.5 py-1.5 rounded-xl mr-3">{job.descriptionBreakdown.oneSentenceJobSummary}</span> */}
                            {/* <span className="text-red">{job.descriptionBreakdown.skillRequirements.map((skill, index)=>(
                                    <li key={index}>{skill}</li>
                                ))}</span> */}
                            {/* <span className="bg-[#ebf9f4] text-[#74aca8] px-2.5 py-1.5 rounded-xl mr-3">{job.owner.rating}</span> */}

                            </div>
                            <p className="text-[#74aca8] px-2.5 py-2] line-clamp-5 text-bold md:text-xs">{skills && skills.map((skill, index)=> (
                                <span key={index}>{skill?.trimStart()}</span>
                            ))}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobCard;