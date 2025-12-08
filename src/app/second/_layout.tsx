import { Stack, usePathname } from "expo-router";

export default function Layout() {
    const pathname = usePathname();
    console.log(pathname);

    return (
        <Stack 
            screenOptions={{
                animation: pathname.startsWith("/second") ? "default" : "none",
            }}
        >
            <Stack.Screen name = "index" options = {{headerShown: false}} />
            <Stack.Screen name = "nested" options = {{title: "Second Nested"}} />
            <Stack.Screen name = "also-nested" options = {{title: "Second Also Nested"}} />
        </Stack>
    );
}