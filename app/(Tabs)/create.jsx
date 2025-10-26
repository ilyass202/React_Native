import React, { useState } from 'react'
import { Alert, Text, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native-web'
import {FormField} from '../../components/FormField' 
import { ResizeMode, Video } from 'expo-av'
import { icons } from '../../constants'
import {customButton} from '../../components/customButton'
import * as DocumentPicker from 'expo-document-picker'
import { router } from 'expo-router'
import { sendFile } from '../lib/appWrite'

const create = () => {
  const {user} = userGlobalContext()
  const submit = async() => {
    if(!forms.title || !forms.video || !forms.prompt || !forms.thumbail){
      setIsUploading(true)
      try {
        await sendFile({
          ...forms, user: userId
        })
        Alert.alert('Sucess', 'Post uploaded')
        router.push('/home')
      } catch (error) {
        throw new Error
      }finally{
        setIsUploading(false);
        setForms({
          title:'',
          video: '',
          thumbail: '',
          prompt:''
        })
      }
    }
    }
  const openPicker = async (selectedType)=>{
    const result = await DocumentPicker.getDocumentAsync({
      type: selectedType === 'image' ?
      ['image/png', 'image/jpg'] 
    : ['video/mp4', 'video/gif']
    })
    if(!result.canceled){
      if(selectedType === 'image'){
        setForms({...forms, thumbail: result.assets[0]})
      }
      if(selectedType === 'video'){
        setForms({...forms, video: result.assets[0]})
      }
    }

  }
  const [isUploading, setIsUploading] = useState(false);
  const [forms, setForms] = useState({
    title: '',
    video: null,
    thumbail: null,
    prompt: ''
  })
  return (
  <SafeAreaView className="bg-primary h-full">
    <ScrollView className="px-4 mt-6">
      <FormField
       title='Video title'
       value ={forms.title}
       placeholder="Give your video a title"
       handleChangeText = {(e)=>setForms({...forms, title:e})}
       otherStyles="mt-10"
      />
      <View className="mt-7 space-y-2">
        <Text className="text-base text-gray fornt-pmedium">
          upload video
        </Text>
        <TouchableOpacity onPress={()=> openPicker("video")}>
          {
            forms.video ? (
              <Video
              source={{uri: forms.video.uri}}
              className="w-full h-64 rounded-2xl"
              resizeMode={ResizeMode.CONTAIN}
              useNativeControls
              isLooping
              />

            ) : (
              <View className="w-full h-18 items-center justify-center bg-black-100
              rounded-lg px-4">
                <View className="w-16 h-16 justify-center items-center border-dashed border-sencondary-100">
                  <Image source={icons.upload} resizeMode='cover' className="w-1/2 h-1/2"/>
                </View>
              </View>

            )
          }
        </TouchableOpacity>
      </View>
      <customButton
      title="publish"
      handlePress={submit}
      containerStyles="mt-7"
      isLoading={isUploading}
      />
    </ScrollView>
  </SafeAreaView>
  )
}

export default create