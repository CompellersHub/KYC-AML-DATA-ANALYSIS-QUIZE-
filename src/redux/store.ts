import {configureStore} from '@reduxjs/toolkit'
import versionReducer from './dbVersionReducer'


export const store = configureStore({
    reducer: {
        indexdb: versionReducer
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})