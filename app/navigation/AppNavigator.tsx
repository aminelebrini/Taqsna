import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabs from "./BottomTabs";
import FirstScreen from "../screens/FirstScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="HomeScreen" component={FirstScreen} />
                <Stack.Screen name="Main" component={BottomTabs} />

            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;