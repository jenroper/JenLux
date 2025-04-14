import { configureStore } from '@reduxjs/toolkit'
import lightsReducer from '../components/lights/slice'

export default configureStore({
    reducer: {
        lights: lightsReducer
    }
})