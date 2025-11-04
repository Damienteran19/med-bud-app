import { AppText } from "@/components/AppText";
import { Link } from "expo-router";
import { Button, View } from "react-native";

export default function HomeNestedScreen() {
    return (
        <View className = "justify-center flex-1 p-4">
            <AppText center>Home Nested Screen</AppText>
        </View>
    )
}