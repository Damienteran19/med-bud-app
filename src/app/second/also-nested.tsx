import { AppText } from "@/components/AppText";
import { View } from "react-native";

export default function SecondNestedScreen() {
    return (
        <View className = "justify-center flex-1 p-4 bg-yellow-200">
            <AppText center>Second Screen</AppText>
        </View>
    )
}