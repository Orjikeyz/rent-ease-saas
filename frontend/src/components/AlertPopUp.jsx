
import React, { useEffect } from 'react'
import '../assets/alertPopUp.css'

export default function AlertPopUp({ notification, setNotification }) {

  useEffect(() => {
    if (!notification.show) return

    const isTooManyRequests = notification.message === 'Too many requests. Try again later.'

    const timer = setTimeout(() => {
      setNotification({ show: false, message: '', type: ''})
    }, isTooManyRequests ? 10000 : 4000)

    return () => clearTimeout(timer)

  }, [notification, setNotification])

  const closeNotification = () => {
    setNotification({ show: false, message: '', type: ''})
  }

  return (
    <div className={`custom-notification ${notification.show ? 'show' : ''} ${notification.type}`}>

      <div className='notification-icon'>
        {notification.type === 'success' ? '✓' : '✕'}
      </div>

      <div className='notification-content'>
        <strong>
          {notification.type === 'success' ? 'Success' : 'Error'}
        </strong>

        <p>{notification.message}</p>
      </div>

      {!(
        notification.message === 'Too many requests. Try again later.'
      ) && (
        <button type='button' className='notification-close' onClick={closeNotification}>×</button>
      )}

    </div>
  )
}
