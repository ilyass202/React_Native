import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

const FormField = ({title, value, placeholder, handleChangeText, otherStyles,
    ...props
}) => {
    const [isShownPassword, SetisShownPassword] = useState(false);
  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <Text className="text-base text-gray-100 font-pmedium">{title}</Text>
    <View className="border-2 w-full h-16 border-black-200 px-4
    focus:border-secondary items-center flex-row">
        <TextInput className="flex-1 text-white text-base font-psemibold"
        value ={value}
        placeholder={placeholder
        }
        onChangeText={handleChangeText}
        secureTextEntry={title==="password" && !isShownPassword}
        />
        {title==="password" && (
            <TouchableOpacity onPress={()=>
                SetisShownPassword(!isShownPassword)}>
                  <Image source={!isShownPassword ? icons.eye : icons.eyehide}
                  className="w-6 h-6" resizeMode='contain'/>
                </TouchableOpacity>
        )}
        </View>
        </View>
  )
}

export default FormField