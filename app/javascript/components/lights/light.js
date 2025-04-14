import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchLight } from './api';

export const Light = ({light}) => {
  const serviceId = light.services[0].rid;
  if (serviceId !== "fff3a06b-b432-410f-9d62-306cb0045e52") return null

  const dispatch = useDispatch();
  const { lightServiceData } = useSelector((state) => state.lights);
  // const serviceId = light.services[0].rid;
  const lightService = lightServiceData[serviceId];

  const on = false || lightService?.data?.on?.on;

  if (serviceId === "fff3a06b-b432-410f-9d62-306cb0045e52") {
    console.log("light", light)
    console.log("lightServiceData", lightServiceData)
    console.log("lightService", lightService)
    console.log("on", on)
  }

  useEffect(() => {
    dispatch(fetchLight(serviceId));
  }, [dispatch, serviceId])

  return (
    <div className='card-body'>
      {light.metadata.name}
      {lightService?.data && lightService.data?.on?.on.toString()}
      {lightService?.data && lightService.data?.dimming?.brightness}
    </div>
  )
}