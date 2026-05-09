import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Users, TrendingUp, MapPin } from 'lucide-react'
import { platformIcons } from '../assets/assets'

const ListingsCard = ({ listing }) => {
  return (
    <div className='border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md overflow-hidden flex flex-col transition-shadow duration-300'>
        {listing.featured && (
            <div className='bg-gradient-to-r from-pink-500 to-purple-500 text-white text-center text-[10px] font-bold py-1.5 uppercase tracking-widest'>
                Featured
            </div>
        )}
        <div className='p-6 flex flex-col h-full'>
            {/* Header */}
            <div className='flex items-start justify-between mb-5'>
                <div className='flex items-center gap-4'>
                    <div className='shrink-0'>
                        {platformIcons[listing.platform]}
                    </div>
                    <div>
                        <h3 className='font-medium text-gray-900 text-base md:text-lg leading-tight line-clamp-1' title={listing.title}>{listing.title}</h3>
                        <p className='text-sm text-gray-500 mt-0.5 truncate max-w-[200px] sm:max-w-xs'>@{listing.username} - {listing.platform.charAt(0).toUpperCase() + listing.platform.slice(1)}</p>
                    </div>
                </div>
                {listing.verified && <CheckCircle className='text-green-500 size-5 shrink-0' strokeWidth={2} />}
            </div>

            {/* Stats */}
            <div className='flex flex-wrap items-center gap-x-16 gap-y-3 text-sm text-gray-700 mb-5'>
                <div className='flex items-center gap-2'>
                    <Users className='size-5 text-gray-400' />
                    <div>
                        <span className='font-medium text-lg text-gray-900'>{listing.followers_count.toLocaleString()}</span>
                        <span className='text-sm text-gray-500 ml-1.5'>followers</span>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <TrendingUp className='size-5 text-gray-400' />
                    <div>
                        <span className='font-medium text-lg text-gray-900'>{listing.engagement_rate}</span>
                        <span className='text-sm text-gray-500 ml-1.5'>% engagement</span>
                    </div>
                </div>
            </div>

            {/* Tags */}
            <div className='flex flex-wrap items-center gap-4 mb-4'>
                <span className='bg-pink-50 text-pink-500 text-[11px] font-medium px-3 py-1 rounded-full capitalize'>
                    {listing.niche}
                </span>
                <div className='flex items-center gap-1.5 text-sm text-gray-500'>
                    <MapPin className='size-4 text-gray-400' />
                    <span>{listing.country}</span>
                </div>
            </div>

            {/* Description */}
            <p className='text-sm text-gray-500 leading-relaxed line-clamp-2 mb-6'>
                {listing.description}
            </p>

            <hr className='border-gray-100 mb-5' />

            {/* Footer */}
            <div className='flex items-center justify-between mt-auto'>
                <div className='font-medium text-2xl text-gray-900 flex items-baseline gap-1'>
                    ${listing.price.toLocaleString()} <span className='text-xs font-semibold text-gray-400'>USD</span>
                </div>
                <Link to={`/listing/${listing.id}`} className='bg-[#5a4bfa] hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors'>
                    More Details
                </Link>
            </div>
        </div>
    </div>
  )
}

export default ListingsCard
