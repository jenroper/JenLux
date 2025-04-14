import { createSlice } from '@reduxjs/toolkit'
import { fetchLights, fetchLight } from './api'

// const upsertServiceData = (serviceMap, serviceData) => {
//     serviceMap.set(serviceData.id, {...serviceMap.get(serviceData.id), ...serviceData });
// }

export const lightsSlice = createSlice({
    name: 'lights',
    initialState: {
        data: [],
        loading: false,
        error: [],
        lightServiceData: {}
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchLights.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLights.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.data;
            })
            .addCase(fetchLights.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.errors;
            })
            .addCase(fetchLight.pending, (state, action) => {
                console.log("loading action", action)
                // state.loading = true;
                // state.error = null;
                // upsertServiceData(state.lightServiceData, {
                //     id: action.meta.arg,
                //     loading: true,
                //     error: null
                // })
                state.lightServiceData = {
                    ...state.lightServiceData,
                    [action.meta.arg]: {
                        ...state.lightServiceData[action.meta.arg],
                        loading: true,
                        error: null
                    }
                }
            })
            .addCase(fetchLight.fulfilled, (state, action) => {
                console.log("fulfilled action", action)
                // state.loading = false;
                // state.serviceData = action.payload.data;
                // upsertServiceData(state.lightServiceData, {
                //     id: action.meta.arg,
                //     loading: false,
                //     data: action.payload.data[0]
                // })
                state.lightServiceData = {
                    ...state.lightServiceData,
                    [action.meta.arg]: {
                        ...state.lightServiceData[action.meta.arg],
                        loading: false,
                        data: action.payload.data[0]
                    }
                }
            })
            .addCase(fetchLight.rejected, (state, action) => {
                // state.loading = true;
                // state.error = action.payload.errors;
                // upsertServiceData(state.lightServiceData, {
                //     id: action.meta.arg,
                //     loading: false,
                //     error: action.payload.errors
                // })
                state.lightServiceData = {
                    ...state.lightServiceData,
                    [action.meta.arg]: {
                        ...state.lightServiceData[action.meta.arg],
                        loading: false,
                        error: action.payload.errors
                    }
                }
            })
    }
})

// export const { setLights } = lightsSlice.actions
export default lightsSlice.reducer