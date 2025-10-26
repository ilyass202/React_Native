import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const list = () => {
  return (
    <View style={styles.container}>
      <Text>list</Text>
    </View>
  )
}

export default list

const styles = StyleSheet.create({
    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        flex:1
    }
})