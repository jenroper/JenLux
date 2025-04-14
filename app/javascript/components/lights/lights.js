import React, { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchLights } from './api';
import { Light } from './light';

export const Lights = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.lights);

  useEffect(() => {
    dispatch(fetchLights());
  }, [dispatch])
  
  return (
    <div>
      { data && data.map((light, index) => (
        <div className="card my-3" key={index}>
          <Light light={light} />
        </div>
        ))
      }
    </div>
  )
}