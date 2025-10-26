import { useState } from 'react'
import { Text, View } from 'react-native'
import { FlatList, Image, RefreshControl } from 'react-native-web'
import EmptyState from '../../components/EmptyState'
import SearchInput from '../../components/SearchInput'
import Trending from '../../components/Trending'
import VideoCard from '../../components/VideoCard'
import { images } from '../../constants'
import { getAllPost } from '../lib/appWrite'
import useappWrite from '../lib/useappWrite'
const Home = () => {
  const [refreshing, setRefreshing] = useState(false)
  const {data: posts, refresData} = useappWrite(getAllPost);
  onRefreshing = async ()=>{
    setRefreshing(true);
    await refresData();
    setRefreshing(false);
  }
  const {data: trending} = useappWrite(getTrendingPosts);
  return (
    <SafeAreaView className="bg-primary h-full">
      <FlatList
      data={[{id: 1}]}
      keyExtractor= {({item})=>item.$id}
      renderItem = {({item})=>(
        <VideoCard video={item}/>
      )}
      ListHeaderComponent={()=>(
        <View className="my-6 px-4 space-y-6">
          <View className="justify-between items-start flex-row mb-6">
            <View>
              <Text className="text-sm text-gray-100 font-psemibold">
                Hey you there
              </Text>
            </View>
            <View>
              <Text className="text-3xl text-gray-100 font-psemibold">
                Jonhatan
              </Text>
            </View>
            <View >
              <Image
              source={images.logSmall}
              resizeMode='contain'
              className="w-9 h-10"></Image>
            </View>
          </View>
          <SearchInput
          placeholder="search for videos"
          />
          <View className="w-full flex-1 pt-5 pb-8">
            <Text className="text-gray text-lg font-pregular mb-3">
              latest video
            </Text>
            <Trending posts= {trending ?? []}/>
          </View>
        </View>
      )}
      ListEmptyComponent={()=>(
        <EmptyState
          title="no Video Founde"
          subtitle="be the First to upload the Videos"
          />
      )}
      refreshControl={<RefreshControl
      refreshing={refreshing} onRefresh={onRefreshing}
      />}
      
      ></FlatList>
    </SafeAreaView>

  )
}

export default Home