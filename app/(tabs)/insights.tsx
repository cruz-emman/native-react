import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from 'nativewind'
const SafeAreaView = styled(RNSafeAreaView)
const insights = () => {
    return (
        <View>
            <Text>insights</Text>
        </View>
    )
}

export default insights