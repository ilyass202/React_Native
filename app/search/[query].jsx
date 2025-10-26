import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native-web';
import useappWrite from '../lib/useappWrite';
import { getPostsBySearch } from '../lib/appWrite';
import { FlatList } from 'react-native';
import { useEffect } from 'react';
import VideoCard from '../../components/VideoCard'
import SearchInput from '../../components/SearchInput';
import EmptyState from '../../components/EmptyState';

const [query] = () => {
  const {query} = useLocalSearchParams();
  const {data : queryData, refresh} = useappWrite(() => getPostsBySearch(query));
  useEffect(()=>{
   refresh()
  },[query])
  return (
    <SafeAreaView className="h-full bg-primary">
     <FlatList
     data = {queryData}
     keyExtractor={(queryData) => queryData.$id}
     renderItem={({queryData}) => 
    <VideoCard video = {queryData.video}/>
    }
    ListHeaderComponent ={() => (
      <View className="px-4 my-6">
          <Text className="font-pmedium text-sm text-gray-100">
            Search results
          </Text>
          <Text className="text-2xl font-psemibold text-white">
            {query}
          </Text>
          <View className="mt-5 mb-8">
          <SearchInput initialQuery={query}/>
        </View>
        </View>

    )}
    ListEmptyComponent={()=>(
      <EmptyState
        title="No search results"
        subtitle="Try different keywords or create a new video"
      />
    )}
     />
    </SafeAreaView>
  )
}

export default [query]