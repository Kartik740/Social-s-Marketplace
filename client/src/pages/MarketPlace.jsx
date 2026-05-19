import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FilterIcon, ArrowLeftIcon } from 'lucide-react'
import { dummyListings } from '../assets/assets'
import ListingsCard from '../components/ListingsCard'
import FilterSideBar from '../components/FilterSideBar'

const MarkatePlace = () => {
  const navigate = useNavigate()
  const [showFilterOnPhone, setShowFilterOnPhone] = useState(false)
  const [filters, setFilters] = useState({
    platform: null,
    maxPrice: 100000,
    minFollowers: 0,
    niche: null,
    verified: false,
    monetized: false,
  })

  const featuredListings = dummyListings.filter((listing) => {return true})
  
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
      <div className='flex items-center justify-between text-slate-500'>
          <button onClick={() => {navigate('/'); scrollTo(0,0)}} className='flex items-center gap-2 py-5'>
            <ArrowLeftIcon className='size-4' />
            Back to Home
          </button>
          <button onClick={() => setShowFilterOnPhone(!showFilterOnPhone)} className='flex sm:hidden items-center gap-2 py-5'>
            <FilterIcon className='size-4' />
            Filters
          </button>
      </div>
      <div className='relative flex items-start justify-between gap-8 pb-8'>
        <FilterSideBar showFilterOnPhone={showFilterOnPhone} setShowFilterOnPhone={setShowFilterOnPhone} filters={filters} setFilters={setFilters}/>
        <div className='flex-1 grid xl:grid-cols-2 gap-4'>
          {featuredListings.sort((a,b) => a.featured ? -1 : b.featured ? 1 : 0).map(listing => (
                <ListingsCard key={listing.id} listing={listing} />
            ))}
        </div>
      </div>
      
    </div>
  )
}

export default MarkatePlace