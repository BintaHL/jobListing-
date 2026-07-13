import  { useState } from 'react';
import { Job } from '../ components/Card'

interface JobFiltersProps{
    initialJobs:Job[];
}

type FilterType = "All"|"Hybrid"|"Remote"|"Onsite";

const mobile-filter:React.FC<JobFilterProps> = ({ initialJobs }) => {
    const [acctiveFilter, setActiveFilter] = useState<FilterType>('All');
    const filteredJobs = initialJobs.filter((job) =>{
        return job.type.toLowerCase() === acctiveFilter.toLowerCase();
    });
    const filterButtons : FilterType[] = ['All','Hybrid','Remote','Onsite']
    return (
        <div>
        
        </div>
    )
    }

export default mobile-filter;
