import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const MyAppointments = () => {
  const { backendUrl, token } = useContext(AppContext)
  const [appointments, setAppointments] = useState([])

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return ''
    const dateArray = slotDate.split('_')
    if (dateArray.length !== 3) return slotDate
    const day = dateArray[0]
    const monthIndex = Number(dateArray[1]) - 1
    const year = dateArray[2]
    return `${day} ${months[monthIndex]} ${year}`
  }

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { token },
      })
      if (data.success) {
        setAppointments(data.appointments.reverse())
      } else {
        toast.error(data.message || "Something went wrong")
      }
    } catch (error) {
      console.error(error)
      toast.error("Failed to load appointments")
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { token } }
      )
      if (data.success) {
        toast.success("Appointment Cancelled")
        getUserAppointments()
      } else {
        toast.error(data.message || "Cancel failed")
      }
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong while cancelling")
    }
  }

  useEffect(() => {
    if (token) {
      getUserAppointments()
    }
  }, [token, backendUrl])

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My Appointments</p>
      <div>
        {appointments.length === 0 ? (
          <p className='text-center text-zinc-500 mt-10'>No appointments found.</p>
        ) : (
          appointments.map((item, index) => (
            <div
              className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b'
              key={index}
            >
              <div>
                <img
                  className='w-32 bg-indigo-50 rounded-md object-cover'
                  src={item?.docData?.image || '/default-doctor.png'}
                  alt='Doctor'
                />
              </div>
              <div className='flex-1 text-sm text-zinc-600'>
                <p className='text-neutral-800 font-semibold'>{item?.docData?.name}</p>
                <p>{item?.docData?.speciality || 'N/A'}</p>
                <p className='text-zinc-700 font-medium mt-1'>Address:</p>
                <p className='text-xs'>{item?.docData?.address?.line1 || ''}</p>
                <p className='text-xs'>{item?.docData?.address?.line2 || ''}</p>
                <p className='text-xs mt-1'>
                  <span className='text-sm text-neutral-700 font-medium'>Date & Time:</span>{' '}
                  {slotDateFormat(item?.slotDate)} | {item?.slotTime}
                </p>
              </div>
              <div className='flex flex-col gap-2 justify-end'>
                <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>
                  Pay Online
                </button>
                <button
                  onClick={() => cancelAppointment(item._id)}
                  className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'
                >
                  Cancel Appointment
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default MyAppointments
