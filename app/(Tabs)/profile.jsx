import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { FlatList, RefreshControl } from 'react-native-web';
import EmptyState from '../../components/EmptyState';
import InfoBox from '../../components/InfoBox';
import { useGlobalContext } from '../../context/GlobalProvider';
import { getPostsBuUser } from '../../app/lib/appWrite'
import useappWrite from '../../app/lib/useappWrite';
import { signout } from '../../app/lib/appWrite';
const profile = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const {user, setUser,isLoggedIn} = useGlobalContext();
  const {data: userPost, refresh} = useappWrite(() => getPostsBuUser(user.$id));
  const onresfresh = () => {
    setIsRefreshing(true);
     refresh();
     setIsRefreshing(false);
  } 
  const logout = async () => {
    await signout();
    setUser(null);
    isLoggedIn(false);

  }
  return (
     <SafeAreaView className="h-full bg-primary">
      <FlatList
      keyExtractor={(userPost)=>userPost.$id}
      renderItem={({userPost}) =>(
        <VideoCard video={userPost.video}/>
      )}
      ListHeaderComponent={()=> (
        <View className="w-full justify-center items-center mt-6 mb-12">
          <TouchableOpacity className="w-full items-end mb-10"
          onPress={logout}>
            <Image source={icons.logout} className="w-7 h-7" resizeMode='contain'/>
          </TouchableOpacity>
          <View className="w-24 h-24 border border-secondary rounded-lg justify-center items-center">
            <Image source={{uri: user?.avatar}} className="w-[90%] h-[90%] rounded-lg" resizeMode='cover'/>
          </View>
          <InfoBox
          title={user?.username}
          containerStyles = 'mt-5'
          titleStyles = 'text-lg'
          />
          <View className="flex-row mt-5">
            <InfoBox
            title={userPost.lenght || 0}
            subtitle="Posts"
            containerStyles="mr-6"
            textStyles="text-xl"/>
            <InfoBox
            title="12k"
            subtitle="Followers"
            textStyles="text-xl"/>
          </View>
        </View>
      )}
      ListEmptyComponent={()=>(
        <EmptyState
        title="no video Founded"
        subtitle="be the one to upload the first video"/>
      )}
      refreshControl={<RefreshControl onRefresh={onresfresh} refreshing={refresh}/>}
      />
     </SafeAreaView>
  )
}

export default profile