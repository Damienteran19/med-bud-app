import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link } from "expo-router";
import { View } from "react-native";

export default function NestedScreen() {
    return (
        <View className = "justify-center flex-1 p-4 bg-pink-200">
            <AppText center>Nested Screen</AppText>
            <Link href = "/second/also-nested" push asChild>
                <Button title="Push to /second/also-nested" />
            </Link>
        </View>
    )
}