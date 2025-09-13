'use client'

import { useEffect } from "react"
import { Provider, useDispatch } from "react-redux"
import { store } from "@/redux/store"
import { fetchProfile } from "@/redux/slices/profileSlice"

function ReduxInitializer({ children }) {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchProfile())
  }, [dispatch])

  return children
}

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <ReduxInitializer>
        {children}
      </ReduxInitializer>
    </Provider>
  )
}
