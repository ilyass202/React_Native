import { View, Text, TouchableOpacity, Alert } from 'react-native'
import { Image, TextInput } from 'react-native-web'
import { icons } from '../constants'
import { router } from 'expo-router'
import { useState } from 'react'
import { usePathname } from 'expo-router'
//we create a custom component with params to customize the 
//component 
const SearchInput = ({initialQuery}) => {
    const [query, setQuery] = useState(initialQuery || "");
    const pathname = usePathname();
        <View className="border-2 border-black-200 focus: border-secondary
        items-center flex-row space-x-4">
            <TextInput className="flex-1 text-white font-pregular text-base mt-0.5"
            placeholder="search for Video"
            value={query}
            placeholderTextColor="#a57d0fff"
            onChangeText={(e) => setQuery(e)}
            ></TextInput>
            <TouchableOpacity
            onPress={()=>{
                if(!query){
                    Alert.alert("enter the search input", "enter a keyword");
                }
                if(pathname.startsWith("/search")){
                    //we set the params of the query
                    router.setParams(query)
            }
            else{
                router.push(`/search/${query}`);
            }
        }
    }
            >
                <Image
                source={
                    icons.search
                }
                className="w-8 h-8"
                resizeMode='contain'></Image>
            </TouchableOpacity>
        </View>

}

export default SearchInput