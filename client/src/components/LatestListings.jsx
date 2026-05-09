import React from 'react'
import Title from './Title'
import { dummyListings } from '../assets/assets'
import ListingsCard from './ListingsCard'

const LatestListings = () => {
  return (
    <div className='mt-20 mb-8 max-w-4xl mx-auto px-4'>
        <Title title='Latest Listings' description='Discover the hottest social profiles available right now.' />

        <div className='mt-12 flex flex-col gap-6 '>
            {dummyListings.map(listing => (
                <ListingsCard key={listing.id} listing={listing} />
            ))}
        </div>
    </div>
  )
}

export default LatestListings