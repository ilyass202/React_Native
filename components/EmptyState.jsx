import { router } from 'expo-router'
import { View } from 'react-native'
import { Image, Text } from 'react-native-web'
import { images } from '../constants'

const EmptyState = ({title, subtitle}) => {
  return (
    <View className="justify-center items-center px-4">
        <Image source={images.empty} className="w-[270px] h-[210px]"/>
        <Text className="text-center text-gray-100 text-2xl font-pmedium">
            {title}
        </Text>
        <Text className="text-sm font-psemibold mt-2">
            {subtitle}
        </Text>
        <customButton
        title="create video"
        handlePress={()=> router.push("/create")}
        containerStyles="w-full my-5"
        />
    </View>
  )
}

export default EmptyState