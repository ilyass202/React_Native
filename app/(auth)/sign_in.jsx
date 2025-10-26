import { Link } from 'expo-router'
import { useState } from 'react'
import { Alert, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView } from 'react-native-web'
import FormField from '../../components/FormField'

const SignIn = () => {
  const [form, setForm] = useState({
    email:'',
    password:''
  })
  const [isSubmiting, setIsSubmiting] = useState(false);
  const submit = async() => {
    if(!form.email || !form.password) return;
    setIsSubmiting(true);
    try {
      const response = await SignIn(form.emmail, form.password);
      // we should make it global state 
      router.replace('/home');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in. Please try again later.');
    }
  }
  return (
    <SafeAreaView
    className="bg-primary h-full">
      <ScrollView>
        <View
        className="max-h-[83vh] justify-center w-full px-4 my-6"
        >
          <Image
          source={images.logo}
          resizeMode="contain"
          className="w-[115px] h-[35px]"/>
            <Text className="text-white text-semibold mt-10 font-psemibold mt-10">
                Log to in Aora app
            </Text>
            <FormField
            title="Email"
            value={form.email}
            handleTextChanged = {(e) =>  setForm({ ...form, email :e})

            }
            othersStyles="mt-7"
            keyboardType="email-adress"
            />
            <FormField
            title="Password"
            value = {form.password}
            handleChangeText={(e)=> setForm({...form, password: e})}
            othersStyles="mt-7"/>
            <customButton 
               title="SignUp"
               containerStyles="mt-7"
               handlePress={submit}
               isLoading={isSubmiting}
               />
               <View className="flex-row gap-2 px-2 justify-center">
                <Text className="text-white text-lg font-psemibold">
                  Don't Have account please
                  <Link href="/sign-up" className='text-secondary text-lg font-psemibold'>
                  Sign Up
                  </Link>
                </Text>
               </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn