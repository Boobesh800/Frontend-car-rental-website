import React, { useState, useEffect } from 'react';

export default function Adminpage() {
  const [bookedCars, setBookedCars] = useState([]);

  useEffect(() => {
    const storedCars = JSON.parse(localStorage.getItem('bookedCars')) || [];
    setBookedCars(storedCars);
  }, []);

  return (
    <div>
      <h1>Admin</h1>

      {bookedCars.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookedCars.map((c, index) => (
          <div key={index} style={{ margin: "5px", padding: "5px", border: "1px solid gray" }}>
            <p>User Name: {c[0].name}</p>
            <p>Email: {c[0].email}</p>
            <p>Car ID: {c.carId}</p>
            <p>Car Name: {c.carName}</p>
            <p>price:{c.price}</p>
          </div>
        ))
      )}
    </div>
  );
}