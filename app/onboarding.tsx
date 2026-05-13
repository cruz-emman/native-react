import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const Onboarding = () => {
    return (
        <View>
            <Text>onboarding</Text>
            <Link href="/" >Go to Home</Link>
        </View>
    )
}

export default Onboarding