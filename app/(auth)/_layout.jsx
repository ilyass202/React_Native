import { Stack } from 'expo-router'
import React from 'react'

const AuthLayout = () => {
  return (
    <>
    <Stack>
      <Stack.Screen
      name="sign-in"
      options={{
        headerShown: false
      }}
      />
      <Stack.Screen
      name="sign-up"
      optiosn={{
        headerShown: false
      }}
      />
    </Stack>
    </>
  )
}

export default AuthLayout