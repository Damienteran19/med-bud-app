import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function FourthScreen() {
    const router = useRouter();
    return (
        <View className = "justify-center flex-1 p-4">
            <AppText center>Fourth Screen</AppText>
            <Button 
                title ="Back" 
                theme="secondary"
                onPress={() => {
                    router.back();
                }}
            />
        </View>
    )
}