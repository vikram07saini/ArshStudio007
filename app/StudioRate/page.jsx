import React from 'react'
import RateSection1 from './RateSection1/RateSection1'
import RateSection2 from './RateSection2/page'
import RateSection3 from './RateSection3/RateSection3'
import RateSection4 from './RateSection4/RateSection4'
import RateSection5 from './RateSection5/RateSection5'

const page = async() => {
   await new Promise((resolve) => {
    setTimeout(() => resolve(), 3000)
  })
  return (
    <div>
            <RateSection1/>
            <RateSection2/>
            <RateSection3/>
            <RateSection4/>
            <RateSection5/>
    </div>
  )
}

export default page