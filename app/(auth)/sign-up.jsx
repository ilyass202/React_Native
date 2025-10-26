import { useState } from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView } from 'react-native-web'
import { FormField } from '../../components/FormField'
import { images } from '../../constants'

const SignUp = () => {
  const  [form, setForm] = useState({
    email:'',
    password:'',
    name:''
  })
  const [isSubmiting, setIsSubmiting] = useState(false);
  const submit = async() => {
    if(!form.email || !form.password || !form.name) return;
    setIsSubmiting(true);
    try {
      const result = await createUser(form.email, form.password, form.name);
      router.replace('/home');
    } catch (error) {
      throw new Error('Failed to sign up. Please try again later.')
    }finally{
      setIsSubmiting(false);
    }
  }
  return (
   <SafeAreaView className="bg-primary h-full">
    <ScrollView>
      <View className="w-full max-h-[83vh] justify-center px-4 my-6">
        <Image source={images.logo}
        resizeMode="contain"
        className="w-[115px] h-[35px]"
        />
        <Text className="text-white text-semibold mt-10 font-psemibold mt-10">
          Create an account
        </Text>
        <FormField
        title="name"
        value={form.name}
        handleTextChanged = {(e) => setForm({...form, name: e})
        }
        othersStyles="mt-7"
        />
        <FormField
        title="Email"
        value={form.email}
        handleTextChanged = {(e) => setForm({ ...form, email: e})}
        othersStyles="mt-7"
        keyboardType="email-adress"
        />
        <FormField
        title="Password"
        value={form.password}
        handleTextChanged = {(e) => setForm({ ...form, password: e})}
        othersStyles="mt-7"
        />
        <customButton
        title="SignUp"
        handlePress={submit}
        containerStyles="mt-7"
        isLoading={isSubmiting}
        />
        <View className="flex-row gap-2 px-2 justify-center">
          <Text className="text-white text-lg font-psemibold">
            Already have an account please <Link href="/sign-in" className="text-lg text-secondary font-pregular">sign in</Link>
          </Text>
        </View>
      </View>
    </ScrollView>
   </SafeAreaView>
  )
}

export default SignUp