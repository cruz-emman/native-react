import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from 'nativewind'
const SafeAreaView = styled(RNSafeAreaView)
const settings = () => {
    return (
        <View>
            <Text>settings</Text>
        </View>
    )
}

export default settings