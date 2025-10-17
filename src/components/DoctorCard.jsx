import React from 'react'

export default function DoctorCard({ doctor, onSelect }) {
  return (
    <div className="doctor-card" onClick={() => onSelect?.(doctor)}>
      <img src={doctor.avatar} alt={doctor.name} className="doctor-avatar" />
      <div className="doctor-info">
        <div className="doctor-name">{doctor.name}</div>
        <div className="doctor-specialty">{doctor.specialty}</div>
      </div>
      <div className="doctor-availability">
        {doctor.availability.map(day => (
          <span key={day} className="availability-badge">{day}</span>
        ))}
      </div>
    </div>
  )
}