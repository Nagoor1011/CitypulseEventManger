import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import EventDetailsScreen from "../screens/EventDetails";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();

const AppNavigator : React.FC = () => {
    return(
        <Stack.Navigator initialRouteName="Splash" >
            <Stack.Screen name="Splash" component={SplashScreen}  options={{headerShown:false}}/>
            <Stack.Screen name="Login" component={LoginScreen} options={{headerShown:false}}/>
            <Stack.Screen name="Home" component={HomeScreen}  options={{headerShown:true}}/>
            <Stack.Screen name="EventDetails" component={EventDetailsScreen} options={{ headerShown: true }}/>
            <Stack.Screen name="Profile" component={ProfileScreen} options={{headerShown:true}}/>
        </Stack.Navigator>
    )
}

export default AppNavigator;