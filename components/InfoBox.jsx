import { Text
 } from "react-native-web"

const InfoBox = ({title , subtitle, ContainerStyles, titleStyles}) => {
  return (
    <View className={ContainerStyles}>
      <Text className={`text-white text-center font-psemibold ${titleStyles}`}>{title}</Text>
      <Text className={`text-sm text-gray-100 text-center font-pregular ${subtitleStyles}`}>{subtitle}</Text>
    </View>
  )
}

export default InfoBox