
import React from 'react'
import Card from '../template/Card'

const Uber2 = () => {

  const user = [
    {
      "name": "Ride",
      "text": "Go anywhere with Uber. Request a ride, hop in, and go anytime and anywhere.",
      "bottom": "Details",
      "img": "https://mobile-content.uber.com/launch-experience/top_bar_rides_3d.png"
    },
    {
      "name": "Reserve",
      "text": "Reserve your ride in advance so you can relax on the day of your trip.",
      "bottom": "Details",
      "img": "https://mobile-content.uber.com/uber_reserve/reserve_clock.png"
    },
    {
      "name": "Intercity",
      "text": "Get convenient, affordable outstation cabs anytime at your door.",
      "bottom": "Details",
      "img": "https://mobile-content.uber.com/launch-experience/intercity.png"
    },
    {
      "name": "Bike",
      "text": "Get affordable motorbike rides in minutes at your doorstep.",
      "bottom": "Details",
      "img": "https://d1a3f4spazzrp4.cloudfront.net/car-types/haloProductImages/v1.1/Motorcycle.png"
    },

  ]

  return (
    <>
    <h1 className='font-serif px-42 font-bold text-5xl mb-8 mt-12'>Suggestions</h1>
    <div className='grid grid-cols-3 gap-5 px-42'>
      {user.map(function(elem) {
        return <Card 
        name = {elem.name} 
        text = {elem.text} 
        bottom = {elem.bottom} 
        img = {elem.img} />
      })}
    </div>
    </>
  )
}

export default Uber2