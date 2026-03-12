import React, { useEffect } from 'react'
import { getReport, initDB } from '../../db/indexedDB'
import ActionBar from '../../components/ActionBar'

const Home = () => {
  useEffect(() => {
    initDB().then(() => getReport())
  }, [])
  return (
    <div className='flex h-[100dvh] justify-center items-center'>
      <ActionBar />
    </div>
  )
}

export default Home
