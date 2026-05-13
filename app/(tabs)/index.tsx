import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from 'nativewind'
const SafeAreaView = styled(RNSafeAreaView)

export default function App() {
    return (
        <SafeAreaView className="flex-1 bg-background p-5">
            <Text className="text-7xl font-sans-extrabold">Home</Text>
            <Text className="text-7xl font-">Home</Text>
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind WASDSemmas!
            </Text>
            <Link href={{ pathname: "/subscriptions/[id]", params: { id: "spotify" } }}> Spotify Subscription</Link>
            <Link
                href={{
                    pathname: "/subscriptions/[id]",
                    params: { id: "claude" }
                }}
            >
                Claude Max Subscriptions
            </Link>
        </SafeAreaView>
    );
}