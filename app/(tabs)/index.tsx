import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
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
        </View>
    );
}