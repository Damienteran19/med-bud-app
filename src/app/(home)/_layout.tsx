import { Stack } from "expo-router";

export default function Layout() {
    return <Stack>
        <Stack.Screen name = "index" options = {{ headerShown: false }} />
        <Stack.Screen name = "home-nested" options = {{ title: "Home Nested"}} />
    </Stack>
}