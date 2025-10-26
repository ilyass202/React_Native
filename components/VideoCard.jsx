import { ResizeMode, Video } from 'expo-av';
import { Text, View } from 'react-native';
import { icons } from '../constants';

const VideoCard = ({video: {title, thumbnail, video , creator: {username, avatar}}}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <View className="flex-col items-center px-4 mb-14">
        <View className="flex-row gap-3 items-start">
            <View className="justify-center items-center flex-row flex-1">
                <View className="w-[46px] h-[46px] rounded-lg 
               border border-secondary justify-center items-center">
                <Image source={{uri: avatar}}
                className="w-full h-full rounded-lg"
                resizeMode="cover"/>
               </View>
               <View className="flex-1 ml-3 justify-center">
                <Text className="text-gray-100 text-sm font-psemibold"
                numberOfLines={1}>
                    {title}
                </Text>
                <Text className="text-sm text-white"
                numberOfLines={1}
                >{username}</Text>
               </View>
               <View className="pt-2">
                <Image source={icons.menu}
                className="w-10 h-10"
                resizeMode="contain"/>
               </View>
            </View>
        </View>
        {isPlaying ? (
          <Video
          source={{uri: video}}
          className="w-full rounded-xl h-60 mt-7"
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          shouldPlay
          onPlaybackStatusUpdate={({status})=>{
            if(status.didJustFinish){
              setIsPlaying(false);
            }
          }}/>
          
    ):
          (<TouchableOpacity className="w-full h-60 relative justify-center items-center rounded-xl mt-3"
          onPress={()=> setIsPlaying(true)}>
             <Image source={{uri: thumbnail}}
             resizeMode="cover"
             className="w-full h-full  mt-3"/>
             <Image source={icons.play}
             className="absolute w-12 h-12"
             resizeMode="contain"/>
          </TouchableOpacity>)
          }
    </View>
  )
}

export default VideoCard