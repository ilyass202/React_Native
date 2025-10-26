import { Tabs } from 'expo-router'
import { Text, View } from 'react-native'
import { Image } from 'react-native-web'
import { icons } from '../../constants'
// params to destructure :{color, icon, name, focused}
const TabIcone = ({icone, color, name, focused}) => {
  return(
    <View className="justify-center items-center gap-2">
      <Image source={icone}
      resizeMode = "contain"
      tintColor={color}
      className="w-6 h-6"/>
      <Text className={`${focused? 'font-psemibold': 'font-preregular'} text-xs`} style={{color: color}}>
        {name}
      </Text>
    </View>
  )
}
const TabsLayout = () => {
  return (
    <>
    <Tabs screenOptions={{
      tabBarShowLabel: false,
      tabBarInactiveTintColor: '#CDCDE0',
      tabBarActiveTintColor: '#FFA001',
      tabBarStyle: {
        backgroundColor: '#161622',
        borderTopWidth: 1,
        borderTopColor: '#232533',
        height: '84',
      }
      
    }}>
      <Tabs.Screen name="Home" options={{
        title: 'Home',
        headerShown: false,
        tabBarIcon: ({ color, focused}) => (
          <TabIcone icon={icons.home} color={color} name="Home" focused={focused}/>)
      }}/>
       <Tabs.Screen name="create" options={{
        title: 'Create',
        headerShown: false,
        tabBarIcon: ({ color, focused}) => (
          <TabIcone icon={icons.plus} color={color} name="Create" focused={focused}/>)
      }}/>
       <Tabs.Screen name="Profile" options={{
        title: 'Profile',
        headerShown: false,
        tabBarIcon: ({ color, focused}) => (
          <TabIcone icon={icons.profile} color={color} name="Profile" focused={focused}/>)
      }}/>
    </Tabs>
    </>
  )
}

export default TabsLayout