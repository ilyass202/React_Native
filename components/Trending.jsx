import { ResizeMode, Video } from 'expo-av'
import * as Animatable from 'react-native-animatable'
import { FlatList, ImageBackground } from 'react-native-web'

const diplayedVideo = ({activeItem, Item}) => {
  const zoomIn ={
    0: {
      scale: 0.9
    },
  1:{
    scale: 1.1
  }
}
  const zoomOut={
    0: {
      scale: 1
    },
    1: {
      scale: 0.9
    }
  }
  const [playing, setPlaying] = useState(false);
  return (
    <Animatable.View
    className="mr-4"
    animation={activeItem.$id === Item.$id ? zoomIn : zoomOut}>
    duration = {500}       
    {
    playing ? (
     <Video
     source={{uri: Item.video}}
     className="w-52 h-52 rounded-[35px] mt-3 bg-white/10"
     resizeMode={ResizeMode.CONTAIN}
     useNativeControls
     shouldPlay
     onPlaybackStatusUpdate={(status)=>{
      if(status.didJustFinish){
        setPlaying(false);
      }
     }}
     />
    ):
    (
      <TouchableOpacity className="relative justify-center items-center"
      activeOpacity={0.8}
      onPress={()=> setPlaying(true)}>
        <ImageBackground source={{uri: Item.thumbnail}}
        className="overflow-hidden w-52 h-72 my-5 shadow-lg shadow-black/40 rounded"
        resizeMode="cover"/>
        <Image source={icons.play}
        className="absolute w-12 h-12"
        resizeMode="contain"/>
      </TouchableOpacity>
    )
  }
  </Animatable.View>
  )
}

const Trending = ({posts}) => {
  const viewbale = ({viewableItems})=>{
    if(viewableItems.length > 0){
      setActive(viwableItems[0].key)
  }
}
  const [active, setActive] = useState(posts[0].key);
  return (
    <FlatList
    data={posts}
    keyExtractor={(item)=>item.$id}
    renderItem={({item})=>(
        <diplayedVideo 
        activeItem ={active}
        item ={item}/>
    )}
    horizontal
    onViewableItemsChanged={viewbale}
    viewabilityConfig={{
      itemVisiblePercentThreshold: 70
    }}
    contentOffset={{x: 70}}
    />
  
  )
}

export default Trending